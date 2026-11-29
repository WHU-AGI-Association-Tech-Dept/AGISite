export const site = {
  name: '武汉大学 AGI 协会',
  shortName: 'AGI 协会',
  englishName: 'WHU AGI ASSOCIATION',
  description: '交流想法，动手实践，一起探索人工智能。',
  repository: 'https://github.com/WHU-AGI-Association-Tech-Dept/AGISite',
};

export const navigation = [
  { href: '/about', label: '关于我们', english: 'About us', description: '认识协会与我们关注的问题' },
  { href: '/departments', label: '我们的部门', english: 'Departments', description: '找到适合自己的参与方式' },
  { href: '/showcase', label: '成果展示', english: 'Showcase', description: '看看想法如何成为作品' },
  { href: '/events', label: '近期活动', english: 'Events', description: '下一次交流，从这里开始' },
];

export const departments = [
  { id: 'technology', image: '/images/work-assistant.svg', name: '技术部', english: 'Technology', description: '围绕具体问题协作开发，在项目中学习和分享技术。', topics: ['项目开发', '技术分享', '开源协作'], note: '具体职能与介绍待补充。' },
  { id: 'research', image: '/images/work-reading.svg', name: '学术交流方向', english: 'Research & learning', description: '从论文阅读和主题讨论开始，梳理问题，交流理解。', topics: ['论文共读', '专题讨论', '学习记录'], note: '示例方向，正式部门设置待确认。' },
  { id: 'community', image: '/images/work-experiment.svg', name: '活动与运营方向', english: 'Community', description: '组织交流活动，记录协会的实践，让更多人参与进来。', topics: ['活动策划', '内容记录', '对外交流'], note: '示例方向，正式部门设置待确认。' },
];

export type Work = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  author: string;
  image: string;
  tags: string[];
  example: boolean;
};

export const works: Work[] = [
  { slug: 'campus-assistant', title: '让校园知识，更容易找到', category: '项目作品', summary: '一个校园知识助手的展示示例，演示项目摘要、技术标签和成员署名。', description: '这里将介绍作品希望解决的问题、实现过程与使用方式。正式内容由成员提交后补充。当前页面仅用于确认成果详情页的结构。', author: '示例成员', image: '/images/work-assistant.svg', tags: ['智能体', '应用开发'], example: true },
  { slug: 'reading-notes', title: '把读过的论文，变成可以讨论的问题', category: '学习记录', summary: '一组论文共读笔记的展示示例，让阅读过程也能被看见。', description: '这里可以记录论文的主要问题、阅读笔记和讨论所得，附上原文链接与相关资料。当前内容为页面结构示例。', author: '示例小组', image: '/images/work-reading.svg', tags: ['论文共读', '研究笔记'], example: true },
  { slug: 'interaction-lab', title: '从一次交互实验开始', category: '实验探索', summary: '一个多模态交互实验的展示示例，记录尝试、观察与下一步想法。', description: '这里可以展示实验设置、交互演示、观察结果和仍待解决的问题。当前内容为页面结构示例。', author: '示例成员', image: '/images/work-experiment.svg', tags: ['多模态', '交互实验'], example: true },
];

export const events = [
  { slug: 'reading-meetup', title: '围坐下来，聊一篇论文', type: '论文共读', summary: '从一个研究问题出发，分享各自读到的内容与疑问。', location: '地点待定', date: '时间待定', image: '/images/work-reading.svg', example: true },
  { slug: 'project-open-day', title: '带上你的项目，来交流一下', type: '项目交流', summary: '展示正在做的东西，也聊聊还没有解决的问题。', location: '地点待定', date: '时间待定', image: '/images/work-assistant.svg', example: true },
];
