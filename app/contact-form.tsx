"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, m } from "framer-motion";
import { quickReplies } from "@/app/lib/data";
import { clearDraft, discover, draftStore, showBanner, type Draft } from "@/app/lib/game";
import LocalTime from "@/app/components/ui/local-time";
import { LogoMark } from "@/app/components/ui/glyphs";
import { BatteryIcon, SendIcon, SignalIcon } from "@/app/components/ui/game-icons";

type SubmitState = "idle" | "sending" | "sent" | "error";

const ease = [0.16, 1, 0.3, 1] as const;
const MESSAGE_MIN = 10;

const bubble = {
  initial: { opacity: 0, y: 10, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.4, ease },
};

const noDraft = (): Draft | null => null;

/**
 * The contact form as a text thread on a phone: two messages from Jimuel,
 * quick replies to start from, then the visitor's reply composed at the
 * bottom. A message started elsewhere on the page (a contract, the heist
 * board) lands here already half written. Sending posts to the real
 * /api/contact route; the sent text lands in the thread with a receipt, an
 * answer comes back, and the mission is passed.
 */
export default function ContactForm() {
  const [clientEmail, setClientEmail] = useState("");
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [topic, setTopic] = useState("");
  const [template, setTemplate] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [sent, setSent] = useState<{ name: string; body: string } | null>(null);
  const [applied, setApplied] = useState<number | null>(null);
  const [focusAt, setFocusAt] = useState<{ n: number; delay: number } | null>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  // A message started elsewhere: take it up once, the moment it arrives.
  const draft = useSyncExternalStore(draftStore.subscribe, draftStore.get, noDraft);
  if (draft && draft.id !== applied) {
    setApplied(draft.id);
    setTopic(draft.topic);
    setBody(draft.body);
    setTemplate(draft.body);
    setSent(null);
    setStatus("idle");
    // The page is still scrolling down to the phone; wait for it to land.
    setFocusAt({ n: draft.id, delay: 1100 });
  }

  // With a mouse and keyboard, put the caret where typing should start:
  // the first empty field, else the end of the message. Phones skip this,
  // so the keyboard never jumps up on its own.
  useEffect(() => {
    if (!focusAt || !window.matchMedia("(pointer: fine)").matches) return;
    const id = window.setTimeout(() => {
      const target = !nameRef.current?.value
        ? nameRef.current
        : !emailRef.current?.value
          ? emailRef.current
          : messageRef.current;
      if (!target) return;
      target.focus({ preventScroll: true });
      if (target === messageRef.current) target.setSelectionRange(target.value.length, target.value.length);
    }, focusAt.delay);
    return () => window.clearTimeout(id);
  }, [focusAt]);

  const characterCount = body.trim().length;
  const enough = characterCount >= MESSAGE_MIN && body !== template;

  /** A quick reply starts the message, unless the visitor already wrote one. */
  function pick(reply: (typeof quickReplies)[number]) {
    setTopic(reply.topic);
    if (!body.trim() || body === template) {
      setBody(reply.body);
      setTemplate(reply.body);
    }
    setFocusAt((f) => ({ n: (f?.n ?? 0) + 1, delay: 0 }));
  }

  async function handleSubmit(event: { preventDefault(): void }) {
    event.preventDefault();
    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body, email: clientEmail, name, topic }),
      });

      const data = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(data.message ?? "Message could not be sent.");

      setSent({ name: name.trim().split(/\s+/)[0] ?? "", body: body.trim() });
      setStatus("sent");
      setClientEmail("");
      setName("");
      setBody("");
      setTopic("");
      setTemplate("");
      clearDraft();
      discover("message-sent", 50000, false);
      showBanner("Mission passed", "Message delivered / Respect +");
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "Message could not be sent right now.");
    }
  }

  return (
    <div className="handset">
      <div className="handset__screen">
        <div className="chat__status" aria-hidden="true">
          <LocalTime prefix="" zone={false} />
          <span className="handset__island" />
          <span className="chat__icons">
            <SignalIcon />
            <BatteryIcon />
          </span>
        </div>

        <header className="chat__head">
          <LogoMark className="chat__avatar" />
          <div className="min-w-0">
            <p className="chat__name">Jimuel Rodado</p>
            <p className="chat__presence">
              <span aria-hidden="true" className="chat__online" />
              Online / replies within 24 hours
            </p>
          </div>
        </header>

        <div className="chat__log" data-lenis-prevent>
          <p className="chat__day">Today</p>
          <p className="bubble bubble--in">Hey! Got a role, a project, or an old system that needs saving?</p>
          <p className="bubble bubble--in">Tell me about it. I read every message myself and answer with a clear next step.</p>

          <AnimatePresence>
            {sent && (
              <m.p key="out" className="bubble bubble--out" {...bubble}>
                {sent.body}
              </m.p>
            )}
            {sent && (
              <m.p key="receipt" className="chat__receipt" {...bubble} transition={{ ...bubble.transition, delay: 0.3 }}>
                Delivered
              </m.p>
            )}
            {sent && (
              <m.p key="reply" className="bubble bubble--in" role="status" {...bubble} transition={{ ...bubble.transition, delay: 1 }}>
                Got it{sent.name ? `, ${sent.name}` : ""}! Your message is in my inbox. Expect a reply within 24 hours.
              </m.p>
            )}
          </AnimatePresence>
        </div>

        {status === "sent" ? (
          <div className="chat__done">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => {
                setStatus("idle");
                setSent(null);
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="chat__form">
            <div className="chat__quick" role="group" aria-label="Quick replies" data-lenis-prevent>
              {quickReplies.map((reply) => (
                <button
                  key={reply.topic}
                  type="button"
                  className="chat__chip"
                  aria-pressed={topic === reply.topic}
                  onClick={() => pick(reply)}
                >
                  {reply.label}
                </button>
              ))}
            </div>

            <div className="chat__row">
              <label className="chat__field">
                <span className="chat__k">Name</span>
                <input
                  ref={nameRef}
                  className="chat__in"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Maria Santos"
                  required
                  minLength={3}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="chat__field">
                <span className="chat__k">Email</span>
                <input
                  ref={emailRef}
                  className="chat__in"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="maria@company.com"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                />
              </label>
            </div>

            <label className="chat__field chat__field--msg">
              <span className="chat__k">
                Message
                {topic && <span className="chat__re">Re: {topic}</span>}
              </span>
              <textarea
                ref={messageRef}
                className="chat__in"
                name="message"
                placeholder="Tell me about the project, role, or opportunity you have in mind."
                required
                minLength={MESSAGE_MIN}
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
              {applied !== null && <span key={applied} aria-hidden="true" className="chat__flash" />}
            </label>

            <div className="chat__send-row">
              {/* The minimum-length hint doubles as the character counter;
                  a started message counts once the visitor adds to it. */}
              <p className="chat__count" data-ok={enough}>
                <span aria-hidden="true" className="chat__meter">
                  <span style={{ transform: `scaleX(${enough ? 1 : Math.min(characterCount / MESSAGE_MIN, 0.9)})` }} />
                </span>
                {body === template && template ? "Add your details" : `${characterCount} chars`}
                {body === template && template ? "" : enough ? " / ready" : ` / min ${MESSAGE_MIN}`}
              </p>
              <button type="submit" disabled={status === "sending"} className="chat__send">
                {status === "sending" ? (
                  <>
                    <span aria-hidden="true" className="spinner" />
                    Sending
                  </>
                ) : (
                  <>
                    Send
                    <SendIcon className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {status === "error" && statusMessage && (
                <m.p
                  role="alert"
                  className="chat__error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <b>Not delivered.</b> {statusMessage}
                </m.p>
              )}
            </AnimatePresence>
          </form>
        )}
      </div>
    </div>
  );
}
