const demoTabs = [
  {
    id: 1,
    url: 'https://docs.google.com/spreadsheets/d/dangsheng-new-manager-training',
    title: '当升科技新晋经理培训名单 - Google Sheets',
    windowId: 1,
    active: false,
  },
  {
    id: 2,
    url: 'https://chatgpt.com/c/codex-chrome-extension-tabs',
    title: 'Codex Chrome Extension 标签管理方案',
    windowId: 1,
    active: false,
  },
  {
    id: 3,
    url: 'https://github.com/zarazhangrui/tab-out',
    title: 'zarazhangrui/tab-out: Chrome tab dashboard',
    windowId: 1,
    active: false,
  },
  {
    id: 4,
    url: 'https://claude.ai/chat/leadership-training-agent',
    title: 'Claude - 企业出海领导力培训 Agent',
    windowId: 1,
    active: false,
  },
  {
    id: 5,
    url: 'https://mp.weixin.qq.com/s/training-case',
    title: '央企出海培训案例与课程体系设计',
    windowId: 1,
    active: false,
  },
  {
    id: 6,
    url: 'https://www.xiaohongshu.com/explore/marketing-content',
    title: '小红书 内容营销 选题参考',
    windowId: 1,
    active: false,
  },
  {
    id: 7,
    url: 'https://www.youtube.com/watch?v=leadership-framework',
    title: 'Leadership Framework for New Managers - YouTube',
    windowId: 1,
    active: false,
  },
  {
    id: 8,
    url: 'https://github.com/zarazhangrui/tab-out',
    title: 'zarazhangrui/tab-out: Chrome tab dashboard',
    windowId: 1,
    active: false,
  },
  {
    id: 9,
    url: 'https://www.linkedin.com/',
    title: 'LinkedIn',
    windowId: 1,
    active: false,
  },
  {
    id: 10,
    url: 'https://www.baidu.com/s?wd=新能源%20出海%20管理培训',
    title: '新能源 出海 管理培训 - 百度搜索',
    windowId: 1,
    active: true,
  },
  {
    id: 11,
    url: 'https://www.zhihu.com/search?q=%E5%A4%AE%E4%BC%81%E5%87%BA%E6%B5%B7%E8%B7%A8%E6%96%87%E5%8C%96',
    title: '央企出海跨文化沟通 - 知乎搜索',
    windowId: 1,
    active: false,
  },
  {
    id: 12,
    url: 'https://www.google.com/search?q=Chrome+extension+tabs+storage+local',
    title: 'Chrome extension tabs storage local - Google Search',
    windowId: 1,
    active: false,
  },
];

const demoStorage = {
  deferred: [
    {
      id: 'demo-1',
      url: 'https://developer.chrome.com/docs/extensions/reference/api/tabs',
      title: 'Chrome tabs API 文档',
      savedAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
      completed: false,
      dismissed: false,
    },
    {
      id: 'demo-2',
      url: 'https://github.com/zarazhangrui/tab-out',
      title: 'Tab Out 原始项目',
      savedAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
      completed: true,
      completedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      dismissed: false,
    },
  ],
};

const demoBookmarks = [
  {
    id: '0',
    title: '',
    children: [
      {
        id: '1',
        title: 'iMorgan 工作台',
        children: [
          { id: '11', title: '当升科技新晋经理培训名单', url: 'https://docs.google.com/spreadsheets/d/dangsheng-new-manager-training' },
          { id: '12', title: '当升科技客户分析报告', url: 'https://example.com/当升科技-客户分析报告' },
          { id: '13', title: '中交海外项目经理沟通培训', url: 'https://example.com/中交-海外项目经理-培训' },
        ],
      },
      {
        id: '2',
        title: 'AI 工具',
        children: [
          { id: '21', title: 'OpenAI Codex', url: 'https://chatgpt.com/c/codex-chrome-extension-tabs' },
          { id: '22', title: 'Claude Code', url: 'https://claude.ai/chat/leadership-training-agent' },
          { id: '23', title: 'Tab Out GitHub', url: 'https://github.com/zarazhangrui/tab-out' },
        ],
      },
      {
        id: '3',
        title: '课程研究',
        children: [
          { id: '31', title: '央企出海跨文化沟通', url: 'https://www.zhihu.com/search?q=央企出海跨文化' },
          { id: '32', title: '领导力框架资料', url: 'https://www.youtube.com/watch?v=leadership-framework' },
          { id: '33', title: '新能源出海管理培训', url: 'https://www.baidu.com/s?wd=新能源%20出海%20管理培训' },
        ],
      },
      {
        id: '4',
        title: '市场内容',
        children: [
          { id: '41', title: '小红书内容营销选题', url: 'https://www.xiaohongshu.com/explore/marketing-content' },
          { id: '42', title: 'SEO 关键词研究', url: 'https://www.google.com/search?q=ai+seo+content+strategy' },
        ],
      },
    ],
  },
];

const demoVisitCounts = {
  'https://docs.google.com/spreadsheets/d/dangsheng-new-manager-training': 42,
  'https://example.com/当升科技-客户分析报告': 31,
  'https://chatgpt.com/c/codex-chrome-extension-tabs': 56,
  'https://claude.ai/chat/leadership-training-agent': 27,
  'https://github.com/zarazhangrui/tab-out': 18,
  'https://www.zhihu.com/search?q=央企出海跨文化': 16,
  'https://www.youtube.com/watch?v=leadership-framework': 11,
  'https://www.xiaohongshu.com/explore/marketing-content': 9,
  'https://www.google.com/search?q=ai+seo+content+strategy': 7,
};

const demoBookmarkEvent = {
  addListener() {},
};

window.chrome = {
  runtime: { id: 'imorgan-tab-hub-demo' },
  tabs: {
    async query() {
      return demoTabs;
    },
    async remove(ids) {
      const removeIds = new Set(Array.isArray(ids) ? ids : [ids]);
      for (let i = demoTabs.length - 1; i >= 0; i--) {
        if (removeIds.has(demoTabs[i].id)) demoTabs.splice(i, 1);
      }
    },
    async update(id, updateInfo) {
      demoTabs.forEach(tab => { tab.active = tab.id === id && !!updateInfo.active; });
    },
  },
  windows: {
    async getCurrent() {
      return { id: 1 };
    },
    async update() {},
  },
  storage: {
    local: {
      async get(key) {
        if (Array.isArray(key)) {
          return Object.fromEntries(key.map(k => [k, demoStorage[k]]));
        }
        if (typeof key === 'string') return { [key]: demoStorage[key] };
        return { ...demoStorage };
      },
      async set(values) {
        Object.assign(demoStorage, values);
      },
    },
  },
  bookmarks: {
    async getTree() {
      return demoBookmarks;
    },
    async remove(id) {
      function removeFrom(nodes) {
        for (const node of nodes) {
          if (!node.children) continue;
          const idx = node.children.findIndex(child => child.id === id);
          if (idx >= 0) {
            node.children.splice(idx, 1);
            return true;
          }
          if (removeFrom(node.children)) return true;
        }
        return false;
      }
      removeFrom(demoBookmarks);
    },
    onCreated: demoBookmarkEvent,
    onRemoved: demoBookmarkEvent,
    onChanged: demoBookmarkEvent,
    onMoved: demoBookmarkEvent,
  },
  history: {
    async search() {
      return Object.entries(demoVisitCounts).map(([url, visitCount]) => ({
        id: url,
        url,
        title: url,
        visitCount,
        typedCount: Math.max(0, Math.floor(visitCount / 8)),
        lastVisitTime: Date.now(),
      })).concat([
        {
          id: 'excluded-demo',
          url: 'https://www.youjizz.com/',
          title: 'Excluded site',
          visitCount: 99,
          typedCount: 8,
          lastVisitTime: Date.now(),
        },
      ]);
    },
    async getVisits({ url }) {
      const count = demoVisitCounts[url] || 0;
      return Array.from({ length: count }, (_, index) => ({
        visitId: String(index),
        visitTime: Date.now() - (index % 5) * 86400000,
      }));
    },
  },
  action: {
    async setBadgeText() {},
    async setBadgeBackgroundColor() {},
  },
};
