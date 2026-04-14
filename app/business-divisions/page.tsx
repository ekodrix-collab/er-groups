"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_INFO } from "@/constants/data";
import Image from "next/image";

export default function BusinessDivisionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader 
        title="Business Divisions" 
        subtitle="Exploring our diverse portfolio that drives growth and development."
      />
      
      <div className="bg-navy-deep flex-grow py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-32">
            {SITE_INFO.divisions.map((div, i) => (
              <section key={div.id} id={div.id} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                <div className="w-full md:w-1/2 rounded-lg overflow-hidden relative h-[400px]">
                  <Image 
                    src={div.image}
                    alt={div.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="w-full md:w-1/2">
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-gold mb-6">{div.title}</h2>
                  <p className="text-muted-text text-lg leading-relaxed max-w-xl">
                    {div.description}
                  </p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
