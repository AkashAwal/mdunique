import Image from "next/image";
import { site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return <Image src="/logo.png" alt={site.name} width={694} height={190} sizes="240px" loading="eager" className={`w-auto ${className}`} />;
}
