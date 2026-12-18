import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/contact/submit")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as Record<string, unknown>;
          const name = typeof body["name"] === "string" ? body["name"].trim() : "";
          const email = typeof body["email"] === "string" ? body["email"].trim() : "";
          const subject = typeof body["subject"] === "string" ? body["subject"].trim() : "";
          const message = typeof body["message"] === "string" ? body["message"].trim() : "";

          if (!name || name.length > 120 || !email || email.length > 254 || !/^\S+@\S+\.\S+$/.test(email) || !subject || subject.length > 120 || message.length < 5 || message.length > 5000) {
            return Response.json({ ok: false, error: "Please check your details and keep your message under 5,000 characters." }, { status: 400 });
          }

          const apiKey = process.env["RESEND_API_KEY"];
          const recipient = process.env["CONTACT_TO_EMAIL"];
          const sender = process.env["CONTACT_FROM_EMAIL"];
          if (!apiKey || !recipient || !sender) {
            console.error("Contact email delivery is not configured");
            return Response.json({ ok: false, error: "Email delivery is not available right now. Please try again later." }, { status: 503 });
          }

          const emailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: sender,
              to: [recipient],
              reply_to: email,
              subject: `Contact enquiry: ${subject}`,
              text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
            }),
          });

          if (!emailResponse.ok) {
            console.error("Contact email provider rejected the message", emailResponse.status);
            return Response.json({ ok: false, error: "Unable to send your message. Please try again later." }, { status: 502 });
          }
          return Response.json({ ok: true });
        } catch (error) {
          console.error("Contact submission failed", error);
          return Response.json({ ok: false, error: "Unable to send your message. Please try again later." }, { status: 500 });
        }
      },
    },
  },
});