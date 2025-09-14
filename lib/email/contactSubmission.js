// /lib/email/contactSubmission.js

// ---------- Brand tokens ----------
const BRAND = {
  name: "Devibi",
  primary: "#FF4D30",           // Orangy red used on site
  text: "#121212",
  muted: "#6B7280",
  border: "#EFEFEF",
  bg: "#FAFAFA",
  bar: "#0B0B0B",
};
const SITE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.devibi.com";


// ---------- Small utils ----------
const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Trim to single line for subject/snippets
const oneLine = (s = "") => String(s).replace(/\s+/g, " ").trim();

const truncate = (s = "", n = 90) =>
  s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;

// Preheader (hidden preview) text for inbox list
const previewText = (s = "") =>
  `<div style="display:none!important;opacity:0;color:transparent;height:0;width:0;overflow:hidden;mso-hide:all;">${esc(
    truncate(oneLine(s), 140)
  )}</div>`;

// Preserve user formatting in HTML: line breaks + multi-spaces + tabs.
// Also keep long tokens from forcing horizontal scroll.
const toFormattedHtml = (raw = "") => {
  let safe = esc(raw);
  // line breaks -> <br/>
  safe = safe.replace(/\r\n|\r|\n/g, "<br/>");
  // multiple spaces -> first normal + rest &nbsp;
  safe = safe.replace(/ {2,}/g, (m) => " " + "&nbsp;".repeat(m.length - 1));
  // tabs -> 4 spaces (then handled above)
  safe = safe.replace(/\t/g, "    ");
  return safe;
};

// Format optional values
const fmt = (v, fb = "—") => (v ? esc(v) : fb);

// ---------- Subject line ----------
/**
 * Build a concise, human subject line like:
 * "Devibi — New inquiry: Jane Doe · NimbleSoft — Looking for an MVP sprint…"
 */
export function subjectLine(name, company, message) {
  const who = [oneLine(name || ""), oneLine(company || "")]
    .filter(Boolean)
    .join(" · ");

  const msg = truncate(oneLine(message || ""), 70);

  return `New inquiry${who ? `: ${who}` : ""}${msg ? ` — ${msg}` : ""}`;
}

// ---------- HTML email ----------
/**
 * @param {Object} p
 * @param {string} p.name
 * @param {string} p.email
 * @param {string=} p.phone
 * @param {string=} p.company
 * @param {string} p.message
 * @param {Date|string=} p.submittedAt
 */
export function contactSubmissionHtml({
  name,
  email,
  phone,
  company,
  message,
  submittedAt,
}) {
  const submitted =
    submittedAt instanceof Date
      ? submittedAt
      : submittedAt
      ? new Date(submittedAt)
      : new Date();

  const preheader = `New inquiry from ${oneLine(name || "Website visitor")} — ${truncate(
    oneLine(message || ""),
    120
  )}`;

  const mailto = `mailto:${encodeURIComponent(
    email || ""
  )}?subject=${encodeURIComponent(`Re: ${oneLine(subjectLine(name, company, message))}`)}`;

  return `<!doctype html>
<html>
<head>
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta charset="utf-8">
  <title>${esc(BRAND.name)} — New inquiry</title>
  <style>
    /* Basic resets for email clients */
    body { margin:0; padding:0; background:#ffffff; }
    img { border:0; outline:none; text-decoration:none; }
    table { border-collapse:collapse; }
    /* Prevent huge words from breaking layout */
    .wrap { word-break: break-word; overflow-wrap: break-word; }
  </style>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Inter, Arial, sans-serif; background:#ffffff; color:${BRAND.text};">
  ${previewText(preheader)}
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;border:1px solid ${BRAND.border};border-radius:14px;overflow:hidden;">
          <!-- Top bar -->
          <tr>
            <td style="background:${BRAND.bar}; padding:14px 20px;">
              <div style="font-weight:700;color:#fff;letter-spacing:.2px;">${BRAND.name}</div>
            </td>
          </tr>

          <!-- Heading -->
          <tr>
            <td style="padding:22px 28px 6px;">
              <div style="font-size:22px;font-weight:800;letter-spacing:.2px;" class="wrap">
                New inquiry
              </div>
              <div style="margin-top:6px;font-size:14px;color:${BRAND.muted};">
                Submitted on ${submitted.toLocaleString()}
              </div>
            </td>
          </tr>

          <!-- Details -->
          <tr>
            <td style="padding:8px 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${BRAND.border};margin-top:14px;">
                <tr>
                  <td style="padding:12px 8px 4px 8px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:8px 8px;">
                          <div style="font-size:13px;color:${BRAND.muted};margin-bottom:6px;">Name</div>
                          <div style="font-size:15px;font-weight:600;">${fmt(name, "—")}</div>
                        </td>
                        <td style="padding:8px 8px;">
                          <div style="font-size:13px;color:${BRAND.muted};margin-bottom:6px;">Company</div>
                          <div style="font-size:15px;">${fmt(company, "—")}</div>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 8px;">
                          <div style="font-size:13px;color:${BRAND.muted};margin-bottom:6px;">Email</div>
                          <div style="font-size:15px;"><a href="mailto:${esc(
                            email || ""
                          )}" style="color:${BRAND.text};text-decoration:none;border-bottom:1px dashed ${BRAND.border};">${fmt(
    email,
    "—"
  )}</a></div>
                        </td>
                        <td style="padding:8px 8px;">
                          <div style="font-size:13px;color:${BRAND.muted};margin-bottom:6px;">Phone</div>
                          <div style="font-size:15px;">${fmt(phone, "—")}</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Message -->
                ${
                  message
                    ? `<tr>
                  <td style="padding:8px 8px 20px;">
                    <div style="font-size:13px;color:${BRAND.muted};margin:0 16px 6px;">Message</div>
                    <div class="wrap" style="font-size:15px;line-height:1.6;padding:16px;margin:0 1px;background:${BRAND.bg};border:1px solid ${BRAND.border};border-radius:12px;white-space:normal;word-break:break-word;overflow-wrap:break-word;mso-line-height-rule:exactly;">
                      ${toFormattedHtml(message)}
                    </div>
                  </td>
                </tr>`
                    : ""
                }
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
  <td style="padding:14px 20px;border-top:1px solid #EFEFEF;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
      <tr>
        <!-- Left corner -->
        <td style="text-align:left;font-size:12px;color:#6B7280;line-height:1.6;">
          © ${submitted.getFullYear()} ${BRAND.name} ·
          <a href="${SITE}" style="color:${BRAND.primary};text-decoration:none;">
            ${SITE.replace(/^https?:\/\//, "")}
          </a>
        </td>

        <!-- Right corner -->
        <td style="text-align:right;">
          <a
            href="mailto:${email}?subject=${encodeURIComponent(`Re: ${subjectLine}`)}"
            style="display:inline-block;padding:10px 16px;background:${BRAND.primary};color:#ffffff;
                   font-family:Inter,Segoe UI,Arial,sans-serif;font-size:14px;font-weight:700;
                   text-decoration:none;border-radius:30px;"
          >Reply</a>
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

// ---------- Plain text fallback ----------
export function contactSubmissionText({
  name,
  email,
  phone,
  company,
  message,
  submittedAt,
}) {
  const submitted =
    submittedAt instanceof Date
      ? submittedAt
      : submittedAt
      ? new Date(submittedAt)
      : new Date();

  return [
    `${BRAND.name} — New inquiry`,
    `Submitted: ${submitted.toLocaleString()}`,
    "",
    `Name:    ${name || "-"}`,
    `Company: ${company || "-"}`,
    `Email:   ${email || "-"}`,
    `Phone:   ${phone || "-"}`,
    "",
    "Message:",
    message || "-",
    "",
  ].join("\n");
}
