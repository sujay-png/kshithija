import type { Metadata } from 'next';
import CartPageClient from '@components/cart/CartPageClient';
import { buildMetadata } from '@lib/seo';

export const metadata: Metadata = buildMetadata('/viewcart', {
  noindex: true,
});

export default function ViewCartPage() {
  return <CartPageClient />;
}
