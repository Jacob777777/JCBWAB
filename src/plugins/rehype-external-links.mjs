// 為外部連結自動加上 target 與 rel：
// - 一般官方檢驗查詢資源（如 .gov.tw）加上 noopener noreferrer
// - 其他外部導購 / 聯盟連結加上 sponsored nofollow noopener noreferrer
export default function rehypeExternalLinks({ hosts = [], infoSuffixes = ['.gov.tw'] } = {}) {
  const parseHost = (href) => {
    if (typeof href !== 'string') return null;
    if (!/^(https?:)?\/\//i.test(href)) return null;
    try {
      return new URL(href, 'https://placeholder.invalid').hostname.toLowerCase();
    } catch {
      return null;
    }
  };
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const host = parseHost(node.properties?.href);
      if (host && !hosts.includes(host)) {
        node.properties.target = '_blank';
        const isInfo = infoSuffixes.some((suffix) => host === suffix.slice(1) || host.endsWith(suffix));
        node.properties.rel = isInfo
          ? ['noopener', 'noreferrer']
          : ['sponsored', 'nofollow', 'noopener', 'noreferrer'];
      }
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}
