import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { WhatsAppFloatingButton } from '@/components/whatsapp-button';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-5xl font-bold text-foreground mb-8">About Thrifts by Gee</h1>

          <div className="prose prose-invert max-w-none space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Thrifts by Gee isn't your typical thrift store. We believe that secondhand fashion isn't about settling—it's about discovering pieces that tell stories, fit perfectly, and make you feel like yourself.
            </p>

            <section>
              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">
                Our Philosophy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Most thrift experiences are cluttered, overwhelming, and feel like rummaging through a flea market. We wanted to change that. Every piece in our collection is hand-picked, vetted for quality, and presented with the care of a boutique curated drop.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Here's what makes us different:
              </p>
              <ul className="text-muted-foreground space-y-3 mt-4">
                <li className="flex gap-3">
                  <span className="text-accent">→</span>
                  <span><strong>Curated, not random.</strong> We reject 95% of items we find. Only the best make it.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">→</span>
                  <span><strong>Premium aesthetic.</strong> We photograph, describe, and present pieces like a fashion editorial.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">→</span>
                  <span><strong>No repeats.</strong> Each piece is one-of-a-kind. When it's gone, it's gone.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">→</span>
                  <span><strong>Frictionless checkout.</strong> No forms. Just WhatsApp. Chat, confirm, receive.</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">
                Who We Serve
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Thrifts by Gee is for Gen Z and young millennials who care about their style but aren't willing to overpay for mass-produced basics. You want unique pieces, sustainable fashion, and fits that nobody else has. You browse Instagram moodboards more than you check price tags, and you'd rather own one perfect vintage piece than ten mediocre new ones.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">
                Our Process
              </h2>
              <div className="bg-muted p-6 rounded-lg">
                <ol className="space-y-4 text-muted-foreground">
                  <li className="flex gap-4">
                    <span className="text-accent font-bold">1.</span>
                    <span><strong>Hunt.</strong> We source from vintage markets, estate sales, and trusted suppliers across the region.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent font-bold">2.</span>
                    <span><strong>Inspect.</strong> Every piece is checked for quality, authenticity, and fit.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent font-bold">3.</span>
                    <span><strong>Curate.</strong> We keep only the top 5% of finds. Everything else is recycled responsibly.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent font-bold">4.</span>
                    <span><strong>Style.</strong> High-quality photos, honest descriptions, and fair pricing.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent font-bold">5.</span>
                    <span><strong>Sell.</strong> Quick turnover on unique pieces ensures you get fresh drops regularly.</span>
                  </li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">
                Sustainability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Every thrifted piece is a victory for the planet. By choosing secondhand, you're extending the lifecycle of clothing, reducing waste, and supporting circular fashion. No guilt. Just good vibes and better style.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Have questions? Custom requests? Just want to chat about thrifting? Hit us up on WhatsApp. We respond fast.
              </p>
              <a
                href="https://wa.me/254746720693"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                💬 Message us on WhatsApp
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
