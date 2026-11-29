export type DemoDraft = {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  url: string;
  updatedAt: string;
};

export const draftCategories = ['项目作品', '学习记录', '实验探索'];

export function validateDraft(input: Omit<DemoDraft, 'id' | 'updatedAt'>) {
  if (!input.title.trim()) return '请填写成果名称。';
  if (input.title.trim().length > 80) return '成果名称请控制在 80 字以内。';
  if (!draftCategories.includes(input.category)) return '请选择成果类型。';
  if (!input.summary.trim()) return '请填写成果摘要。';
  if (input.summary.trim().length > 240) return '成果摘要请控制在 240 字以内。';
  if (input.description.length > 10000) return '详细介绍请控制在 10000 字以内。';
  if (input.url.trim()) {
    try {
      const url = new URL(input.url.trim());
      if (!['https:', 'http:'].includes(url.protocol)) return '成果链接请使用 http 或 https 地址。';
    } catch {
      return '请填写完整的成果链接，例如 https://example.com。';
    }
  }
  return '';
}

export function readDrafts(value: string | null): DemoDraft[] {
  try {
    const parsed: unknown = JSON.parse(value ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is DemoDraft => {
      if (!item || typeof item !== 'object') return false;
      if (!['id', 'title', 'category', 'summary', 'description', 'url', 'updatedAt'].every(key => typeof item[key] === 'string')) return false;
      return !validateDraft(item) && Number.isFinite(Date.parse(item.updatedAt));
    });
  } catch {
    return [];
  }
}

export function filterWorks<T extends { title: string; category: string; summary: string; tags: string[] }>(items: T[], query: string, category: string) {
  const search = query.trim().toLocaleLowerCase();
  return items.filter(item => (!category || item.category === category) && (!search || `${item.title} ${item.summary} ${item.tags.join(' ')}`.toLocaleLowerCase().includes(search)));
}
