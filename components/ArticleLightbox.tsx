export type ArticleLightboxItem = { src: string; alt?: string; caption?: string };

export function ArticleLightbox(_props: {
  items: ArticleLightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  return null;
}
