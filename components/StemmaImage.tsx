"use client";

import { useState } from "react";
import StemmaPlaceholder from "@/components/StemmaPlaceholder";

type StemmaImageProps = {
  comune: string;
  slug: string;
  className?: string;
};

export default function StemmaImage({ comune, slug, className }: StemmaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <StemmaPlaceholder comune={comune} />;
  }

  return (
    <img
      src={`/stemmi/${slug}.png`}
      alt={`Stemma di ${comune}`}
      className={className ?? "mx-auto h-24 w-24 rounded object-contain"}
      onError={() => setHasError(true)}
    />
  );
}
