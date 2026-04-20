import Image from "next/image";

type Props = {
  className?: string;
  height?: number;
  width?: number;
};

/**
 * PwC logo — loads /public/pwc-logo.png.
 *
 * ▶ Setup:
 *   Drop your PwC logo file at: site/public/pwc-logo.png
 *   (PNG with transparent background recommended.
 *    SVG also works — just change the src extension.)
 *
 *   The width/height props are the rendered size in the UI.
 *   The intrinsic image can be any resolution — Next.js will optimize it.
 */
export function PwcLogo({ className = "", height = 44, width = 100 }: Props) {
  return (
    <Image
      src="/pwc-logo.png"
      alt="PwC"
      width={width}
      height={height}
      priority
      className={className}
      style={{ height, width: "auto" }}
    />
  );
}
