import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductById, getProducts, GROW_HAIR_SLUGS } from '@lib/products';
import { getProductSeo } from '@data/seo';
import { buildMetadata } from '@lib/seo';
import ProductDetailClient from '@components/Products/ProductDetailClient';

export async function generateStaticParams() {
  const products = await getProducts();
  const params: Array<{ id: string }> = [];
  for (const p of products) {
    params.push({ id: p.id });
    if (p.aliasIds) {
      for (const alias of p.aliasIds) {
        params.push({ id: alias });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return buildMetadata('/products');
  return buildMetadata(`/product/${product.id}`, getProductSeo(product));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, allProducts] = await Promise.all([getProductById(id), getProducts()]);
  if (!product) notFound();

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && (p.catalogCategory === product.catalogCategory || p.featured))
    .slice(0, 4);

  const isGrowHair = product.id === GROW_HAIR_SLUGS['30g'] || product.id === GROW_HAIR_SLUGS['70g'];
  const currentGrowHairSize: '30g' | '70g' = product.id === GROW_HAIR_SLUGS['30g'] ? '30g' : '70g';

  const prod30 = allProducts.find((p) => p.id === GROW_HAIR_SLUGS['30g']);
  const prod70 = allProducts.find((p) => p.id === GROW_HAIR_SLUGS['70g']);

  const toVariant = (
    rawSize: '30g' | '70g',
    p: typeof product | undefined,
    fallback: { price: string; name: string; id: string }
  ) => ({
    size: rawSize === '30g' ? '30 g' : '70 g',
    rawSize,
    price: p?.price || fallback.price,
    originalPrice: p?.onSale ? p.originalPrice : undefined,
    name: p?.name || fallback.name,
    id: p?.id || fallback.id,
    image: p?.image || product.image,
    images: p?.images && p.images.length > 0 ? p.images : [p?.image || product.image],
    inStock: p ? p.inStock !== false : true,
    url: `/product/${p?.id || fallback.id}`,
  });

  const variant30 = toVariant('30g', prod30, {
    price: '₹369.00',
    name: 'Grow Hair-100% Natural Anti-Dandruff Hair Cream (30 g)',
    id: GROW_HAIR_SLUGS['30g'],
  });
  const variant70 = toVariant('70g', prod70, {
    price: '₹699.00',
    name: 'Grow Hair-100% Natural Anti-Dandruff Hair Cream (70 g)',
    id: GROW_HAIR_SLUGS['70g'],
  });

  return (
    <ProductDetailClient
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
      isGrowHair={isGrowHair}
      initialGrowHairSize={currentGrowHairSize}
      variant30={variant30}
      variant70={variant70}
    />
  );
}
