import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppFloat';
import { GalleryLightbox } from '../modals/GalleryLightbox';

export function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
      <WhatsAppFloat />
      <GalleryLightbox />
    </div>
  );
}
