export const courses = {
    AC6761: [
      ['assumptions', '会计假设与交易', 'U01–U02 · W1', [
        ['会计分期假设', 'Time Period Assumption'], ['货币计量假设', 'Monetary Unit Assumption'],
        ['持续经营假设', 'Going Concern Assumption', ['Going concern']], ['原始凭证', 'Source Documents'],
        ['经济实体假设', 'Economic Entity Assumption'], ['交易分析', 'Transaction analysis']]],
      ['statements', '财报与共同比', 'U04–U05 · W3', [
        ['共同比分析', 'Common-size analysis'], ['流动资产', 'Current assets'],
        ['非流动资产', 'Non-current assets'], ['应收账款', 'Accounts receivable'],
        ['资产负债表', 'Balance Sheet', ['Statement of financial position']], ['利润表', 'Income Statement'],
        ['流动负债', 'Current liabilities'], ['无形资产', 'Intangible assets']]],
      ['rea', 'REA 与关系表', 'U06–U08 · W4–W5', [
        ['二元性', 'Duality'], ['存量流', 'Stockflow'], ['参与', 'Participation'], ['外键', 'Foreign key'],
        ['主键', 'Primary key'], ['经济资源', 'Economic resource'], ['经济事件', 'Economic event'],
        ['经济参与者', 'Economic agent']]],
      ['sql', '基础 SQL', 'U10 · W6', [
        ['范围运算符', 'BETWEEN'], ['空值判定', 'IS NULL'], ['逻辑与', 'AND'], ['逻辑或', 'OR'], ['逻辑非', 'NOT']]],
      ['ml', '四类机器学习', 'U11 · W8', [
        ['监督学习', 'Supervised learning'], ['无监督学习', 'Unsupervised learning'],
        ['半监督学习', 'Semi-supervised learning'], ['强化学习', 'Reinforcement learning']]],
      ['aiaccounting', '财报分析与 AI 幻觉', 'U13–U14 · W9–W10', [
        ['利益相关者', 'Stakeholder'], ['提示词', 'Prompt'], ['幻觉', 'Hallucination', ['AI hallucination']],
        ['杜邦分析', 'DuPont analysis'], ['净利润率', 'Net profit margin'], ['总资产周转率', 'Total asset turnover'],
        ['权益乘数', 'Equity multiplier']]],
      ['aibias', '偏见与公平', 'U16 · W11', [
        ['直接偏差', 'Direct bias'], ['间接偏差', 'Indirect bias'], ['代理变量', 'Proxy variable'], ['公平性', 'Fairness']]]
    ],
    IS5113: [
      ['foundations', '智能与伦理判断', 'U01–U02', [
        ['图灵测试', 'Turing Test', ['Imitation Game']], ['意识', 'Consciousness'], ['心灵', 'Mind'], ['伦理利己主义', 'Ethical egoism'],
        ['文化相对主义', 'Cultural relativism'], ['神命论', 'Divine command theory']]],
      ['theory', '伦理理论', 'U03–U05', [
        ['义务论', 'Deontology'], ['功利主义', 'Utilitarianism'], ['德性伦理', 'Virtue ethics'], ['无知之幕', 'Veil of ignorance'],
        ['定言令式', 'Categorical imperative'], ['行为功利主义', 'Act utilitarianism'], ['规则功利主义', 'Rule utilitarianism'],
        ['社会契约论', 'Social contract theory']]],
      ['fairness', '公平与偏见', 'U06', [
        ['机会均等', 'Equal opportunity'], ['人口均等', 'Demographic parity'], ['校准', 'Calibration'],
        ['程序公平', 'Procedural fairness'], ['互动公平', 'Interactional fairness']]],
      ['explanations', '透明与解释', 'U07', [
        ['可解释 AI', 'Explainable AI'], ['特征重要性', 'Feature importance'],
        ['透明困境', 'Transparency dilemma'], ['透明悖论', 'Transparency paradox']]],
      ['accountability', '问责与治理', 'U08', [
        ['问责', 'Accountability'], ['履职责任', 'Responsibility'], ['法律责任', 'Liability'], ['人在环', 'Human-in-the-loop']]],
      ['gdpr', 'GDPR 原则', 'U09 相关 · 隐私与数据使用', [
        ['数据最小化', 'Data minimisation', ['Data minimization']], ['目的限制', 'Purpose limitation'],
        ['保存期限限制', 'Storage limitation'], ['完整性与保密性', 'Integrity and confidentiality'],
        ['合法性、公平性与透明性', 'Lawfulness, fairness and transparency', ['Lawfulness, fairness, and transparency']],
        ['准确性', 'Accuracy'], ['问责', 'Accountability']]],
      ['reliability', '生成式 AI 的可靠性', '真实性专题', [
        ['幻觉', 'Hallucination'], ['检索增强生成', 'Retrieval-augmented generation'],
        ['错误信息', 'Misinformation'], ['蓄意虚假信息', 'Disinformation']]]
    ]
  };

  export const topics = Object.fromEntries(Object.entries(courses).flatMap(([course, rows]) =>
    rows.map(([id, title, reference, words], order) => [id, { id, course, title, reference, words, order }])));
export const phaseLabels = { look:'看词', enCn:'英 → 中', cnEn:'中 → 英', spell:'拼写' };
export const modes = { full:['look', 'enCn', 'cnEn', 'spell'], simple:['enCn', 'cnEn'] };
