const META = {
  1: { emoji: '🔥', theme: 'hot', label: '热销' },
  2: { emoji: '📱', theme: 'digital', label: '数码' },
  3: { emoji: '👟', theme: 'fashion', label: '服饰' },
  4: { emoji: '💄', theme: 'beauty', label: '美妆' },
};

export function getCategoryMeta(id) {
  return META[id] || { emoji: '🏷', theme: 'default', label: '好物' };
}

/** @deprecated 使用 getCategoryMeta */
export function getCategoryIcon(id) {
  return `/static/category/${META[id]?.theme || 'hot'}.png`;
}
