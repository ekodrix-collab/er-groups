"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_INFO } from "@/constants/data";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Contact Us" 
        subtitle="Get in touch with ER Groups's global headquarters or our regional offices."
      />
      
      <section className="py-24 bg-navy-deep flex-grow">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-serif font-bold text-gold mb-8">Corporate Headquarters</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy-card flex items-center justify-center shrink-0">
                    <MapPin className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-offwhite font-medium mb-1">Address</h3>
                    <p className="text-muted-text">{SITE_INFO.contact.address}</p>
                    <p className="text-muted-text">P.O. Box 12345</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy-card flex items-center justify-center shrink-0">
                    <Phone className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-offwhite font-medium mb-1">Phone Number</h3>
                    <p className="text-muted-text">{SITE_INFO.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy-card flex items-center justify-center shrink-0">
                    <Mail className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-offwhite font-medium mb-1">Email</h3>
                    <p className="text-muted-text">{SITE_INFO.contact.email}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-navy-card p-8 rounded-lg shadow-2xl"
            >
              <h2 className="text-2xl font-serif font-bold text-offwhite mb-6">Send Us a Message</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-muted-text uppercase tracking-wider">First Name</label>
                    <input className="w-full bg-navy-deep border border-navy-card focus:border-gold outline-none p-3 rounded text-offwhite transition-colors" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-muted-text uppercase tracking-wider">Last Name</label>
                    <input className="w-full bg-navy-deep border border-navy-card focus:border-gold outline-none p-3 rounded text-offwhite transition-colors" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-muted-text uppercase tracking-wider">Email Address</label>
                  <input className="w-full bg-navy-deep border border-navy-card focus:border-gold outline-none p-3 rounded text-offwhite transition-colors" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-muted-text uppercase tracking-wider">Message</label>
                  <textarea className="w-full bg-navy-deep border border-navy-card focus:border-gold outline-none p-3 rounded text-offwhite transition-colors min-h-[120px]" />
                </div>
                <button type="button" className="w-full bg-gold hover:bg-gold-light text-navy-deep font-medium tracking-widest uppercase p-4 rounded transition-colors mt-4">
                  Submit Enquiry
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
