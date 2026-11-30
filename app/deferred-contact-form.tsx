"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ContactForm = dynamic(() => import("./contact-form"), {
  loading: () => <ContactFormSkeleton />,
  ssr: false,
});

/** Mirrors the real phone's metrics so nothing shifts when it hydrates. */
function ContactFormSkeleton() {
  return (
    <div aria-hidden="true" className="handset">
      <div className="handset__screen">
        <div className="chat__status" />
        <div className="chat__head">
          <span className="skeleton h-10 w-10 rounded-full" />
          <span className="grid gap-2">
            <span className="skeleton h-3.5 w-32" />
            <span className="skeleton h-3 w-44" />
          </span>
        </div>
        <div className="chat__log">
          <span className="skeleton h-12 w-4/5 rounded-2xl" />
          <span className="skeleton h-16 w-11/12 rounded-2xl" />
        </div>
        <div className="chat__form">
          <span className="skeleton h-11 w-full" />
          <span className="skeleton h-24 w-full" />
          <span className="skeleton h-11 w-full" />
        </div>
      </div>
    </div>
  );
}

export default function DeferredContactForm() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (load) return;
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [load]);

  return (
    <div ref={wrapperRef} className="handset-at">
      {load ? <ContactForm /> : <ContactFormSkeleton />}
    </div>
  );
}
