import { client } from "./client";

export async function getHomepage() {
  return client.fetch(`
    *[_type == "homepage"][0]{
      hero {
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
      }
    }
  `)
}

export async function getLogo() {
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

export async function getCTAZX9Speaker () {
  return client.fetch(`
      *[_type == "CTA"][0]{
      heading,
      description,
      product_image {
      asset->{ url },
      alt,
    },
  }
`)
}

export async function getCTAZX7Speaker () {
  return client.fetch(`
    *[_type == "CTA"][1]{
      heading,
      description,
      product_image {
      asset->{ url, metadata { dimensions } },
      alt,
    },
  }
`)
}

export async function get_cta_yx1_speaker () {
  return client.fetch(`
*[_type == "CTA"][2]{
  heading,
  description,
  product_image {
    asset->{ url },
    alt,
  },
}

`)
}

export async function get_splitContent (title: string) {
  return client.fetch(`
    *[_type == "splitContent" && title == "${title}"][0]{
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
}
    `)
}

export type HeadphoneProduct = {
  eyebrow: string;
  headline: string;
  description: string;
  productImage: {
    asset: {
      _id: string;
      url: string;
      metadata: { dimensions: { width: number; height: number }; lqip: string };
    };
    alt: string;
    hotspot: unknown;
    crop: unknown;
  };
  ctaLink: { linkType: string; shopifyHandle: string; externalUrl: string };
};

export type SpeakerProduct = {
  eyebrow: string;
  headline: string;
  description: string;
  productImage: {
    asset: {
      _id: string;
      url: string;
      metadata: { dimensions: { width: number; height: number }; lqip: string };
    };
    alt: string;
    hotspot: unknown;
    crop: unknown;
  };
  ctaLink: { linkType: string; shopifyHandle: string; externalUrl: string };
}

export type EarphoneProduct = {
    eyebrow: string;
  headline: string;
  description: string;
  productImage: {
    asset: {
      _id: string;
      url: string;
      metadata: { dimensions: { width: number; height: number }; lqip: string };
    };
    alt: string;
    hotspot: unknown;
    crop: unknown;
  };
  ctaLink: { linkType: string; shopifyHandle: string; externalUrl: string };
}

export type HeadphonesData = { products: HeadphoneProduct[] };

export type SpeakersData = {products: SpeakerProduct[]};

export type EarphonesData = {products: EarphoneProduct[]}

export async function getHeadphones (): Promise<HeadphonesData> {
  return client.fetch(`*[_type == "headphones"][0]{
  products[]{
    eyebrow,
    headline,
    description,
    productImage{
      asset->{ _id, url, metadata{ dimensions, lqip } },
      alt,
      hotspot,
      crop
    },
    ctaLink{ linkType, shopifyHandle, externalUrl }
  }
}`)
}

export async function getSpeakers(): Promise<SpeakersData> {
  return client.fetch(`*[_type == "speakers"][0]{
  products[]{
    eyebrow,
    headline,
    description,
    productImage{
      asset->{ _id, url, metadata{ dimensions, lqip } },
      alt,
      hotspot,
      crop
    },
    ctaLink{ linkType, shopifyHandle, externalUrl }
  }
}`)
}

export async function getEarphones():Promise<EarphonesData> {
  return client.fetch(`*[_type == "earphones"][0]{
  products[]{
    eyebrow,
    headline,
    description,
    productImage{
      asset->{ _id, url, metadata{ dimensions, lqip } },
      alt,
      hotspot,
      crop
    },
    ctaLink{ linkType, shopifyHandle, externalUrl }
  }
}`)
}