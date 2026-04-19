import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { WhatsAppFloatingButton } from '@/components/whatsapp-button';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* WhatsApp */}
            <div className="bg-muted p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">💬</div>
              <h2 className="text-2xl font-bold text-foreground mb-2">WhatsApp</h2>
              <p className="text-muted-foreground mb-6">
                The fastest way to reach us. We typically respond within minutes.
              </p>
              <a
                href="https://wa.me/254746720693"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Message on WhatsApp
              </a>
              <p className="text-sm text-muted-foreground mt-4">+254 746 720 693</p>
            </div>

            {/* Email */}
            <div className="bg-muted p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">✉️</div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Email</h2>
              <p className="text-muted-foreground mb-6">
                For detailed inquiries or custom requests.
              </p>
              <a
                href="mailto:hello@thriftsbygee.com"
                className="inline-block bg-foreground text-background hover:bg-accent hover:text-foreground font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Send Email
              </a>
              <p className="text-sm text-muted-foreground mt-4">
                hello@thriftsbygee.com
              </p>
            </div>
          </div>

          {/* FAQ Section */}
          <section className="mt-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  How do I place an order?
                </h3>
                <p className="text-muted-foreground">
                  Click the "Order on WhatsApp" button on any product page. Send us a message confirming your interest, size preference, and we'll confirm availability and payment details. Simple as that.
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  What payment methods do you accept?
                </h3>
                <p className="text-muted-foreground">
                  We accept M-Pesa, bank transfers, and other mobile payment options. Payment details are shared via WhatsApp after you express interest in an item.
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  How long does shipping take?
                </h3>
                <p className="text-muted-foreground">
                  Shipping times vary based on location. Within Nairobi, expect 1-3 days. Outside Nairobi, 3-7 business days. International shipping available on request.
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  Can I return an item?
                </h3>
                <p className="text-muted-foreground">
                  Each piece is one-of-a-kind, so exchanges depend on availability. Contact us immediately if there's a quality issue, and we'll make it right.
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  Are your pieces authentic?
                </h3>
                <p className="text-muted-foreground">
                  Yes. We only source from trusted suppliers and personally inspect every item. Authenticity is non-negotiable for us.
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  Do you take custom orders?
                </h3>
                <p className="text-muted-foreground">
                  Absolutely. Looking for a specific size, style, or era? Let us know via WhatsApp and we'll hunt for it. No guarantees, but we try.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="mt-16 text-center bg-gradient-to-r from-muted to-background p-12 rounded-lg">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to shop?
            </h2>
            <p className="text-muted-foreground mb-6">
              Browse our latest drops and find your next favorite piece.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-foreground text-background hover:bg-accent hover:text-foreground font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
