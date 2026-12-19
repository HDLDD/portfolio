const CATS = [
  { id: 'all', label: '全部' },
  { id: 'learning', label: '学习产品' },
  { id: 'video', label: '视频课程' },
  { id: '3d', label: '3D 与交互' },
  { id: 'research', label: '研究与理论' },
  { id: 'engineering', label: '工程与硬件' },
];

const CAT_LABEL = Object.fromEntries(CATS.map(c => [c.id, c.label]));

const STATUS = {
  active: { label: '维护中', cls: 'status-active' },
  done: { label: '已完成', cls: 'status-done' },
  archived: { label: '已归档 · 不再维护', cls: 'status-archived' }
};

const WORKS = [
  {
    id: 'nativethink',
    status: 'active',
    cat: 'learning',
    title: 'NativeThink',
    sub: '用母语思维，说地道英语',
    cover: 'assets/img/covers/native.webp',
    summary: '从思维方式入手的英语训练应用：15 个母语思维模式、八个练习面、SM-2 复习，覆盖 Web / Electron / Android。',
    stats: ['Web · Electron · Android', '15 个训练模式', 'SM-2 排期'],
    details: [
      '不是背单词或刷语法，而是围绕检测、转译、反翻译、还原、长文对话等练习面训练英语思维。',
      '完整覆盖 React 前端、Electron 桌面端、Capacitor Android APK、Cloudflare Functions 与离线词库。',
      '公开仓库 HDLDD/NativeThink；安装包发布在 HDLDD/downloads。'
    ],
    links: [
      { label: 'GitHub 仓库', href: 'https://github.com/HDLDD/NativeThink' },
      { label: '安装包仓库', href: 'https://github.com/HDLDD/downloads' }
    ],
    tags: ['native', 'english', '英语', '学习', 'app', 'sm-2', 'android', 'electron']
  },
  {
    id: 'cetexam',
    status: 'archived',
    cat: 'learning',
    title: 'CetExam / CetThink',
    sub: '四六级备考应用',
    cover: 'assets/img/covers/cetexam.webp',
    summary: 'CET-first 的四六级备考产品：真题、模拟、词汇、训练工具与记录六大分区，离线词库、SM-2 与 sherpa-onnx 朗读。',
    stats: ['6 大分区', '20 套真题分析', 'Android · Capacitor'],
    details: [
      'CetExam 是主力版：真题与自编模拟严格分开，20 套真题结构校验与主题热度分析，题库覆盖听力、阅读、完形、听写、翻译、写作、语法。',
      'CetThink 是公开的独立旧版，功能已被 CetExam 继承并扩展，同时保留为数据迁移来源。',
      '工程约束、验收记录与真机测试文档完整，已通过多轮浏览器与真机验收。'
    ],
    links: [
      { label: 'CetThink 仓库', href: 'https://github.com/HDLDD/CetThink' },
      { label: '安装包仓库', href: 'https://github.com/HDLDD/downloads' }
    ],
    tags: ['cet', '四级', '六级', '考试', '真题', '词汇', 'android', 'capacitor']
  },
  {
    id: 'study-agent',
    status: 'archived',
    cat: 'learning',
    title: 'Study Agent',
    sub: '对话式学习助手',
    cover: 'assets/img/covers/study-agent.svg',
    summary: '把知识讲透，再写进你的 Obsidian：五件套图文讲解、知识树、按分支生成复习资料、会话归档与向量索引。',
    stats: ['五件套讲解', '知识树', '流式复习资料'],
    details: [
      '讲透式讲解后询问并把结构化笔记写入 Obsidian vault；支持 KaTeX 公式、知识树折叠、子对话与收纳夹。',
      '每个知识树节点可单独生成复习资料，汇总要点清单、快问快答、易错点与公式速查表。',
      '由 Python 后端与桌面端组成，默认写入 D:\\Study vault；与 study-agent Skill 使用同一份笔记格式。'
    ],
    links: [],
    tags: ['study', 'agent', '学习', 'obsidian', '笔记', '知识树', '复习']
  },
  {
    id: 'comm-video',
    status: 'archived',
    cat: 'video',
    title: '《通信原理》长视频',
    sub: '8 小时 29 分 · 14 章 227 场',
    cover: 'assets/img/covers/comm.webp',
    summary: '覆盖樊昌信第 7 版第 1–13 章的系统讲解长片，1080p30、逐句配音与 8,511 条字幕，全部由程序化动画生成。',
    stats: ['8h29m', '14 章 / 227 场', '917,546 帧'],
    details: [
      '−16.0 LUFS，配套 14 份教案、SRT 与 13 章审计脚本。',
      '采用解说词单一数据源 → 配音时长驱动时间轴 → 动画节拍钉在台词上 → 分段渲染 → 两遍 loudnorm。',
      '同一套 pipeline 已复用于电磁场、DSP、复数变换、光纤通信等系列。'
    ],
    links: [],
    tags: ['通信原理', '视频', '长片', 'remotion', '课程', '配音', '字幕']
  },
  {
    id: 'video-series',
    status: 'archived',
    cat: 'video',
    title: '分集课程 · 复数变换 / DSP / 光纤通信',
    sub: '把公式、波形和机制做成能动起来的图',
    cover: 'assets/img/covers/series.webp',
    summary: '复数变换 6 集、DSP 8 集、光纤通信多集、电磁场分章、信号与系统等系列讲解视频。',
    stats: ['复数变换 6 集', 'DSP 8 集', '光纤 + 电磁场'],
    details: [
      '每条视频由 SCRIPT.md 驱动，TTS 逐句配音，动画节拍对齐台词；公式与图表全部经过程序计算和核对。',
      '覆盖真 3D 透视、电路/工程图可视化、波形/频谱/几何动画与跨集风格统一。',
      '混用 Remotion、Manim 与自研渲染引擎，统一输出 1080p 与 SRT。'
    ],
    links: [],
    tags: ['dsp', '复数变换', '光纤', '电磁场', '信号与系统', '视频', 'manim', '课程']
  },
  {
    id: 'video-studio',
    status: 'active',
    cat: 'video',
    title: '视频自动化 · video-studio',
    sub: '多引擎编排与交付体系',
    cover: 'assets/img/covers/video-studio.svg',
    summary: 'video-studio 总控台 + explainer-video-pipeline + manim-hybrid-pipeline + motion-polish：从剧本到成片的工业流水线。',
    stats: ['6 个视频 Skill', '多引擎混用', '抽帧 QA'],
    details: [
      'video-studio 把视频拆成 5–12 个镜头段，逐段选择 Manim / HyperFrames / Remotion / AI / 2D-3D 图解，最后按总时间轴合成。',
      'explainer-video-pipeline 负责长片讲解、分段渲染、断点续跑与 loudnorm；manim-hybrid-pipeline 用四道自动防线保障公式正确。',
      '全部已仓库化到 HDLDD/ai-skills。'
    ],
    links: [
      { label: 'ai-skills 仓库', href: 'https://github.com/HDLDD/ai-skills' }
    ],
    tags: ['video-studio', 'skill', '自动化', 'remotion', 'manim', 'hyperframes', '视频']
  },
  {
    id: 'farharbor',
    status: 'done',
    cat: '3d',
    title: '远汀号 · FARHARBOR 01',
    sub: '虚构民用深空移民母舰',
    cover: 'assets/img/covers/farharbor.webp',
    summary: '按米制建模的 7,441.8 米深空母舰：241 个网格对象、117 万三角面、双环反向旋转，可离线交互浏览与 Blender 分件编辑。',
    stats: ['7,441.8 m', '241 网格', '1.18M 三角面'],
    details: [
      '瓷白隔热板、深色梁架、铜色管道、橙色识别带；两座环形城区围绕固定船轴反向旋转。',
      'Explore.html 内嵌模型与查看器，支持 1–5 视角、双环旋转；Compare.html 对比新旧舰首，GLB 可导入其他软件。',
      'Python / bpy 源码可从零重建并自动校验。'
    ],
    links: [],
    tags: ['farharbor', '远汀号', '3d', 'blender', '飞船', '太空', '建模']
  },
  {
    id: 'orbit350',
    status: 'done',
    cat: '3d',
    title: 'Orbit 350',
    sub: '干扫吸尘机器人布局概念',
    cover: 'assets/img/covers/orbit.webp',
    summary: 'Ø350×100 mm 包络内的完整结构布局：12 个集合、开盖交互、爆炸图动画与 20 秒演示视频。',
    stats: ['Ø350 × 100 mm', '12 集合', '交叉筛查 0 碰撞'],
    details: [
      '包含驱动轮、边刷、滚刷、电池、主板、尘盒、风机等总成；check.json 记录装配极值与静态相交筛查。',
      'Blender 时间轴 1 帧装配、90–118 帧展开、182 帧复位；Orbit.html 支持开盖、单独查看与拆解滑杆。',
      '产品空间布局概念，内部模块为示意尺寸，打样前需实物复核。'
    ],
    links: [],
    tags: ['orbit', '350', '3d', 'blender', '机器人', '吸尘器', '工业设计']
  },
  {
    id: 'rainport',
    status: 'done',
    cat: '3d',
    title: 'RainPort · 夜泊便利店',
    sub: '暴雨夜街角 3D 交互场景',
    cover: 'assets/img/covers/rainport.webp',
    summary: '可离线浏览的雨夜便利店：实时降雨与湿路反射、四机位切换、店内暖光与 45 张内嵌贴图的 Blender 场景。',
    stats: ['4 机位', '实时雨滴与涟漪', 'Three.js 单文件'],
    details: [
      'RainPort.html 支持拖动环视、滚轮缩放、1–4 切换街景/檐下/店内/侧街、R 开关降雨。',
      '同一模型同步导出 .blend / .glb 与网页；Night.png 与 View0–3.png 为实机渲染。',
      '与「榕湾里」共享店面、货架与商品包装资产。'
    ],
    links: [],
    tags: ['rainport', '便利店', '3d', 'three.js', 'blender', '雨夜', '场景']
  },
  {
    id: 'yebo',
    status: 'done',
    cat: '3d',
    title: '榕湾里 · 城中村雨夜',
    sub: '可步行的岭南城中村街区',
    cover: 'assets/img/covers/yebo.webp',
    summary: '从村口灯笼走到老榕树肠粉摊、烧烤店与公祠：WASD 步行、地图跳转、手机摇杆与动态雨夜。',
    stats: ['6 个预设机位', '可步行街区', '移动端摇杆'],
    details: [
      '街巷、便利店、洗衣房、理发店、公祠与摊位的简化碰撞；行人按固定路线往返。',
      'Rongwan.html 单文件离线运行；Rongwan.blend 含六台相机、湿路材质与灯光。',
      '建筑与包装文字由 Canvas 绘制，沿用夜泊系列视觉资产。'
    ],
    links: [],
    tags: ['榕湾里', 'yebo', '城中村', '3d', 'three.js', 'blender', '岭南', '步行']
  },
  {
    id: 'kiln',
    status: 'done',
    cat: '3d',
    title: 'KILN · 旋坯',
    sub: '数字陶艺台',
    cover: 'assets/img/covers/kiln.webp',
    summary: '拖轮廓、拧棱纹、换釉色，实时生成闭合中空陶瓶；默认青花瓷，可导出 STL 与 2× PNG。',
    stats: ['5 种历史器形', '7 条参数滑杆', 'STL 导出'],
    details: [
      '玉壶春 / 梅瓶 / 胆瓶 / 蒜头瓶 / 钵五种器形；Catmull-Rom 轮廓编辑器与实时网格重建。',
      '青花、青瓷、月白、天青、柿红、墨釉等釉色与程序化钴蓝纹样；Blender 侧带形态键与 Cycles 棚拍渲染。',
      'Three.js r180 单文件网页，完全离线。'
    ],
    links: [],
    tags: ['kiln', '旋坯', '陶艺', '青花瓷', '3d', 'three.js', 'blender', '生成设计']
  },
  {
    id: 'cymatics',
    status: 'active',
    cat: '3d',
    title: '声形实验室 · Cymatics Lab',
    sub: '声音的几何',
    cover: 'assets/img/covers/cymatics.webp',
    summary: '用真实音频频谱与圆膜驻波模态驱动三维金属细沙、共振液面和磁流体；音频仅在本地处理。',
    stats: ['3 种介质', '8192 点 FFT', '在线可玩'],
    details: [
      '支持单频 / 扫频、本地文件、系统声音与麦克风；实时频谱、波节分析、模态追踪 (n, m) 与四个预设。',
      '8192 点 FFT、dBFS 刻度、二维声纹罗盘与三维 GPU 粒子场；支持全屏、画中画、保存图像与 15 秒录制。',
      '已上线 GitHub Pages，并在腾讯云提供国内直连镜像。'
    ],
    links: [
      { label: '在线体验', href: 'http://114.132.102.121:8000/cymatics-lab/' },
      { label: 'GitHub 仓库', href: 'https://github.com/HDLDD/cymatics-lab' }
    ],
    tags: ['声形', 'cymatics', '声音', '频率', '共振', 'fft', 'three.js', '物理']
  },
  {
    id: 'rabbit',
    status: 'done',
    cat: '3d',
    title: '龟兔赛跑',
    sub: '兔子骑单车 · 12 秒 3D 动画',
    cover: 'assets/img/covers/rabbit.webp',
    summary: '低多边形、柔和粉彩的原创 3D 短片：兔子骑红色复古单车打瞌睡，乌龟稳步冲线；全程序化建模、动画与音效。',
    stats: ['12 秒 · 1080p24', '288 帧', '全程序化声音'],
    details: [
      '兔子带两段 IK 蹬踏与睡觉闭眼 / 耳朵下垂；单车含链轮、链条、车篮与胡萝卜；乌龟有 11 块六边形盾片与终点跳跃。',
      '场景、彩带、云、远山与 120 BPM C 大调小乐队全部由脚本生成；附六格故事板、海报与可编辑 .blend。'
    ],
    links: [],
    tags: ['龟兔赛跑', '动画', '3d', 'blender', '短片', '短片', '程序化']
  },
  {
    id: 'book',
    status: 'archived',
    cat: 'research',
    title: '精神终于可以自洽的时代',
    sub: '文明论著 · v6.0 中英双语',
    cover: 'assets/img/covers/book.svg',
    summary: '从 v1 叙事史到 v6.0 公理化体系的哲学 / 制度理论著作：四分架构、六大未封闭缺口与自省篇。',
    stats: ['v6.0', '中英双语', 'CC BY 4.0'],
    details: [
      '底座 / 边界 / 出口 / 个体连续性协议四分架构；讨论硅基治理、净水厂边界、零退出成本与分布式审计。',
      '终章在册六大未封闭缺口；每轮把批评回写成机制，而非修辞。',
      '已在 GitHub 仓库与 Pages 公开发布，Release 附中英文全文。'
    ],
    links: [
      { label: 'GitHub 仓库', href: 'https://github.com/HDLDD/era-of-spiritual-self-consistency' },
      { label: '在线阅读', href: 'https://hdldd.github.io/era-of-spiritual-self-consistency/' }
    ],
    tags: ['理论', '著作', '哲学', '精神', '论文', '中英', 'v6']
  },
  {
    id: 'chromatic',
    status: 'archived',
    cat: 'research',
    title: '无彩色穿搭研究包',
    sub: 'PCI / AWP 量化研究',
    cover: 'assets/img/covers/chromatic.webp',
    summary: '把「为什么成年人总穿黑白灰」做成可复现研究：构念建立、测量协议、三种机制模型、12 张图与 576 色块标定实验。',
    stats: ['3 篇论文', '12 张图', '可复现 Python'],
    details: [
      '定义「色彩贫瘠」为几乎只穿无彩色三色，严格排除藏青 / 卡其 / 驼色等低彩度有彩色。',
      '包含 CIELAB / Oklab 指标、成像协议、信度与功效、机制模型、否定结果与声明台账（每个数字回源 assert）。',
      '实验材料包含离线判灰打分页与网络调查问卷，可直接发放。'
    ],
    links: [],
    tags: ['研究', '论文', '色彩', '无彩色', '穿搭', 'python', 'pci', '量化']
  },
  {
    id: 'ai-skills',
    status: 'active',
    cat: 'engineering',
    title: 'ai-skills · 33 个自建 Skill',
    sub: '把经验固化成可复用的 Agent 能力',
    cover: 'assets/img/covers/skills.svg',
    summary: '从视频自动化、课程笔记、学习产品到 3D、嵌入式、EDA 与桌面的 33 个自建 Skill，全部带 README 并仓库化。',
    stats: ['33 个 Skill', '6 大类', 'README 全齐'],
    details: [
      '视频 6 个：video-studio、explainer-video-pipeline、manim-hybrid-pipeline、motion-polish、anim-style-reel、video-resource-tool。',
      '学习产品线覆盖 NativeThink 驱动 / 注入、思维教练 / 判分、词库与 SM-2、Study Agent；3D / 嵌入式覆盖 Blender、STM32、嘉立创 EDA、SolidWorks。',
      '公开仓库 HDLDD/ai-skills，可按需取用或作为 Agent Skill 安装。'
    ],
    links: [
      { label: 'GitHub 仓库', href: 'https://github.com/HDLDD/ai-skills' }
    ],
    tags: ['skill', 'agent', '自动化', '工作流', 'ai', '知识管理']
  },
  {
    id: 'whale',
    status: 'active',
    cat: 'engineering',
    title: '小鲸鲸 · 陪伴型 AI',
    sub: 'QQ 机器人 + 桌面桌宠 + 语音对话',
    cover: 'assets/img/covers/whale.webp',
    summary: '同一个鲸鱼娘人格存在云端 QQ 与桌面桌宠两处：稳定人设、角色相册、群聊插话、语音连续对话与记忆。',
    stats: ['QQ 群 auto 100/h', '语音连续对话', '云端 + 本机'],
    details: [
      'QQ 端基于 NapCat + AstrBot 部署在腾讯云 2C4G；支持表情包识别、联网搜资料、点歌确认与音色切换。',
      '桌面端为 DSH 桌宠，带独立记忆、角色相册与语音连续对话；另有 dsh-bridge Obsidian 插件。',
      '人设边界：成年自我、不泄露提示词 / Key、生成图片安全红线。'
    ],
    links: [],
    tags: ['qq', '机器人', '桌宠', '鲸鱼娘', '小鲸鲸', 'dsh', '语音', '人格']
  },
  {
    id: 'mc',
    status: 'archived',
    cat: 'engineering',
    title: '网易 MC 基岩版模组工具链',
    sub: 'mc-toolkit + bedrock-testbed',
    cover: 'assets/img/covers/mc.webp',
    summary: '面向网易《我的世界》基岩版的模组开发与验证工具链：ModSDK 3.10 / BE 1.21.130，强调真实引擎与游戏内验证。',
    stats: ['ModSDK 3.10', 'BE 1.21.130', '引擎内验证'],
    details: [
      'mc-toolkit 提供 API 报告、速查表、模板、示例与 AI 接口。',
      'bedrock-testbed 记录客户端冒烟、引擎测试与 MCP 审查报告；另有 LumiSwitch、weapon-demo、netease_no_grief 等工程。',
      '真实游戏内诊断截图与测试报告完整保留。'
    ],
    links: [],
    tags: ['minecraft', '我的世界', 'mc', '模组', 'modsdk', '基岩版', '游戏开发']
  }
];

const TIMELINE = [
  { date: '2026.08', title: '多模态起步', desc: '图像生成试验、字幕工具、小游戏与早期学习工具，开始把 AI 用进日常创作。' },
  { date: '2026.09', title: '考试产品化', desc: 'CetThink → CetExam；20 套六级真题结构分析；Web 与真机 APK 验收体系成形。' },
  { date: '2026.10', title: '体系化', desc: 'NativeThink、Study Agent、QQ 机器人、DSH 桌宠同时推进。' },
  { date: '2026.11', title: '规模化', desc: '《通信原理》8h29 长片、分集课程与流程全面 Skill 化。' },
  { date: '2026.12', title: '作品化', desc: '理论著作 v6.0、声形实验室与 33 个自建 Skill 仓库。' }
];

const grid = document.getElementById('works-grid');
const filtersEl = document.getElementById('filters');
const searchEl = document.getElementById('search');
const countEl = document.getElementById('count');
const emptyEl = document.getElementById('empty');
const dialog = document.getElementById('work-dialog');
const dialogClose = document.getElementById('dialog-close');

let activeCat = 'all';
let query = '';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function renderFilters() {
  filtersEl.innerHTML = CATS.map(c => {
    const count = c.id === 'all' ? WORKS.length : WORKS.filter(w => w.cat === c.id).length;
    return `<button class="filter${c.id === activeCat ? ' active' : ''}" data-cat="${c.id}" role="tab" aria-selected="${c.id === activeCat}">${c.label} <span style="opacity:.65">${count}</span></button>`;
  }).join('');
  filtersEl.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      renderFilters();
      renderGrid();
    });
  });
}

function matchWork(w) {
  if (activeCat !== 'all' && w.cat !== activeCat) return false;
  if (!query) return true;
  const q = query.toLowerCase();
  const hay = [w.title, w.sub, w.summary, CAT_LABEL[w.cat], ...(w.tags || []), ...(w.stats || [])].join(' ').toLowerCase();
  return hay.includes(q);
}

function renderGrid() {
  const list = WORKS.filter(matchWork);
  countEl.textContent = `${list.length} / ${WORKS.length}`;
  emptyEl.hidden = list.length !== 0;
  grid.innerHTML = list.map((w, i) => `
    <article class="work-card card-reveal" data-id="${w.id}" tabindex="0" role="button" aria-label="查看 ${esc(w.title)} 详情">
      <div class="work-cover">
        <img src="${w.cover}" alt="${esc(w.title)} 封面" loading="lazy">
        <span class="work-cat">${esc(CAT_LABEL[w.cat])}</span>
        <span class="work-status ${STATUS[w.status].cls}">${esc(STATUS[w.status].label)}</span>
        <span class="work-open" aria-hidden="true">↗</span>
      </div>
      <div class="work-body">
        <h3 class="work-title">${esc(w.title)}</h3>
        <p class="work-sub">${esc(w.sub)}</p>
        <p class="work-summary">${esc(w.summary)}</p>
        <div class="work-stats">${w.stats.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      </div>
    </article>
  `).join('');
  grid.querySelectorAll('.work-card').forEach((card, i) => {
    const open = () => openWork(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    requestAnimationFrame(() => setTimeout(() => card.classList.add('visible'), Math.min(i * 35, 320)));
  });
}

function openWork(id) {
  const w = WORKS.find(x => x.id === id);
  if (!w) return;
  document.getElementById('dialog-cover').src = w.cover;
  document.getElementById('dialog-cover').alt = `${w.title} 封面`;
  document.getElementById('dialog-cat').textContent = CAT_LABEL[w.cat];
  document.getElementById('dialog-status').textContent = STATUS[w.status].label;
  document.getElementById('dialog-status').className = 'dialog-status ' + STATUS[w.status].cls;
  document.getElementById('dialog-subtitle').textContent = w.sub;
  document.getElementById('dialog-title').textContent = w.title;
  document.getElementById('dialog-summary').textContent = w.summary;
  document.getElementById('dialog-stats').innerHTML = w.stats.map(s => `<span>${esc(s)}</span>`).join('');
  document.getElementById('dialog-details').innerHTML = w.details.map(d => `<li>${esc(d)}</li>`).join('');
  const linksEl = document.getElementById('dialog-links');
  linksEl.innerHTML = w.links.length
    ? w.links.map(l => `<a href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)} ↗</a>`).join('')
    : '<span class="no-link">本地工程 · 暂无公开链接</span>';
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  document.body.style.overflow = 'hidden';
}

function closeWork() {
  if (dialog.open) dialog.close();
  document.body.style.overflow = '';
}

dialogClose.addEventListener('click', closeWork);
dialog.addEventListener('click', e => { if (e.target === dialog) closeWork(); });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });

searchEl.addEventListener('input', () => {
  query = searchEl.value.trim();
  renderGrid();
});

function renderTimeline() {
  document.getElementById('timeline-list').innerHTML = TIMELINE.map(t => `
    <li class="tl-item reveal">
      <div class="tl-date">${t.date}</div>
      <h3 class="tl-title">${esc(t.title)}</h3>
      <p class="tl-desc">${esc(t.desc)}</p>
    </li>
  `).join('');
}

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

renderFilters();
renderGrid();
renderTimeline();
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelectorAll('.tl-item').forEach((el, i) => {
  el.style.transitionDelay = `${i * 60}ms`;
  io.observe(el);
});
