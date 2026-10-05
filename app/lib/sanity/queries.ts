import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";

export const CATEGORIES = ["headphones", "speakers", "earphones"] as const;

export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

type SanityImage = {
  asset: {
    _id: string;
    url: string;
    metadata: { dimensions: { width: number; height: number }; lqip: string };
  };
  alt: string;
  hotspot: unknown;
  crop: unknown;
};

type CtaLink = {
  linkType: string | null;
  shopifyHandle: string | null;
  externalUrl: string | null;
};

export type ProductHeroContent = {
  eyebrow: string | null;
  headline: string;
  description: string | null;
  productImage: SanityImage;
  ctaText?: string | null;
  ctaLink: CtaLink | null;
};

export type HomepageData = {
  hero: ProductHeroContent & {
    // Resolved from ctaLink.shopifyHandle; null when no product has that handle.
    linkedProduct: { handle: string; category: Category } | null;
  };
};

export type ImageSource = { url: string; width: number; height: number };

export type ResponsiveImageData = {
  alt: string | null;
  mobile: ImageSource;
  tablet: ImageSource;
  desktop: ImageSource;
};

export type RelatedProduct = {
  title: string;
  shortName: string | null;
  handle: string;
  category: Category;
  thumbnail: ResponsiveImageData | null;
};

export type Product = {
  title: string;
  shortName: string | null;
  handle: string;
  category: Category;
  isNew: boolean | null;
  description: string | null;
  features: string | null;
  includes: { quantity: number; item: string }[] | null;
  image: ResponsiveImageData | null;
  gallery: {
    first: ResponsiveImageData | null;
    second: ResponsiveImageData | null;
    third: ResponsiveImageData | null;
  } | null;
  related: RelatedProduct[] | null;
};

const imageSource = `asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height }`;

// Projection for the `responsiveImage` schema type. Larger breakpoints fall back to smaller ones.
const responsiveImage = `{
  alt,
  "mobile": mobile.${imageSource},
  "tablet": coalesce(tablet, mobile).${imageSource},
  "desktop": coalesce(desktop, tablet, mobile).${imageSource}
}`;

const productHero = `
  eyebrow,
  headline,
  description,
  productImage {
    asset->{ _id, url, metadata { dimensions, lqip } },
    alt,
    hotspot,
    crop
  },
  ctaText,
  ctaLink {
    linkType,
    shopifyHandle,
    externalUrl
  }
`;

export async function getHomepage(): Promise<HomepageData> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  return client.fetch(`
    *[_type == "homepage"][0]{
      hero {
        ${productHero},
        "linkedProduct": *[_type == "product" && handle == ^.ctaLink.shopifyHandle][0]{ handle, category }
      }
    }
  `)
}

export async function getLogo() {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  return client.fetch(`
    *[_type == "logo"][0]{
      logo {
        asset->{ _id, url, metadata { dimensions, lqip } },
        alt,
        hotspot,
        crop
      }
    }
  `)
}

export type CTAData = {
  heading: string;
  description: string | null;
  product_image: {
    asset: { url: string; metadata: { dimensions: { width: number; height: number } } };
    alt: string;
  };
};

// `title` is the CTA document's internal title, e.g. "CTA - ZX9 Speaker".
export async function getCTA(title: string): Promise<CTAData | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  return client.fetch(
    `*[_type == "CTA" && title == $title][0]{
      heading,
      description,
      product_image {
        asset->{ url, metadata { dimensions } },
        alt,
      },
    }`,
    { title },
  )
}

export async function get_splitContent (title: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  return client.fetch(
    `*[_type == "splitContent" && title == $title][0]{
      heading,
      description,
      span,
      image {
        asset->{
          url,
          metadata {
            dimensions {
              width,
              height,
            }
          }
        },
        alt,
      },
    }`,
    { title },
  )
}

// Each category is its own document type ("headphones", "speakers", "earphones").
export async function getCategoryProducts(category: Category): Promise<ProductHeroContent[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  const data = await client.fetch(
    `*[_type == $category][0]{
      products[]{
        ${productHero}
      }
    }`,
    { category },
  );

  return data?.products ?? [];
}

export async function getProduct(handle: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  return client.fetch(
    `*[_type == "product" && handle == $handle][0]{
      title,
      shortName,
      handle,
      category,
      isNew,
      description,
      features,
      includes[]{ quantity, item },
      image ${responsiveImage},
      gallery {
        first ${responsiveImage},
        second ${responsiveImage},
        third ${responsiveImage}
      },
      related[]->{
        title,
        shortName,
        handle,
        category,
        "thumbnail": coalesce(thumbnail, image) ${responsiveImage}
      }
    }`,
    { handle },
  )
}

export async function getProductPaths(): Promise<{ category: Category; handle: string }[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  return client.fetch(`*[_type == "product" && defined(handle) && defined(category)]{ category, handle }`)
}

// Shopify handle -> short display name, used by the cart.
export async function getProductShortNames(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");

  const products: { handle: string; shortName: string | null }[] = await client.fetch(
    `*[_type == "product" && defined(handle)]{ handle, shortName }`,
  );

  return Object.fromEntries(
    products.filter((product) => product.shortName).map((product) => [product.handle, product.shortName as string]),
  );
}
