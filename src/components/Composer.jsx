import Arrow from "./Arrow";
import { personal } from "../data";
import { useState } from "react";

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export default function Composer() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    if (!accessKey) {
      setStatus(
        import.meta.env.DEV
          ? "Sending is unavailable in this local preview. Your message is still here."
          : "Sending is temporarily unavailable. Please try again later.",
      );
      return;
    }
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (values.botcheck) return;
    if (!values.name.trim() || !values.subject.trim() || !values.message.trim()) {
      setStatus("Please fill in your name, subject and message.");
      return;
    }
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          replyto: values.email.trim(),
          botcheck: "",
          access_key: accessKey,
          from_name: "Rafsun Portfolio Contact Form",
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).success) throw new Error("Delivery failed");
      form.reset();
      setStatus("Thanks, your message was sent.");
    } catch {
      setStatus("Couldn’t send your message. Please try again. Your message is still here.");
    } finally {
      setSending(false);
    }
  }
  return (
    <form
      id="rt-letter"
      hidden
      aria-busy={sending}
      onSubmit={submit}
      onChange={() => setStatus("")}
    >
      <div className="mail-head">
        <strong>New message</strong>
        <button className="close-form" type="button" aria-label="Close form">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeLinecap="round"
            strokeWidth="1.65"
            aria-hidden="true"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <div className="to-line">
        <span>To</span> {personal.name}
      </div>
      <input
        required
        name="name"
        readOnly={sending}
        aria-label="Your name"
        placeholder="Your name"
        autoComplete="name"
        maxLength={90}
      />
      <input
        required
        type="email"
        name="email"
        readOnly={sending}
        aria-label="Your email"
        placeholder="Your email"
        autoComplete="email"
        maxLength={254}
      />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <input
        className="subject"
        name="subject"
        readOnly={sending}
        required
        aria-label="Subject"
        maxLength={90}
        placeholder="Subject"
      />
      <textarea
        className="message"
        name="message"
        readOnly={sending}
        required
        maxLength={900}
        rows={5}
        aria-label="Email message"
        placeholder="Hi Rafsun,"
      />
      <div className="mail-end">
        <button className="send-message action" type="submit" disabled={sending}>
          {sending ? (
            "Sending…"
          ) : (
            <>
              Send message <Arrow direction="right" />
            </>
          )}
        </button>
      </div>
      <p role="status" className="mail-status">
        {status}
      </p>
    </form>
  );
}
