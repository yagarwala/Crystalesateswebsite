import { BASE } from "@/lib/site";
import type { ExperienceImage } from "@/lib/experience-images";

function withBase(value: string | undefined) {
  if (!value) return undefined;
  return value.replace(/(^|,\s*)(\/)/g, `$1${BASE}$2`);
}

export function ExperiencePicture({
  image,
  alt,
  className = "",
  eager = false,
  sizes,
  fit = "cover",
  objectPosition,
}: {
  image: ExperienceImage;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
  objectPosition?: string;
}) {
  const src = `${BASE}${image.src}`;
  const srcSet = withBase(image.srcSet);
  const avif = withBase(image.avifSrcSet ?? (image.avif ? `${image.avif}` : undefined));
  return (
    <picture>
      {image.avif && (
        <source type="image/avif" srcSet={image.avifSrcSet ? avif : `${BASE}${image.avif}`} sizes={sizes} />
      )}
      {srcSet && <source type="image/webp" srcSet={srcSet} sizes={sizes} />}
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        draggable={false}
        style={objectPosition ? { objectPosition } : undefined}
        className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
      />
    </picture>
  );
}
