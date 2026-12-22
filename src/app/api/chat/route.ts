import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { site } from "@/lib/site";
import { CHAT_SYSTEM_PROMPT } from "@/lib/chatPrompt";
import { LeadDeliveryError, processLead, type LeadIntent } from "@/lib/leads";

export const dynamic = "force-dynamic";

const SYSTEM_PROMPT = CHAT_SYSTEM_PROMPT;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function getOpenAI(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "יותר מדי הודעות. נסו שוב בעוד מספר דקות." },
      { status: 429 }
    );
  }

  const openai = getOpenAI();
  if (!openai) {
    return NextResponse.json(
      {
        error:
          "הצ'אט אינו זמין כרגע. השאירו פרטים בטופס צור קשר או התקשרו אלינו: " +
          site.phone,
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "בקשה לא תקינה" }, { status: 400 });
  }

  const messages = (body as { messages?: ChatMessage[] }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "הודעות חסרות" }, { status: 400 });
  }

  const sanitized = messages
    .filter((m) => m?.role === "user" || m?.role === "assistant")
    .slice(-20)
    .map((m) => ({
      role: m.role as "user" | "assistant",
      content: String(m.content ?? "").slice(0, 2000),
    }));

  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
  // gpt-5 / o-series reject max_tokens and a custom temperature.
  const isReasoningModel = /^(gpt-5|o\d)/i.test(model);

  try {
    const completion = await openai.chat.completions.create({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...sanitized],
      tools: [
        {
          type: "function",
          function: {
            name: "capture_lead",
            description:
              "שמור ליד כשהמשתמש נתן שם מלא ומספר טלפון ורוצה שיחזרו אליו",
            parameters: {
              type: "object",
              properties: {
                name: { type: "string", description: "שם מלא" },
                phone: { type: "string", description: "מספר טלפון" },
                intent: {
                  type: "string",
                  enum: ["contact", "plan", "chat"],
                  description: "contact=יצירת קשר, plan=בחר חבילה, chat=מהצ'אט",
                },
                plan: { type: "string", description: "שם חבילה אם רלוונטי" },
                note: { type: "string", description: "הערות מהשיחה" },
              },
              required: ["name", "phone", "intent"],
            },
          },
        },
      ],
      tool_choice: "auto",
      ...(isReasoningModel
        ? { max_completion_tokens: 2000 }
        : { max_tokens: 500, temperature: 0.7 }),
    });

    const choice = completion.choices[0];
    const toolCall = choice?.message?.tool_calls?.[0];

    if (
      toolCall &&
      toolCall.type === "function" &&
      toolCall.function.name === "capture_lead"
    ) {
      let args: {
        name?: string;
        phone?: string;
        intent?: LeadIntent;
        plan?: string;
        note?: string;
      } = {};
      try {
        args = JSON.parse(toolCall.function.arguments);
      } catch {
        /* ignore */
      }

      const name = args.name?.trim();
      const phone = args.phone?.trim();

      if (name && phone) {
        try {
          await processLead({
            name,
            phone,
            intent: args.intent ?? "chat",
            plan: args.plan?.trim(),
            note: args.note?.trim(),
            source: "chat-widget",
            page: "chat",
          });
        } catch (err) {
          console.error("Chat lead intake failed:", err);
          const message =
            err instanceof LeadDeliveryError
              ? err.message
              : "לא הצלחנו לשמור את הפנייה. נסו שוב.";
          const status = err instanceof LeadDeliveryError ? err.httpStatus : 502;
          return NextResponse.json({ error: message }, { status });
        }

        return NextResponse.json({
          reply: `תודה ${name}! קיבלנו את הפרטים שלך (${phone}). נציג יחזור אליך בהקדם.`,
          leadCaptured: true,
        });
      }
    }

    const reply =
      choice?.message?.content?.trim() ||
      "אני כאן לעזור! שאלו על הבוט, הקמפיינים או המרכזיה.";

    return NextResponse.json({ reply });
  } catch (err) {
    const e = err as { status?: number; code?: string; message?: string };
    console.error(
      `Chat API error (model=${model}, status=${e?.status ?? "?"}, code=${e?.code ?? "?"}):`,
      e?.message ?? err
    );
    return NextResponse.json(
      { error: "שגיאה זמנית. נסו שוב או התקשרו: " + site.phone },
      { status: 500 }
    );
  }
}
