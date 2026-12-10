import { NFP_TILE_MARK_SRC } from "@/lib/nfpTileMarkPaths";

export function nfpTileMarkSrc(mark: keyof typeof NFP_TILE_MARK_SRC): string {
  return NFP_TILE_MARK_SRC[mark];
}