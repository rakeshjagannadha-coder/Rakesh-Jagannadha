import { motion } from "motion/react";
import { Mail, Instagram, Linkedin, Twitter, Facebook, ArrowUp } from "lucide-react";
import { trackEvent } from "../utils/analytics";

interface ContactSectionProps {
  onScrollToTop: () => void;
}

export default function ContactSection({ onScrollToTop }: ContactSectionProps) {
  const socials = [
    { name: "Instagram", url: "https://www.instagram.com/rakesh_jagannadha/", icon: Instagram },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/rakesh-jagannadha/", icon: Linkedin },
    { name: "X / Twitter", url: "https://x.com/RakeshJagganad", icon: Twitter },
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=100004336117764", icon: Facebook },
    { name: "Email", url: "mailto:rakeshjagganadh@gmail.com", icon: Mail },
  ];

  return (
    <footer
      id="contact-chapter"
      className="relative py-10 sm:py-20 md:py-28 px-4 sm:px-8 md:px-12 bg-[#FAF8F5] border-t border-black/[0.06] scroll-mt-14 md:scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto w-full lg:pl-10 space-y-7 sm:space-y-12 md:space-y-16">
        {/* Main Editorial Closing */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 md:space-y-5 max-w-3xl"
        >
          <p className="text-xs font-mono tracking-widest text-[#595959] uppercase">
            12 · The Endnote
          </p>
          <h2 className="font-serif text-[28px] sm:text-5xl md:text-6xl text-[#171717] font-normal leading-[1.12] tracking-tight">
            If you're into <span className="italic text-[#1E40AF]">ideas</span>,{" "}
            <span className="italic">curiosity</span>, good conversations, movies,{" "}
            <span className="italic">startups</span>, and building things...
          </h2>
          <p className="font-serif italic text-xl sm:text-4xl text-[#525252]">
            We'll probably get along.
          </p>

          <div className="pt-1.5 md:pt-3">
            <a
              href="mailto:rakeshjagganadh@gmail.com"
              onClick={() => trackEvent("contact_click", { channel: "email_cta" })}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[48px] py-2.5 sm:py-3 px-4 sm:px-6 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] transition-colors rounded-full font-sans text-[11px] sm:text-sm tracking-wider uppercase font-medium whitespace-nowrap"
            >
              <span>Coffee, ideas, or random thoughts?</span>
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Signature & Footer */}
        <div className="pt-6 md:pt-8 border-t border-black/[0.08] flex flex-col md:flex-row justify-between items-start md:items-end gap-5 md:gap-8">
          <div className="space-y-3 md:space-y-4 w-full md:w-auto">
            <div className="space-y-0.5 md:space-y-1">
              <p className="font-serif italic text-2xl sm:text-4xl md:text-5xl text-[#171717] leading-none tracking-tight">
                Rakesh Jagannadha
              </p>
              <p className="font-serif italic text-sm text-[#595959]">
                Lots of love.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-4 sm:gap-x-5 gap-y-0 sm:gap-y-1 text-sm font-sans">
              {socials.map((link) => {
                const Icon = link.icon;
                const isExternal = link.url.startsWith("http");
                return (
                  <a
                    id={`social-${link.name.toLowerCase().replace(/[^a-z]/g, "-")}`}
                    key={link.name}
                    href={link.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    onClick={() =>
                      trackEvent("contact_click", {
                        channel: link.name.toLowerCase(),
                        url: link.url,
                      })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[#525252] hover:text-[#1E40AF] transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex flex-row sm:flex-col items-center sm:items-start md:items-end justify-between w-full md:w-auto gap-3">
            <button
              type="button"
              onClick={onScrollToTop}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 sm:px-5 py-2 border border-black/[0.12] bg-white rounded-full hover:bg-[#171717] hover:text-[#FAF8F5] hover:border-[#171717] transition-colors text-[#171717] font-sans text-xs uppercase tracking-wider font-medium cursor-pointer shrink-0"
            >
              <span>Back to cover</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <p className="text-[11px] sm:text-xs font-mono text-[#595959] text-right sm:text-left">
              Rakesh Jagannadha · Visakhapatnam, India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
