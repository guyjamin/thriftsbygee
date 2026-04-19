import Link from 'next/link';
import { WhatsAppButton } from './whatsapp-button';

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">thrifts by gee</h3>
            <p className="text-sm opacity-75">
              Curated thrift. Clean fits. No repeats.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop?category=men" className="hover:opacity-75">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/shop?category=women" className="hover:opacity-75">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/shop?category=jackets" className="hover:opacity-75">
                  Jackets
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:opacity-75">
                  All Items
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <WhatsAppButton className="inline-flex items-center justify-center w-10 h-10 bg-green-500 rounded-full hover:bg-green-600 transition-colors" />
            </div>
            <p className="text-sm mt-4">
              <a href="mailto:hello@thriftsbygee.com" className="hover:opacity-75">
                hello@thriftsbygee.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-background opacity-25 pt-8">
          <p className="text-sm text-center opacity-75">
            © 2024 Thrifts by Gee. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
