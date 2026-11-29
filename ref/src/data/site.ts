export const siteInfo = {
  name: '网站名称',
  englishName: 'Website Framework',
  eyebrow: 'YOUR ORGANIZATION',
  description: '网站设计框架示例。替换内容后可用于自己的站点。',
};

export const navItems = [
  { label: '首页', href: '/' },
  { label: '内容归档', href: '/archive' },
  { label: '作品展示', href: '/showcase' },
  { label: '团队成员', href: '/committee' },
  { label: '联系我们', href: '/contact' },
];

export const sessions = [
  { number: '01', title: '栏目一', description: '在这里填写栏目介绍。', speaker: '示例说明', time: 'SECTION ONE' },
  { number: '02', title: '栏目二', description: '在这里填写栏目介绍。', speaker: '示例说明', time: 'SECTION TWO' },
  { number: '03', title: '栏目三', description: '在这里填写栏目介绍。', speaker: '示例说明', time: 'SECTION THREE' },
  { number: '04', title: '栏目四', description: '在这里填写作品介绍和相关说明。', speaker: '示例说明', time: 'SECTION FOUR' },
  { number: '05', title: '栏目五', description: '在这里填写栏目介绍。', speaker: '示例说明', time: 'SECTION FIVE', href: '/archive', action: '查看内容归档' },
];

export const archiveItems = [
  {
    slug: 'example-two', edition: '示例二', date: '2000.02.01', publishedDate: '2000.02.02',
    title: '示例归档二', summary: '这里是归档内容的摘要，可替换为自己的文字。', tags: ['分类一', '分类二'],
    venue: '示例地点', cover: '/images/placeholder-2.svg', reportSlug: 'example-two',
    materials: [{ title: '示例附件', attachment: undefined }],
    agenda: [
      { resourceId: 'example-1', type: '类别一', title: '示例作品一', speaker: '示例作者' },
      { resourceId: 'example-2', type: '类别二', title: '示例作品二', speaker: '示例作者' },
      { resourceId: 'example-3', type: '类别一', title: '示例作品三', speaker: '示例作者' },
    ],
  },
  {
    slug: 'example-one', edition: '示例一', date: '2000.01.01', publishedDate: '2000.01.02',
    title: '示例归档一', summary: '这里是另一条归档内容的摘要，用于展示列表与详情页面。', tags: ['分类三'],
    venue: '示例地点', cover: '/images/placeholder-3.svg', reportSlug: 'example-one',
    materials: [{ title: '示例附件', attachment: undefined }],
    agenda: [
      { resourceId: 'example-4', type: '类别二', title: '示例作品四', speaker: '示例作者' },
      { resourceId: 'example-5', type: '类别三', title: '示例作品五', speaker: '示例作者' },
      { resourceId: 'example-6', type: '类别三', title: '示例作品六', speaker: '示例作者' },
    ],
  },
];

export const members = ['成员一', '成员二', '成员三', '成员四', '成员五', '成员六'].map(name => ({ name }));

export const showcases = [
  { id: 'example-1', type: '类别一', tags: ['分类一'], title: '示例作品一', author: '示例作者', identity: '示例身份', summary: '这里填写作品摘要，介绍内容和展示重点。', attachment: null, reportSlug: 'example-two' },
  { id: 'example-2', type: '类别二', tags: ['分类二'], title: '示例作品二', author: '示例作者', identity: '示例身份', summary: '这里填写作品摘要，介绍内容和展示重点。', attachment: null, reportSlug: 'example-two' },
  { id: 'example-3', type: '类别一', tags: ['分类一'], title: '示例作品三', author: '示例作者', identity: '示例身份', summary: '这里填写作品摘要，介绍内容和展示重点。', attachment: null, reportSlug: 'example-two' },
  { id: 'example-4', type: '类别二', tags: ['分类二'], title: '示例作品四', author: '示例作者', identity: '示例身份', summary: '这里填写作品摘要，介绍内容和展示重点。', attachment: null, reportSlug: 'example-one' },
  { id: 'example-5', type: '类别三', tags: ['分类三'], title: '示例作品五', author: '示例作者', identity: '示例身份', summary: '这里填写作品摘要，介绍内容和展示重点。', attachment: null, reportSlug: 'example-one' },
  { id: 'example-6', type: '类别三', tags: ['分类三'], title: '示例作品六', author: '示例作者', identity: '示例身份', summary: '这里填写作品摘要，介绍内容和展示重点。', attachment: null, reportSlug: 'example-one' },
];

export const sponsors = [
  { name: '示例伙伴', label: '合作伙伴', logo: '/images/partner-placeholder.svg' },
];
