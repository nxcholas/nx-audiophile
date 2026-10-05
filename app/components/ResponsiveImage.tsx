import { getImageProps } from "next/image";
import type { ResponsiveImageData } from "../lib/sanity/queries";

type ResponsiveImageProps = {
  image: ResponsiveImageData;
  // Rendered width per breakpoint, e.g. "(min-width: 1024px) 540px, 100vw".
  sizes: string;
  className?: string;
  preload?: boolean;
};

// Art-directed image: a different file for mobile, tablet (768px) and desktop (1024px).
function ResponsiveImage({ image, sizes, className, preload }: ResponsiveImageProps) {
  const common = { alt: image.alt ?? "", sizes };

  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: image.desktop.url, width: image.desktop.width, height: image.desktop.height });
  const {
    props: { srcSet: tablet },
  } = getImageProps({ ...common, src: image.tablet.url, width: image.tablet.width, height: image.tablet.height });
  const { props: mobile } = getImageProps({
    ...common,
    src: image.mobile.url,
    width: image.mobile.width,
    height: image.mobile.height,
    loading: preload ? "eager" : "lazy",
    fetchPriority: preload ? "high" : undefined,
  });

  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        srcSet={desktop}
        sizes={sizes}
        width={image.desktop.width}
        height={image.desktop.height}
      />
      <source
        media="(min-width: 768px)"
        srcSet={tablet}
        sizes={sizes}
        width={image.tablet.width}
        height={image.tablet.height}
      />
      <img {...mobile} alt={common.alt} className={className} />
    </picture>
  );
}

export default ResponsiveImage;
