/**
 * Recorded demo calls with the bot, shown with a synced transcript.
 * Adding a recording = one object here + the mp3 in public/audio/demos/
 * (128kbps, English file name). A page shows the demo section only when
 * at least one demo lists it in `pages`, so nothing renders while empty.
 */
export interface DemoLine {
  who: "caller" | "bot" | "agent";
  text: string;
  /** seconds from the start of the recording */
  at: number;
}

export interface BotDemo {
  /** e.g. "clinic-appointment" */
  id: string;
  /** e.g. "מרפאה — קביעת תור" */
  title: string;
  /** tab label, e.g. "מרפאת שיניים" */
  business: string;
  /** e.g. "/audio/demos/clinic-appointment.mp3" */
  audio: string;
  /** as shown to the visitor, e.g. "1:24" */
  duration: string;
  lines: DemoLine[];
  /** what happened in the system after the call, shown under the transcript */
  outcome?: string;
  /** the outcome as short result chips; `at` = second in the call when it happens */
  outcomeSteps?: { label: string; at: number }[];
  /** e.g. ["/", "/voice-bot"] */
  pages: string[];
  /** label for the "bot" lines when they are not the AI bot, e.g. "המרכזייה" (recorded menu) */
  botLabel?: string;
}

export const demos: BotDemo[] = [
  {
    id: "realestate-viewing",
    title: "משרד תיווך: פנייה על מודעה וצפייה בדירה",
    business: "מתווך נדל\"ן",
    audio: "/audio/demos/realestate-viewing.mp3",
    duration: "0:56",
    pages: ["/voice-bot", "/voice-bot/real-estate", "/"],
    outcome: "נפתח ליד ב-CRM עם תקציב, מטרה והנכס שעליו התקשר, והצפייה נקבעה ביומן של המתווכת.",
    outcomeSteps: [
      { label: "ליד נפתח ב-CRM", at: 19 },
      { label: "צפייה נקבעה ביומן", at: 41 },
      { label: "סיכום נשלח למתווכת", at: 46 },
    ],
    lines: [
      { who: "bot", at: 0, text: "שלום, הגעת למשרד התיווך של רונית. רונית לא זמינה כרגע, אני העוזר הדיגיטלי שלה. על איזה נכס מדובר?" },
      { who: "caller", at: 7, text: "ראיתי מודעה על דירת ארבעה חדרים ברחוב הרצל, היא עוד רלוונטית?" },
      { who: "bot", at: 13, text: "אשמח לעזור. כדי שרונית תחזור אליך עם כל הפרטים, מה התקציב שלך בערך?" },
      { who: "caller", at: 19, text: "עד שני מיליון ומאתיים." },
      { who: "bot", at: 22, text: "ואתה מחפש לקנות לגור או להשקעה?" },
      { who: "caller", at: 25, text: "לגור. ויש לנו אישור עקרוני למשכנתא." },
      { who: "bot", at: 30, text: "מצוין. רוצה שאקבע לך צפייה? ביומן של רונית יש מחר ב-18:00 או ביום חמישי ב-17:30." },
      { who: "caller", at: 38, text: "מחר ב-18:00." },
      { who: "bot", at: 41, text: "קבעתי. רונית תקבל סיכום של השיחה ותחזור אליך לאשר. ערב טוב." },
    ],
  },
  {
    id: "law-intake",
    title: "משרד עורכי דין: סינון פנייה והעברה עם סיכום",
    business: "עורכי דין",
    audio: "/audio/demos/law-intake.mp3",
    duration: "0:48",
    pages: ["/voice-bot", "/voice-bot/law-firm"],
    outcome: "עורך הדין קיבל את השיחה עם סיכום: פוטרה לפני שבוע, ותק 6 שנים, יש מכתב פיטורין. נפתח ליד ב-CRM.",
    outcomeSteps: [
      { label: "הפנייה סוננה", at: 21 },
      { label: "הועברה לעו\"ד עם סיכום", at: 34 },
      { label: "ליד נפתח ב-CRM", at: 40 },
    ],
    lines: [
      { who: "bot", at: 0, text: "משרד עורכי הדין כץ ושות', שלום. במה מדובר?" },
      { who: "caller", at: 4, text: "פוטרתי לפני שבוע ואני לא בטוחה שקיבלתי את כל הזכויות." },
      { who: "bot", at: 10, text: "אני מבין. כדי להפנות אותך לעורך הדין הנכון, כמה זמן עבדת במקום?" },
      { who: "caller", at: 16, text: "שש שנים." },
      { who: "bot", at: 18, text: "וקיבלת מכתב פיטורין בכתב?" },
      { who: "caller", at: 21, text: "כן." },
      { who: "bot", at: 23, text: "תודה. עורך הדין שמטפל בדיני עבודה פנוי עכשיו. אני מעביר אותך אליו ומעדכן אותו במה שסיפרת, כדי שלא תצטרכי לחזור על הכל." },
      { who: "agent", at: 34, text: "שלום, כאן עו\"ד כץ. ראיתי שעבדת שש שנים ויש לך מכתב פיטורין, בואי נעבור על זה יחד." },
    ],
  },
  {
    id: "clinic-appointment",
    title: "מרפאת שיניים: קביעת תור",
    business: "מרפאה",
    audio: "/audio/demos/clinic-appointment.mp3",
    duration: "0:44",
    pages: ["/voice-bot", "/voice-bot/clinic"],
    outcome: "התור נכנס ליומן של ד\"ר לוי, וכרטיס המטופל עודכן עם סיבת הפנייה.",
    outcomeSteps: [
      { label: "סיבת הפנייה נרשמה", at: 9 },
      { label: "תור נקבע ביומן", at: 34 },
      { label: "כרטיס המטופל עודכן", at: 40 },
    ],
    lines: [
      { who: "bot", at: 0, text: "מרפאת השיניים של ד\"ר לוי, שלום. במה אפשר לעזור?" },
      { who: "caller", at: 4, text: "היי, יש לי כאב בשן כבר יומיים, אני רוצה לבוא לבדיקה." },
      { who: "bot", at: 9, text: "מצטער לשמוע. אני יכול לקבוע לך תור לבדיקה. מה השם המלא שלך?" },
      { who: "caller", at: 15, text: "יוסי כהן." },
      { who: "bot", at: 17, text: "תודה יוסי. יש מחר ב-10:30 או ביום רביעי ב-16:00. מה נוח לך?" },
      { who: "caller", at: 24, text: "מחר עדיף, אבל אפשר יותר מאוחר?" },
      { who: "bot", at: 28, text: "מחר יש גם 13:15." },
      { who: "caller", at: 31, text: "מעולה, 13:15." },
      { who: "bot", at: 34, text: "קבעתי לך תור למחר ב-13:15 אצל ד\"ר לוי. משהו נוסף?" },
      { who: "caller", at: 40, text: "לא, תודה." },
    ],
  },
  {
    id: "after-hours-service",
    title: "בעל מקצוע בשטח: מענה כשאין מי שיענה",
    business: "עסק שירות",
    audio: "/audio/demos/after-hours-service.mp3",
    duration: "0:34",
    pages: ["/voice-bot"],
    outcomeSteps: [
      { label: "פרטי התקלה נרשמו", at: 13 },
      { label: "ליד נפתח ב-CRM", at: 22 },
      { label: "משימת חזרה לטכנאי", at: 26 },
    ],
    outcome: "נפתח ליד עם תיאור התקלה והעיר, ונוצרה משימת חזרה לטכנאי הראשון שמתפנה.",
    lines: [
      { who: "bot", at: 0, text: "שלום, הגעתם ל\"אינסטלציה מהירה\". כל הטכנאים בשטח כרגע. ספר לי מה קרה ונדאג שיחזרו אליך." },
      { who: "caller", at: 7, text: "יש לי נזילה מתחת לכיור במטבח." },
      { who: "bot", at: 11, text: "באיזו עיר?" },
      { who: "caller", at: 13, text: "ברמת גן." },
      { who: "bot", at: 15, text: "והמספר שממנו אתה מתקשר הוא הטוב ביותר לחזור אליך?" },
      { who: "caller", at: 20, text: "כן." },
      { who: "bot", at: 22, text: "רשמתי: נזילה מתחת לכיור, רמת גן. טכנאי יחזור אליך בהקדם. תודה." },
    ],
  },
  {
    id: "recorded-voice",
    title: "משפטים מוקלטים בלבד: כל מה שנשמע הוא קול אנושי",
    business: "קול אנושי בלבד",
    audio: "/audio/demos/recorded-voice.mp3",
    duration: "0:38",
    pages: ["/voice-bot"],
    outcomeSteps: [
      { label: "הכוונה זוהתה", at: 7 },
      { label: "הושמעה הקלטה בקול אנושי", at: 9 },
      { label: "הועבר לנציג עם סיכום", at: 20 },
    ],
    outcome: "ה-AI זיהה את הכוונה (שעות פתיחה, הזמנה) ובחר איזו הקלטה להשמיע. המתקשר לא שמע אף מילה בקול מלאכותי, והנציג קיבל סיכום.",
    lines: [
      { who: "bot", at: 0, text: "שלום וברכה, הגעתם ל\"ספרי הדר\". במה אפשר לעזור?" },
      { who: "caller", at: 5, text: "רציתי לדעת עד מתי אתם פתוחים היום." },
      { who: "bot", at: 9, text: "החנות פתוחה היום עד השעה שמונה בערב. אפשר לעזור בעוד משהו?" },
      { who: "caller", at: 16, text: "כן, אני רוצה להזמין סט משניות." },
      { who: "bot", at: 20, text: "מעביר אתכם לנציג שיטפל בהזמנה. רגע אחד בבקשה." },
      { who: "agent", at: 26, text: "שלום, ראיתי שאתה רוצה סט משניות. איזו מהדורה?" },
    ],
  },
  {
    id: "outbound-scheduling",
    title: "שיחה יוצאת: הבוט מתקשר לליד וקובע פגישה",
    business: "שיחה יוצאת",
    audio: "/audio/demos/outbound-scheduling.mp3",
    duration: "0:46",
    pages: ["/voice-bot", "/campaigns"],
    outcomeSteps: [
      { label: "הבוט חייג לליד", at: 0 },
      { label: "פגישה נקבעה ביומן", at: 27 },
      { label: "סטטוס הליד עודכן", at: 30 },
    ],
    outcome: "הפגישה נכנסה ליומן של איש המכירות, והליד עבר לסטטוס \"פגישה נקבעה\".",
    lines: [
      { who: "bot", at: 0, text: "שלום, מדבר העוזר הדיגיטלי של \"פרויקט נווה גן\". השארת אצלנו פרטים על הדירות בפרויקט. זה זמן טוב לדקה?" },
      { who: "caller", at: 8, text: "כן, בקצרה." },
      { who: "bot", at: 10, text: "את מתעניינת בשלושה חדרים או בארבעה?" },
      { who: "caller", at: 14, text: "ארבעה." },
      { who: "bot", at: 16, text: "יש לנו פגישות במשרד המכירות השבוע. מתאים לך יום שלישי ב-11:00 או יום רביעי ב-19:00?" },
      { who: "caller", at: 24, text: "רביעי בערב." },
      { who: "bot", at: 27, text: "קבעתי לך פגישה ליום רביעי ב-19:00 עם נציג המכירות. תודה, ושיהיה המשך יום טוב!" },
    ],
  },
  {
    id: "garage-service",
    title: "מוסך: תור לטיפול ותזכורת",
    business: "מוסך",
    audio: "/audio/demos/garage-service.mp3",
    duration: "0:38",
    pages: ["/voice-bot"],
    outcome: "התור נכנס ליומן המוסך, ונשלחה תזכורת בוואטסאפ ללקוח יום לפני.",
    outcomeSteps: [
      { label: "פרטי הרכב נרשמו", at: 12 },
      { label: "תור נקבע ביומן", at: 26 },
      { label: "תזכורת בוואטסאפ", at: 32 },
    ],
    lines: [
      { who: "bot", at: 0, text: "מוסך אלון, שלום. במה אפשר לעזור?" },
      { who: "caller", at: 3, text: "אני צריך טיפול עשרים אלף לטויוטה קורולה." },
      { who: "bot", at: 8, text: "בשמחה. מה מספר הרכב?" },
      { who: "caller", at: 10, text: "12-345-67." },
      { who: "bot", at: 14, text: "תודה. יש מקום ביום שני ב-8:00 או ביום שלישי ב-12:30. מה מתאים?" },
      { who: "caller", at: 21, text: "שני בבוקר." },
      { who: "bot", at: 24, text: "קבעתי ליום שני ב-8:00. נשלח לך תזכורת בוואטסאפ יום לפני. יום טוב!" },
    ],
  },
  {
    id: "accountant-docs",
    title: "משרד רואה חשבון: לקוח קיים שואל על הדוח",
    business: "רואה חשבון",
    audio: "/audio/demos/accountant-docs.mp3",
    duration: "0:40",
    pages: ["/voice-bot"],
    outcome: "הבוט זיהה לקוח קיים, ענה מתוך כרטיס הלקוח ופתח משימה לרואה החשבון.",
    outcomeSteps: [
      { label: "לקוח קיים זוהה", at: 2 },
      { label: "תשובה מתוך כרטיס הלקוח", at: 12 },
      { label: "משימה לרואה החשבון", at: 30 },
    ],
    lines: [
      { who: "bot", at: 0, text: "שלום משה, כאן משרד רואי החשבון לוי. במה אפשר לעזור?" },
      { who: "caller", at: 5, text: "רציתי לבדוק אם הדוח השנתי שלי כבר הוגש." },
      { who: "bot", at: 9, text: "בדקתי. חסרים עדיין אישורי ניכוי מס מהבנק. ברגע שתשלח אותם, הדוח יוגש." },
      { who: "caller", at: 17, text: "אה, אפשר לשלוח בוואטסאפ?" },
      { who: "bot", at: 20, text: "כן, שלחתי לך עכשיו הודעה בוואטסאפ, פשוט תשיב עליה עם הקבצים." },
      { who: "caller", at: 26, text: "מעולה, תודה." },
      { who: "bot", at: 28, text: "בשמחה. עדכנתי את רואה החשבון שהמסמכים בדרך." },
    ],
  },
  {
    id: "movers-quote",
    title: "חברת הובלות: בקשה להצעת מחיר",
    business: "הובלות",
    audio: "/audio/demos/movers-quote.mp3",
    duration: "0:45",
    pages: ["/voice-bot"],
    outcome: "נפתח ליד עם כל פרטי ההובלה, והמנהל קיבל משימה לשלוח הצעת מחיר.",
    outcomeSteps: [
      { label: "פרטי ההובלה נאספו", at: 26 },
      { label: "ליד נפתח ב-CRM", at: 34 },
      { label: "משימה: הצעת מחיר", at: 38 },
    ],
    lines: [
      { who: "bot", at: 0, text: "הובלות הצפון, שלום. אתם מתכננים מעבר דירה?" },
      { who: "caller", at: 4, text: "כן, מחיפה לקריית ביאליק, בסוף החודש." },
      { who: "bot", at: 9, text: "כמה חדרים בדירה, ובאיזו קומה?" },
      { who: "caller", at: 12, text: "ארבעה חדרים, קומה שלישית בלי מעלית." },
      { who: "bot", at: 17, text: "ויש פריטים מיוחדים, כמו פסנתר או כספת?" },
      { who: "caller", at: 21, text: "לא, רק ריהוט רגיל." },
      { who: "bot", at: 24, text: "רשמתי הכל. מנהל ההובלות יחזור אליך היום עם הצעת מחיר. תודה!" },
    ],
  },
  {
    id: "crm-assistant",
    title: "העוזר בתוך המערכת: עובד שואל על ליד",
    business: "עוזר פנימי",
    audio: "/audio/demos/crm-assistant.mp3",
    duration: "0:36",
    pages: ["/voice-bot", "/crm"],
    outcome: "הבוט שלף את הליד, ההודעות בוואטסאפ והמשימות, וקבע תזכורת לעובד.",
    outcomeSteps: [
      { label: "נשלף כרטיס הליד", at: 4 },
      { label: "נקראו הודעות הוואטסאפ", at: 10 },
      { label: "תזכורת נקבעה", at: 28 },
    ],
    lines: [
      { who: "caller", at: 0, text: "מה המצב עם דוד כהן מהליד של אתמול?" },
      { who: "bot", at: 3, text: "דוד מחפש דירת ארבעה חדרים בבית שמש. אתמול יוסי דיבר איתו, והבוקר הוא שלח בוואטסאפ שהוא רוצה לראות את הדירה ברחוב הנשיא." },
      { who: "caller", at: 15, text: "יש משהו פתוח מולו?" },
      { who: "bot", at: 18, text: "כן, משימה פתוחה של יוסי: לשלוח לו תמונות. עוד לא סומנה כבוצעה." },
      { who: "caller", at: 24, text: "תזכיר לי להתקשר אליו מחר בעשר." },
      { who: "bot", at: 27, text: "קבעתי לך תזכורת למחר ב-10:00 להתקשר לדוד כהן." },
    ],
  },
  {
    id: "ivr-menu",
    title: "מרפאה: תפריט קולי שמנתב למקום הנכון",
    business: "תפריט קולי",
    audio: "/audio/demos/ivr-menu.mp3",
    duration: "0:40",
    pages: ["/ivr"],
    botLabel: "המרכזייה",
    outcome: "המתקשר הגיע ישר למזכירות התורים, בלי העברות. השיחה הוקלטה ונשמרה בכרטיס המטופל.",
    outcomeSteps: [
      { label: "פתיח לפי שעות הפעילות", at: 0 },
      { label: "נותב למזכירות התורים", at: 14 },
      { label: "נענה, הוקלט ונשמר בכרטיס", at: 24 },
    ],
    lines: [
      { who: "bot", at: 0, text: "שלום, הגעתם למרפאת \"הדר\". לקביעת תור הקישו 1, לתוצאות בדיקות 2, למזכירות 3." },
      { who: "caller", at: 10, text: "(מקיש 1)" },
      { who: "bot", at: 12, text: "מעבירים אתכם למזכירות התורים. אתם שניים בתור, השיחה תיענה בקרוב." },
      { who: "agent", at: 24, text: "מרפאת הדר, מדברת שירה. מה השם בבקשה?" },
      { who: "caller", at: 28, text: "יוסי כהן, אני צריך תור לרופא משפחה." },
      { who: "agent", at: 33, text: "רואה אותך, יוסי. יש מחר ב-9:00, מתאים?" },
    ],
  },
  {
    id: "cloud-pbx-ring",
    title: "משרד קטן: השיחה מצלצלת גם בנייד",
    business: "מרכזייה בענן",
    audio: "/audio/demos/cloud-pbx-ring.mp3",
    duration: "0:30",
    pages: ["/cloud-pbx"],
    botLabel: "המרכזייה",
    outcome: "השיחה צלצלה במשרד ובנייד של דני במקביל. דני ענה מהשטח, וכרטיס הלקוח קפץ לו במסך עם השיחה הקודמת.",
    outcomeSteps: [
      { label: "צלצל במשרד ובנייד", at: 4 },
      { label: "כרטיס הלקוח קפץ", at: 8 },
      { label: "הוקלט ותומלל", at: 26 },
    ],
    lines: [
      { who: "bot", at: 0, text: "שלום, הגעתם ל\"דני מיזוג\". השיחה מועברת לנציג." },
      { who: "agent", at: 8, text: "דני, שלום. אתה רחל מגבעתיים? המזגן שהתקנו בחודש שעבר?" },
      { who: "caller", at: 13, text: "כן! איך ידעת? הוא מטפטף קצת מבפנים." },
      { who: "agent", at: 18, text: "המספר שלך מופיע אצלי. אני בשטח עכשיו, אגיע אלייך מחר בבוקר." },
      { who: "caller", at: 24, text: "מעולה, תודה." },
    ],
  },
  {
    id: "call-center-queue",
    title: "מוקד שירות: תור המתנה ונציג שכבר יודע מי מתקשר",
    business: "מוקד טלפוני",
    audio: "/audio/demos/call-center-queue.mp3",
    duration: "0:42",
    pages: ["/call-center"],
    botLabel: "המרכזייה",
    outcome: "הלקוחה שמעה את מיקומה בתור, הנציג הפנוי הראשון קיבל את השיחה עם הכרטיס, והשיחה דורגה אוטומטית לפי הקריטריונים של המוקד.",
    outcomeSteps: [
      { label: "נכנסה לתור, שמעה מיקום", at: 0 },
      { label: "נציג פנוי + כרטיס הלקוחה", at: 12 },
      { label: "השיחה דורגה אוטומטית", at: 38 },
    ],
    lines: [
      { who: "bot", at: 0, text: "שלום, הגעתם לשירות הלקוחות. אתם שלישיים בתור, זמן ההמתנה המשוער פחות מדקה." },
      { who: "agent", at: 12, text: "שלום מיכל, מדבר אבי. ראיתי שפתחת אצלנו פנייה אתמול על החשבונית." },
      { who: "caller", at: 18, text: "כן, חויבתי פעמיים על אותו חודש." },
      { who: "agent", at: 22, text: "רואה את זה כאן. ביטלתי את החיוב הכפול, והזיכוי יופיע בחשבונית הבאה." },
      { who: "caller", at: 30, text: "תודה, זה היה מהיר." },
      { who: "agent", at: 33, text: "בשמחה, יום טוב." },
    ],
  },
  {
    id: "call-recording-summary",
    title: "שיחת מכירה: הקלטה, תמלול וסיכום AI בכרטיס",
    business: "הקלטה ותמלול",
    audio: "/audio/demos/call-recording-summary.mp3",
    duration: "0:44",
    pages: ["/call-recording"],
    outcome: "השיחה הוקלטה ותומללה בעברית. סיכום AI נכנס לכרטיס: מתעניין ב-5 שלוחות, רוצה לשמור על המספר, הצעה עד יום חמישי. נפתחה משימה לנציג.",
    outcomeSteps: [
      { label: "השיחה הוקלטה", at: 0 },
      { label: "תמלול בעברית", at: 40 },
      { label: "סיכום + משימה בכרטיס", at: 43 },
    ],
    lines: [
      { who: "agent", at: 0, text: "שלום אורי, מדבר יוסי מבוטיפון. השארת פרטים לגבי מרכזייה למשרד." },
      { who: "caller", at: 5, text: "כן, יש לנו חמישה עובדים ומרכזייה ישנה של בזק." },
      { who: "agent", at: 10, text: "אפשר לעבור לענן ולשמור על אותו מספר. חשוב לכם שהשיחות יצלצלו גם בנייד?" },
      { who: "caller", at: 17, text: "מאוד. אני רוב היום בחוץ." },
      { who: "agent", at: 21, text: "מעולה. אשלח לך הצעה מסודרת עד יום חמישי." },
      { who: "caller", at: 26, text: "סגור, תודה." },
    ],
  },
  {
    id: "after-hours-voicemail",
    title: "אחרי שעות הפעילות: הודעה שמגיעה כתובה למייל",
    business: "מעבר מרכזייה",
    audio: "/audio/demos/after-hours-voicemail.mp3",
    duration: "0:32",
    pages: ["/pbx-migration"],
    botLabel: "המרכזייה",
    outcome: "אותו מספר של בזק, עכשיו בענן. אחרי שעות הפעילות הושמע פתיח ערב, וההודעה הגיעה למייל ולוואטסאפ של המשרד, כתובה וכהקלטה.",
    outcomeSteps: [
      { label: "פתיח ערב לפי השעון", at: 0 },
      { label: "הודעה הוקלטה", at: 9 },
      { label: "תמלול נשלח למייל", at: 28 },
    ],
    lines: [
      { who: "bot", at: 0, text: "שלום, הגעתם למשרד עורכי הדין לוי. המשרד סגור כעת ויפתח מחר בשמונה וחצי. השאירו הודעה ונחזור אליכם." },
      { who: "caller", at: 9, text: "שלום, זה רונן אשכנזי. רציתי לקבוע פגישה בנוגע לחוזה השכירות. אפשר לחזור אליי מחר בבוקר. תודה." },
    ],
  },
];

export const demosFor = (page: string) => demos.filter((d) => d.pages.includes(page));
