import { CSS_VERSION } from "@/constants/CssVersion";
import { NFP_TILE_MARK_SRC } from "@/lib/nfpTileMarkPaths";

export function nfpTileMarkSrc(mark: keyof typeof NFP_TILE_MARK_SRC): string {
  const base = NFP_TILE_MARK_SRC[mark];
  return `${base}?v=${encodeURIComponent(CSS_VERSION)}`;
}