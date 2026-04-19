import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { WhatsAppFloatingButton } from '@/components/whatsapp-button';
import { ProductCard } from '@/components/product-card';
import { products, getProductById } from '@/lib/products';
import { Button } from '@/components/ui/button';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  // Get related products from same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="mb-8 text-sm text-muted-foreground">
            <Link href="/shop" className="hover:text-foreground">
              Shop
            </Link>
            <span className="mx-2">/</span>
            <span>{product.name}</span>
          </div>

          {/* Product Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Image */}
            <div className="relative bg-muted rounded-lg overflow-hidden aspect-square">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.stock === 1 && (
                <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 text-sm font-semibold rounded">
                  Only 1 Available
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-sm text-accent font-semibold uppercase tracking-wide">
                  {product.style}
                </span>
                <h1 className="text-4xl font-bold text-foreground my-4">
                  {product.name}
                </h1>
                <p className="text-3xl font-bold text-foreground mb-6">
                  KES {product.price}
                </p>

                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-3">
                    About this piece
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Condition
                    </h4>
                    <p className="text-muted-foreground capitalize">
                      {product.condition}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Available Sizes
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.size.map((s) => (
                        <span
                          key={s}
                          className="px-4 py-2 border border-border rounded text-sm font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div>
                <a
                  href={`https://wa.me/254746720693?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(
                    product.name
                  )}%20%28KES%20${product.price}%29.%20Is%20it%20still%20available%3F`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors mb-3"
                >
                  💬 Order on WhatsApp
                </a>
                <Link href="/shop">
                  <Button
                    variant="outline"
                    className="w-full"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-8">
                More from {product.style}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
