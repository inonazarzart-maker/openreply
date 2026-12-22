/**
 * Emails the account owner when a campaign whose name contains 🔔 fires, so
 * questions that need a human reach them.
 * shortcut: the 🔔 in the name is the switch; add a real campaign setting if
 * more than one person runs campaigns here.
 */
export const OWNER_ALERT_MARK = "🔔";

export async function alertOwnerIfFlagged({
  campaignName,
  fromName,
  text,
}: {
  campaignName: string;
  fromName: string | null | undefined;
  text: string | null | undefined;
}) {
  if (!campaignName.includes(OWNER_ALERT_MARK)) return;
  const to =
    process.env.OWNER_ALERT_EMAIL ??
    process.env.ALLOWED_EMAILS?.split(",")[0]?.trim();
  const apiKey = process.env.RESEND_API_KEY;
  if (!to || !apiKey) return;

  const who = fromName ? `@${fromName}` : "מישהו";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "OpenReply <onboarding@resend.dev>",
        to: [to],
        subject: `${OWNER_ALERT_MARK} ${who} צריך תשובה ממך`,
        text: `${who} כתב באינסטגרם:\n\n${text ?? ""}\n\nהבוט ענה לו שתחזור אליו. כדאי לענות לו בהודעות.`,
      }),
    });
    if (!response.ok)
      console.error("[Owner alert] Resend refused:", response.status, await response.text());
  } catch (error) {
    console.error("[Owner alert] Failed to send:", error);
  }
}
