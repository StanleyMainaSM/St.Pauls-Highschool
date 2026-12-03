import React from 'react';
import { PageBanner } from '../components/PageBanner';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => {
  return (
    <div>
      <PageBanner
        title="Contact St. Paul's High School – Kevote"
        subtitle="Contact the school administration by telephone or email."
        breadcrumbLabel="Contact"
      />

      {/* Main Contact Section */}
      <ContactSection />
    </div>
  );
};
