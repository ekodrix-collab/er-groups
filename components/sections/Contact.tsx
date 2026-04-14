"use client";
import { OFFICES } from "@/lib/data";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

export default function Contact() {
  return (
    <section id="contact" className="relative w-full bg-brand-bg py-20 md:py-[160px] lg:py-[220px] px-4 md:px-16 text-white overflow-hidden">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 md:gap-20 relative z-10">
        {/* LEFT */}
        <div className="flex flex-col pr-0 lg:pr-10">
          <TextReveal as="h2" className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-white leading-[0.85] tracking-tight mb-6 md:mb-8" mode="lines" duration={1.2} stagger={0.1}>
            Let&apos;s Build <br /> <span className="text-brand-gold italic">Together</span>
          </TextReveal>
          <RevealOnScroll variant="blurUp" delay={0.3}>
            <p className="font-body text-base text-white/40 mb-16 font-medium uppercase tracking-[3px] text-[11px]">Reach out to discuss your next landmark project.</p>
          </RevealOnScroll>

          <StaggerReveal stagger={0.1} variant="fadeUp" className="flex flex-col w-full mb-16">
            {[
              { icon: <MapPin size={18} />, label: "Location", value: <>ER Groups Tower, Floor 18-22,<br />Sheikh Zayed Road, Dubai UAE</> },
              { icon: <Phone size={18} />, label: "Phone", value: "+971 4 438 9580" },
              { icon: <Mail size={18} />, label: "Email", value: "info@ergroups.com" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-5 py-8 border-b border-white/5 last:border-0 group hover:bg-white/[0.02] transition-colors duration-500">
                <div className="w-[44px] h-[44px] border border-white/10 flex items-center justify-center text-brand-gold shrink-0 group-hover:border-brand-gold group-hover:bg-brand-gold/10 transition-all">{item.icon}</div>
                <div className="flex flex-col pt-1">
                  <span className="font-body text-[9px] tracking-[3px] text-brand-gold uppercase mb-2 font-black">{item.label}</span>
                  <span className="font-body text-[15px] text-white/90 leading-[1.6] font-medium">{item.value}</span>
                </div>
              </div>
            ))}
          </StaggerReveal>
        </div>

        {/* RIGHT - Form */}
        <RevealOnScroll variant="clipRight" duration={1.2}>
          <div className="glass-card rounded-2xl p-8 md:p-14 h-max border border-white/10 relative overflow-hidden group">
            {/* Architectural grid inside card too for depth */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-architect-grid" />
            
            <form className="relative z-10 flex flex-col gap-10" onSubmit={(e) => e.preventDefault()}>
              {[
                { label: "Full Name", type: "text" },
                { label: "Company Name", type: "text" },
                { label: "Email Address", type: "email" },
              ].map((field, i) => (
                <div key={i} className="flex flex-col">
                  <label className="font-body text-[9px] tracking-[4px] text-brand-gold uppercase mb-3 font-black">{field.label}</label>
                  <input type={field.type} autoComplete="off" className="w-full bg-transparent border-b border-white/10 px-0 py-4 font-body text-[15px] text-white outline-none focus:border-brand-gold transition-colors placeholder:text-white/10" placeholder={`Enter your ${field.label.toLowerCase()}...`} />
                </div>
              ))}
              <div className="flex flex-col">
                <label className="font-body text-[9px] tracking-[4px] text-brand-gold uppercase mb-3 font-black">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/10 px-0 py-4 font-body text-[15px] text-white outline-none focus:border-brand-gold transition-colors resize-none placeholder:text-white/10" placeholder="Tell us about your project or inquiry..." />
              </div>
              
              <MagneticButton strength={0.2} className="w-full">
                <button type="submit" className="group relative w-full bg-brand-gold text-brand-bg font-body text-[12px] tracking-[4px] uppercase py-[20px] rounded-full overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-95 shadow-[0_20px_50px_rgba(197,164,126,0.2)]">
                  <span className="relative z-10 font-black">Secure Transmission →</span>
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </MagneticButton>
            </form>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
