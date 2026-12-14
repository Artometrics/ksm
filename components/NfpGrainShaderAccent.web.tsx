import { useEffect, useState } from "react";
import { ShaderBackground } from "@/components/ui/grain-gradient-truchet";

/**
 * One-screen newspaper grain backdrop (21st Grain Gradient · Truchet).
 * Always mounted on web; freezes to a static frame when prefers-reduced-motion is on.
 */
export function NfpGrainShaderAccent() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div
      className={
        reducedMotion
          ? "ksm-nfp-grain-accent ksm-nfp-grain-accent--static"
          : "ksm-nfp-grain-accent"
      }
      aria-hidden
    >
      <ShaderBackground
        className="absolute inset-0 h-full w-full"
        timeScale={reducedMotion ? 0 : undefined}
        staticTime={1.35}
      />
    </div>
  );
}