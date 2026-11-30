# Lucky Campus · 教师 AI 培训课程 v1

教老师自己使用人工智能：教师是学员，不是给学生上课的教案。14 课，每课 80 分钟，三个阶段。
内容来源：FigJam「教师 AI 培训课程 v1」（已审定 2026-11-30）。

在线地址：https://siliconlabcn-lab.github.io/luckycampus-teacher-training/

与它配套、但是另一套产品的：学员课件 [luckycampus-basic-course](https://siliconlabcn-lab.github.io/luckycampus-basic-course/)，以及教老师怎么给孩子上课的授课手册 [luckycampus-teacher-guide](https://siliconlabcn-lab.github.io/luckycampus-teacher-guide/)。

## 目录结构

```
index.html            首页（Apple 产品页风格）
curriculum.html       课程体系：定位与使用说明、三个阶段、14 课总览、删并说明、通用规范、24 课对照表、已审定
glossary.html         附录 · 术语手册：48 个 AI 术语（30 个必懂），可搜索、可筛选，每课页面会列出本课术语
lessons/Txx.html      每课页面外壳（不用改）
data/Txx.js           每课内容，改内容只改这里（格式见 SCHEMA.md）
data/glossary.js      术语手册内容（ls 字段决定它出现在哪些课的「本课术语」里）
assets/course.js      课程级数据：阶段、14 课目录、学员课件路径、规范、对照表
assets/training.css   公共样式
assets/common.js      导航、页脚、图标、淡入
assets/lesson.js      把 data 渲染成每课页面
```

改了 assets/ 或 data/ 里的文件后，把各页面里 `?v=数字` 加一，避免读者浏览器用旧缓存。

## 本地预览

在本目录运行 `python3 -m http.server`，再打开 http://localhost:8000 。

## 内容规范（摘要）

- 不出现真实学生信息，示例一律虚构；不写工具品牌、部署位置、登录信息。
- 学完能做到什么、时长分配、常见卡点、作品与验收、AI 使用规范忠实于来源；其余为展开。
- 「常见卡点与应对」是教学预判，不是统计；评价三档，不设分数。
- 结业只做本地展示，任何一课都不演示正式发布。
