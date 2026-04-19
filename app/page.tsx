import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { WhatsAppFloatingButton } from '@/components/whatsapp-button';
import { products } from '@/lib/products';

export default function Home() {
  const featuredProducts = products.slice(0, 6);
  const categories = [
    { name: 'Men', slug: 'men', emoji: '👕' },
    { name: 'Women', slug: 'women', emoji: '👗' },
    { name: 'Jackets', slug: 'jackets', emoji: '🧥' },
    { name: 'Vintage', slug: 'vintage', emoji: '✨' },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative h-[500px] md:h-[600px] bg-gradient-to-br from-background to-muted overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1595777707802-221f0e1ebb36?w=1200&h=600&fit=crop"
              alt="Hero"
              fill
              className="object-cover opacity-40"
              priority
            />
          </div>
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 leading-tight">
                Curated thrift.<br />
                <span className="text-accent">Clean fits.</span><br />
                No repeats.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                Discover unique vintage and streetwear pieces, carefully selected just for you.
              </p>
              <Link
                href="/shop"
                className="inline-block bg-foreground text-background px-8 py-3 rounded font-semibold hover:bg-accent hover:text-foreground transition-colors"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="bg-muted hover:bg-accent/10 p-6 rounded-lg text-center transition-colors group"
              >
                <div className="text-4xl mb-3">{cat.emoji}</div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Drops */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-b from-transparent to-muted rounded-lg">
          <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
            Latest Drops
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-block border-2 border-foreground text-foreground px-8 py-3 rounded font-semibold hover:bg-foreground hover:text-background transition-colors"
            >
              View All
            </Link>
          </div>
        </section>

        {/* Social Proof */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
            Why Thrifts by Gee
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="font-semibold text-foreground mb-2">Curated Selection</h3>
              <p className="text-muted-foreground">
                Every piece is hand-picked for quality and style. No filler.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="font-semibold text-foreground mb-2">Premium Feel</h3>
              <p className="text-muted-foreground">
                Thrift without the clutter. Clean, aesthetic, editorial.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold text-foreground mb-2">Easy Checkout</h3>
              <p className="text-muted-foreground">
                No friction. Just WhatsApp. Chat, confirm, receive.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
