/**
 * {name}: a Hebrew first name read from an Instagram handle or display name.
 * A Hebrew word in the input wins; otherwise the first Latin word is looked up
 * in a list of common Israeli first names. Unknown names give null, so the
 * message drops the token rather than guessing.
 */
const NAMES: Record<string, string> = {
  adi: "עדי", adam: "אדם", amit: "עמית", amir: "אמיר", ariel: "אריאל",
  avi: "אבי", aviv: "אביב", avital: "אביטל", bar: "בר", ben: "בן",
  benny: "בני", chen: "חן", hen: "חן", daniel: "דניאל", dana: "דנה",
  dani: "דני", danny: "דני", dor: "דור", dorin: "דורין", eden: "עדן",
  eli: "אלי", elad: "אלעד", eliya: "אליה", eyal: "אייל", gal: "גל",
  gali: "גלי", gil: "גיל", guy: "גיא", hila: "הילה", hadar: "הדר",
  ido: "עידו", idan: "עידן", inbal: "ענבל", itai: "איתי", itay: "איתי",
  itamar: "איתמר", lior: "ליאור", liron: "לירון", lihi: "ליהי", lital: "ליטל",
  maya: "מאיה", maia: "מאיה", matan: "מתן", meir: "מאיר", michal: "מיכל",
  michael: "מיכאל", moshe: "משה", moran: "מורן", mor: "מור", nadav: "נדב",
  natali: "נטלי", natalie: "נטלי", neta: "נטע", nir: "ניר", noa: "נועה",
  noam: "נועם", nofar: "נופר", ofir: "אופיר", omer: "עומר", omri: "עמרי",
  or: "אור", ori: "אורי", oren: "אורן", ortal: "אורטל", oz: "עוז",
  rachel: "רחל", roni: "רוני", ronny: "רוני", ron: "רון", rotem: "רותם",
  roy: "רועי", roi: "רועי", sapir: "ספיר", sara: "שרה", sarah: "שרה",
  shai: "שי", shay: "שי", shani: "שני", shachar: "שחר", shahar: "שחר",
  shir: "שיר", shira: "שירה", shiran: "שירן", shlomi: "שלומי", shon: "שון",
  sean: "שון", stav: "סתיו", tal: "טל", tamar: "תמר", tom: "תום",
  tomer: "תומר", tzach: "צח", uri: "אורי", yael: "יעל", yaara: "יערה",
  yair: "יאיר", yarden: "ירדן", yoav: "יואב", yonatan: "יונתן", jonathan: "יונתן",
  yossi: "יוסי", yosi: "יוסי", yuval: "יובל", ziv: "זיו", liel: "ליאל",
  lia: "ליה", lee: "לי", li: "לי", yarin: "ירין", yam: "ים",
  nati: "נתי", asaf: "אסף", assaf: "אסף", avner: "אבנר", alon: "אלון",
  almog: "אלמוג", anna: "אנה", ana: "אנה", hadas: "הדס", keren: "קרן",
  karin: "קרין", efrat: "אפרת", osher: "אושר", oshri: "אושרי", tair: "טאיר",
  hagar: "הגר", agam: "אגם", alma: "עלמה", ella: "אלה", ela: "אלה",
  emma: "אמה", jenia: "ג'ניה", chaim: "חיים", haim: "חיים", david: "דוד",
  dudi: "דודי", kobi: "קובי", koby: "קובי", yaniv: "יניב", yoni: "יוני",
  inon: "ינון", nathan: "נתן", natan: "נתן", reef: "ריף", rafi: "רפי",
  shimon: "שמעון", avraham: "אברהם", yosef: "יוסף", yakov: "יעקב", yaakov: "יעקב",
  eliran: "אלירן", elior: "אליאור", sivan: "סיון", sigal: "סיגל", meital: "מיטל",
  mika: "מיקה", mia: "מיה", tali: "טלי", talia: "טליה", tehila: "תהילה",
};

// Prefix lookup for joined handles ("danalevi") only trusts names this long,
// so "tal" never matches "talmid".
const MIN_PREFIX_LENGTH = 4;

export function hebrewFirstName(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const hebrew = raw.match(/[א-ת'"]{2,}/);
  if (hebrew) return hebrew[0];

  const word = raw.toLowerCase().split(/[^a-z]+/).find(Boolean);
  if (!word) return null;
  const squeezed = word.replace(/(.)\1+$/, "$1"); // "shiraaa" -> "shira"
  const direct = NAMES[word] ?? NAMES[squeezed];
  if (direct) return direct;

  const prefix = Object.keys(NAMES)
    .filter((key) => key.length >= MIN_PREFIX_LENGTH && word.startsWith(key))
    .sort((a, b) => b.length - a.length)[0];
  return prefix ? NAMES[prefix] : null;
}

/** Fills {name}; with no name, the token and the space before it go. */
export function fillHebrewName(message: string, raw: string | null | undefined) {
  const name = hebrewFirstName(raw);
  return name
    ? message.replace(/\{name\}/gi, name)
    : message.replace(/\s*\{name\}/gi, "");
}
