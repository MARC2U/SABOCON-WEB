import Image from "next/image";

type Props = {
  url: string;
  alt: string;
  large?: boolean;
  aspectRatio?: number;
  sizes?: string;
  stretch?: boolean;
  loading?: "eager" | "lazy";
};

export function CmsImage({ url, alt, large = false, aspectRatio, sizes, stretch = false, loading }: Props) {
  const fit = large ? "contain" : "cover";
  const imageSizes = sizes ?? (large ? "(max-width: 860px) 90vw, 780px" : "(max-width: 640px) 46vw, (max-width: 1600px) 23vw, 365px");
  const image = <Image src={url} alt={alt} data-fit={fit} loading={loading} fill sizes={imageSizes} style={{ objectFit: fit }} />;

  return (
    <div className="cms-image" style={aspectRatio ? { aspectRatio } : undefined}>
      {stretch ? (
        <div className="project-image-layers">
          {image}
          <div className="project-image-stretch" aria-hidden="true">
            <Image src={url} alt="" fill sizes={imageSizes} style={{ objectFit: fit }} />
          </div>
        </div>
      ) : image}
    </div>
  );
}
