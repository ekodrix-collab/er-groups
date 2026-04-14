"use client";

import { PageHeader } from "@/components/ui/PageHeader";

export default function MediaCentrePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Media Centre" 
        subtitle="Latest news, press releases, and media galleries."
      />
      
      <section className="py-24 bg-navy-deep flex-grow">
        <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-serif text-gold mb-8">Latest Updates</h2>
            <div className="bg-navy-card p-12 rounded-lg inline-block border border-navy-card">
              <p className="text-muted-text">
                News articles and media assets will be populated here shortly.
              </p>
            </div>
        </div>
      </section>
    </div>
  );
}
