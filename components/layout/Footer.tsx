import Link from "next/link";
import Image from "next/image";
import { SITE_INFO } from "@/constants/data";

export default function Footer() {
  return (
    <footer className="bg-navy-mid border-t border-navy-card pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative w-10 h-10">
                <Image 
                  src="/logo.png" 
                  alt="ER Groups" 
                  fill 
                  className="object-contain opacity-80 group-hover:opacity-100 transition-opacity" 
                />
              </div>
              <span className="font-heading text-lg font-bold tracking-[0.2em] text-white uppercase group-hover:text-brand-gold transition-colors">
                ER GROUPS
              </span>
            </Link>
            <p className="text-muted-text text-sm leading-relaxed max-w-xs">
              {SITE_INFO.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-navy-card flex items-center justify-center text-offwhite hover:bg-brand-gold hover:text-navy-deep transition-colors font-serif text-sm">
                IN
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-card flex items-center justify-center text-offwhite hover:bg-brand-gold hover:text-navy-deep transition-colors font-serif text-sm">
                TW
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-card flex items-center justify-center text-offwhite hover:bg-brand-gold hover:text-navy-deep transition-colors font-serif text-sm">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-card flex items-center justify-center text-offwhite hover:bg-brand-gold hover:text-navy-deep transition-colors font-serif text-sm">
                IG
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl text-brand-gold">Quick Links</h4>
            <ul className="space-y-3">
              {SITE_INFO.navLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-text hover:text-brand-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Divisions Col */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl text-brand-gold">Our Businesses</h4>
            <ul className="space-y-3">
              {SITE_INFO.divisions.map((div) => (
                <li key={div.id}>
                  <Link href={`/business-divisions#${div.id}`} className="text-muted-text hover:text-brand-gold transition-colors text-sm">
                    {div.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl text-brand-gold">Get In Touch</h4>
            <div className="space-y-3 text-sm text-muted-text">
              <p>For enquiries, please contact us on the coordinates below:</p>
              <p className="text-offwhite font-medium">{SITE_INFO.contact.phone}</p>
              <p className="text-offwhite font-medium">{SITE_INFO.contact.email}</p>
              <p>{SITE_INFO.contact.address}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-navy-card pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-text">
          <p>{SITE_INFO.contact.copyright}</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Use</Link>
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/cookies" className="hover:text-gold transition-colors">Cookies Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
