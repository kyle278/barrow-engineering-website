import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  compact?: boolean;
  className?: string;
  priority?: boolean;
};

export function Logo({ compact = false, className, priority = false }: LogoProps) {
  const src = compact ? "/logo/barrow-logo-mark.svg" : "/logo/barrow-logo-horizontal.svg";
  const width = compact ? 42 : 220;
  const height = compact ? 42 : 48;

  return (
    <Link href="/" className={`inline-flex items-center ${className ?? ""}`.trim()} aria-label="Barrow Engineering home">
      <Image src={src} alt="Barrow Engineering" width={width} height={height} priority={priority} />
    </Link>
  );
}
