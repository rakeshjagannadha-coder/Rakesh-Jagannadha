import { motion } from "motion/react";
import { Mail, Instagram, Linkedin, Twitter, Facebook, Heart, ArrowUp } from "lucide-react";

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
      className="relative min-h-[85vh] md:min-h-screen py-12 md:py-24 px-6 md:px-12 bg-[#F7F5F2] flex flex-col justify-between"
    >
      {/* Editorial side frame margin */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-[#171717]/5 pointer-events-none"></div>

      {/* Spacer to align content */}
      <div className="h-6 md:h-12"></div>

      {/* Massive Editorial Typo Display */}
      <div className="max-w-4xl lg:pl-16 mx-auto w-full my-auto space-y-8 md:space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 md:space-y-6"
        >
          <p className="text-xs font-sans tracking-[0.3em] text-[#666666] uppercase font-medium">The Endnote</p>
          <h2 className="font-serif text-3xl md:text-7xl text-[#171717] font-light leading-tight tracking-tight max-w-3xl">
            If you're into <span className="italic font-normal text-[#1E40AF]">ideas</span>,{" "}
            <span className="italic">curiosity</span>, good conversations, movies,{" "}
            <span className="italic">startups</span>, and building things...
          </h2>
          <h3 className="font-serif italic text-3xl md:text-6xl text-[#171717]/80">
            We'll probably get along.
          </h3>
        </motion.div>

        {/* Real Interactive callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="pt-2 md:pt-6"
        >
          <a
            href="mailto:rakeshjagganadh@gmail.com"
            className="inline-flex items-center gap-3 py-3 px-6 bg-[#171717] hover:bg-[#1E40AF ] text-[#F7F5F2] hover:text-white transition-all duration-300 rounded-sm font-sans text-xs md:text-sm tracking-widest uppercase cursor-pointer shadow-sm"
          >
            <span>Coffee, ideas, or random thoughts?</span>
            <Mail className="w-4 h-4 ml-1" />
          </a>
        </motion.div>
      </div>

      {/* Physical Signature & Footer */}
      <div className="max-w-6xl lg:pl-16 mx-auto w-full pt-10 border-t border-neutral-200/80 mt-10 md:mt-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-12">
        <div className="space-y-4 w-full md:w-auto">
          {/* Elegant huge handwriting brand signature */}
          <div className="space-y-1">
            <h1 className="font-serif italic text-3xl md:text-6xl text-[#171717] font-normal leading-none tracking-tight select-none">
              Rakesh Jagannadha
            </h1>
            <p className="font-serif italic text-xs md:text-sm text-[#666666]/80 pl-1">
              Lots of love.
            </p>
          </div>

          {/* Social Links List */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-[11px] md:text-xs font-sans font-medium">
            {socials.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  id={`social-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#666666] hover:text-[#1E40AF] flex items-center gap-1.5 transition-colors duration-300 border-b border-transparent hover:border-[#1E40AF]/35 pb-0.5"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll back trigger and copy credit */}
        <div className="flex flex-col items-start md:items-end gap-4 text-xs font-sans text-[#666666]/60">
          <button
            onClick={onScrollToTop}
            className="flex items-center gap-2 py-1 px-3 border border-neutral-300 rounded-full hover:bg-[#171717] hover:text-[#F7F5F2] hover:border-[#171717] transition-all duration-300 text-neutral-700 font-sans cursor-pointer"
          >
            <span>Back to cover</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-1.5 select-none">
            <span>Rakesh's Notebook</span>
            <span>•</span>
            <span>Est. 2026</span>
            <span>•</span>
            <Heart className="w-3 h-3 text-red-400 fill-red-400/30" />
            <span>Refined Canvas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
