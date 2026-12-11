import Image from "next/image";

import { APP_SHOT } from "@/lib/media";

type PhoneShotProps = {
  src: string;
  alt: string;
  className?: string;
  preload?: boolean;
  sizes?: string;
};

/** Phone-framed app screen (screens are full-bleed 1320x2868 exports). */
export function PhoneShot({
  src,
  alt,
  className = "",
  preload = false,
  sizes = "(max-width: 900px) 40vw, 260px",
}: PhoneShotProps) {
  return (
    <div className={`ph ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        width={APP_SHOT.width}
        height={APP_SHOT.height}
        sizes={sizes}
        preload={preload}
      />
    </div>
  );
}
