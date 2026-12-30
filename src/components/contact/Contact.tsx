import Image from "next/image";
import Headline from "@/components/Headline";
import { getDict } from "@/content/dict";
import { contactHref, SITE } from "@/content/site";
import { CONTACT_ID, type Lang } from "@/lib/i18n";
import CopyEmail from "./CopyEmail";
import "./contact.css";

/** The yellow end of the home page and of each case: one sentence, the address and the bear asleep. */
export default function Contact({ lang }: { lang: Lang }) {
  const { home, header } = getDict(lang);
  const c = home.contact;
  return (
    <section id={CONTACT_ID} className="contact on-yellow" aria-labelledby="contact-title">
      <div className="site-container site-container--full contact__inner">
        <Image src="/hero/dormir.webp" alt={c.sleepingAlt} width={1200} height={535} unoptimized />
        <div>
          <Headline id="contact-title" subject={c.subject} detail={c.detail} />
          <CopyEmail email={SITE.email} href={contactHref(header.contactSubject)} labels={c} />
        </div>
      </div>
    </section>
  );
}
