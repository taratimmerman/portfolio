type RevealScrollInput = {
  itemLeft: number;
  itemWidth: number;
  viewWidth: number;
  current: number;
};

export function getRevealScrollLeft({
  itemLeft,
  itemWidth,
  viewWidth,
  current,
}: RevealScrollInput): number {
  if (itemLeft >= current && itemLeft + itemWidth <= current + viewWidth) {
    return current;
  }

  if (itemLeft < current) {
    return itemLeft;
  }

  return itemLeft + itemWidth - viewWidth;
}
