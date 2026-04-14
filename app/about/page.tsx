"use client";

import { PageHeader } from "@/components/ui/PageHeader";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="About Us" 
        subtitle="Discover the rich history and philosophy behind the ER Groups."
      />
      <section className="py-24 bg-navy-deep flex-grow">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl text-gold mb-8">Our Journey</h2>
            <p className="text-muted-text text-lg leading-relaxed mb-6">
              Founded in the 1970s, ER Groups has grown from a humble beginning into a colossal enterprise spanning 9 countries. 
              Our commitment to excellence, unwavering dedication, and visionary leadership have been the cornerstones of our success.
            </p>
            <p className="text-muted-text text-lg leading-relaxed">
              We continue to expand our horizons, investing in diverse sectors to build a sustainable and prosperous future for the life we touch.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
