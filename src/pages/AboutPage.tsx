import React from 'react';
import { PageBanner } from '../components/PageBanner';
import { AboutSection } from '../components/AboutSection';
import { PrincipalMessage } from '../components/PrincipalMessage';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageBanner
        title="About St. Paul's High School – Kevote"
        subtitle="An established public boys' boarding secondary and senior school in Embu County, sponsored by the Catholic Diocese of Embu and governed by a dedicated Board of Management."
        breadcrumbLabel="About"
      />

      {/* Main About Section */}
      <AboutSection />

      {/* Principal's Message & Vision */}
      <PrincipalMessage />

      {/* Why Choose Us & The Four Pillars */}
      <WhyChooseUs />

      {/* Next Steps CTA */}
      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-display font-bold text-slate-900">
                Academic Curriculum & Senior School
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Discover our departments, CBC Grade 10 pathways in STEM, Social Sciences, and Arts & Sports, and our dedicated laboratory infrastructure.
              </p>
              <Link to="/academics" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 hover:text-sky-900 pt-2">
                <span>View Academic Pathways</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
