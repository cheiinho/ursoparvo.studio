import { Column, Grid } from "@/components/carbon";
import ContactForm from "@/components/ContactForm";
import type { Dict } from "@/content/dict/types";

type ProjectInquiryProps = {
  dict: Dict;
  email: string;
};

export default function ProjectInquiry({ dict, email }: ProjectInquiryProps) {
  return (
    <Grid as="section" aria-labelledby="projecto-h">
      <Column sm={4} md={{ span: 6, offset: 1 }} lg={{ span: 8, offset: 4 }} className="prose-page">
      <h1 id="projecto-h" className="type-display">
        {dict.contact.title}
      </h1>
      <p className="type-lede">
        {dict.contact.intro}
      </p>
      <ContactForm dict={dict.contact} email={email} />
      </Column>
    </Grid>
  );
}
