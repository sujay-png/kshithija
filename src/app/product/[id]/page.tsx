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

  const toVariant = <T extends string>(
    rawSize: T,
    sizeLabel: string,
    p: typeof product | undefined,
    fallback: { price: string; name: string; id: string }
  ) => ({
    size: sizeLabel,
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

  const variant30 = toVariant('30g' as const, '30 g', prod30, {
    price: '₹369.00',
    name: 'Grow Hair-100% Natural Anti-Dandruff Hair Cream (30 g)',
    id: GROW_HAIR_SLUGS['30g'],
  });
  const variant70 = toVariant('70g' as const, '70 g', prod70, {
    price: '₹699.00',
    name: 'Grow Hair-100% Natural Anti-Dandruff Hair Cream (70 g)',
    id: GROW_HAIR_SLUGS['70g'],
  });

  const day30 = allProducts.find(
    (p) =>
      (p.id.includes('vishaka') ||
        p.id.includes('all-day') ||
        p.id.includes('allday') ||
        p.name.toLowerCase().includes('all day smart')) &&
      (p.id.includes('30') || p.size.replace(/\s+/g, '').toLowerCase() === '30g')
  );
  const day80 = allProducts.find(
    (p) =>
      p.id === 'vishaka-aloe-vera-multipurpose-skin-cream-80g' ||
      p.id === 'allday-moisturizing-cream' ||
      ((p.id.includes('vishaka') ||
        p.id.includes('all-day') ||
        p.id.includes('allday') ||
        p.name.toLowerCase().includes('all day smart')) &&
        (p.id.includes('80') || p.size.replace(/\s+/g, '').toLowerCase() === '80g'))
  );

  const dayCreamVariant30 = toVariant('30g' as const, '30 g', day30, {
    price: '₹180.00',
    name: 'All Day Smart Aloe Vera Multipurpose Skin Cream (30 g)',
    id: `${day80?.id || product.id}-30g`,
  });
  const day80ResolvedPrice =
    day80?.price && day80.price !== '₹180.00'
      ? day80.price
      : product.price && product.price !== '₹180.00'
        ? product.price
        : '₹380.00';
  const dayCreamVariant80 = {
    ...toVariant('80g' as const, '80 g', day80 || product, {
      price: '₹380.00',
      name: 'All Day Smart Aloe Vera Multipurpose Skin Cream (80 g)',
      id: day80?.id || product.id,
    }),
    name: /80\s*g/i.test((day80 || product).name)
      ? (day80 || product).name
      : `${(day80 || product).name} (80 g)`,
    price: day80ResolvedPrice,
  };

  return (
    <ProductDetailClient
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
      isGrowHair={isGrowHair}
      initialGrowHairSize={currentGrowHairSize}
      variant30={variant30}
      variant70={variant70}
      dayCreamVariant30={dayCreamVariant30}
      dayCreamVariant80={dayCreamVariant80}
    />
  );
}
