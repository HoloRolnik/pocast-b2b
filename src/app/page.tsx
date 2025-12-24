import { Header, Footer } from '@/components/layout';
import {
  Hero,
  Features,
  UseCases,
  SamplePodcasts,
  Pricing,
  FAQ,
  CTA,
} from '@/components/homepage';
import { GeneratorWidget } from '@/components/generator';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Interactive Generator Widget Preview */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
                Try It{' '}
                <span className="gradient-text">Now</span>
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-text-muted">
                Experience how easy it is to create professional podcasts.
                Configure your settings and see the magic happen.
              </p>
            </div>
            <GeneratorWidget />
          </div>
        </section>

        {/* Features Section */}
        <Features />

        {/* Use Cases Section */}
        <UseCases />

        {/* Sample Podcasts Section */}
        <SamplePodcasts />

        {/* Pricing Section */}
        <Pricing />

        {/* FAQ Section */}
        <FAQ />

        {/* CTA Section */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
