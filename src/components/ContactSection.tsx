import { motion } from "motion/react";
import { Mail, Instagram, Linkedin, Twitter, Facebook, Heart, ArrowUp } from "lucide-react";
import { trackEvent } from "../utils/analytics";

interface ContactSectionProps {
  onScrollToTop: () => void;
}

export default function ContactSection({ onScrollToTop }: ContactSectionProps) {
  const socials = [
    { name: "Instagram", url: "https://www.instagram.com/rakesh_jagannadha/", icon: Instagram },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/rakesh-jagannadha/", icon: Linkedin },
    { name: "Twitter", url: "https://x.com/RakeshJagganad", icon: Twitter },
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=100004336117764", icon: Facebook },
    { name: "Email", url: "mailto:rakeshjagganadh@gmail.com", icon: Mail }
  ];

  return (
    <section
      id="contact-chapter"
      className="relative min-h-0 md:min-h-screen py-10 sm:py-16 md:py-24 px-6 md:px-12 bg-[#FAF8F5] flex flex-col justify-between"
    >
      {/* Spacer to align content */}
      <div className="h-1 md:h-10"></div>

      {/* Massive Editorial Typo Display */}
      <div className="max-w-4xl lg:pl-16 mx-auto w-full my-auto space-y-6 md:space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 md:space-y-6"
        >
          <p className="text-xs font-sans tracking-[0.3em] text-[#737373] uppercase font-medium">The Endnote</p>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-7xl text-[#171717] font-light leading-[1.15] tracking-tight max-w-3xl">
            If you're into <span className="italic font-normal text-[#1E40AF]">ideas</span>,{" "}
            <span className="italic">curiosity</span>, good conversations, movies,{" "}
            <span className="italic">startups</span>, and building things...
          </h2>
          <h3 className="font-serif italic text-2xl sm:text-4xl md:text-5xl text-[#525252]">
            We'll probably get along.
          </h3>
        </motion.div>

        {/* Real Interactive callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="pt-1 md:pt-4"
        >
          <a
            href="mailto:rakeshjagganadh@gmail.com"
            onClick={() => trackEvent("contact_click", { channel: "email_cta" })}
            className="inline-flex items-center gap-2.5 py-3 px-5 sm:py-3.5 sm:px-7 bg-[#171717] hover:bg-[#1E40AF] text-[#FAF8F5] hover:text-white transition-all duration-250 rounded-full font-sans text-xs md:text-sm tracking-wider sm:tracking-widest uppercase cursor-pointer shadow-xs hover:shadow-sm"
          >
            <span>Coffee, ideas, or random thoughts?</span>
            <Mail className="w-4 h-4 ml-1" />
          </a>
        </motion.div>
      </div>

      {/* Physical Signature & Footer */}
      <div className="max-w-6xl lg:pl-16 mx-auto w-full pt-6 md:pt-10 border-t border-black/[0.06] mt-8 md:mt-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-12">
        <div className="space-y-3.5 w-full md:w-auto">
          {/* Elegant handwriting brand signature */}
          <div className="space-y-1">
            <p className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-[#171717] font-normal leading-none tracking-tight select-none">
              Rakesh Jagannadha
            </p>
            <p className="font-serif italic text-xs md:text-sm text-[#737373] pl-1">
              Lots of love.
            </p>
          </div>

          {/* Social Links List */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs font-sans font-medium">
            {socials.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  id={`social-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact_click", {
                      channel: link.name.toLowerCase(),
                      url: link.url,
                    })
                  }
                  className="text-[#737373] hover:text-[#1E40AF] flex items-center gap-1.5 transition-colors duration-200 border-b border-transparent hover:border-[#1E40AF]/40 pb-0.5"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll back trigger and copy credit */}
        <div className="flex flex-col items-start md:items-end gap-3 text-xs font-sans text-[#737373]">
          <button
            onClick={onScrollToTop}
            className="flex items-center gap-2 py-1.5 px-4 border border-black/[0.08] bg-white rounded-full hover:bg-[#171717] hover:text-[#FAF8F5] hover:border-[#171717] transition-all duration-200 text-[#171717] font-sans text-xs cursor-pointer shadow-2xs"
          >
            <span>Back to cover</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-1.5 select-none text-[11px] font-mono text-[#737373]">
            <span>Rakesh's Notebook</span>
            <span>•</span>
            <span>Est. 2026</span>
            <span>•</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500/20" />
            <span>Editorial Canvas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

