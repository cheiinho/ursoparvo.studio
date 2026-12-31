"use client";

import { useRef, useState } from "react";
import type { Dict } from "@/content/dict/types";

type CopyEmailProps = {
  email: string;
  /** The same address, with the subject written, for whoever has an email app. */
  href: string;
  labels: Pick<Dict["home"]["contact"], "copy" | "copied" | "selected">;
};

/** The address in full and a button that copies it: neither needs an email app. */
export default function CopyEmail({ email, href, labels }: CopyEmailProps) {
  const address = useRef<HTMLAnchorElement>(null);
  const [state, setState] = useState<"copied" | "selected" | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setState("selected");
    }
  };

  return (
    <div className="copy-email">
      <a ref={address} href={href} className="copy-email__address type-h2">
        {email}
      </a>
      <button type="button" className="home-cta" onClick={copy}>
        {labels.copy}
      </button>
      <p role="status" className="type-corpo">
        {state ? labels[state] : ""}
      </p>
    </div>
  );
}
