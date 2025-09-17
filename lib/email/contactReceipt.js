// lib/email/contactReceipt.js

const CALENDLY_URL =
  "https://calendly.com/devibi/30min?primary_color=1a1a1a";

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export function receiptSubject(name = "") {
  const first = String(name).trim().split(/\s+/)[0] || "there";
  return `Thanks ${first} — we received your message`;
}

export function contactReceiptText({ name = "", message = "" }) {
  const first = String(name).trim().split(/\s+/)[0] || "there";
  return [
    `Hi ${first},`,
    ``,
    `Thanks — we received your message at Devibi and will reply within 1 business day.`,
    ``,
    `Your Message:`,
    message || "-",
    ``,
    `Want to talk sooner? Book a 30-min Backlog Tear-Down: ${CALENDLY_URL}`,
    ``,
    `— Devibi (www.devibi.com)`,
  ].join("\n");
}

export function contactReceiptHtml({ name = "", message = "" }) {
  const first = String(name).trim().split(/\s+/)[0] || "there";
  const year = new Date().getFullYear();

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Thanks — we received your message</title>
</head>
<body style="margin:0;padding:0;background:#f6f7f9;font-family:Inter,Segoe UI,Arial,sans-serif;color:#111;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f7f9;">
    <tr>
      <td align="center" style="padding:24px;">
        <table role="presentation" width="100%" style="max-width:680px;background:#ffffff;border:1px solid #eee;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:#0b0b0b;color:#fff;padding:18px 20px;font-weight:700;">
              Devibi
            </td>
          </tr>

          <tr>
            <td style="padding:24px 24px 0 24px;">
              <h1 style="margin:0 0 8px 0;font-size:20px;line-height:1.3;">Thanks ${esc(first)} — we got your message</h1>
              <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#444;">
                We’ll review it and get back to you within 1 business day. If it’s urgent, you can grab a 1:1 meeting slot now.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:0 24px 8px 24px;">
              <div style="font-size:12px;color:#666;margin-bottom:6px;">You wrote:</div>
              <div style="
                border:1px solid #eee;border-radius:10px;padding:14px;background:#fafafa;
                font-size:14px;line-height:1.6;color:#111;
                white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;">
                ${esc(message || "-")}
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 24px 24px 24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="left">
                    <a href="${CALENDLY_URL}"
                       style="display:inline-block;background:#111;color:#fff;text-decoration:none;
                              padding:10px 16px;border-radius:999px;font-weight:600;font-size:12px;">
                      Book a 30-min Backlog Tear-Down
                    </a>
                  </td>
                  <td align="right" style="font-size:12px;color:#777;">
                    © ${year} Devibi · <a href="https://www.devibi.com" style="color:#d96d35;text-decoration:none;">www.devibi.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
