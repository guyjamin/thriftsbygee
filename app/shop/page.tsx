'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { WhatsAppFloatingButton } from '@/components/whatsapp-button';
import { products } from '@/lib/products';

const categories = [
  { label: 'All', value: '' },
  { label: 'Men', value: 'men' },
  { label: 'Women', value: 'women' },
  { label: 'Jackets', value: 'jackets' },
  { label: 'Vintage', value: 'vintage' },
  { label: 'Streetwear', value: 'streetwear' },
];

const priceRanges = [
  { label: 'All Prices', value: '' },
  { label: 'KES 0 - 50', value: '0-50' },
  { label: 'KES 50 - 100', value: '50-100' },
  { label: 'KES 100+', value: '100' },
];

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const [sort, setSort] = useState('newest');

  const selectedCategory = searchParams.get('category') || '';
  const selectedPrice = searchParams.get('price') || '';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by price
    if (selectedPrice) {
      result = result.filter((p) => {
        if (selectedPrice === '0-50') return p.price >= 0 && p.price <= 50;
        if (selectedPrice === '50-100') return p.price >= 50 && p.price <= 100;
        if (selectedPrice === '100') return p.price >= 100;
        return true;
      });
    }

    // Sort
    if (sort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, selectedPrice, sort]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-foreground mb-8">Shop</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-20">
                {/* Category Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Category</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <a
                        key={cat.value}
                        href={cat.value ? `/shop?category=${cat.value}` : '/shop'}
                        className={`block px-3 py-2 rounded transition-colors ${selectedCategory === cat.value
                            ? 'bg-accent text-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                          }`}
                      >
                        {cat.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Price</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <a
                        key={range.value}
                        href={`/shop${selectedCategory ? `?category=${selectedCategory}&` : '?'
                          }price=${range.value}`}
                        className={`block px-3 py-2 rounded transition-colors ${selectedPrice === range.value
                            ? 'bg-accent text-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                          }`}
                      >
                        {range.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Products */}
            <div className="lg:col-span-3">
              {/* Sort */}
              <div className="mb-8 flex justify-end">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-4 py-2 border border-border rounded bg-background text-foreground"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No products found. Try different filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-foreground">Loading...</p>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
