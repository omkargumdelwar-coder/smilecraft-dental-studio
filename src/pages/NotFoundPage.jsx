import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';

export function NotFoundPage() {
  return (
    <PageHero
      eyebrow="Page Not Found · 404"
      title="We Could Not Locate"
      emphasis="That Page."
      subtitle="The address you followed may have moved or been mistyped. Return to SmileCraft Dental Studio's main sanctuary or explore our clinical services."
      breadcrumbs={[{ label: '404' }]}
      actions={
        <>
          <Link to="/" className="btn-luxury btn-gold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link to="/treatments" className="btn-luxury btn-ghost-ivory">
            Explore Treatments
          </Link>
        </>
      }
    />
  );
}
