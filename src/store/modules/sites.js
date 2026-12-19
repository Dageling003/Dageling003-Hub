import { defineStore } from "pinia";

export const useSiteStore = defineStore("sites", {
  state: () => ({
    list: [
      {
        name: "NGINXConfig",
        url: "https://nginxconfig.io",
        icon: "N",
        desc: "生成代理、HTTPS 与缓存配置。",
        cat: "开发工具",
        tags: ["#开源"],
      },
      {
        name: "Devhints",
        url: "https://devhints.io",
        icon: "D",
        desc: "速查命令、快捷键与代码示例。",
        cat: "开发工具",
        tags: ["#速查", "#学习"],
      },
      {
        name: "GitHub",
        url: "https://github.com",
        icon: "🐙",
        desc: "代码托管与协作平台。",
        cat: "开发工具",
        tags: ["#开源"],
      },
      {
        name: "MDN",
        url: "https://developer.mozilla.org",
        icon: "M",
        desc: "Web 技术权威文档。",
        cat: "学习与效率",
        tags: ["#速查", "#学习"],
      },
      {
        name: "JSON Crack",
        url: "https://jsoncrack.com",
        icon: "J",
        desc: "将嵌套数据展开成可缩放节点图。",
        cat: "数据处理",
        tags: ["#JSON", "#可视化"],
      },
      {
        name: "SQLite Viewer",
        url: "https://inloop.github.io/sqlite-viewer/",
        icon: "S",
        desc: "浏览器里直接查看数据库文件。",
        cat: "数据处理",
        tags: ["#SQLite"],
      },
      {
        name: "Excalidraw",
        url: "https://excalidraw.com",
        icon: "E",
        desc: "手绘风格白板，画草图聊方案。",
        cat: "设计协作",
        tags: ["#开源", "#白板", "#可视化"],
      },
      {
        name: "draw.io",
        url: "https://draw.io",
        icon: "📊",
        desc: "流程图、架构图绘制工具。",
        cat: "设计协作",
        tags: ["#可视化"],
      },
      {
        name: "番茄钟",
        url: "https://clock.mereith.com",
        icon: "🍅",
        desc: "专注计时器，配白噪声。",
        cat: "学习与效率",
        tags: ["#学习"],
      },
      {
        name: "DeepL",
        url: "https://www.deepl.com/translator",
        icon: "文",
        desc: "高质量 AI 翻译。",
        cat: "学习与效率",
        tags: ["#写作"],
      },
      {
        name: "Bangumi",
        url: "https://bangumi.tv",
        icon: "番",
        desc: "番剧、游戏、读物数据库。",
        cat: "休闲趣味",
        tags: ["#番剧", "#动漫"],
      },
      {
        name: "Phaser",
        url: "https://phaser.io",
        icon: "🎮",
        desc: "HTML5 游戏框架与示例。",
        cat: "休闲趣味",
        tags: ["#游戏"],
      },
    ],
    keyword: "",
    currentCat: "全部工具",
    currentTag: "",
  }),
  getters: {
    cats: (s) => ["全部工具", ...Array.from(new Set(s.list.map((i) => i.cat)))],
    tags: (s) => Array.from(new Set(s.list.flatMap((i) => i.tags))),
    filtered: (s) =>
      s.list.filter(
        (i) =>
          (s.currentCat === "全部工具" || i.cat === s.currentCat) &&
          (!s.currentTag || i.tags.includes(s.currentTag)) &&
          (!s.keyword ||
            i.name.toLowerCase().includes(s.keyword.toLowerCase()) ||
            i.desc.includes(s.keyword) ||
            i.tags.some((t) => t.includes(s.keyword))),
      ),
  },
  actions: {
    setKeyword(v) {
      this.keyword = v;
    },
    setCat(v) {
      this.currentCat = v;
    },
    setTag(v) {
      this.currentTag = this.currentTag === v ? "" : v;
    },
    reset() {
      this.keyword = "";
      this.currentCat = "全部工具";
      this.currentTag = "";
    },
  },
});
