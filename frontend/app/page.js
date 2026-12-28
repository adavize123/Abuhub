/**
 * Home Page
 * Hero (with proof panel) → services → process → selected work →
 * client stories → CTA → contact
 */

import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import ProcessSection from '../components/ProcessSection';
import WorkSection from '../components/WorkSection';
import Testimonials from '../components/Testimonials';
import StatsCTASection from '../components/StatsCTASection';
import ContactSection from '../components/ContactSection';

export const metadata = {
  title: 'Abuhub — Build Smarter. Grow Together.',
  description:
    'Abuhub designs and engineers web, mobile and AI products for growing businesses, then stays on as the team that helps them grow.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <WorkSection />
      <Testimonials />
      <StatsCTASection />
      <ContactSection />
    </>
  );
}
