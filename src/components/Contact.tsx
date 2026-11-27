import { TbMail } from "react-icons/tb";
import { contact, profile } from "@/data/portfolio";
import Button from "./Button";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading id="contact" />
        <div className="mx-auto max-w-xl text-center">
          <p className="text-3xl font-bold tracking-tight text-forest-text sm:text-4xl">{contact.heading}</p>
          <p className="mt-4 text-[17px] text-forest-muted">{contact.line}</p>
          {profile.links.email && (
            <Button href={`mailto:${profile.links.email}`} className="mt-8 px-7 py-3">
              <TbMail aria-hidden className="h-5 w-5" />
              {contact.cta}
            </Button>
          )}
          <div className="mt-8">
            <SocialLinks variant="pills" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
