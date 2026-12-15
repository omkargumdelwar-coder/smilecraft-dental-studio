import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { ServicesShowcase } from '../components/sections/ServicesShowcase';
import { SmileMatcher } from '../components/sections/SmileMatcher';
import { BookingSection } from '../components/sections/BookingSection';
import { useStudio } from '../context/StudioContext';

export function TreatmentsPage() {
  const { requestConsultation } = useStudio();

  return (
    <>
      <PageHero
        eyebrow="Clinical Portfolio"
        title="Bespoke Treatments"
        emphasis="Crafted to Last."
        subtitle="Explore our six core aesthetic, orthodontic, implant, and endodontic disciplines — each delivered in calm, private suites with transparent planning."
        breadcrumbs={[{ label: 'Treatments' }]}
        actions={
          <button
            type="button"
            onClick={() => requestConsultation({})}
            className="btn-luxury btn-gold"
          >
            <span>Book Private Assessment</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      <ServicesShowcase sectionNumber="01" showSearch />
      <SmileMatcher />
      <BookingSection sectionNumber="02" />
    </>
  );
}
