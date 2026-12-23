// 每份资料依次填写唯一标识、分类、标题、摘要和正文。
const materials = [
  {
    id:'tg-writing', category:'英语', title:'考研英语一作文模板',
    summary:'琢光绮梦团队出品 · TheGravity 主编。收录大小作文模板、图表表达和常见失分点。',
    content:'英语一 英语二 CDR 2027 写作 模板 范文 PDF',
    pdf:'files/tg-english-writing.pdf', filename:'考研英语一作文模板CDR.pdf',
    cover:'assets/english-cover.jpg', info:'PDF · 47 页 · 3.49 MB'
  },
  {
    id:'reading', category:'英语', title:'阅读理解 · 识别因果与相关',
    summary:'用一篇原创短文，练习定位证据、排除过度推断。',
    content:`先读问题，限时 5 分钟作答。圈出表示转折和推测的词，再核对答案。

【短文】
When a university library extended its opening hours, visits rose by a third. The director took this as evidence that longer hours encouraged students to study more. Yet a closer look at the records revealed a change in who used the building. Many of the new visitors had previously worked in a nearby café, which closed for repairs the same week. Some students also began to split a single long visit into two shorter ones. The library had certainly become busier. Whether students were spending more time studying remained an open question.

【问题】
1. Which conclusion is best supported by the records?
A. Students spent one third more time studying.
B. The library received more visits.
C. The café was permanently closed.
D. The extension reduced students’ study time.

2. Why does the writer mention the café?
A. To suggest another possible reason for the increase.
B. To recommend a better place to study.
C. To prove the director was correct.
D. To explain why the university changed its opening hours.

【答案与定位】
1. B。第一句的数据是 visits（访问次数）。一人前往两次也计作两次，无法直接推算学习时长。
2. A。Yet 引出另一种解释。咖啡馆临时停业与延长开放时间恰好同时发生。

【复盘】
用英语写一句话区分“观察结果”和“原因推断”。
参考：More visits do not necessarily mean that students studied longer.`
  },
  {
    id:'limit', category:'数学', title:'高等数学 · 极限自测',
    summary:'四道原创题，练习有理化、等价无穷小和指数极限。',
    content:`限时 12 分钟。下列三角函数的自变量均用弧度表示。

【题目】
1. x → 0 时，求 (√(1 + 3x) − 1) / x 的极限。
2. x → 0 时，求 (1 − cos 2x) / x² 的极限。
3. x → 0 时，求 ln(1 + 2x) / sin(3x) 的极限。
4. n → +∞ 时，求 (1 − 2/n)ⁿ 的极限。

【解题过程】
1. 分子分母同乘 √(1 + 3x) + 1，约去 x，得到 3 / (√(1 + 3x) + 1)，极限为 3/2。
2. 用恒等式 1 − cos 2x = 2sin²x，原式为 2(sin x / x)²，极限为 2。
3. 写成 [ln(1 + 2x) / (2x)] × [3x / sin(3x)] × 2/3。前两项均趋于 1，极限为 2/3。
4. 对 n > 2 取自然对数，n ln(1 − 2/n) → −2，再取指数得 e⁻²。

【易错点】
相减时首项可能抵消。例如 sin x − x，不能把 sin x 直接替换成 x 后断定差值恒为零。

【再练】
把第 2 题的 2x 改成 3x，答案为 9/2。`
  },
  {
    id:'practice', category:'政治', title:'分析题 · 材料拆解练习',
    summary:'围绕实践与认识，用材料里的事实组织答案。',
    content:`【模拟材料】
某社区试行夜间自习室。最初的方案将所有座位设在一个大厅。运营一周后，工作人员发现备考者希望保持安静，小组讨论者却需要交流。社区把空间分成安静区和讨论区，再根据两周的使用记录调整各区座位比例。

【问题】
从实践与认识关系的角度，分析社区为什么要多次调整方案。

【动笔前的三个问题】
1. 初始方案遗漏了什么？在材料中画出证据。
2. 实际使用情况怎样改变了工作人员的认识？
3. 新的认识怎样进一步指导空间布局？

【参考思路】
实践是认识的来源。自习室投入使用，才显露出不同人群对声音环境的需求。
实践推动认识发展。原有安排与实际需求产生矛盾，促使工作人员重新理解服务对象。
认识反过来指导实践。对两类需求的区分，转化为安静区与讨论区的具体设计。
实践是检验认识真理性的唯一标准。继续跟踪使用记录，可以检验并改进分区方案。

【自查】
每个观点后面是否都能找到对应事实？有没有在材料以外虚构效果？
这是原创练习，答题表述可结合所用教材调整。`
  },
  {
    id:'week', category:'规划', title:'七天复习计划表',
    summary:'按天拆分任务，预留补漏时间，周末完成复盘。',
    content:`周次 ______    日期 ______ 至 ______

【本周只选三个可验证的目标】
科目 ______    完成标准 ____________________
科目 ______    完成标准 ____________________
科目 ______    完成标准 ____________________

【每日安排】
周一  主任务 ______  复习 ______  完成 □
周二  主任务 ______  复习 ______  完成 □
周三  主任务 ______  复习 ______  完成 □
周四  主任务 ______  复习 ______  完成 □
周五  主任务 ______  复习 ______  完成 □
周六  限时自测 ______  订正 ______  完成 □
周日  补漏 ______  休息安排 ______  完成 □

【周末复盘】
本周能独立完成的新题型 ____________________
没做完的任务与原因 ________________________
下周要删减的一项低效任务 __________________
下周最先解决的问题 ________________________

填写示例：把“学数学”写成“独立完成四道极限题，次日闭卷复算错题”。`
  },
  {
    id:'writing', category:'英语', title:'应用文写作 · 建议信',
    summary:'从场景到成稿，练习写一封有具体建议的英文信。',
    content:`【写作任务】
学生社团想提高读书会的参与度。给负责人 Alex 写一封约 100 词的信，说明你观察到的问题，提出两条建议并简述理由。

【构思】
开头表明来意。主体提出具体动作，分别解释它能解决的问题。结尾给出下一步建议。

【参考范文】
Dear Alex,

I am writing to share two ideas for our reading club. Some new members told me that they found it difficult to join the discussion.

First, we could send out two questions a week before each meeting. This would give everyone time to prepare a short response. We could also begin with a conversation in pairs. Speaking to one person may help quieter members feel more comfortable before they address the entire group.

Perhaps we could try both ideas at our next meeting and ask members for feedback afterwards.

Best wishes,
Li Ming

【改写训练】
将主题换成“图书馆座位使用”。先用中文写两组“问题—行动—理由”，再脱稿完成英文信。

【自查】
称呼和署名是否符合要求？两条建议是否都带有理由？检查动词单复数、拼写与分段。`
  },
  {
    id:'matrix', category:'数学', title:'线性代数 · 矩阵与方程组',
    summary:'从一个二阶矩阵出发，练习行列式、求逆与秩。',
    content:`给定矩阵 A 和列向量 b
A = [ 2  1 ]      b = [ 5 ]
    [ 1  1 ]          [ 3 ]

【题目】
1. 计算 det(A)，判断 A 是否可逆。
2. 求 A 的逆矩阵，并求解 Ax = b。
3. 若把 A 的第一行换为 [2, 2]，b 不变，方程组有解吗？
4. 在第 3 题基础上，将 b 的第一项改为 6，写出所有解。

【答案】
1. det(A) = 2×1 − 1×1 = 1，故 A 可逆。
2. A⁻¹ 的两行分别为 [1, −1]、[−1, 2]。乘以 b 得到 x = (2, 1)ᵀ。代回验算：2×2 + 1 = 5，2 + 1 = 3。
3. 第一行系数是第二行的 2 倍，右端 5 ≠ 2×3。两式矛盾，系数矩阵秩为 1，增广矩阵秩为 2，无解。
4. 方程等价于 x₁ + x₂ = 3。令 x₂ = t，则 x = (3 − t, t)ᵀ，t 为任意实数。

【复盘】
系数矩阵不可逆时，仍要比较方程约束与右端项，区分无解和无穷多解。`
  },
  {
    id:'notes', category:'专业课', title:'专业课 · 章节复盘卡',
    summary:'把一个章节整理成一张可以闭卷自测的卡片。',
    content:`科目 ______    教材与版次 ______    章节 ______

【第一遍 · 找主线】
这一章试图回答什么问题？
________________________________________________
它和上一章有什么关系？
________________________________________________

【第二遍 · 做对照】
概念 A __________    定义与适用范围 ______________
概念 B __________    定义与适用范围 ______________
关键区别 ________________________________________
能区分两者的具体例子 ____________________________

【第三遍 · 闭卷回答】
名词解释题 ______________________________________
比较题 __________________________________________
应用题 __________________________________________

【核对】
遗漏关键词 ______    来源页码 ______
容易混淆的条件 ______    反例 ______
下一次复习日期 ______    闭卷通过 □

使用建议：先合上教材写出答案，再用另一种颜色补出遗漏的条件。`
  }
];
