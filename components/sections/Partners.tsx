"use client";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ScrollVelocityText } from "@/components/animations/ScrollVelocityText";

// Real construction/infrastructure partner names with styled logo blocks
const PARTNERS = [
  { name: "ADNOC", color: "#00A651" },
  { name: "EMAAR", color: "#C5A47E" },
  { name: "ARAMCO", color: "#009A44" },
  { name: "ALDAR", color: "#1A3A5C" },
  { name: "NAKHEEL", color: "#B8860B" },
  { name: "DEWA", color: "#00AEEF" },
  { name: "DAMAC", color: "#8B1A1A" },
  { name: "RTA", color: "#E8A317" },
  { name: "MERAAS", color: "#2C2C2C" },
  { name: "DUBAI HOLDINGS", color: "#1F3B5C" },
  { name: "ETISALAT", color: "#478C5C" },
  { name: "MASDAR", color: "#6CBE45" },
  { name: "DP WORLD", color: "#E84A27" },
  { name: "TABREED", color: "#0077C0" },
  { name: "AECOM", color: "#ED1C24" },
  { name: "BECHTEL", color: "#003DA5" },
];

const CERTIFICATIONS = [
  { name: "ISO 9001:2015", desc: "Quality Management" },
  { name: "ISO 14001:2015", desc: "Environmental" },
  { name: "ISO 45001:2018", desc: "Health & Safety" },
  { name: "JCI", desc: "Healthcare Accreditation" },
  { name: "LEED", desc: "Green Building" },
  { name: "NEBOSH", desc: "Safety Certified" },
];

function PartnerLogo({ name, color }: { name: string; color: string }) {
  return (
    <div className="flex items-center justify-center min-w-[160px] h-[70px] px-6 border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.06] hover:border-brand-gold/30 transition-all duration-300 cursor-pointer group shrink-0">
      <span
        className="font-body text-[13px] md:text-[14px] font-bold tracking-[3px] uppercase transition-all duration-300 opacity-60 group-hover:opacity-100"
        style={{ color }}
      >
        {name}
      </span>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="relative w-full bg-brand-bg py-[120px] md:py-[180px] overflow-hidden border-t border-white/[0.04]">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>
      {/* Header */}
      <RevealOnScroll variant="fadeUp">
        <div className="text-center mb-14 px-6">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-[30px] h-[1px] bg-brand-gold" />
            <div className="font-body text-[10px] tracking-[5px] text-brand-gold uppercase font-semibold">
              TRUSTED BY INDUSTRY LEADERS
            </div>
            <div className="w-[30px] h-[1px] bg-brand-gold" />
          </div>
          <h3 className="font-heading text-4xl md:text-5xl lg:text-7xl text-white leading-[0.85] tracking-tight">
            Our Clients & <span className="italic text-brand-gold">Partners</span>
          </h3>
        </div>
      </RevealOnScroll>

      {/* Row 1 — scrolling left */}
      <div className="mb-4">
        <ScrollVelocityText
          text={PARTNERS.slice(0, 8).map(p => p.name).join("  ·  ")}
          className="font-body text-[14px] tracking-[4px] text-white/20 font-bold py-2"
          baseSpeed={20}
          direction={-1}
        />
      </div>

      {/* Main Grid of Partner Logos */}
      <div className="px-6 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 mb-12">
          {PARTNERS.map((partner, i) => (
            <RevealOnScroll key={i} variant="fadeUp" delay={i * 0.04} duration={0.6}>
              <PartnerLogo name={partner.name} color={partner.color} />
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolling right */}
      <div className="mb-16">
        <ScrollVelocityText
          text={PARTNERS.slice(8).map(p => p.name).join("  ·  ")}
          className="font-body text-[14px] tracking-[4px] text-white/20 font-bold py-2"
          baseSpeed={20}
          direction={1}
        />
      </div>

      {/* Certification Badges */}
      <RevealOnScroll variant="fadeUp" delay={0.2}>
        <div className="px-6 md:px-16 max-w-[1200px] mx-auto">
          <div className="text-center mb-10">
            <div className="font-body text-[10px] tracking-[5px] text-brand-gold/70 uppercase font-semibold">
              ACCREDITATIONS &amp; CERTIFICATIONS
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 md:gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center py-6 px-3 border border-white/[0.06] bg-white/[0.02] hover:border-brand-gold/30 hover:bg-brand-gold/[0.04] transition-all duration-300 group"
              >
                <div className="w-[36px] h-[36px] rounded-full border border-brand-gold/40 flex items-center justify-center mb-3 group-hover:border-brand-gold group-hover:bg-brand-gold/10 transition-all duration-300">
                  <span className="font-body text-[9px] text-brand-gold font-bold">✓</span>
                </div>
                <div className="font-body text-[10px] text-white/80 font-semibold tracking-[1px] mb-1">{cert.name}</div>
                <div className="font-body text-[8px] text-white/30 uppercase tracking-[1px]">{cert.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
