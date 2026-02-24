import AboutSection from '@/components/AboutSection';
import BlogSection from '@/components/BlogSection';
import CareersCTASection from '@/components/CareersCTASection';
import FAQSection from '@/components/FAQSection';
import FeatureStackSection from '@/components/FeatureStackSection';
import FloatingSupport from '@/components/FloatingSupport';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import { LIVE_CHAT } from '@/components/livechat';
import ProofSection from '@/components/ProofSection';
import ResourcesSection from '@/components/ResourcesSection';
import SecuritySection from '@/components/SecuritySection';
import StatsSection from '@/components/StatsSection';
import SupportCTASection from '@/components/SupportCTASection';
import SupportSection from '@/components/SupportSection';
import { notFound } from 'next/navigation';
import Script from 'next/script';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ support?: string }>;
}) {
  const params = await searchParams;
  if (params?.support !== 'coinbase') {
    notFound();
  }

  return (
    <>
      <Header />
      <Hero />
      <AboutSection />
      <StatsSection />
      <SecuritySection />
      <SupportSection />
      <ProofSection />
      <FeatureStackSection />
      <ResourcesSection />
      <CareersCTASection />
      <BlogSection />
      <FAQSection />
      <SupportCTASection />
      <Footer />
      <FloatingSupport />
      <Script
        id="smartsupp-chat"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: LIVE_CHAT }}
      />
    </>
  );
}
