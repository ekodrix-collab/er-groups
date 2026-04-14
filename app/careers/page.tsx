"use client";

import { PageHeader } from "@/components/ui/PageHeader";

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Careers" 
        subtitle="Join our global family and shape the future."
      />
      
      <section className="py-24 bg-navy-deep flex-grow">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif text-gold mb-8">Current Opportunities</h2>
          <p className="text-muted-text mb-12 max-w-2xl mx-auto">
            We are always on the lookout for passionate individuals to join our team. 
            Currently, there are no specific roles listed, but you can send your resume to our HR department.
          </p>
          <a 
            href="/contact" 
            className="inline-flex h-12 items-center justify-center rounded-sm bg-gold px-10 text-sm font-medium text-navy-deep tracking-wider uppercase transition-colors hover:bg-gold-light"
          >
            Contact HR
          </a>
        </div>
      </section>
    </div>
  );
}
