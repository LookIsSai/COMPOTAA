module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body;
  if (
    !body ||
    typeof body !== "object" ||
    typeof body.success !== "boolean" ||
    typeof body.password !== "string"
  ) {
    return res.status(400).json({ error: "Invalid request" });
  }

  const { RESEND_API_KEY, ATTEMPT_EMAIL_FROM, ATTEMPT_EMAIL_TO } = process.env;
  if (!RESEND_API_KEY || !ATTEMPT_EMAIL_FROM || !ATTEMPT_EMAIL_TO) {
    console.error("Email notification environment variables are not configured.");
    return res.status(500).json({ error: "Email notifications are not configured." });
  }

  const outcome = body.success ? "correcto" : "incorrecto";
  const attemptedPassword = body.password.length ? body.password : "(vacío)";
  const occurredAt = new Date().toISOString();
  let emailResponse;

  try {
    emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: ATTEMPT_EMAIL_FROM,
        to: [ATTEMPT_EMAIL_TO],
        subject: `Intento de acceso ${outcome} en COMPOTA`,
        text: `Intento ${outcome}.\nContraseña que intentó: ${attemptedPassword}\nFecha y hora (UTC): ${occurredAt}`
      })
    });
  } catch (error) {
    console.error("Email notification request failed.", error);
    return res.status(502).json({ error: "Could not send email notification." });
  }

  if (!emailResponse.ok) {
    console.error(`Email provider responded with status ${emailResponse.status}.`);
    return res.status(502).json({ error: "Could not send email notification." });
  }

  return res.status(204).end();
};
