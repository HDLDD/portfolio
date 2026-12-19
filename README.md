# HDLDD · AI 协作作品集

个人 AI 协作产出作品集单页：18 个作品卡片、分类筛选、全文搜索与详情弹层；每项标注维护状态（维护中 / 已完成 / 已归档）。

**在线访问（国内直连）：** http://114.132.102.121:8000/portfolio/

## 内容

- 学习产品：NativeThink、CetExam / CetThink、Study Agent
- 视频课程：《通信原理》8h29 长片、分集课程系列、video-studio 视频自动化
- 3D 与交互：远汀号、Orbit 350、RainPort、榕湾里、KILN、声形实验室 Cymatics Lab、龟兔赛跑
- 研究与理论：《精神终于可以自洽的时代》v6.0、无彩色穿搭研究包
- 工程与硬件：33 个自建 Skill、小鲸鲸 QQ 机器人 / 桌宠、MC 模组工具链

## 本地预览

纯静态站点，无需构建：

```sh
python -m http.server 8080
# 打开 http://127.0.0.1:8080/
```

## 目录

- `index.html`：页面结构
- `assets/css/style.css`：视觉样式与响应式布局
- `assets/js/app.js`：作品数据、筛选、搜索、详情弹层、时间线
- `assets/img/`：封面与首屏背景

## 部署

- 腾讯云：`/home/ubuntu/ai-daily/site/portfolio/`（`serve.py` 的公开前缀 `/portfolio`）
- GitHub：`https://github.com/HDLDD/portfolio`
