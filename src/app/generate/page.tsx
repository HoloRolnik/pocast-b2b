import { Header, Footer } from '@/components/layout';
import { GeneratorWidget } from '@/components/generator';

export const metadata = {
  title: 'Create Podcast - PodcastAI Pro',
  description: 'Generate your AI-powered podcast in minutes.',
};

export default function GeneratePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
              Create Your{' '}
              <span className="gradient-text">Podcast</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-text-muted">
              Follow the steps below to generate a professional AI-powered podcast
              from your content.
            </p>
          </div>

          {/* Generator Widget */}
          <GeneratorWidget />

          {/* Help Section */}
          <div className="mt-16 max-w-2xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-text mb-4">
              Need Help Getting Started?
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 bg-surface rounded-lg">
                <p className="text-text font-medium mb-1">Documentation</p>
                <a href="/docs" className="text-primary hover:underline">
                  Read the guides
                </a>
              </div>
              <div className="p-4 bg-surface rounded-lg">
                <p className="text-text font-medium mb-1">Video Tutorials</p>
                <a href="/tutorials" className="text-primary hover:underline">
                  Watch and learn
                </a>
              </div>
              <div className="p-4 bg-surface rounded-lg">
                <p className="text-text font-medium mb-1">Support</p>
                <a href="/contact" className="text-primary hover:underline">
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
