import Image from "next/image";

/** App icon + wordmark. */
export function PulseLogo({ size = 34 }: { size?: number }) {
  return (
    <>
      <Image
        src="/brand/icon.png"
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size }}
        preload
      />
      <span>NUTRIVIBE</span>
    </>
  );
}
