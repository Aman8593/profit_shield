import Link from "next/link";
import Image from "next/image";
import site from "@/content/site.json";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`logo ${inverse ? "logo-inverse" : ""}`} href="/" aria-label={`${site.name} home`}>
      <span className="brand-logo-frame">
        <Image
          className="brand-logo"
          src={site.logo}
          alt={`${site.name} logo`}
          width={64}
          height={64}
          priority
        />
      </span>
      <span className="logo-copy">
        <strong>{site.name}</strong>
        <small>{site.tagline}</small>
      </span>
    </Link>
  );
}
