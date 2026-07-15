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

export async function getCTA () {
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