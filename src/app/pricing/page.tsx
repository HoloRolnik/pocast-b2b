import { Header, Footer } from '@/components/layout';
import { Pricing, FAQ } from '@/components/homepage';

export const metadata = {
  title: 'Pricing - PodcastAI Pro',
  description: 'Simple, transparent pricing for AI podcast generation.',
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        {/* Pricing Section */}
        <Pricing />

        {/* FAQ Section */}
        <FAQ />

        {/* Enterprise CTA */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="p-8 bg-surface rounded-2xl border border-border">
              <h2 className="text-2xl font-bold text-text mb-4">
                Need a Custom Solution?
              </h2>
              <p className="text-text-muted mb-6 max-w-2xl mx-auto">
                Our enterprise plans offer custom voice cloning, white-label
                solutions, dedicated support, and flexible integrations tailored
                to your organization&apos;s needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Contact Sales
                </a>
                <a
                  href="/enterprise"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border text-text font-medium rounded-lg hover:bg-surface-light transition-colors"
                >
                  Learn About Enterprise
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
