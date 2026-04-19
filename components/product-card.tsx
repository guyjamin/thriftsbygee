'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/products';
import { WhatsAppButton } from './whatsapp-button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        <div className="relative bg-muted overflow-hidden rounded-lg aspect-square mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.stock === 1 && (
            <div className="absolute top-3 right-3 bg-black text-white px-3 py-1 text-xs font-semibold rounded">
              Only 1
            </div>
          )}
        </div>
        <h3 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-2">{product.style}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-foreground">
            KES {product.price}
          </span>
          <div onClick={(e) => e.preventDefault()}>
            <WhatsAppButton
              productName={product.name}
              className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-xs transition-colors"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
