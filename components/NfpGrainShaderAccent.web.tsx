import { useEffect, useState } from "react";
import { ShaderBackground } from "@/components/ui/grain-gradient-truchet";

/**
 * Subtle one-screen newspaper background accent (21st Grain Gradient · Truchet).
 * Skips WebGL when prefers-reduced-motion is set.
 */
export function NfpGrainShaderAccent() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setActive(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  if (!active) return null;

  return (
    <div className="ksm-nfp-grain-accent" aria-hidden>
      <ShaderBackground className="absolute inset-0 h-full w-full" />
    </div>
  );
}