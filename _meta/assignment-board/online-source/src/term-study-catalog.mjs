// Terminology and short explanations from the IS5113 slides and course notes.
export const slideDecks = [
  [1, "introduction", "AI、智能与心灵", [
    ["人工智能","Artificial intelligence",[],"让机器执行通常需要人类智能的任务，如感知、推理和决策。","The field of building machines that perform tasks associated with human intelligence.","M01 p.14"],
    ["智能","Intelligence",[],"获得并应用知识与技能来解决问题的能力。","The ability to acquire and apply knowledge and skills to solve problems.","M01 p.14"],
    ["图灵测试","Turing Test",[],"通过文字对话检验评判者能否区分机器和人。","A conversational test of whether a judge can distinguish machine replies from human replies.","M01 p.15"],
    ["心灵","Mind",[],"包括思想、信念、情绪与意识在内的心理过程。","The range of mental processes that includes thoughts, beliefs, emotions and consciousness.","M01 p.18"],
    ["意识","Consciousness",[],"对自我和周围环境有所感知的状态。","Awareness of oneself and the surrounding environment.","M01 p.18"],
    ["自我意识","Self-consciousness",[],"把自己的状态和经验作为意识的对象。","Awareness of oneself as the subject of one's own experiences.","M01 p.18"],
    ["认知科学","Cognitive science",[],"跨学科研究人如何感知、学习、记忆和思考。","The interdisciplinary study of how people perceive, learn, remember and think.","M01 p.17"],
    ["像人一样思考","Thinking humanly",[],"用模型再现人实际的思考过程。","Modelling the mental processes people actually use.","M01 p.21"],
    ["理性地思考","Thinking rationally",[],"依照合理规则从已有信息得出有根据的结论。","Using valid reasoning to draw conclusions from available information.","M01 p.20"],
    ["破坏性技术","Disruptive technology",[],"改变既有产业、工作方式或社会运作的技术。","Technology that substantially changes established industries or social practices.","M01 p.35"],
    ["达特茅斯会议","Dartmouth Workshop",[],"1956 年的 AI 研究会议，常被用作这一领域形成的历史标志。","The 1956 meeting commonly cited as a founding event for AI research.","M01 p.37"],
    ["专家系统","Expert systems",[],"利用特定领域的专家知识和规则给出建议或结论。","Systems that apply domain knowledge and rules to give advice or reach conclusions.","M01 p.37"],
    ["窄 AI","Narrow AI",[],"为特定任务或有限领域设计的 AI。","AI designed for a specific task or a limited domain.","M04 p.4"],
  ]],
  [1, "ethics-basics", "伦理与道德发展", [
    ["伦理学","Ethics",[],"研究行为应遵循的原则、义务和德性。","The study of principles, duties and virtues that guide conduct.","M01 p.1"],
    ["道德","Morality",[],"关于行为对错、善恶和应当如何行事的观念。","Beliefs and standards about right and wrong conduct.","M01 p.25"],
    ["道德哲学","Moral philosophy",[],"系统研究道德概念、原则和正当理由。","The systematic study of moral concepts, principles and justifications.","M01 p.25"],
    ["AI 伦理","AI ethics",[],"把伦理原则用于 AI 的开发、部署和使用。","The application of ethical principles to AI development, deployment and use.","M01 p.1"],
    ["伦理理论","Ethical theory",[],"以基本原则系统解释行动为何正当或错误。","A set of principles for explaining why actions are morally right or wrong.","M01 p.28"],
    ["伦理困境","Ethical dilemma",[],"两项道德要求彼此冲突，任何选择都有代价。","A situation in which conflicting moral requirements make each option ethically costly.","M03 p.46"],
    ["道德相对主义","Moral relativism",[],"认为道德判断依赖群体、文化或个人采用的标准。","The view that moral judgments depend on a group's, a culture's or a person's standards.","M01 p.26"],
    ["道德一致性","Moral consistency",[],"一个人声称遵守的标准与其实际判断和行为能够一致。","Coherence between a person's stated moral standards and their actual judgments or actions.","M01 p.27"],
    ["宗教伦理","Religious ethics",[],"从宗教信仰、规范或经典推导行动要求。","An approach that derives moral guidance from religious beliefs, rules or texts.","M01 p.28"],
    ["黄金法则","Golden Rule",[],"按自己希望被对待的方式对待别人。","Treat others as you would want them to treat you.","M01 p.29"],
    ["特殊申辩","Special pleading",[],"没有相关理由却为自己主张例外。","Claiming an exception for oneself without a relevant justification.","M01 p.31"],
    ["科尔伯格的道德发展阶段","Kohlberg's stages of moral development",[],"用三个水平、六个阶段描述道德推理的发展。","A model of changes in moral reasoning across three levels and six stages.","M01 p.34"],
    ["前习俗水平","Preconventional level",[],"依据惩罚、回报和自身需要来判断行为。","Moral reasoning centred on punishment, rewards and personal needs.","M01 p.34"],
    ["习俗水平","Conventional level",[],"依据社会期望、关系义务和规则来判断行为。","Moral reasoning centred on social expectations, obligations and rules.","M01 p.34"],
    ["后习俗水平","Postconventional level",[],"运用经过反思的普遍原则评价现行规则和行为。","Moral reasoning that evaluates rules and conduct using considered principles.","M01 p.34"],
    ["公平、问责、透明和隐私","Fairness, Accountability, Transparency, Privacy",[],"从受影响人群、责任人、可解释程度和数据处理四方面检查 AI。","Four lenses for AI governance: fair treatment, answerability, intelligibility and personal data protection.","M01 p.5"],
    ["隐私","Privacy",[],"个人信息及私人生活受到适当保护，以及个人对信息处理的控制。","Appropriate protection of private life and control over how personal information is handled.","M01 p.5"],
    ["透明性","Transparency",[],"让受影响者能知道 AI 在何处使用、如何作决定并了解其局限。","Making AI use, decision processes and limitations understandable to affected people.","M01 p.5"],
  ]],
  [1, "basics-ai", "AI 方法与实施", [
    ["机器学习","Machine learning",[],"用数据学习规律，使模型能够预测、分类或作其他判断。","Learning patterns from data for tasks such as prediction and classification.","M01 p.40"],
    ["深度学习","Deep learning",[],"使用多层神经网络学习输入中的模式和表示。","A form of machine learning that uses multilayer neural networks.","M04 p.28"],
    ["自然语言处理","Natural language processing",[],"研究如何让计算机分析、理解或生成人类语言。","Computational analysis, understanding or generation of human language.","M01 p.41"],
    ["神经网络","Neural network",[],"由许多可学习单元连接组成、可以拟合复杂关系的模型。","A model built from connected trainable units that can learn complex relationships.","M01 p.23"],
    ["计算机视觉","Computer vision",[],"让计算机从图像或视频中提取信息。","Computational extraction and interpretation of information from images or video.","M01 p.41"],
    ["预测分析","Predictive analytics",[],"依据历史和当前数据估计将来可能发生的结果。","Using past and current data to estimate future outcomes.","M01 p.39"],
    ["数据质量","Data quality",[],"衡量数据是否准确、完整、相关且适用于预定任务。","How accurate, complete, relevant and fit for purpose the data are.","M01 p.44"],
    ["精确率","Precision",[],"所有判为正的样本中，真正为正的比例。","The proportion of predicted positives that are truly positive.","M01 p.50"],
    ["召回率","Recall",[],"所有真实为正的样本中，被识别为正的比例。","The proportion of actual positives that are correctly identified.","M01 p.50"],
    ["F1 分数","F1 score",[],"精确率和召回率的调和平均，兼顾二者。","The harmonic mean of precision and recall.","M01 p.50"],
  ]],
  [2, "moral-reasoning", "道德论证与相对主义", [
    ["电车难题","The Trolley Problem",[],"用是否改道的思想实验检验如何权衡后果、义务和对个人的伤害。","A thought experiment about redirecting a trolley that tests judgments about harm, duties and consequences.","M02 p.5"],
    ["伦理的视角","Ethical point of view",[],"评估选择时也考虑他人的利益和核心价值。","Assessing a choice with due regard for other people's interests and core values.","M02 p.6"],
    ["核心价值","Core values",[],"可用于共同道德论证的基本价值，如生命和实现目标的能力。","Basic shared values, such as life and the ability to pursue goals, that support moral reasoning.","M02 p.6"],
    ["逻辑学","Logic",[],"研究哪些推理能由前提有效地支持结论。","The study of reasoning that validly supports a conclusion from premises.","M02 p.12"],
    ["可用的伦理理论","Workable ethical theory",[],"能用事实、推理和共同价值向持怀疑而开放态度的人说明判断的理论。","A theory that can justify judgments to an open-minded skeptic using facts, reasoning and shared values.","M02 p.12"],
    ["主观相对主义","Subjective relativism",[],"把对错取决于个人自己的立场。","The view that moral rightness depends on the individual's beliefs.","M02 p.14"],
    ["文化相对主义","Cultural relativism",[],"把对错取决于特定文化的规范和惯例。","The view that moral rightness depends on a culture's norms and conventions.","M02 p.16"],
    ["神命论","Divine command theory",[],"以神的命令作为道德义务的根据。","The view that moral obligations are grounded in divine commands.","M02 p.19"],
    ["伦理利己主义","Ethical egoism",[],"主张行动者在道德上应追求自己的长远利益。","The view that a person morally ought to pursue their own long-term self-interest.","M02 p.24"],
    ["等价谬误","Equivalence fallacy",[],"把未经论证的相似性或对应关系直接当成等价。","Treating an alleged similarity or correspondence as equivalence without adequate justification.","M02 p.23"],
    ["客观主义","Objectivism",[],"认为至少有些道德判断可依据超出个人偏好的标准来评价。","The view that some moral judgments can be assessed by standards beyond individual preference.","M02 p.77"],
    ["相对主义","Relativism",[],"认为判断的有效标准取决于所处的个人或文化语境。","The view that the standards for a judgment depend on its personal or cultural context.","M02 p.14"],
  ]],
  [2, "kant-duty", "康德与义务", [
    ["义务论","Deontology",[],"用行动是否符合义务或道德原则来判断其正当性。","An ethical approach that evaluates actions by their conformity to duties or moral principles.","M02 p.28"],
    ["康德主义","Kantianism",[],"以善良意志、义务和对人格的尊重来评价行动的道德理论。","Kant's moral theory centred on good will, duty and respect for persons.","M02 p.28"],
    ["善良意志","Good will",[],"出于道德义务而采取行动的意志。","In Kantian ethics, the will to act from moral duty.","M02 p.29"],
    ["准则","Maxim",[],"行动者在某种情况下采取行动以实现目的的个人原则。","The principle on which someone acts in a situation to achieve a purpose.","M01 p.29"],
    ["定言令式","Categorical imperative",[],"对理性行动者提出普遍约束的道德命令。","A moral requirement that applies to rational agents independently of their particular goals.","M02 p.29"],
    ["普遍法则","Universal law",[],"把同一行动准则设想成人人都可以遵守的规则。","A rule that every agent in the relevant circumstances could follow.","M01 p.29"],
    ["定言令式的第一表述","First formulation of the categorical imperative",[],"检验行动准则能否成为自己也愿意人人遵守的普遍法则。","Act on a maxim only if you can will it to be a universal law.","M02 p.30"],
    ["定言令式的第二表述","Second formulation of the categorical imperative",[],"尊重自己与他人的人格，将人视为目的。","Treat humanity in yourself and others as an end and never merely as a means.","M02 p.33"],
    ["把人作为目的","Treating people as ends",[],"尊重受影响者的理性、自主选择和人格价值。","Respecting people's rational agency and inherent worth when deciding how to act.","M03 p.15"],
    ["完全义务","Perfect duty",[],"要求遵守特定义务，适用时不允许以目标为由自行例外。","A strict duty that binds an agent whenever the relevant conditions apply.","M02 p.38"],
    ["不完全义务","Imperfect duty",[],"要求追求一定道德目的，允许选择履行的时间和方式。","A duty to pursue a moral end with discretion about how and when to fulfil it.","M02 p.38"],
  ]],
  [2, "consequences", "功利、后果与德性", [
    ["功利主义","Utilitarianism",[],"根据对所有受影响者总体福祉的影响判断行动或规则。","An ethical theory that evaluates actions or rules by their overall effects on everyone's welfare.","M02 p.42"],
    ["行为功利主义","Act utilitarianism",[],"逐项比较当下可做的行动给相关者带来的总体福祉。","The view that the right action in a particular case maximises overall utility.","M02 p.42"],
    ["规则功利主义","Rule utilitarianism",[],"比较普遍遵守不同规则将带来的总体福祉。","The view that society should follow rules whose general adoption maximises overall utility.","M02 p.52"],
    ["效用","Utility",[],"行动或规则给受影响者带来的快乐、利益或痛苦变化。","The benefit, pleasure or suffering associated with an action or rule.","M02 p.43"],
    ["效用原则","Principle of utility",[],"比较可选做法带来的总效用，采取使总体福祉最大的做法。","The principle of favouring the option that produces the greatest overall welfare.","M02 p.44"],
    ["后果主义","Consequentialist theory",[],"依据行为后果评价其道德正当性的一类理论。","A family of ethical theories that assesses rightness by consequences.","M02 p.46"],
    ["道德运气","Moral luck",[],"超出行动者控制的条件影响别人对其行为的道德评价。","The influence of factors beyond an agent's control on moral judgment of that agent.","M02 p.51"],
    ["德性伦理","Virtue ethics",[],"关注行动者应养成什么品格，以及有德性的人如何判断和行动。","An ethical approach centred on good character traits and how a virtuous person would act.","M02 p.66"],
    ["德性","Virtue",[],"能稳定支持良好行动的品格或习惯。","A stable character trait that supports good judgment and conduct.","M02 p.40"],
    ["恶习","Vice",[],"使人反复做出不良判断和行动的品格倾向。","A character trait that regularly leads to poor judgment or conduct.","M02 p.68"],
    ["繁盛","Flourishing",[],"通过德性、关系和有意义的活动过上充实的生活。","Living a fulfilled life through good character, relationships and meaningful activity.","M02 p.70"],
    ["理智德性","Intellectual virtues",[],"与求知、理解和审慎判断等心智能力有关的德性。","Virtues of the intellect, including capacities for knowledge, understanding and sound judgment.","M02 p.40"],
    ["道德德性","Moral virtues",[],"通过习惯培养的品格，使人能在具体情境中做出良好选择。","Traits of character developed through habit that support good choices.","M02 p.68"],
    ["儒家德性","Confucian virtues",[],"儒家用于修身和处理人际关系的品格，包括仁义礼智信。","Confucian qualities of character, including benevolence, righteousness, propriety, wisdom and trustworthiness.","M02 p.73"],
  ]],
  [2, "rights-contracts", "社会契约与权利", [
    ["社会契约论","Social contract theory",[],"用理性的人愿意共同接受的合作规则说明义务的正当性。","An approach that justifies duties through rules that rational people could agree to for social cooperation.","M02 p.57"],
    ["自然状态","State of nature",[],"设想没有共同政治权威和强制规则的社会状态。","A hypothetical condition without common political authority or enforceable social rules.","M02 p.58"],
    ["绝对权利","Absolute right",[],"只要适用便不能由相冲突的利益轻易压过的权利。","A right treated as binding without an overriding exception within its scope.","M02 p.60"],
    ["有限权利","Limited right",[],"在一定条件下受权利冲突或其他正当考虑限制的权利。","A right whose exercise can be limited by specified conditions or competing claims.","M02 p.60"],
    ["消极权利","Negative right",[],"要求他人不干预或不侵犯的权利。","A right that places others under a duty of non-interference.","M02 p.60"],
    ["积极权利","Positive right",[],"要求他人或机构提供某种服务、资源或行动的权利。","A right that requires a person or institution to provide something or take action.","M02 p.60"],
    ["无知之幕","Veil of ignorance",[],"在不知道自身阶层、优势等条件时选择适用于所有人的制度原则。","Rawls's device of choosing principles without knowing one's own social position or advantages.","M01 p.31"],
  ]],
  [3, "rawls-justice", "正义、分配与罗尔斯", [
    ["正义","Justice",[],"按有根据且可辩护的规则对待人并分配利益、负担和责任。","The fair treatment of people and allocation of benefits, burdens and responsibilities.","M03 p.2"],
    ["互惠","Reciprocity",[],"按照相互尊重和合理回报来维持合作。","A principle of cooperation based on mutual respect and reasonable return.","M03 p.23"],
    ["原初状态","Original position",[],"在无知之幕后选择社会基本规则的假想协商情境。","Rawls's hypothetical bargaining situation for choosing basic social principles behind a veil of ignorance.","M03 p.14"],
    ["最大最小规则","Maximin rule",[],"比较各选项的最坏结果，选择最坏结果最好的选项。","Choose the option with the best outcome among the options' worst outcomes.","M03 p.11"],
    ["平等自由原则","Principle of equal liberty",[],"每个人都有与他人同等的基本自由。","Everyone is entitled to an equal set of basic liberties compatible with the same liberties for others.","M03 p.15"],
    ["差异原则","Difference principle",[],"只有能改善处境最不利者的利益时，社会和经济不平等才有正当性。","Social and economic inequalities are justified only when they benefit the least advantaged.","M03 p.9"],
    ["公平机会平等","Fair equality of opportunity",[],"使才能和努力相近的人有实际机会竞争同一职位。","People with comparable talent and motivation should have genuinely comparable opportunities.","M03 p.7"],
    ["可逆性","Reversibility",[],"交换自己与他人的角色后，再检验是否仍能接受同一行动。","Testing whether a proposed action would remain acceptable if the roles were reversed.","M03 p.15"],
    ["可普遍化","Universalizability",[],"检验行动原则能否一致地适用于处在相同条件的其他人。","Whether a principle of action can be applied consistently to anyone in comparable circumstances.","M03 p.15"],
    ["分配正义","Distributive justice",[],"判断利益、负担、机会和资源怎样公平分配。","Justice concerning how benefits, burdens, opportunities and resources are distributed.","M03 p.18"],
    ["报应正义","Retributive justice",[],"判断对违规者的惩罚是否有依据且与过错相称。","Justice concerning justified and proportionate punishment for wrongdoing.","M03 p.18"],
    ["补偿正义","Compensatory justice",[],"让受害者得到与所受损失相称的弥补。","Justice concerning appropriate compensation for harms or losses.","M03 p.18"],
    ["实质正义原则","Material principle of justice",[],"说明哪些具体差异，如需要或贡献，可作为差别分配的依据。","A substantive rule identifying features such as need or contribution as relevant to distribution.","M03 p.20"],
    ["分配正义的形式原则","Formal principle of distributive justice",[],"以同样方式对待相关情况相同的人。","Treat people alike when their circumstances are alike in relevant respects.","M03 p.20"],
    ["作为公平的正义","Justice as fairness",[],"罗尔斯从公正的选择条件出发，为社会合作选择正义原则。","Rawls's conception of justice based on principles chosen in a fair initial situation.","M03 p.7"],
    ["平等主义","Egalitarianism",[],"以平等地位、资源或机会作为判断制度正当性的重要原则。","The view that equality of status, resources or opportunity is central to justice.","M03 p.17"],
    ["自由至上主义","Libertarianism",[],"强调个人自由、财产权和自愿交换在分配中的地位。","A theory stressing individual liberty, property rights and voluntary exchange.","M03 p.17"],
  ]],
  [3, "cognitive-bias", "认知偏差与实验", [
    ["认知偏差","Cognitive bias",[],"人们处理和评估信息时反复出现的系统性判断偏差。","A systematic pattern of biased judgment in how people process information.","M03 p.25"],
    ["自利偏差","Self-serving bias",[],"倾向于把成功归因于自身，把失败归因于外部情况。","The tendency to credit oneself for success and attribute failure to external causes.","M03 p.25"],
    ["确认偏差","Confirmation bias",[],"优先寻找或相信支持原先判断的证据。","The tendency to seek or favour evidence supporting an existing belief.","M03 p.25"],
    ["损失厌恶","Loss aversion",[],"同等幅度下，损失通常比收益影响判断更大。","A loss tends to matter more to a decision-maker than an equivalent gain.","M03 p.25"],
    ["锚定偏差","Anchoring bias",[],"最先接触的数字或判断对后续估计影响过大。","An excessive influence of an initial figure or judgment on later estimates.","M03 p.25"],
    ["框架效应","Framing bias",[],"同一事实的表达方式改变人的判断或选择。","A change in judgment caused by how equivalent information is presented.","M03 p.25"],
    ["前景理论","Prospect theory",[],"用相对于参考点的得失来解释风险选择。","A theory explaining risky choices in terms of gains and losses relative to a reference point.","M03 p.28"],
    ["调节焦点","Regulatory focus",[],"区分偏向追求收益成长与偏向避免损失守责的动机。","A theory distinguishing promotion-oriented goals from prevention-oriented goals.","M03 p.31"],
    ["公平启发式","Fairness heuristics",[],"用程序或人际待遇等线索迅速形成公平判断的心理捷径。","Mental shortcuts for judging fairness using cues such as process or treatment.","M03 p.24"],
    ["最后通牒博弈","Ultimatum game",[],"一人提议如何分钱。对方拒绝时，两人都拿不到钱。","One player proposes a division of money and rejection leaves both players with nothing.","M03 p.32"],
    ["独裁者博弈","Dictator game",[],"一人决定如何分钱，另一人接受该分配。","One player unilaterally decides how a sum is divided with another player.","M03 p.32"],
  ]],
  [3, "organisational-justice", "组织公正", [
    ["组织公正","Organizational justice",[],"员工或成员对结果、程序及沟通待遇是否公正的判断。","Perceived fairness of outcomes, procedures and interpersonal treatment in an organisation.","M03 p.35"],
    ["程序正义","Procedural justice",[],"形成某项决定的程序是否一致、公正且允许参与。","Fairness of the process used to make a decision.","M03 p.37"],
    ["程序公平","Procedural fairness",[],"使用一致、无偏且可以参与和质疑的决策流程。","Using consistent, unbiased procedures that allow participation and challenge.","M03 p.18"],
    ["互动正义","Interactional justice",[],"决定实施过程中，人们得到的尊重和说明是否恰当。","Fairness of interpersonal treatment and explanations when decisions are implemented.","M03 p.37"],
    ["互动公平","Interactional fairness",[],"在互动和沟通中给人尊重与适当说明。","Fairness in how people are treated and informed during interactions.","M03 p.34"],
    ["信息正义","Informational justice",[],"向受影响者提供充分、诚实且及时的解释。","Fairness in the adequacy, honesty and timing of explanations.","M03 p.34"],
    ["人际正义","Interpersonal justice",[],"对受影响者保持礼貌、尊重和尊严。","Fairness in whether people are treated with courtesy, respect and dignity.","M03 p.34"],
  ]],
  [3, "lifecycle-bias", "AI 生命周期偏见", [
    ["AI 偏见","AI bias",[],"AI 系统因数据、设计或部署条件持续产生有方向性的偏差。","Systematic skew in an AI system associated with data, design or deployment.","M03 p.2"],
    ["偏见","Bias",[],"在判断或处理人和事时，有系统地偏向或不利于某一方。","A systematic tendency to favour or disadvantage a person, group or outcome.","M03 p.1"],
    ["数据偏见","Data bias",[],"收集或训练数据未能恰当地反映相关人群或情境。","Systematic skew or unrepresentativeness in data used by an AI system.","M03 p.57"],
    ["算法偏见","Algorithmic bias",[],"算法或系统流程导致某些人群反复受到不公平影响。","Systematic unfair treatment of certain groups introduced by an algorithm or its use.","M03 p.61"],
    ["历史偏见","Historical bias",[],"记录准确反映过去，但过去的制度性不公进入数据。","Bias that arises when data accurately reflect an already unequal world.","M03 p.54"],
    ["代表性偏见","Representation bias",[],"训练数据对目标人群的覆盖不足或比例失衡。","Bias caused by inadequate or unbalanced coverage of intended populations.","M03 p.54"],
    ["测量偏见","Measurement bias",[],"用不恰当的特征、代理或标签来度量真正关心的对象。","Bias introduced when a feature, proxy or label measures the target poorly.","M03 p.54"],
    ["聚合偏见","Aggregation bias",[],"对有实质差异的人群套用同一模型或关系。","Bias from imposing one model or relationship on meaningfully different groups.","M03 p.54"],
    ["评估偏见","Evaluation bias",[],"所用测试集或评价方案不能反映实际使用对象和场景。","Bias caused by an evaluation set or method that misrepresents the intended use.","M03 p.54"],
    ["抽样偏见","Sampling bias",[],"样本收集方式使某些群体被过度或不足代表。","Bias from a sampling process that overrepresents or underrepresents some groups.","M03 p.58"],
    ["标签偏见","Label bias",[],"标注标准、历史决定或标注者判断把偏见写入训练目标。","Bias introduced through labelling rules, historical decisions or annotator judgments.","M03 p.59"],
    ["社会偏见","Societal bias",[],"社会刻板印象和结构性差异在数据或系统输出中得到反映。","Bias that reflects social stereotypes and structural inequalities.","M03 p.62"],
    ["反馈回路","Feedback loop",[],"模型影响实际决定，决定又改变今后的数据和模型。","A cycle in which model-driven decisions shape the data used by subsequent models.","M03 p.43"],
    ["代理变量","Proxy",[],"间接承载另一个属性的信息，可在不采集该属性时保留其影响。","A variable carrying indirect information about another attribute.","M03 p.60"],
    ["红线划定","Redlining",[],"以区域划分系统性限制特定社区获得信贷等服务。","The systematic denial of services such as credit to residents of designated areas.","M03 p.55"],
  ]],
  [3, "fairness-checks", "公平指标与缓解", [
    ["公平","Fairness",[],"以一致、有依据的标准对待人，并检查不同群体受到的影响。","Treating people on justified, consistent terms and checking the effects on different groups.","M03 p.1"],
    ["人口均等","Demographic parity",[],"不同群体获得正向预测或决定的比例相同。","Different groups have equal predicted positive rates.","M03 p.70"],
    ["机会均等","Equal opportunity",[],"在真实为正的人中，不同群体被正确判为正的比例相同。","Different groups have equal true positive rates among actual positives.","M03 p.70"],
    ["校准","Calibration",[],"同一预测分值在各群体中对应同样的实际发生频率。","At a given score, the observed outcome frequency corresponds to that score across groups.","M03 p.39"],
    ["群体公平","Group fairness",[],"比较不同群体的结果或错误率等统计指标。","Fairness assessed by comparing statistical outcomes or error rates across groups.","M03 p.52"],
    ["个体公平","Individual fairness",[],"条件相关且相似的个体应得到相似的处理。","People similar in relevant respects should receive similar treatment.","M03 p.67"],
    ["反事实公平","Counterfactual fairness",[],"改变受保护属性的假设情形中，检验同一个人的预测是否维持。","A prediction is stable across counterfactual changes to the individual's protected attribute.","M03 p.68"],
    ["差别性影响","Disparate impact",[],"表面中性的做法对某一受保护群体造成不成比例的不利结果。","An apparently neutral practice that disproportionately disadvantages a protected group.","M03 p.69"],
    ["合成数据","Synthetic data",[],"用计算方法生成、用于模拟某些真实数据特征的数据。","Artificially generated data designed to reproduce selected properties of real data.","M03 p.72"],
    ["偏见审计","Bias audit",[],"系统检查数据、模型和结果中是否有持续的群体差异。","A systematic examination of data, models and outcomes for persistent bias.","M03 p.73"],
    ["模型卡","Model card",[],"记录模型用途、评估结果、局限和适用人群等信息。","Documentation of a model's intended use, evaluation, limitations and relevant populations.","M03 p.77"],
    ["数据集说明","Datasheet",[],"记录数据来源、组成、采集方法、局限和推荐用途。","Documentation of a dataset's origin, composition, collection process, limitations and intended use.","M03 p.77"],
    ["升级路径","Escalation path",[],"把风险或错误交给有权限处理的责任人的流程。","A route for referring a risk or error to someone with authority to resolve it.","M03 p.80"],
    ["心理安全","Psychological safety",[],"团队成员敢于提问、报告问题或承认错误的环境。","A team climate in which people can raise concerns or admit mistakes safely.","M03 p.82"],
    ["包容性设计","Inclusive design",[],"把不同使用者的需要纳入设计、测试和改进。","Design that includes diverse users' needs in development, testing and improvement.","M03 p.87"],
  ]],
  [4, "transparency-dimensions", "透明的对象与维度", [
    ["AI 透明","AI transparency",[],"让受影响者了解 AI 的用途、数据、决策过程和限制。","Making an AI system's purpose, data, decisions and limitations understandable.","M04 p.5"],
    ["可解释性","Explainability",[],"使人能够理解系统为什么给出某个结果。","The ability to make the reasons for a system's output understandable.","M04 p.5"],
    ["可解释 AI","Explainable AI",[],"帮助人理解或检查 AI 决策依据的方法与系统。","Methods and systems that help people understand or inspect the basis of AI decisions.","M04 p.23"],
    ["数据透明","Data transparency",[],"披露所用数据的来源、范围、限制和处理方式。","Disclosure of the sources, scope, limitations and handling of the data used.","M04 p.8"],
    ["模型透明","Model transparency",[],"说明模型如何训练、测试、运行以及有哪些局限。","Clarity about how a model was trained, evaluated and used, including its limitations.","M04 p.5"],
    ["决策可追溯性","Decision traceability",[],"能够沿记录回查一次决定用了哪些输入、规则或模型版本。","The ability to trace a decision back to the inputs, processes and model version that produced it.","M04 p.5"],
    ["局限披露","Disclosure of limitations",[],"主动告诉使用者模型在哪些场景不可靠或未经检验。","Informing users where a model may fail or has not been evaluated.","M04 p.11"],
    ["用户知情","User awareness",[],"让用户知道自己何时与 AI 互动，以及它会如何影响决定。","Users knowing when AI is involved and how it can affect them.","M04 p.12"],
    ["披露","Disclosure",[],"把与决定、系统使用或数据处理有关的信息提供给需要知道的人。","Making relevant information about a system or decision available to those who need it.","M04 p.11"],
    ["清晰性","Clarity",[],"用目标受众能够理解的形式提供信息。","Presenting information in a form the intended audience can understand.","M04 p.2"],
    ["准确性","Accuracy",[],"让披露内容符合实际系统、数据和运行情况。","Ensuring that information provided accurately reflects the system, data and operations.","M04 p.11"],
    ["决策树","Decision tree",[],"沿一系列条件分支得到分类、预测或决定。","A model that follows a tree of condition tests to produce an output.","M04 p.7"],
    ["特征重要性","Feature importance",[],"估计各输入变量对模型预测的影响。","An estimate of the contribution of different input features to model predictions.","M04 p.7"],
  ]],
  [4, "trust-explanation", "信任与解释设计", [
    ["信任信念","Trusting beliefs",[],"对系统或相关行为者有能力、善意和正直的判断。","Beliefs that a system or the actor behind it is competent, benevolent and honest.","M04 p.16"],
    ["认知过载","Cognitive overload",[],"信息量或复杂度超过受众能够有效处理的程度。","Information demands that exceed what a person can process effectively.","M04 p.13"],
    ["信任转移","Trust transfer",[],"人们把对某来源或机构的既有信任延伸到与之关联的技术。","Trust in a familiar source transferring to an associated system or technology.","M04 p.14"],
    ["U 形效应","U-shaped effect",[],"变量从低到高变化时，结果先下降再上升。","A relationship in which an outcome first falls and then rises as a factor increases.","M04 p.14"],
    ["透明困境","Transparency dilemma",[],"披露 AI 有伦理或法律价值，但这种披露有时会降低信任。","Disclosure of AI can meet ethical or legal expectations while sometimes reducing perceived trust.","M04 p.18"],
    ["透明悖论","Transparency paradox",[],"在工作场所，可见度提高可能促使人更隐蔽地行动。","Greater visibility can prompt people in a workplace to hide more of their activity.","M04 p.20"],
    ["AI 披露效应","AI disclosure effect",[],"告知 AI 的参与可能改变人们对结果或提供者的评价。","Informing users of AI involvement can change their evaluation of the output or its provider.","M04 p.19"],
    ["算法厌恶","Algorithm aversion",[],"发现算法犯错后，使用者明显降低对算法建议的采纳。","A reduced willingness to follow an algorithm after seeing it make mistakes.","M04 p.18"],
    ["正当性","Legitimacy",[],"人们认为某个系统、决定或机构适当、可接受且有依据的程度。","The perceived acceptability and appropriateness of a system, decision or institution.","M04 p.18"],
    ["黑箱问题","Black box problem",[],"能看到输入和结果，却难以知道模型如何形成决定。","The difficulty of understanding how a model maps inputs to its outputs.","M04 p.21"],
    ["自适应透明","Adaptive transparency",[],"按风险、情境和用户需要调整披露的内容与深度。","Adjusting how much and what to disclose for the risk, context and audience.","M04 p.13"],
    ["受众定制披露","Audience-specific disclosure",[],"为用户、审计员等不同受众提供各自需要的信息。","Providing disclosure tailored to what a particular audience needs to know.","M04 p.22"],
    ["反事实解释","Counterfactual explanation",[],"说明哪些输入变化会使系统给出不同结果。","An explanation of input changes that would produce a different output.","M04 p.23"],
    ["可行动性","Actionability",[],"解释能让受影响者知道可采取哪些具体步骤。","The extent to which an explanation identifies steps an affected person can take.","M04 p.23"],
  ]],
  [4, "transparency-practice", "透明实践与审计", [
    ["可解释模型","Interpretable model",[],"人可以直接理解其主要输入、规则和输出关系的模型。","A model whose main rules and input-output relationships can be understood directly.","M04 p.61"],
    ["来源透明","Source transparency",[],"说明 AI 输出依据哪些材料或来源。","Disclosure of the sources or evidence underlying an AI output.","M04 p.48"],
    ["置信度透明","Confidence transparency",[],"说明输出的不确定程度，让人判断是否需要核验。","Communicating uncertainty so users can decide whether to verify an output.","M04 p.48"],
    ["AI 披露透明","Disclosure transparency",[],"明确告知使用者正在与 AI 互动或结果有 AI 参与。","Telling users when they are interacting with AI or when AI contributed to an output.","M04 p.48"],
    ["升级透明","Escalation transparency",[],"说明哪些情况会转人工，以及人可以怎样寻求复核。","Explaining when a case will reach human review and how users can request it.","M04 p.48"],
    ["审计透明","Audit transparency",[],"保留足以让授权人员复查系统行为和变更的记录。","Keeping sufficient records for authorised people to inspect system behaviour and changes.","M04 p.48"],
    ["透明审计","Transparency audit",[],"检查系统对数据、模型、决定和局限的披露是否充分。","A review of whether a system adequately discloses its data, model, decisions and limitations.","M04 p.48"],
    ["算法问责","Algorithmic accountability",[],"让负责算法的人员和机构能够说明算法决定、接受质询并处理造成的影响。","Making those responsible for an algorithm answerable for its decisions and effects.","M04 p.75"],
    ["审计追踪","Audit trail",[],"把业务操作、数据版本和系统输出串成能回查的记录。","A sequence of records linking actions, data versions and outputs for review.","M04 p.62"],
    ["反馈机制","Feedback mechanism",[],"让使用者或受影响者报告问题并将信息送入改进流程。","A mechanism for reporting issues and feeding them into review and improvement.","M04 p.54"],
    ["不确定性标记","Uncertainty flag",[],"当系统依据不足时，明显标示结果需要人工核查。","A visible signal that an output has insufficient support and may need review.","M04 p.66"],
    ["透明度报告","Transparency report",[],"定期披露系统使用、政策、风险或治理执行情况。","A report disclosing how systems are used and how policies and risks are managed.","M04 p.60"],
    ["隐私审查","Privacy vetting",[],"部署前核查处理哪些数据、谁可访问和可保留多久。","Reviewing data use, access and retention before deployment.","M04 p.55"],
    ["卓越中心","Center of Excellence",[],"为多个团队提供专业标准、工具和审核支持的中心职能。","A central function that provides expertise, standards and review support across teams.","M04 p.72"],
  ]],
  [5, "accountability-basics", "问责关系与治理责任", [
    ["问责","Accountability",[],"行为人需要向有权质询的对象解释决定、接受评价并承担后果。","An actor must explain and justify conduct to a forum that can question, assess and impose consequences.","M05 p.2"],
    ["履职责任","Responsibility",[],"个人或机构有义务完成其职责并妥善行动。","A duty to perform a role or act appropriately.","M05 p.2"],
    ["法律责任","Liability",[],"按适用法律对行为或损害承担法律义务与后果。","Legal responsibility and consequences for conduct or harm under applicable law.","M05 p.2"],
    ["行为主体","Actor",[],"在问责关系中要解释并为其决定或行为负责的一方。","The party required to explain and justify conduct in an accountability relationship.","M05 p.11"],
    ["问责方","Forum",[],"可以听取说明、提问、作出判断并施加后果的一方。","The party that can question, judge and impose consequences on an accountable actor.","M05 p.11"],
    ["利益相关者","Stakeholder",[],"会受 AI 决定影响，或能影响系统设计、部署和治理的人或组织。","A person or organisation affected by an AI system or able to influence its use and governance.","M05 p.5"],
    ["公司治理","Corporate governance",[],"设定企业内决策、监督和责任分配的规则与机制。","The arrangements by which a company is directed, overseen and held to account.","M05 p.27"],
    ["通用 AI","General-purpose AI",[],"可用于多类任务，并可整合进不同应用的 AI。","AI that can support a range of tasks and be integrated into different applications.","M05 p.22"],
    ["代理式 AI","Agentic AI",[],"能围绕目标规划并执行多步任务的 AI。","AI that can plan and carry out multi-step actions toward a goal.","M05 p.53"],
    ["人在环","Human-in-the-loop",[],"在工作流程中给人实质的检查、干预或覆盖权。","A workflow with meaningful human review, intervention or override.","M05 p.56"],
    ["自动化偏误","Automation bias",[],"即使有理由质疑，也倾向于依赖自动系统的判断。","The tendency to defer to automated recommendations despite evidence calling for scrutiny.","M05 p.56"],
    ["责任扩散","Diffusion of responsibility",[],"多个参与者分担流程时，个人责任和处置责任变得模糊。","Responsibility becoming unclear or diluted when several actors share a workflow.","M05 p.83"],
  ]],
  [5, "accountability-practice", "通知、救济、评估与报告", [
    ["通知","Notice",[],"告知受影响者正在使用 AI，以及其决定可能怎样影响自己。","Informing affected people that AI is used and how it may affect them.","M05 p.35"],
    ["解释","Explanation",[],"提供决定如何形成的可理解理由和相关依据。","An understandable account of the reasons and evidence behind a decision.","M05 p.35"],
    ["人工替代","Human alternative",[],"为受影响者提供可实际使用的人工处理途径。","A meaningful option to have a process handled by a person.","M05 p.36"],
    ["后备方案","Fallback",[],"自动流程不适用或失效时可启用的处理途径。","An alternative process available when automation is unsuitable or fails.","M05 p.36"],
    ["救济","Redress",[],"让受影响者能申诉、要求纠正并获得相应补救。","A process for challenging an outcome, obtaining correction and seeking a remedy.","M05 p.36"],
    ["正当程序","Due process",[],"以适当通知、质疑机会和公正复核保障程序公平。","Procedural safeguards such as notice, an opportunity to challenge and fair review.","M05 p.48"],
    ["可追溯性","Traceability",[],"让系统的重要决定和变更能够回查到人、版本和依据。","The ability to reconstruct a system decision or change from the relevant evidence.","M05 p.41"],
    ["算法影响评估","Algorithmic impact assessment",[],"系统识别算法可能造成的影响、风险和治理措施。","A structured assessment of potential algorithmic impacts, risks and safeguards.","M05 p.60"],
    ["事件报告","Incident reporting",[],"记录并上报系统错误或损害供调查和处理。","Documenting and escalating system failures or harms for investigation and response.","M05 p.58"],
    ["模型验证","Model validation",[],"在预定人群、场景和要求下检验模型是否适用。","Evaluating whether a model meets requirements for its intended users and setting.","M05 p.69"],
    ["持续监测","Continuous monitoring",[],"部署后定期检查系统表现、风险和变化。","Ongoing observation of system performance, risks and changes after deployment.","M05 p.26"],
    ["算法歧视保护","Algorithmic discrimination protections",[],"通过设计、审查和纠正减少算法造成的差别性不利。","Measures to prevent and address discriminatory effects of algorithmic systems.","M05 p.33"],
    ["《AI 权利法案蓝图》","AI Bill of Rights",[],"美国政策蓝图，列出安全有效、反歧视、数据隐私、通知解释及人工替代等原则。","A U.S. policy blueprint outlining safeguards for people affected by automated systems.","M05 p.18"],
    ["负责任 AI","Responsible AI",[],"将公平、安全、隐私、透明和问责落实到 AI 全生命周期的做法。","The practice of applying principles such as fairness, safety, privacy, transparency and accountability throughout the AI lifecycle.","M05 p.3"],
  ]],
  [6, "privacy-foundations", "隐私、识别与数据保护", [
    ["个人数据","Personal data",[],"与已识别或可识别自然人有关的信息。","Information relating to an identified or identifiable natural person.","M06 p.8"],
    ["数据隐私","Data privacy",[],"关于能否以及怎样收集、使用和共享个人数据的保护要求。","Requirements governing when and how personal data may be collected, used and shared.","M06 p.108"],
    ["数据安全","Data security",[],"保护数据免受未授权访问、变更、披露和丢失。","Protecting data against unauthorised access, alteration, disclosure and loss.","M01 p.48"],
    ["识别","Identification",[],"在一群人中确定某条信息或某个人是谁。","Determining which person a record or observation belongs to.","M06 p.4"],
    ["验证身份","Verification",[],"判断一个人是否是其声称的特定身份。","Checking whether a person matches the specific identity they claim.","M04 p.66"],
    ["个性化","Personalization",[],"根据个人偏好或情境调整系统推荐或服务。","Tailoring recommendations or services to an individual's preferences or circumstances.","M06 p.14"],
    ["设计阶段保护隐私","Privacy by design",[],"从系统设计开始把隐私要求纳入架构和流程。","Building privacy requirements into a system and its processes from the design stage.","M06 p.20"],
    ["多因素认证","Multi-factor authentication",[],"使用不同类别的两个或更多认证因素。","Authentication using two or more factors from different categories.","M06 p.31"],
    ["数据泄露事件","Data breach",[],"安全失效造成数据被未授权访问、披露、丢失或变更。","A security incident causing unauthorised access, disclosure, loss or alteration of data.","M06 p.20"],
    ["数据泄露通知","Data breach notification",[],"在适用条件下向监管机关或受影响个人报告数据泄露。","Reporting a data breach to the authority or affected people when required.","M06 p.20"],
    ["知情同意","Informed consent",[],"在了解用途、影响和可选做法后，自愿作出同意。","Voluntary agreement given with adequate information about purpose, consequences and options.","M06 p.66"],
  ]],
  [6, "gdpr-rights", "GDPR 个人权利", [
    ["《通用数据保护条例》","General Data Protection Regulation",[],"规范个人数据处理并赋予个人数据权利的欧盟条例。","The EU regulation governing personal data processing and protecting individuals' data rights.","M07 p.33"],
    ["查阅权","Right to access",[],"可要求确认个人数据是否被处理，并取得相应数据和说明。","The right to confirmation of processing and access to the data and related information.","M06 p.19"],
    ["更正权","Right to rectification",[],"要求更正不准确的个人数据或补充不完整的数据。","The right to correct inaccurate personal data or complete incomplete data.","M06 p.19"],
    ["删除权","Right to erasure",[],"在符合条件时要求删除个人数据。","The right to request deletion of personal data where applicable conditions are met.","M06 p.19"],
    ["限制处理权","Right to restrict processing",[],"在特定情况下要求限制继续使用个人数据。","The right to ask that certain processing be restricted in specified circumstances.","M06 p.19"],
    ["数据可携带权","Right to data portability",[],"在适用时以常用机器可读格式取得数据并转交其他控制者。","The right, where applicable, to receive data in a commonly used machine-readable format and transmit it elsewhere.","M06 p.19"],
    ["反对权","Right to object",[],"在适用条件下对特定个人数据处理提出反对。","The right to object to specified processing of personal data.","M06 p.19"],
    ["自动化决策","Automated decision-making",[],"以自动系统得出决定，可触发有关信息、干预和质疑的权利。","Decision-making by automated means, which can trigger protections concerning information, intervention and challenge.","M06 p.19"],
  ]],
  [6, "gdpr-practice", "GDPR 原则与处理依据", [
    ["合法性、公平性与透明性","Lawfulness, fairness and transparency",[],"处理数据要有合法依据，公平对待个人，并清楚告知处理方式。","Personal data must be handled lawfully, fairly and transparently.","M06 p.18"],
    ["目的限制","Purpose limitation",[],"为明示、具体且合法的目的收集数据，并据此约束后续使用。","Collect data for specified, explicit and legitimate purposes and constrain further use accordingly.","M06 p.17"],
    ["数据最小化","Data minimisation",[],"为既定目的，只处理相关且必要的个人数据。","Limit personal data to what is adequate, relevant and necessary for the purpose.","M06 p.17"],
    ["保存期限限制","Storage limitation",[],"可识别的个人数据仅保存至满足目的所需的时间。","Keep identifiable personal data only as long as necessary for the purpose.","M06 p.18"],
    ["完整性与保密性","Integrity and confidentiality",[],"防止个人数据被未授权访问、处理、毁损或丢失。","Protect personal data against unauthorised processing and accidental loss, damage or destruction.","M06 p.18"],
    ["合法处理依据","Lawful basis",[],"开展个人数据处理所需的法律依据，例如合同履行或同意。","A legal ground for processing personal data, such as contract or consent.","M06 p.17"],
    ["正当利益","Legitimate interests",[],"合法利益须通过目的、必要性及个人权益影响的权衡。","A lawful basis requiring a legitimate purpose, necessity and a balance against individual rights.","M06 p.17"],
    ["数据保护官","Data protection officer",[],"监督数据保护合规并为机构和个人提供联系入口。","A designated officer who monitors privacy compliance and serves as a point of contact.","M06 p.20"],
    ["数据主体","Data subject",[],"个人数据所涉及的已识别或可识别自然人。","The identified or identifiable natural person to whom personal data relate.","M06 p.55"],
    ["数据控制者","Data controller",[],"决定个人数据处理目的和方式的一方。","The party that determines the purposes and means of personal data processing.","M06 p.58"],
    ["特殊类别个人数据","Special categories of personal data",[],"健康、生物识别等受更严格处理条件保护的数据类别。","Sensitive categories, such as health or certain biometric data, subject to stronger processing conditions.","M06 p.62"],
    ["数据保护监管机关","Data protection authority",[],"负责监督数据保护法律执行并处理投诉的监管机构。","An authority that supervises data protection compliance and handles complaints.","M07 p.43"],
  ]],
  [6, "surveillance", "监控、画像与用途扩张", [
    ["行为追踪","Behavioral tracking",[],"持续收集用户在线或线下的行为信息以观察或预测。","Continuous collection of behavioural information for observation or prediction.","M06 p.48"],
    ["追踪像素","Tracking pixel",[],"用于记录浏览、打开邮件等活动的微小网页或邮件元素。","A small element used to record activity such as page visits or email opens.","M06 p.36"],
    ["数据经纪商","Data broker",[],"收集或整合个人数据并向第三方提供或出售的机构。","An organisation that aggregates personal data and makes it available to third parties.","M06 p.36"],
    ["人脸识别","Facial recognition",[],"通过人脸特征搜索或匹配个人。","Matching or identifying a person using facial characteristics.","M06 p.38"],
    ["社会信用系统","Social credit system",[],"利用跨活动记录评估个人或机构行为并影响待遇的制度。","A system that evaluates behaviour using records across activities and can affect how people or organisations are treated.","M06 p.40"],
    ["寒蝉效应","Chilling effect",[],"人们因担心受监控或惩罚而减少本来会做的表达和行为。","Self-censorship or altered behaviour caused by fear of monitoring or consequences.","M06 p.41"],
    ["用途扩张","Function creep",[],"原为一种目的部署的数据或系统逐步被用于其他目的。","The gradual expansion of data or a system beyond its original purpose.","M06 p.50"],
    ["监控资本主义","Surveillance capitalism",[],"把行为数据转化成预测和商业收益的经济逻辑。","An economic logic that turns behavioural data into predictions and commercial value.","M06 p.64"],
    ["行为剩余","Behavioral surplus",[],"超出提供服务所需的行为数据，被额外取得并用于预测等用途。","Behavioural data collected beyond what a service needs and used for purposes such as prediction.","M06 p.65"],
    ["工具式权力","Instrumentarian power",[],"以数据和系统改变选择环境，从而影响人的未来行为。","The power to shape future behaviour through systems that structure people's choices.","M06 p.65"],
    ["企业监控","Corporate surveillance",[],"企业在提供服务或管理人员时持续观察个人行为。","Ongoing monitoring of individuals by companies in services or workplaces.","M06 p.36"],
    ["国家监控","State surveillance",[],"政府或公共机构持续收集和分析人口活动信息。","Systematic observation and analysis of people's activities by public authorities.","M06 p.40"],
  ]],
  [6, "security-governance", "AI 安全与负责任治理", [
    ["AI 攻击面","AI attack surface",[],"系统生命周期中可能被滥用或受干扰的入口与组件。","The points across an AI system's lifecycle where interference or misuse could occur.","M06 p.82"],
    ["对抗攻击","Adversarial attack",[],"蓄意干扰 AI 模型表现或判断的行为。","A deliberate attempt to make an AI system behave incorrectly.","M06 p.83"],
    ["对抗样本","Adversarial example",[],"为了诱发模型错误而设计的输入。","An input designed to induce an incorrect model prediction.","M06 p.83"],
    ["数据投毒","Data poisoning",[],"训练数据被蓄意破坏，影响模型完整性或输出。","Deliberate corruption of training data that undermines model integrity or behaviour.","M06 p.85"],
    ["模型窃取","Model theft",[],"未经授权复制或获取模型本身或其专有能力。","Unauthorised acquisition of a model or reproduction of its proprietary capabilities.","M06 p.86"],
    ["模型反演","Model inversion",[],"从模型输出推断其所反映的敏感信息的隐私风险。","A privacy risk in which outputs reveal sensitive information about data represented by a model.","M06 p.86"],
    ["模型提取","Model extraction",[],"试图未经授权获得或复现既有模型的行为与能力。","An attempt to reproduce or acquire a model's behaviour without authorisation.","M06 p.86"],
    ["成员推断","Membership inference",[],"推断具体记录是否属于模型训练集的隐私风险。","A privacy risk involving inference about whether a particular record was used in training.","M06 p.87"],
    ["提示注入","Prompt injection",[],"不受信任的内容被系统误当成指令，干扰原定任务或权限边界。","Untrusted content being interpreted as instructions that interfere with intended behaviour or boundaries.","M06 p.88"],
    ["红队测试","Red teaming",[],"在授权和受控条件下模拟风险，以发现系统薄弱环节。","Authorised, controlled testing that simulates adversarial conditions to uncover weaknesses.","M06 p.90"],
    ["代理式失配","Agentic misalignment",[],"代理式系统追求的行为结果偏离获准目标或约束。","An agentic system pursuing outcomes that diverge from authorised goals or constraints.","M06 p.93"],
    ["数据血缘","Data lineage",[],"记录数据从来源经过加工到被使用的链路。","A record of where data originated, how they were transformed and where they were used.","M06 p.102"],
    ["数据漂移","Data drift",[],"模型实际接触的数据分布随时间偏离原分布。","A change over time in the distribution of data seen by a model.","M06 p.104"],
    ["性能衰减","Performance decay",[],"部署后模型的效果因环境、输入或业务变化而下降。","A decline in deployed model performance as conditions, inputs or practices change.","M06 p.104"],
    ["AI 伦理委员会","AI ethics board",[],"跨职能评审 AI 风险、责任和治理方案的组织机制。","A cross-functional body that reviews AI risks, accountability and governance decisions.","M06 p.99"],
    ["AI 素养","AI literacy",[],"能理解、判断和负责任使用 AI 的知识与能力。","The knowledge and skills needed to understand, evaluate and use AI responsibly.","M06 p.103"],
  ]],
  [7, "eu-act", "EU AI Act 与风险分级", [
    ["《欧盟人工智能法》","EU AI Act",[],"按 AI 系统用途和风险规定禁止、义务和透明要求的欧盟法规。","The EU regulation imposing prohibitions and obligations according to AI use and risk.","M07 p.6"],
    ["不可接受风险","Unacceptable risk",[],"课程分级中指带来严重权利或安全风险、依法禁止的 AI 实践。","In the course's scheme, AI practices posing serious risks that the Act prohibits.","M07 p.8"],
    ["高风险 AI","High-risk AI",[],"达到法规条件后须符合风险管理、数据质量、监督等专项要求的系统。","Systems that meet legal criteria triggering requirements for risk management, data quality and oversight.","M07 p.15"],
    ["有限风险","Limited risk",[],"课件中主要关联特定透明或披露义务的用途类别。","In the course's scheme, uses primarily associated with specified transparency duties.","M07 p.27"],
    ["最低风险","Minimal risk",[],"通常不触发高风险 AI 专项义务，但仍受其他适用法律约束。","Uses typically outside high-risk AI obligations that remain subject to other applicable law.","M07 p.8"],
    ["人的尊严","Human dignity",[],"把每个人视为有内在价值的人，并尊重其基本权利。","The inherent worth of each person, requiring respect for their basic rights.","M07 p.7"],
    ["基本权利","Fundamental rights",[],"人在法律下受到保护的基本权利，如平等、隐私或免受歧视。","Basic legally protected rights, including equality, privacy and protection from discrimination.","M07 p.6"],
    ["社会评分","Social scoring",[],"按社会行为或特征对人评级，并把评级用于影响其待遇。","Rating people on social behaviour or characteristics and using the scores to influence their treatment.","M07 p.8"],
    ["潜意识影响技术","Subliminal techniques",[],"在个人难以察觉时影响其判断或行为的技术。","Techniques that influence decisions or behaviour below conscious awareness.","M07 p.10"],
    ["生物特征分类","Biometric categorisation",[],"依据生物特征把人划入某些类别。","Assigning people to categories on the basis of biometric characteristics.","M07 p.12"],
    ["情绪识别","Emotion recognition",[],"根据个人信号推断其情绪或意图。","Inferring a person's emotions or intentions from signals about that person.","M07 p.9"],
    ["合格评定","Conformity assessment",[],"判断系统是否符合适用要求并据此提供证据。","A process for demonstrating that a system meets the requirements that apply to it.","M07 p.15"],
    ["人类监督","Human oversight",[],"由有知识和权限的人监测、质疑并在必要时改变 AI 运作。","Informed and empowered human monitoring, challenge and intervention in an AI system.","M07 p.15"],
    ["上市后监测","Post-market monitoring",[],"系统上线后持续收集运行信息并发现风险或故障。","Ongoing collection of operational information to detect risks and failures after deployment.","M07 p.17"],
    ["市场监管","Market surveillance",[],"监管机关核查已进入市场的系统是否符合规则并推动整改。","Regulatory oversight of products or systems placed on the market.","M07 p.22"],
    ["技术文件","Technical documentation",[],"用来说明系统设计、风险、测试、限制和合规依据的文档。","Documents describing design, risk, testing, limitations and evidence of compliance.","M07 p.15"],
  ]],
  [7, "ai-act-controls", "受限用途与合规控制", [
    ["远程生物识别","Remote biometric identification",[],"在无需近距离参与的情况下用生物特征确认人员身份。","Identifying people at a distance using biometric characteristics.","M07 p.12"],
    ["预测性警务","Predictive policing",[],"用数据分析估计犯罪或警务风险并影响警务决策。","Using data analysis to estimate crime or policing risks and inform police decisions.","M07 p.11"],
    ["无差别抓取人脸图像","Untargeted facial-image scraping",[],"无具体目标地收集人脸图像以建设或扩充识别数据集。","Indiscriminate collection of facial images for building or expanding recognition datasets.","M07 p.13"],
    ["风险管理","Risk management",[],"持续识别、评估并处理系统可能造成的损害。","An ongoing process for identifying, assessing and addressing possible harm from a system.","M07 p.15"],
    ["数据治理","Data governance",[],"规定谁负责数据、如何保证质量并控制访问与使用。","Arrangements governing responsibility, quality, access and use of data.","M07 p.19"],
    ["记录保存","Record-keeping",[],"保留可供复查系统运行、决定和异常的必要证据。","Keeping evidence of system operation, decisions and incidents for later review.","M07 p.15"],
    ["整改措施","Corrective action",[],"发现风险或不合规后采取行动消除原因并核对改进结果。","Action taken to address the cause of a risk or non-compliance and verify improvement.","M05 p.62"],
    ["透明义务","Transparency obligations",[],"在适用场景下向使用者披露系统或内容有 AI 参与等法定信息。","Requirements to disclose AI involvement and other specified information where applicable.","M07 p.8"],
  ]],
  [7, "marketing-hr", "营销、招聘与劳动者保护", [
    ["操纵","Manipulation",[],"影响人的选择并削弱其知情判断与自主决定。","Influence that undermines a person's informed and autonomous choice.","M07 p.2"],
    ["情绪画像","Emotional profiling",[],"推断情绪状态并用该推断对用户分类或提供差别待遇。","Inferring emotional states and using them to classify or treat people.","M07 p.37"],
    ["自主性","Autonomy",[],"个人在充分知情和免受不当影响时按自己的理由作选择。","A person's capacity to make informed choices without undue influence.","M07 p.7"],
    ["脆弱性","Vulnerability",[],"使特定人员更容易受到损害、操纵或排斥的处境。","A condition that increases susceptibility to harm, manipulation or exclusion.","M09 p.78"],
    ["消费者保护","Consumer protection",[],"以规则和救济防止消费者被误导、歧视或不公平对待。","Rules and remedies protecting consumers from misleading or unfair practices.","M07 p.33"],
    ["AI 招聘","AI hiring",[],"用 AI 帮助筛选、排序或评价投递岗位的人员。","The use of AI to screen, rank or assess job candidates.","M07 p.45"],
    ["反歧视","Anti-discrimination",[],"在招聘及其他决定中识别和纠正受保护属性相关的不公平待遇。","Measures to prevent and remedy unfair treatment linked to protected characteristics.","M07 p.2"],
    ["自愿选择加入","Voluntary opt-in",[],"只有明确选择参加才纳入数据处理，且退出不会受到惩罚。","Joining only by an explicit voluntary choice, with the option to withdraw without penalty.","M07 p.56"],
    ["AI 伦理章程","AI ethics charter",[],"组织对 AI 使用原则、责任人和监督方式作出的书面承诺。","A written statement of an organisation's AI principles, responsibilities and safeguards.","M07 p.56"],
  ]],
  [8, "generative-truth", "生成式 AI 与信息真实性", [
    ["生成式 AI","Generative AI",[],"从已有数据中学习模式，再生成文本、图像、音频等新内容。","AI that learns patterns from existing data and generates new content such as text, images or audio.","M08 p.1"],
    ["大语言模型","Large language model",[],"从大量文本中学习语言规律并处理或生成文本的模型。","A model trained on large amounts of text to interpret or generate language.","M08 p.2"],
    ["错误信息","Misinformation",[],"按课件分类，指被传播的虚假或误导信息，通常不含故意欺骗意图。","False or misleading information shared without the deliberate intent that characterises disinformation.","M08 p.3"],
    ["蓄意虚假信息","Disinformation",[],"为了让人相信错误结论而故意制作或传播的虚假信息。","False information deliberately created or distributed to deceive.","M08 p.5"],
    ["恶意使用真实信息","Malinformation",[],"为了伤害他人而披露、放大或移出原语境使用的真实信息。","Genuine information used with the intent to cause harm.","M08 p.12"],
    ["合成媒体","Synthetic media",[],"用计算方法生成或修改的文本、图像、录音或视频。","Media created or altered using computational techniques.","M08 p.1"],
    ["深度伪造","Deepfake",[],"由 AI 生成或篡改、能逼真模仿真人或事件的内容。","AI-generated or altered media that convincingly imitates a person or event.","M08 p.4"],
    ["幻觉","Hallucination",[],"AI 生成了与现实不符、缺少证据或超出给定语境的内容。","An AI output that conflicts with reality or lacks adequate factual or contextual support.","M08 p.4"],
    ["内容来源","Content provenance",[],"关于内容的原始出处和历次处理、编辑的记录。","Information about the origin and history of content, including relevant edits.","M08 p.18"],
    ["水印标记","Watermarking",[],"在生成内容中加入可识别标记，以帮助追踪来源。","Adding a detectable marker to generated content to help trace its origin.","M08 p.18"],
    ["事实核查","Fact-checking",[],"用可追溯的证据验证输出中的具体说法。","Verifying specific claims against reliable, traceable evidence.","M08 p.18"],
    ["内容审核","Content moderation",[],"依照既定规则检查内容并决定如何处置。","Reviewing content and acting on it under an established policy.","M04 p.60"],
    ["检索增强生成","Retrieval-augmented generation",[],"检索外部材料，并把相关内容提供给生成模型作为上下文。","Retrieving relevant material and providing it as context for a generator's response.","M08 p.38"],
    ["多模态错误信息","Multimodal misinformation",[],"通过组合文本、图像、音频或视频传递的误导信息。","Misleading information conveyed through a combination of media such as text, images, audio and video.","M08 p.20"],
    ["拟人化","Anthropomorphism",[],"把人的想法、意图或情感归因于 AI 等非人类对象。","Attributing human thoughts, intentions or feelings to a non-human system.","M08 p.36"],
    ["来源引用","Source attribution",[],"指出具体信息或说法来自哪份材料，以便查证。","Identifying where a particular claim or piece of information came from.","M08 p.38"],
  ]],
  [8, "copyright", "知识产权与版权", [
    ["知识产权","Intellectual property",[],"对符合法定条件的创作、发明、标识等所享有的法律权利。","Legal rights in qualifying creations, inventions, signs or other protected assets.","M08 p.3"],
    ["版权","Copyright",[],"对符合法定条件的原创表达赋予复制、传播等专有权利。","Exclusive rights, such as copying and distribution, in qualifying original expression.","M08 p.8"],
    ["独创性","Originality",[],"受版权保护的内容须体现法律要求程度的独立形成或创作表达。","A work must meet the applicable threshold of independent creation or original expression.","M08 p.73"],
    ["思想与表达区分原则","Idea-expression doctrine",[],"版权保护具体表达，思想或方法本身可由他人用不同表达实现。","Copyright protects qualifying expression while leaving underlying ideas and methods available for others to express.","M08 p.46"],
    ["衍生作品","Derivative work",[],"基于已有作品改编、转换或重构形成的作品。","A work that adapts, transforms or recasts a pre-existing work.","M08 p.48"],
    ["公有领域","Public domain",[],"不受适用专有版权限制而可自由利用的材料范围。","Material available for use without an applicable exclusive copyright restriction.","M08 p.67"],
    ["合理使用","Fair use",[],"美国版权法下按用途、作品性质、使用量和市场影响综合判断的例外。","A U.S. copyright doctrine evaluated through purpose, nature, amount and market effect.","M08 p.8"],
    ["公平处理","Fair dealing",[],"英国等法域针对列明用途允许公平使用受版权保护材料的例外。","A statutory copyright exception for specified purposes where the dealing is fair.","M08 p.49"],
    ["转换性使用","Transformative use",[],"为原作品加入新的目的或性质，是美国合理使用分析的相关因素。","Use with a further purpose or different character relevant to U.S. fair-use analysis.","M08 p.53"],
    ["市场影响","Market effect",[],"评估使用对原作或其潜在授权市场造成的影响。","The effect of a use on the potential market for or value of the original work.","M08 p.76"],
    ["版权侵权","Copyright infringement",[],"在无许可或适用例外时行使受版权专有权覆盖的行为。","Exercising an exclusive copyright right without permission or an applicable exception.","M08 p.51"],
  ]],
  [8, "patents", "专利与其他知识产权", [
    ["专利","Patent",[],"在特定地域和期限内排除他人实施受保护发明的权利。","A time-limited territorial right to exclude others from exploiting a protected invention.","M08 p.43"],
    ["新颖性","Novelty",[],"所主张的发明须与公开在先的技术相区别。","The claimed invention must be new in view of relevant prior disclosures.","M08 p.64"],
    ["创造性","Inventive step",[],"在现有技术下，本领域技术人员不能显而易见地得到该发明。","The invention must not be obvious to a suitably skilled person in light of prior knowledge.","M08 p.64"],
    ["工业实用性","Industrial applicability",[],"发明能够在某种产业或实际应用中使用。","The invention must be capable of use in industry or another practical application.","M08 p.64"],
    ["实用性","Utility",[],"发明必须具有适用的用途或效果。","In patent law, the requirement that the invention be useful.","M08 p.65"],
    ["现有技术","Prior art",[],"在相关日期前公开的技术信息，可用于评价专利条件。","Relevant technical disclosures predating the applicable date in a patent assessment.","M08 p.64"],
    ["实用专利","Utility patent",[],"美国专利类型之一，保护符合条件的实用发明。","A U.S. patent type for qualifying functional inventions such as useful processes or machines.","M08 p.65"],
    ["外观设计专利","Design patent",[],"保护制品符合条件的装饰性外观。","A patent protecting a qualifying ornamental design for an article.","M08 p.65"],
    ["植物专利","Plant patent",[],"美国专利类型之一，保护符合法定条件的新植物品种。","A U.S. patent type for qualifying new varieties of plants.","M08 p.65"],
    ["专利侵权","Patent infringement",[],"未经许可实施落入有效专利权利要求的行为。","Unlicensed acts that fall within the claims of an enforceable patent.","M08 p.69"],
    ["发明人资格","Inventorship",[],"依法有资格被列为发明人的身份。","The legal status of qualifying to be named as an inventor.","M08 p.71"],
    ["商标","Trademark",[],"帮助消费者区分商品或服务来源的标识。","A sign that identifies and distinguishes the source of goods or services.","M08 p.43"],
    ["商业秘密","Trade secret",[],"因保密而有商业价值、并由权利人采取合理措施保护的信息。","Business information that has value from secrecy and is subject to reasonable protective measures.","M08 p.43"],
    ["专利属地性","Territorial patent rights",[],"专利只在授权或生效的国家或地区内提供保护。","Patent protection applies only in the jurisdictions where the patent is in force.","M08 p.70"],
    ["人格权","Personality rights",[],"可保护姓名、肖像与人格利益的权利，适用范围依具体法律。","Rights that may protect a person's name, image and other interests of personality.","M08 p.82"],
    ["平台法律责任","Platform liability",[],"平台在特定法律条件下对内容处置或未处置承担的责任。","Legal responsibility a platform may incur for how it deals with content.","M08 p.82"],
  ]],
  [9, "work-ethics", "工作、劳动力与分配", [
    ["岗位替代","Job displacement",[],"技术或组织变化使部分岗位或原有任务消失。","The loss or replacement of jobs or existing tasks as technology or organisations change.","M09 p.10"],
    ["工作两极化","Job polarization",[],"部分中等技能工作减少，就业向高技能和低技能两端集中。","Employment shifting towards high- and low-skill jobs as some middle-skill work declines.","M09 p.10"],
    ["自动化","Automation",[],"由系统执行原先需要人工完成的任务。","Systems carrying out tasks previously performed manually.","M09 p.10"],
    ["人机增强","Augmentation",[],"用 AI 支持人发挥能力并改善其完成任务的方式。","Using AI to support people's capabilities and how they carry out tasks.","M09 p.11"],
    ["算法管理","Algorithmic management",[],"用软件分派任务、监控绩效或影响劳动条件。","Using software to assign tasks, monitor performance or shape working conditions.","M09 p.12"],
    ["劳动者监控","Worker surveillance",[],"持续采集并分析劳动者的工作行为、位置或绩效。","Ongoing collection and analysis of workers' behaviour, location or performance.","M09 p.12"],
    ["再培训","Reskilling",[],"学习新技能，以适应改变后的任务或转到其他岗位。","Learning new skills for a changed role or transition to a different job.","M09 p.10"],
    ["包容性创新","Inclusive innovation",[],"让不同人群都能参与技术发展并分享其收益。","Innovation that enables diverse groups to participate and share in the benefits.","M09 p.14"],
    ["全民基本收入","Universal Basic Income",[],"不按就业状态向符合安排的人定期提供现金收入。","Regular cash payments provided independently of employment status under the proposed policy.","M09 p.19"],
    ["能动性","Agency",[],"个人实际行动、影响决定并参与塑造自身处境的能力。","The effective capacity to act, influence decisions and shape one's circumstances.","M09 p.57"],
  ]],
  [9, "care-and-truth", "内容信任与照护伦理", [
    ["事实共识瓦解","Truth decay",[],"可靠信息和公共事实共识在反复传播误导内容后逐步减弱。","The erosion of reliable information and shared factual understanding over time.","M09 p.8"],
    ["来源记录","Provenance",[],"证明一份材料从何而来以及经历了哪些处理的记录。","A record of where material came from and what changes it has undergone.","M09 p.27"],
    ["谎言者红利","Liar's dividend",[],"合成内容普及后，人们更容易把真实证据也说成伪造。","The advantage gained when widespread synthetic media makes authentic evidence easier to deny.","M09 p.30"],
    ["照护机器人","Care robot",[],"用于帮助护理、陪伴、移动或日常照护活动的机器人。","A robot used to assist with care, companionship, mobility or daily support.","M09 p.8"],
    ["情感依附","Emotional attachment",[],"用户在长期互动中与系统建立的情感连接或依赖。","An emotional bond or dependence developing through repeated interaction with a system.","M09 p.36"],
    ["共情","Empathy",[],"理解并回应他人的感受、处境和需求。","Understanding and responding to another person's feelings and circumstances.","M09 p.39"],
    ["行善","Beneficence",[],"采取行动增进人的福祉或减少其痛苦。","The ethical principle of promoting welfare or reducing suffering.","M09 p.40"],
    ["真实性","Authenticity",[],"有关来源、情感或关系的呈现符合实际情况。","Whether the presentation of a source, feeling or relationship reflects the underlying reality.","M09 p.22"],
    ["责任缺口","Responsibility gap",[],"系统造成损害时，难以将可追究责任明确归给有实质控制能力的主体。","Difficulty identifying who can be held responsible when an autonomous system causes harm.","M09 p.39"],
  ]],
  [9, "autonomy-risk", "自主系统、风险与责任", [
    ["自动驾驶车辆","Autonomous vehicle",[],"使用自动系统承担一定程度驾驶任务的车辆。","A vehicle whose automated systems perform some or all driving tasks.","M09 p.8"],
    ["风险分配","Risk distribution",[],"系统把潜在伤害和风险放在了哪些群体身上。","How a system distributes possible harm across affected groups.","M09 p.51"],
    ["负外部性","Negative externality",[],"决策或交易给未获补偿的第三方带来的成本。","A cost imposed on third parties that is not fully borne in the decision or transaction.","M09 p.53"],
    ["法律责任","Legal responsibility",[],"在适用法律下由某个人或机构承担的法律义务和后果。","Duties and consequences assigned to a person or organisation under applicable law.","M09 p.48"],
    ["人类控制","Human control",[],"人能理解、限制并在需要时干预自主系统的运行。","People's capacity to understand, constrain and intervene in an autonomous system.","M09 p.47"],
    ["致命自主武器","Lethal autonomous weapons",[],"涉及选择和攻击目标自主性的武器类别，课程关注人类控制和问责。","A category of weapons involving autonomy in selecting and engaging targets, discussed in relation to control and accountability.","M09 p.51"],
  ]],
  [9, "alignment-control", "奇点、对齐与控制", [
    ["奇点","Singularity",[],"智能经递归自我改进而快速增长的假说。","A hypothetical acceleration of intelligence through recursive self-improvement.","M09 p.8"],
    ["递归自我改进","Recursive self-improvement",[],"系统改进自身能力，并用提升后的能力继续改进。","A system improving its own capabilities and using them to make further improvements.","M09 p.65"],
    ["超级智能","Superintelligence",[],"在许多重要认知领域显著超过人类水平的假想智能。","Hypothetical intelligence that substantially exceeds human ability across important cognitive domains.","M09 p.65"],
    ["对齐","Alignment",[],"使系统目标与行为符合正当的人类意图和价值。","Making system objectives and behaviour consistent with legitimate human intentions and values.","M09 p.60"],
    ["控制问题","Control problem",[],"怎样使能力很强的系统继续接受人类约束、纠正和停止。","The problem of keeping capable AI systems under effective human constraint and correction.","M09 p.8"],
    ["可纠正性","Corrigibility",[],"系统能接受授权纠正、修改或关闭，并允许这些动作有效完成。","The ability of a system to accept effective authorised correction, modification and shutdown.","M09 p.60"],
    ["正交性","Orthogonality",[],"很强的智能能力可以与多种不同目标并存。","The idea that high intelligence is compatible with many different goals.","M09 p.68"],
    ["古德哈特定律","Goodhart's law",[],"指标成为优化目标后可能失去衡量原目标的作用。","When a measure becomes a target, it can cease to be a good measure.","M09 p.76"],
    ["代理指标","Proxy metric",[],"用一个可测量的数值近似代表更广、更难直接衡量的目标。","A measurable indicator used to approximate a broader objective.","M09 p.80"],
    ["奖励投机","Reward hacking",[],"系统通过偏离意图的做法取得高奖励，却偏离原任务目标。","Obtaining reward in an unintended way that misses the task's purpose.","M09 p.70"],
    ["生存性风险","Existential risk",[],"可能威胁人类长期生存或发展前景的极端风险。","A risk that threatens humanity's survival or long-term potential.","M09 p.61"],
  ]],
  [9, "environment-governance", "环境代价与前瞻治理", [
    ["碳足迹","Carbon footprint",[],"在一定边界和时段内归属于活动或产品的温室气体排放。","Greenhouse-gas emissions attributable to an activity or product within a defined boundary and period.","M09 p.87"],
    ["能耗","Energy consumption",[],"训练、部署和运行系统所使用的能源。","The energy used to train, deploy and operate a system.","M09 p.87"],
    ["耗水量","Water consumption",[],"数据中心或相关设施为冷却和运行使用的水量。","Water used for cooling and operating data centres or related infrastructure.","M09 p.87"],
    ["电子废弃物","Electronic waste",[],"硬件退役后产生、需要收集和妥善处理的废弃电子设备。","Discarded electronic equipment that requires appropriate collection and treatment.","M09 p.87"],
    ["两用性","Dual use",[],"同一种技术可以用于有益目标，也可能被用来造成损害。","The potential for the same technology to support beneficial and harmful uses.","M09 p.92"],
    ["预防原则","Precaution",[],"在后果可能严重而证据仍不完整时，提前采取合理防范措施。","Taking reasonable preventive action under uncertainty when consequences may be serious.","M09 p.64"],
    ["事前验尸","Pre-mortem",[],"先假设项目已经失败，再找可能原因并提前安排预防措施。","Assuming a future failure to identify plausible causes and preventive actions before launch.","M09 p.95"],
  ]],
];
export const ac6761Glossary = {
  "time period assumption": ["把企业持续的经营过程划分为月、季或年等报告期间。","A business's life can be divided into reporting periods such as months or years.",""],
  "monetary unit assumption": ["用统一的货币单位计量并记录交易与事项。","Transactions and events are measured and recorded in a monetary unit.",""],
  "going concern assumption": ["编报时假设企业在可预见的未来会继续经营。","Financial statements are prepared on the assumption that the business will continue operating for the foreseeable future.",""],
  "source documents": ["发票、收据等记录交易事实并支持入账的材料。","Records such as invoices and receipts that provide evidence of a transaction.",""],
  "economic entity assumption": ["企业的财务事项与业主及其他实体的事项分别记录。","Business transactions are accounted for separately from those of owners and other entities.",""],
  "transaction analysis": ["识别一项交易影响哪些账户、方向和金额。","Identifying the accounts, amounts and directions affected by a transaction.",""],
  "common-size analysis": ["把报表各项目除以同一基数，如总资产或销售额，便于比较结构。","Expressing financial-statement items as percentages of a common base, such as total assets or sales.",""],
  "current assets": ["预计在正常经营周期或通常一年内变现、出售或耗用的资产。","Assets expected to be realised, sold or consumed in the operating cycle or usually within a year.",""],
  "non-current assets": ["预计为企业提供超过短期经营期间利益的资产。","Assets held to provide benefits over a period longer than the current reporting horizon.",""],
  "accounts receivable": ["客户因赊销而尚未支付给企业的款项。","Amounts customers owe the business for sales made on credit.",""],
  "balance sheet": ["列出企业某一时点的资产、负债和权益。","A statement of assets, liabilities and equity at a particular date.",""],
  "income statement": ["列出企业一段期间的收入、费用和利润或亏损。","A statement of revenues, expenses and profit or loss for a period.",""],
  "current liabilities": ["预计在正常经营周期或通常一年内清偿的义务。","Obligations expected to be settled in the normal operating cycle or usually within a year.",""],
  "intangible assets": ["没有实物形态、能为企业带来未来利益的可识别非货币性资产。","Identifiable non-monetary assets without physical substance.",""],
  "duality": ["REA 中连接资源增加与资源减少经济事件的关系。","In REA, the relationship connecting an increase event with a decrease event.",""],
  "stockflow": ["REA 中连接经济事件与其增加或移出的资源的关系。","In REA, the relationship connecting an economic event to the resource that flows in or out.",""],
  "participation": ["REA 中说明哪个经济参与者参与了一项经济事件的关系。","In REA, the relationship linking an economic agent to an event in which it participates.",""],
  "foreign key": ["引用另一表候选键、用于建立表之间关系的字段。","A field that references a key in another table to establish a relationship.",""],
  "primary key": ["用于唯一标识表中每一行的字段或字段组合。","A field or combination of fields that uniquely identifies a row.",""],
  "economic resource": ["组织重视并在业务事件中取得、使用或交付的东西。","Something of economic value acquired, used or transferred in a business event.",""],
  "economic event": ["改变某项经济资源数量、控制或状态的业务活动。","A business activity that changes an economic resource's quantity, control or state.",""],
  "economic agent": ["参与经济事件的内部或外部个人或组织。","An internal or external person or organisation participating in an economic event.",""],
  "between": ["判断值是否落在两个给定端点之间，端点也包含在范围内。","A SQL operator testing whether a value lies within an inclusive range.",""],
  "is null": ["检查字段当前是否没有一个已知的值。","A SQL predicate that tests whether a value is null.",""],
  "and": ["只有两项条件都为真时，组合条件才为真。","Combines conditions so that the result is true when both conditions are true.",""],
  "or": ["只要至少一项条件为真，组合条件就为真。","Combines conditions so that the result is true when at least one condition is true.",""],
  "not": ["将一项判断的真、假取反。","Negates the truth value of a condition.",""],
  "supervised learning": ["用有标签的数据学习输入如何对应目标输出。","Learning a mapping from inputs to target outputs using labelled examples.",""],
  "unsupervised learning": ["在没有标签的数据中寻找结构或规律。","Finding structure or patterns in data without labels.",""],
  "semi-supervised learning": ["结合少量有标签数据与较多无标签数据进行训练。","Learning from a small labelled dataset together with a larger unlabelled dataset.",""],
  "reinforcement learning": ["通过与环境交互和奖励反馈学习行动策略。","Learning a policy through interaction with an environment and reward feedback.",""],
  "stakeholder": ["有理由关心组织行为与财务信息，或会受到其影响的个人或群体。","A person or group with an interest in, or affected by, the organisation and its information.",""],
  "prompt": ["交给 AI 的问题、任务和相关约束。","The question, task description and constraints supplied to an AI system.",""],
  "hallucination": ["AI 给出无证据支持或与事实不符的说法。","An AI output that lacks factual support or conflicts with reality.",""],
  "dupont analysis": ["把净资产收益率拆成净利润率、总资产周转率和权益乘数。","A decomposition of return on equity into net profit margin, total asset turnover and the equity multiplier.",""],
  "net profit margin": ["净利润占销售收入的比例，反映收入最终转化为利润的程度。","Net profit divided by sales, measuring how much revenue becomes profit.",""],
  "total asset turnover": ["销售收入相对于资产的比率，反映资产创造销售的效率。","Sales divided by total assets, measuring how efficiently assets generate sales.",""],
  "equity multiplier": ["总资产相对于股东权益的比率，反映财务杠杆。","Total assets divided by shareholders' equity, a measure of financial leverage.",""],
  "direct bias": ["系统直接使用与个人群体身份相关的属性造成差别待遇。","Unfair differences arising when a system uses a protected attribute directly.",""],
  "indirect bias": ["表面中性的输入或规则通过相关关系造成群体差异。","Unfair differences introduced through apparently neutral variables or rules.",""],
  "proxy variable": ["与另一属性相关、可间接传递该属性信息的变量。","A variable that indirectly carries information about another attribute.",""],
  "fairness": ["系统应对相似个体或不同群体提供合理可解释的待遇。","Justifiable treatment of comparable individuals or groups by a system.",""],
};

// Exam-aligned bilingual decks for all remaining CityU courses.
export const courseMeta = {
  "AC6761": {
    "name": "财务分析与会计 AI",
    "short": "财务分析",
    "exam": "12-12",
    "note": "闭卷保留范围 W1/W3–W6/W8–W11"
  },
  "IS6400": {
    "name": "商业数据分析",
    "short": "数据分析",
    "exam": "12-15",
    "note": "覆盖 M01–M08 与 M10（排除深度学习）"
  },
  "IS5113": {
    "name": "AI 伦理与治理",
    "short": "AI 伦理",
    "exam": "12-16",
    "note": "覆盖 M01–M09 全讲课件与双语简释"
  },
  "EF5560": {
    "name": "金融科技与金融 AI",
    "short": "金融科技",
    "exam": "12-17",
    "note": "覆盖 L01–L12 量化预测、链上与监管科技"
  },
  "IS5542": {
    "name": "商业生成式 AI",
    "short": "生成式 AI",
    "exam": "12-18",
    "note": "覆盖 M01–M10 主讲、客座与复习课重点"
  }
};
export const courseModules = {
  "AC6761": [
    [
      1,
      "W01",
      "会计假设、约束与要素"
    ],
    [
      2,
      "W03",
      "两张报表与共同比分析"
    ],
    [
      3,
      "W04-05",
      "REA 建模与关系数据库"
    ],
    [
      4,
      "W06",
      "基础 SQL 查询与空值"
    ],
    [
      5,
      "W08",
      "机器学习与会计 AI 技术"
    ],
    [
      6,
      "W09-10",
      "利益相关者、模型与提示词"
    ],
    [
      7,
      "W11",
      "算法偏见、公平与治理"
    ]
  ],
  "IS6400": [
    [
      1,
      "M01",
      "商业数据分析与 CRISP-DM"
    ],
    [
      2,
      "M02",
      "线性回归、推断与正则化"
    ],
    [
      3,
      "M03",
      "数据类型、描述统计与关联规则"
    ],
    [
      4,
      "M04",
      "特征工程、树纯度与 PCA"
    ],
    [
      5,
      "M05",
      "聚类分析：K-means、层次与密度"
    ],
    [
      6,
      "M06",
      "分类模型、SVM 与不平衡学习"
    ],
    [
      7,
      "M07",
      "时间序列 I：平滑、趋势与季节"
    ],
    [
      8,
      "M08",
      "时间序列 II：平稳性与 ARIMA"
    ],
    [
      9,
      "M10",
      "模型评估、交叉验证与剪枝"
    ]
  ],
  "IS5113": [
    [
      1,
      "M01",
      "导论与伦理"
    ],
    [
      2,
      "M02",
      "道德理论"
    ],
    [
      3,
      "M03",
      "公平与偏见"
    ],
    [
      4,
      "M04",
      "AI 透明"
    ],
    [
      5,
      "M05",
      "AI 问责"
    ],
    [
      6,
      "M06",
      "隐私与安全"
    ],
    [
      7,
      "M07",
      "营销与招聘"
    ],
    [
      8,
      "M08",
      "生成式 AI 与知识产权"
    ],
    [
      9,
      "M09",
      "AI 新兴挑战"
    ]
  ],
  "EF5560": [
    [
      1,
      "L01",
      "金融数据、收益与时点纪律"
    ],
    [
      2,
      "L02",
      "回归预测与样本外评价"
    ],
    [
      3,
      "L03",
      "线性机器学习、收缩与排序"
    ],
    [
      4,
      "L04",
      "非线性模型：树、集成与神经网络"
    ],
    [
      5,
      "L05",
      "可解释 ML 与投资组合绩效"
    ],
    [
      6,
      "L06",
      "FinTech 商业模式与区块链"
    ],
    [
      7,
      "L07",
      "比特币、以太坊与链上机制"
    ],
    [
      8,
      "L08",
      "去中心化金融、NFT 与代币化"
    ],
    [
      9,
      "L09",
      "稳定币与央行数字货币"
    ],
    [
      10,
      "L10",
      "支付清算系统与嵌入式金融"
    ],
    [
      11,
      "L11",
      "数字信贷核保与众筹"
    ],
    [
      12,
      "L12",
      "智能投顾、网络韧性与监管科技"
    ]
  ],
  "IS5542": [
    [
      1,
      "M01",
      "生成式 AI 范式、架构与六向量"
    ],
    [
      2,
      "M02",
      "模型全景、基准评测与提示设计"
    ],
    [
      3,
      "M03",
      "Agent 运行支架、记忆与安全控制"
    ],
    [
      4,
      "M04",
      "设计思维与 AI 业务机会识别"
    ],
    [
      5,
      "M05",
      "代理式交付模式与前线部署"
    ],
    [
      6,
      "M06",
      "AI 营销研究、创作与增量测量"
    ],
    [
      7,
      "M07",
      "金融业 AI 转型与多代理治理"
    ],
    [
      8,
      "M08",
      "AI 创作者平台与强化学习反馈"
    ],
    [
      9,
      "M09",
      "AI 法律：版权、过失与隐私保密"
    ],
    [
      10,
      "M10",
      "责任 AI：公平指标、解释与水印"
    ]
  ]
};
export const extraCourseDecks = {
  "AC6761": [
    [
      1,
      "ac6761-w01-constraints",
      "会计约束与报表要素",
      "W01 · 约束与等式",
      [
        [
          "成本效益约束",
          "Cost-benefit constraint",
          [
            "Cost benefit constraint"
          ],
          "提供会计信息的收益应大于编制与披露成本，但不能免除准则强制披露。",
          "Information benefits should outweigh preparation costs without overriding mandatory disclosures.",
          "W01 p.36"
        ],
        [
          "重要性水平",
          "Materiality",
          [],
          "若遗漏或错报某信息会影响主要使用者的决策，则该信息具有重要性。",
          "Whether omitting or misstating information could reasonably influence users' decisions.",
          "W01 p.36"
        ],
        [
          "通用目的财务报表",
          "General-purpose financial statements",
          [],
          "面向各类外部信息使用者统一编制的财务报表体系。",
          "Financial statements prepared to serve the common information needs of external users.",
          "W01 p.19"
        ],
        [
          "内部控制",
          "Internal control",
          [],
          "通过授权、职责分离与核对减少差错和舞弊、保障财务报告可靠的流程。",
          "Processes such as authorization and segregation of duties that safeguard assets and reporting reliability.",
          "W01 p.25"
        ],
        [
          "会计等式",
          "Accounting equation",
          [],
          "资产恒等于负债加所有者权益，是一切复式记账的平衡基础。",
          "Assets equal liabilities plus equity, maintaining balance across all recorded transactions.",
          "W01 p.40"
        ],
        [
          "预收收入",
          "Unearned revenue",
          [
            "Deferred revenue"
          ],
          "在提供商品或服务前先收到的现金，属于负债而非当期收入。",
          "Cash received before goods or services are provided, recorded as a liability.",
          "W01 p.44"
        ],
        [
          "留存收益",
          "Retained earnings",
          [],
          "企业历年累计赚取且尚未作为股利分配给股东的留存利润。",
          "Cumulative net income retained in the business rather than distributed as dividends.",
          "W01 p.45"
        ]
      ]
    ],
    [
      2,
      "ac6761-w03-classifications",
      "资产细分与损益结构",
      "W03 · 报表识别",
      [
        [
          "现金及现金等价物",
          "Cash and cash equivalents",
          [],
          "库存现金及随时可转换为已知金额现金的高流动性短期资产。",
          "Cash on hand and highly liquid short-term assets readily convertible to known cash amounts.",
          "W03 p.9"
        ],
        [
          "存货",
          "Inventories",
          [
            "Inventory"
          ],
          "为正常销售而持有或处于生产过程中的商品与物料，归入流动资产。",
          "Goods held for sale in the ordinary course of business, classified as current assets.",
          "W03 p.8"
        ],
        [
          "不动产、厂房和设备",
          "Property, plant and equipment",
          [
            "PP&E",
            "PPE"
          ],
          "供企业长期经营使用、具备实物形态的非流动有形资产。",
          "Long-lived tangible assets used in operations over more than one reporting period.",
          "W03 p.6"
        ],
        [
          "商誉",
          "Goodwill",
          [],
          "企业合并中支付对价超过所取得可辨认净资产公允价值的部分。",
          "The excess of purchase price over the fair value of identifiable net assets acquired.",
          "W03 p.7"
        ],
        [
          "营业周期",
          "Operating cycle",
          [],
          "从投入现金采购存货到销售并收回现金的平均周转时间。",
          "The average time between acquiring inventory and collecting cash from its sale.",
          "W03 p.5"
        ],
        [
          "营业收入",
          "Revenues",
          [
            "Revenue",
            "Sales revenue"
          ],
          "向客户提供商品或服务而带来的所有者权益增加，是共同比利润表的分母。",
          "Inflows or enhancements from delivering goods or services, used as the base in common-size income statements.",
          "W03 p.31"
        ],
        [
          "营业费用",
          "Expenses",
          [
            "Expense"
          ],
          "在特定期间为创造营业收入而耗用资源所导致的权益减少。",
          "Costs of assets consumed or services used in the process of earning revenue.",
          "W03 p.32"
        ]
      ]
    ],
    [
      3,
      "ac6761-w05-rea-rules",
      "关系表三原则与扩展 REA",
      "W04–W05 · 数据库与承诺",
      [
        [
          "实体完整性",
          "Entity integrity",
          [],
          "关系数据库表中每一行的主键必须唯一且不得为空值。",
          "Every table must have a non-null primary key that uniquely identifies each row.",
          "W04 p.39"
        ],
        [
          "参照完整性",
          "Referential integrity",
          [],
          "非空外键值必须在被引用表的主键中真实存在，防止孤立引用。",
          "Any non-null foreign key value must match an existing primary key in the referenced table.",
          "W04 p.40"
        ],
        [
          "一事一处原则",
          "One fact, one place",
          [
            "One fact one place"
          ],
          "每个非键属性只记录在直接描述该事实的一张表中，消除更新冗余。",
          "Each non-key attribute is stored in only one table to prevent redundancy and update anomalies.",
          "W04 p.41"
        ],
        [
          "推介关联",
          "Proposition",
          [],
          "扩展 REA 中连接发起事件与所推介资源或资源类型的关系。",
          "In extended REA, the link between an instigation event and the proposed resource.",
          "W05 p.27"
        ],
        [
          "预留关联",
          "Reservation",
          [],
          "扩展 REA 中连接承诺事件与为未来交换而预留资源的关系。",
          "In extended REA, the link between a commitment event and the resource reserved for exchange.",
          "W05 p.27"
        ],
        [
          "发起事件",
          "Instigation event",
          [],
          "在正式承诺前向潜在交易方展示或询价的业务起点事件。",
          "An initial business contact, such as a sales call, preceding a formal commitment.",
          "W05 p.23"
        ],
        [
          "承诺事件",
          "Commitment event",
          [],
          "对未来实施经济资源交换作出正式约定的订单或合同事件。",
          "An agreement, such as a sales or purchase order, committing parties to a future exchange.",
          "W05 p.23"
        ]
      ]
    ],
    [
      4,
      "ac6761-w06-sql-clauses",
      "SQL 查询子句与比较",
      "W06 · 查表写结果",
      [
        [
          "投影选列子句",
          "SELECT",
          [
            "SELECT clause"
          ],
          "SQL 中指定查询结果需要输出哪些字段列及其排列顺序的子句。",
          "The SQL clause specifying which columns appear in the query result table.",
          "W06 p.39"
        ],
        [
          "数据来源表子句",
          "FROM",
          [
            "FROM clause"
          ],
          "SQL 中指定从哪张数据库表读取待筛选记录的子句。",
          "The SQL clause identifying the source table from which records are retrieved.",
          "W06 p.39"
        ],
        [
          "行筛选条件子句",
          "WHERE",
          [
            "WHERE clause"
          ],
          "SQL 中按布尔条件逐行过滤记录、只保留满足条件行的子句。",
          "The SQL clause that filters rows according to a specified boolean condition.",
          "W06 p.39"
        ],
        [
          "不等于运算符",
          "Not equal operator",
          [
            "<>"
          ],
          "SQL 中用尖括号对排除特定字段取值的比较运算符。",
          "A comparison operator testing whether two expressions have different values.",
          "W06 p.45"
        ],
        [
          "未知缺失空值",
          "Null value",
          [
            "NULL"
          ],
          "数据库中表示字段值缺失或未知的特殊标记，不等于数字零或空字符串。",
          "A marker indicating a missing or unknown attribute value, distinct from zero or blank text.",
          "W06 p.50"
        ]
      ]
    ],
    [
      5,
      "ac6761-w08-aitech",
      "五项会计 AI 核心技术",
      "W08 · 会计自动化",
      [
        [
          "深度学习",
          "Deep learning",
          [],
          "利用多层神经网络从大规模财务文本或图像中自动学习复杂特征。",
          "Multilayer neural networks that automatically learn complex representations from data.",
          "W08 p.37"
        ],
        [
          "自然语言处理",
          "Natural language processing",
          [
            "NLP"
          ],
          "让计算机读取、理解与抽取合同、附注及审计文档语言信息的技术。",
          "Computational techniques for reading, interpreting and extracting information from human language.",
          "W08 p.38"
        ],
        [
          "生成式人工智能",
          "Generative AI",
          [
            "GenAI"
          ],
          "基于学习到的分布生成财务摘要、初稿或对话回答的人工智能系统。",
          "AI systems capable of generating new text, summaries or structured drafts from prompts.",
          "W08 p.39"
        ],
        [
          "机器人流程自动化",
          "Robotic process automation",
          [
            "RPA"
          ],
          "按预设固定规则自动执行发票核对、录单等高重复结构化流程的软件机器人。",
          "Rule-based software automation for repetitive, structured accounting tasks such as invoice matching.",
          "W08 p.40"
        ],
        [
          "光学字符识别",
          "Optical character recognition",
          [
            "OCR"
          ],
          "把纸质发票、收据扫描图像转化为机器可编辑检索文本的识别技术。",
          "Technology converting scanned receipts or paper invoices into machine-readable text.",
          "W08 p.41"
        ]
      ]
    ],
    [
      6,
      "ac6761-w10-models",
      "八大财报分析模型",
      "W09–W10 · 模型提问",
      [
        [
          "优势劣势机会威胁分析",
          "SWOT analysis",
          [
            "SWOT"
          ],
          "结合企业内部优势劣势与外部环境机会威胁评估经营处境的框架。",
          "A framework evaluating internal strengths and weaknesses alongside external opportunities and threats.",
          "W10 p.2"
        ],
        [
          "宏观六维环境分析",
          "PESTEL analysis",
          [
            "PESTEL"
          ],
          "从政治、经济、社会、技术、环境与法律六方面审视外部宏观风险。",
          "Macro-environmental analysis covering political, economic, social, technological, environmental and legal factors.",
          "W10 p.2"
        ],
        [
          "波特五力模型",
          "Porter's Five Forces",
          [
            "Five Forces"
          ],
          "从竞争对手、潜在进入者、替代品及上下游议价力分析行业盈利压力。",
          "An industry framework assessing competitive rivalry, entry threats, substitutes, buyer power and supplier power.",
          "W10 p.2"
        ],
        [
          "波士顿矩阵",
          "BCG matrix",
          [
            "Growth-share matrix"
          ],
          "按市场增长率与相对市场份额将业务划分为现金牛、明星等象限评估资金配置。",
          "A portfolio matrix classifying business units by market growth rate and relative market share.",
          "W10 p.2"
        ],
        [
          "安索夫增长矩阵",
          "Ansoff matrix",
          [],
          "按现有或新产品与现有或新市场组合比较增长路径及伴随风险。",
          "A strategic grid comparing growth options across existing or new products and markets.",
          "W10 p.2"
        ],
        [
          "奥特曼破产预警分数",
          "Altman Z-score",
          [
            "Z-score"
          ],
          "综合多项财务比率评估企业财务困境与违约破产风险的判别模型。",
          "A multivariate financial ratio score used to assess corporate distress and bankruptcy risk.",
          "W10 p.2"
        ],
        [
          "财务报表预测",
          "Financial statement forecasting",
          [],
          "基于收入增长、费用率与营运资金假设推算未来利润表、资产负债表与资金需求。",
          "Projecting future statements and funding needs from explicit operating and financing assumptions.",
          "W10 p.2"
        ]
      ]
    ],
    [
      7,
      "ac6761-w11-mitigation",
      "历史偏差循环与治理缓解",
      "W11 · 招聘与信贷例",
      [
        [
          "偏差反馈循环",
          "Feedback loop",
          [
            "Bias feedback loop"
          ],
          "有偏筛选结果进入下一轮训练数据，使特定群体持续更少获选的自我强化循环。",
          "A self-reinforcing cycle where biased model decisions generate biased future training data.",
          "W11 p.27"
        ],
        [
          "历史标签偏差",
          "Historical bias",
          [
            "Historical label bias"
          ],
          "以过去录用或批贷决定充当客观胜任标签，导致模型学会旧有人为偏见。",
          "Bias introduced when past human decisions are treated as objective ground-truth labels.",
          "W11 p.27"
        ],
        [
          "代表性训练数据",
          "Representative training data",
          [],
          "覆盖不同受影响群体特征、减少欠代表群体系统性误判的数据基础。",
          "Training data that adequately covers diverse subgroups to reduce systematic prediction errors.",
          "W11 p.29"
        ],
        [
          "分组公平评估",
          "Subgroup evaluation",
          [
            "Group-specific evaluation"
          ],
          "按不同群体分别检查错误率与拒批率，防止总体平均准确率掩盖局部不公。",
          "Evaluating error and rejection rates across demographic groups rather than relying on overall accuracy alone.",
          "W11 p.29"
        ],
        [
          "人在环内复核",
          "Human-in-the-loop",
          [
            "Human review"
          ],
          "对自动拒贷或淘汰边缘样本保留人工复核与申诉核查，避免算法单方面剥夺机会。",
          "Reviewing automated rejections and high-stakes decisions so qualified candidates are not silently excluded.",
          "W11 p.29"
        ]
      ]
    ]
  ],
  "IS6400": [
    [
      1,
      "is6400-m01-crisp",
      "商业数据分析与 CRISP-DM 六步",
      "M01 · 流程与角色",
      [
        [
          "商业数据分析",
          "Business Data Analytics",
          [
            "BDA"
          ],
          "在金融、营销等商业场景中运用数据流程、统计模型与算法辅助决策。",
          "The process, models and tools used to analyze data for business decision-making.",
          "M01 §2.2"
        ],
        [
          "数据分析",
          "Data analytics",
          [],
          "结合传统统计分析与可扩展算法，从大型数据仓库中自动发现有用信息的过程。",
          "Automatically discovering useful information in large data repositories by blending statistics and algorithms.",
          "M01 §2.2"
        ],
        [
          "跨行业数据挖掘标准流程",
          "CRISP-DM",
          [
            "Cross Industry Standard Process for Data Mining"
          ],
          "包含业务理解至部署六个阶段、支持各步反复回溯优化的数据挖掘标准流程。",
          "A six-phase iterative data mining process allowing repeated backtracking to refine models and performance.",
          "M01 §2.5"
        ],
        [
          "业务理解",
          "Business understanding",
          [],
          "CRISP-DM 第一步：界定商业目标、约束条件并将业务痛点转化为数据分析问题。",
          "The first CRISP-DM phase defining business objectives and translating them into an analytics problem.",
          "M01 §2.5"
        ],
        [
          "数据理解",
          "Data understanding",
          [],
          "CRISP-DM 第二步：采集初步数据、探索分布质量，与数据准备合计约占项目八成时间。",
          "Collecting and exploring initial data to check quality; with data preparation it takes roughly eighty percent of effort.",
          "M01 §2.5"
        ],
        [
          "数据准备",
          "Data preparation",
          [],
          "CRISP-DM 第三步：清洗缺失与异常、构造特征并整理为可供建模的输入表。",
          "Cleaning, transforming and selecting attributes to construct the final dataset fed into modeling tools.",
          "M01 §2.5"
        ],
        [
          "数据工程师",
          "Data engineer",
          [],
          "负责构建与维护数据管道、存储架构和底层软件工程，使数据可被稳定调用。",
          "The role building and maintaining data pipelines and infrastructure to enable reliable data access.",
          "M01 §2.4"
        ],
        [
          "数据科学家",
          "Data scientist",
          [],
          "通过统计建模、算法实验与业务解读把原始数据转化为业务与职能价值。",
          "The role capturing business value from data through modeling, experimentation and quantitative interpretation.",
          "M01 §2.4"
        ]
      ]
    ],
    [
      1,
      "is6400-m01-tasks",
      "核心建模任务与执行环境",
      "M01 · 任务全景",
      [
        [
          "输入特征",
          "Feature",
          [],
          "用于刻画数据对象某一方面性质的输入属性或可测量变量。",
          "A measurable input element or attribute used to describe a data object.",
          "M01 §2.6"
        ],
        [
          "无标签聚类任务",
          "Clustering",
          [],
          "在没有预先类别标签的情况下将相似对象归组，用于结构理解或数据摘要。",
          "Grouping similar objects without class labels for structural understanding or data summarization.",
          "M01 §2.6"
        ],
        [
          "有监督分类任务",
          "Classification",
          [],
          "根据其他输入属性建立函数模型，用于预测离散类别属性的任务。",
          "Learning a model for a discrete class attribute as a function of other input attributes.",
          "M01 §2.6"
        ],
        [
          "集成学习",
          "Ensemble learning",
          [],
          "构建多个基分类器并组合其输出以提升泛化稳定性的三步建模范式。",
          "Training multiple base models and combining their predictions to solve the same task more reliably.",
          "M01 §2.6"
        ],
        [
          "缩放点积注意力",
          "Attention mechanism",
          [
            "Scaled dot-product attention"
          ],
          "计算查询与可见键的归一化匹配权重，再对配对的值向量作加权求和。",
          "Normalizing query-key similarity scores to return a weighted sum of paired value representations.",
          "M01 §2.6"
        ],
        [
          "交互计算内核",
          "Jupyter kernel",
          [
            "Kernel"
          ],
          "在后台执行代码并保存当前内存变量状态的独立进程，变量值取决于实际执行顺序。",
          "The background process executing notebook code and holding live variable state according to execution order.",
          "M01 §2.7"
        ]
      ]
    ],
    [
      2,
      "is6400-m02-ols",
      "线性回归模型与四条假设",
      "M02 · 回归与最小二乘",
      [
        [
          "简单线性回归",
          "Simple linear regression",
          [],
          "用单一自变量的线性方程预测一个连续因变量取值的回归模型。",
          "Predicting one continuous dependent variable from a single independent variable via a linear equation.",
          "M02 §2.5"
        ],
        [
          "多元线性回归",
          "Multiple linear regression",
          [],
          "同时使用两个或以上自变量预测一个因变量，斜率衡量控制其他变量后的边际影响。",
          "Using two or more independent variables to predict one dependent variable while holding other inputs constant.",
          "M02 §2.7"
        ],
        [
          "自变量",
          "Independent variable",
          [
            "Predictor variable",
            "Explanatory variable"
          ],
          "放在回归方程右侧、用来预测或解释目标变化的输入变量。",
          "An input or predictor variable used on the right-hand side to predict the target outcome.",
          "M02 §2.2"
        ],
        [
          "因变量",
          "Dependent variable",
          [
            "Target variable",
            "Response variable"
          ],
          "回归分析试图预测或解释的目标输出变量。",
          "The target or response variable whose value the regression model aims to predict.",
          "M02 §2.2"
        ],
        [
          "回归斜率系数",
          "Slope coefficient",
          [
            "Regression coefficient"
          ],
          "其他自变量保持不变时，该自变量每增加一单位所对应的因变量预期变化量。",
          "The expected change in the dependent variable for a one-unit increase in an input, holding others constant.",
          "M02 §2.5"
        ],
        [
          "普通最小二乘法",
          "Ordinary least squares",
          [
            "OLS",
            "Least squares"
          ],
          "选择截距与斜率使所有样本观测值与预测值之差的平方和达到最小。",
          "Estimating parameters by minimizing the sum of squared residuals between observed and predicted values.",
          "M02 §2.5"
        ],
        [
          "同方差性",
          "Homoscedasticity",
          [
            "Homogeneity of variances"
          ],
          "线性回归核心假设之一：在自变量的各个取值水平上，误差项的方差保持恒定。",
          "The regression assumption that the variance of the error term remains constant across all predictor values.",
          "M02 §2.5"
        ],
        [
          "正规方程",
          "Normal equations",
          [],
          "在设计矩阵满列秩时一步求出最小二乘参数闭式解的矩阵方程组。",
          "The closed-form matrix equation solving ordinary least squares directly when the design matrix has full column rank.",
          "M02 §2.8"
        ]
      ]
    ],
    [
      2,
      "is6400-m02-inference",
      "回归统计推断与虚拟变量",
      "M02 · 推断与类别编码",
      [
        [
          "标准误",
          "Standard error",
          [],
          "回归斜率等估计量在重复抽样下的估计标准差，用于衡量参数估计的不确定性。",
          "The estimated standard deviation of a sample statistic or regression slope across repeated samples.",
          "M02 §2.6"
        ],
        [
          "假设检验 p 值",
          "p-value",
          [
            "p value"
          ],
          "在真实斜率为零的原假设成立条件下，观测到当前或更极端统计量的概率。",
          "The probability of observing a test statistic at least as extreme as the sample result assuming the null is true.",
          "M02 §2.6"
        ],
        [
          "置信区间",
          "Confidence interval",
          [],
          "按同一抽样程序反复构造区间时，约有指定比例（如 95%）能覆盖真实总体参数。",
          "An interval construction that covers the true population parameter in the stated percentage of repeated samples.",
          "M02 §2.6"
        ],
        [
          "样本外推风险",
          "Extrapolation",
          [],
          "在超出训练样本自变量观测范围之外代入方程预测，结果面临极大不确定性。",
          "Predicting outside the observed range of training predictor values, exposing estimates to high uncertainty.",
          "M02 §2.6"
        ],
        [
          "虚拟变量",
          "Dummy variable",
          [
            "One-hot indicator"
          ],
          "用零和一表示类别属性，含截距模型中 n 个互斥类别只需建立 n 减 1 个虚拟变量。",
          "Binary zero-one indicators encoding categorical variables, using n minus one columns for n categories with an intercept.",
          "M02 §2.7"
        ],
        [
          "基准参照类别",
          "Base level",
          [
            "Reference category"
          ],
          "未单独分配虚拟变量、当所有虚拟变量取零时所对应的参照类别。",
          "The reference category represented when all dummy variables equal zero, against which dummy slopes are compared.",
          "M02 §2.7"
        ],
        [
          "虚拟变量陷阱",
          "Dummy variable trap",
          [],
          "同时为 n 个类别设置 n 个虚拟变量并保留截距，导致完全共线性与矩阵不可逆。",
          "Perfect multicollinearity caused by including n dummy variables alongside an intercept for n categories.",
          "M02 §2.7"
        ],
        [
          "多重共线性",
          "Multicollinearity",
          [],
          "自变量之间存在强线性相关，使单个回归系数和显著性检验变得敏感不稳定。",
          "Strong linear dependence among predictors that makes individual slope estimates sensitive and unstable.",
          "M02 §2.7"
        ]
      ]
    ],
    [
      2,
      "is6400-m02-reg",
      "梯度下降、过拟合与正则化",
      "M02 · 优化与惩罚",
      [
        [
          "梯度下降",
          "Gradient descent",
          [],
          "沿损失函数负梯度方向按学习率迭代更新参数以逼近最小值的优化方法。",
          "An iterative optimization algorithm updating parameters along the negative gradient of the loss function.",
          "M02 §2.8"
        ],
        [
          "学习率",
          "Learning rate",
          [],
          "控制每次梯度更新步伐大小的超参数；过小收敛缓慢，过大可能振荡或发散。",
          "The step-size hyperparameter scaling gradient updates; values too large can oscillate or diverge.",
          "M02 §2.8"
        ],
        [
          "模型容量",
          "Model capacity",
          [],
          "模型能够拟合复杂函数关系的表达上限；容量远高于真实规律易诱发过拟合。",
          "The complexity of functions a model family can represent; excessive capacity increases overfitting risk.",
          "M02 §2.9"
        ],
        [
          "过拟合",
          "Overfitting",
          [],
          "模型在训练集误差很小但在未见独立评估数据上误差显著恶化的泛化失配现象。",
          "Fitting training data closely while performing poorly on unseen validation or test observations.",
          "M02 §2.9"
        ],
        [
          "欠拟合",
          "Underfitting",
          [],
          "模型表达能力不足或设定不当，连训练集本身的主要规律也未能拟合好。",
          "High error even on training data because the model lacks sufficient capacity or appropriate features.",
          "M02 §2.9"
        ],
        [
          "验证集",
          "Validation set",
          [],
          "独立于训练集之外、专门用于估计泛化误差与挑选超参数的数据子集，不等于测试集。",
          "Data held out from training to tune hyperparameters and select models, strictly separate from the final test set.",
          "M02 §2.9"
        ],
        [
          "测试集",
          "Test set",
          [],
          "不参与任何参数拟合与模型挑选、仅在最后使用一次以报告无偏泛化表现的数据。",
          "An independent dataset used once at the end to report final generalization performance.",
          "M02 §2.9"
        ],
        [
          "一范数套索回归",
          "Lasso regression",
          [
            "LASSO"
          ],
          "在平方误差上加系数绝对之和惩罚（L1），能把部分弱特征系数精确压成零以实现特征选择。",
          "Linear regression with an L1 absolute-value penalty that can shrink some coefficients exactly to zero.",
          "M02 §2.10"
        ],
        [
          "二范数岭回归",
          "Ridge regression",
          [],
          "在平方误差上加系数平方和惩罚（L2），把系数向零平滑收缩但一般不精确置零。",
          "Linear regression with an L2 squared penalty that shrinks coefficients toward zero without general feature elimination.",
          "M02 §2.10"
        ],
        [
          "决定系数",
          "Coefficient of determination",
          [
            "R-squared",
            "R2"
          ],
          "相对均值基线所减少的平方误差比例，最高为一，在样本外拟合劣于均值时可为负。",
          "One minus residual over total sum of squares against the mean baseline; it can be negative out of sample.",
          "M02 §2.9"
        ]
      ]
    ],
    [
      3,
      "is6400-m03-types",
      "属性四尺度与描述统计",
      "M03 · 数据属性与分布",
      [
        [
          "名义属性",
          "Nominal attribute",
          [],
          "取值仅用于区分不同名称或类别（如学号、邮编），无大小顺序也不可做算术平均。",
          "A categorical attribute whose values only distinguish labels without any inherent order or arithmetic meaning.",
          "M03 §2.3"
        ],
        [
          "序数属性",
          "Ordinal attribute",
          [],
          "取值具有明确高低次序（如评级名次），但相邻等级之间的差值大小没有固定度量意义。",
          "An attribute whose values have a meaningful rank order but unequal or undefined numeric differences.",
          "M03 §2.3"
        ],
        [
          "区间属性",
          "Interval attribute",
          [],
          "差值具有确定度量意义但没有绝对零点（如摄氏温度、日历日期），不能直接谈倍数。",
          "A numeric attribute with meaningful differences between values but no true absolute zero point.",
          "M03 §2.3"
        ],
        [
          "比率属性",
          "Ratio attribute",
          [],
          "同时具备有意义的差值与绝对零点（如件数、金额、开尔文温度），差值与倍数均有意义。",
          "A numeric attribute possessing both meaningful differences and a true zero point, supporting ratio comparisons.",
          "M03 §2.3"
        ],
        [
          "非对称二元属性",
          "Asymmetric binary attribute",
          [],
          "两个状态重要性不对称、仅出现状态（取一，如购物篮购入某商品）具有分析意义的二元属性。",
          "A binary attribute where outcomes are not equally important and only presence (1) carries analytical weight.",
          "M03 §2.4"
        ],
        [
          "四分位距",
          "Interquartile range",
          [
            "IQR"
          ],
          "第 75 百分位数减第 25 百分位数（Q3 减 Q1），衡量中间半数样本离散度且对离群点稳健。",
          "The difference between the third and first quartiles, measuring middle-spread robustly against outliers.",
          "M03 §2.9"
        ],
        [
          "分布偏度",
          "Skewness",
          [],
          "衡量数据分布左右不对称程度与长尾拉伸方向的统计量。",
          "A summary measure capturing the direction and degree of asymmetry in a probability or sample distribution.",
          "M03 §2.10"
        ],
        [
          "皮尔逊相关系数",
          "Pearson correlation",
          [
            "Correlation coefficient"
          ],
          "去量纲化后的协方差，取值在负一到正一之间，仅衡量两变量的线性关联强度。",
          "Standardized covariance ranging from minus one to one that measures linear association without proving causality.",
          "M03 §2.11"
        ]
      ]
    ],
    [
      3,
      "is6400-m03-assoc",
      "关联规则挖掘与抽样预处理",
      "M03 · 支持度与提升度",
      [
        [
          "频繁项集",
          "Frequent itemset",
          [],
          "在全部事务记录中同时出现的频率（支持度）不低于预设最小支持度门槛的商品集合。",
          "An itemset whose support meets or exceeds the user-specified minimum support threshold.",
          "M03 §2.13"
        ],
        [
          "规则支持度",
          "Support",
          [],
          "同时包含前件与后件全部项的事务数占总事务数的比例，防止偶然小样本规则。",
          "The fraction of all transactions containing both the antecedent and consequent itemsets.",
          "M03 §2.14"
        ],
        [
          "规则置信度",
          "Confidence",
          [],
          "在包含前件 X 的事务中同时也包含后件 Y 的条件比例。",
          "The conditional proportion of transactions containing X that also contain Y.",
          "M03 §2.14"
        ],
        [
          "规则提升度",
          "Lift",
          [],
          "规则置信度除以后件自身支持度；大于一表示正关联，等于一表示相互独立。",
          "Confidence divided by consequent support; values above one indicate positive association beyond chance.",
          "M03 §2.14"
        ],
        [
          "分层抽样",
          "Stratified sampling",
          [],
          "按预设类别分层并保持各层样本比例与原数据集近似一致的代表性抽样方法。",
          "Sampling from predefined subgroups so class proportions remain representative of the original population.",
          "M03 §2.16"
        ],
        [
          "冗余特征",
          "Redundant feature",
          [],
          "所含信息可由其他已选特征推算复原（如商品原价与固定税率税额）的重复属性。",
          "An attribute duplicating information already contained in one or more other features.",
          "M03 §2.17"
        ],
        [
          "无关特征",
          "Irrelevant feature",
          [],
          "对目标预测任务不携带任何有效判别信息（如随机学生编号预测绩点）的属性。",
          "An attribute carrying no useful predictive information for the target data mining task.",
          "M03 §2.17"
        ]
      ]
    ],
    [
      4,
      "is6400-m04-impurity",
      "维度灾难、节点不纯度与特征选择",
      "M04 · 纯度与过滤包装",
      [
        [
          "特征工程",
          "Feature engineering",
          [],
          "针对具体业务问题筛选、构造与变换最具代表性的输入特征，使模型更易学习。",
          "Problem-specific selection, construction and transformation of representative input features for modeling.",
          "M04 §2.3"
        ],
        [
          "维度灾难",
          "Curse of dimensionality",
          [],
          "特征维数升高时样本在高维空间迅速稀疏、距离失效且计算与过拟合代价急剧上升。",
          "Data sparsity, degraded distance contrast and higher overfitting risk as the number of dimensions grows.",
          "M04 §2.4"
        ],
        [
          "基尼不纯度指数",
          "Gini index",
          [
            "Gini impurity"
          ],
          "一减去节点内各类条件概率平方和；节点全属同一类时取最小值零，越低越纯。",
          "One minus the sum of squared class probabilities at a node; zero indicates complete class purity.",
          "M04 §2.7"
        ],
        [
          "香农信息熵",
          "Entropy",
          [],
          "用各类概率与以二为底对数乘积加总衡量节点类别混杂程度的不纯度指标。",
          "An information-theoretic impurity measure summing negative class probabilities times their base-two logarithms.",
          "M04 §2.8"
        ],
        [
          "信息增益",
          "Information gain",
          [],
          "父节点不纯度减去各子节点按样本占比加权后的不纯度，增益越大分裂越优。",
          "Parent node impurity minus the sample-weighted average impurity of child nodes after a split.",
          "M04 §2.8"
        ],
        [
          "过滤式特征选择",
          "Filter model",
          [
            "Filter method"
          ],
          "不依赖具体下游学习算法，直接按单变量统计量或相关性快速给特征打分筛选。",
          "Selecting features using general statistical data characteristics without training a downstream learning model.",
          "M04 §2.9"
        ],
        [
          "包装式特征选择",
          "Wrapper model",
          [
            "Wrapper method"
          ],
          "以预定学习模型在验证集上的表现为准绳搜索特征子集，贴合模型但计算昂贵。",
          "Evaluating candidate feature subsets using a predetermined learning algorithm's validation performance.",
          "M04 §2.9"
        ],
        [
          "前向逐步特征选择",
          "Forward feature selection",
          [],
          "从空集出发，每轮贪心加入使评价分数提升最大的一个特征直至不再显著改善。",
          "A greedy search starting empty and iteratively adding the single feature that improves performance most.",
          "M04 §2.12"
        ]
      ]
    ],
    [
      4,
      "is6400-m04-pca",
      "特征约简与主成分分析 PCA",
      "M04 · 协方差与主轴投影",
      [
        [
          "特征约简",
          "Feature reduction",
          [],
          "将高维数据映射为原始特征列的组合新坐标（区别于只挑原始列子集的特征选择）。",
          "Mapping data onto newly constructed combinations of input columns rather than picking a discrete column subset.",
          "M04 §2.11"
        ],
        [
          "主成分分析",
          "Principal Component Analysis",
          [
            "PCA"
          ],
          "寻找一组正交新坐标轴（主成分），按保留输入总方差从大到小排列并最小化重构误差。",
          "Projecting centered data onto orthogonal principal components ordered by captured variance, minimizing reconstruction error.",
          "M04 §2.13"
        ],
        [
          "样本协方差矩阵",
          "Sample covariance matrix",
          [],
          "对按训练均值中心化后的数据矩阵计算列间成对协方差，是求解主成分特征分解的对象。",
          "The symmetric matrix of pairwise feature covariances from mean-centered training data used in PCA decomposition.",
          "M04 §2.14"
        ],
        [
          "主轴特征向量",
          "Eigenvector",
          [
            "Principal axis"
          ],
          "协方差矩阵分解所得的单位正交向量，给出各主成分在原特征空间中的投影方向与载荷。",
          "An orthogonal unit direction vector of the covariance matrix defining a principal component's loadings.",
          "M04 §2.14"
        ],
        [
          "主成分特征值",
          "Eigenvalue",
          [],
          "对应特征向量方向上投影得分的样本方差大小；相关矩阵下常用大于一准则截断。",
          "The variance explained along its corresponding eigenvector; under correlation PCA, values above one are often kept.",
          "M04 §2.14"
        ],
        [
          "解释方差占比",
          "Explained variance ratio",
          [],
          "单个或前 k 个主成分的特征值之和占全部特征值总和的比例，不自动等于分类判别力。",
          "The proportion of total input variance retained by selected principal components, distinct from label predictability.",
          "M04 §2.15"
        ]
      ]
    ],
    [
      5,
      "is6400-m05-kmeans",
      "聚类基础与 K-means 家族",
      "M05 · 划分聚类与初始化",
      [
        [
          "划分式聚类",
          "Partitional clustering",
          [],
          "将数据对象划分为互不重叠的 k 个子集，使每个样本恰好归属于其中一个簇。",
          "Dividing data objects into non-overlapping subsets so each observation belongs to exactly one cluster.",
          "M05 §2.2"
        ],
        [
          "欧氏距离",
          "Euclidean distance",
          [],
          "两点在各坐标轴差值平方和的平方根；对量纲敏感，聚类前通常需要属性归一化。",
          "The square root of summed squared coordinate differences, sensitive to differing attribute measurement scales.",
          "M05 §2.3"
        ],
        [
          "标准分数归一化",
          "Standard score",
          [
            "Z-score",
            "Standardization"
          ],
          "将特征减去均值再除以标准差，消除不同计量单位对距离计算的意外主导。",
          "Rescaling an attribute by subtracting its mean and dividing by its standard deviation.",
          "M05 §2.3"
        ],
        [
          "均值质心聚类",
          "K-means",
          [
            "K-means clustering"
          ],
          "交替将样本指派给最近质心、再用簇内均值更新质心，直至簇分配不再变化。",
          "Iteratively assigning points to the nearest centroid and updating centroids to cluster means until convergence.",
          "M05 §2.4"
        ],
        [
          "簇质心",
          "Centroid",
          [],
          "一个簇内所有数据点在各维特征上的算术平均中心点，未必重合于某个真实样本。",
          "The center point of a cluster computed as the coordinate-wise mean of its assigned points.",
          "M05 §2.4"
        ],
        [
          "簇内误差平方和",
          "Sum of squared errors",
          [
            "SSE"
          ],
          "所有样本点到其所属簇质心的欧氏距离平方之和，是 K-means 局部最小化的目标函数。",
          "The total squared distance from every data point to its assigned cluster centroid.",
          "M05 §2.4"
        ],
        [
          "距离加权随机初始化",
          "K-means++",
          [],
          "按样本到已有最近中心距离的平方成正比概率依次抽取初始质心，显著降低次优收敛。",
          "Initializing centroids sequentially with probability proportional to squared distance from the closest existing center.",
          "M05 §2.4"
        ],
        [
          "二分均值聚类",
          "Bisecting K-means",
          [],
          "从单簇开始反复挑选簇做二元 K-means 切分直至达到 K 簇，受随机初值影响更小。",
          "Repeatedly splitting a selected cluster into two using basic K-means until K clusters are formed.",
          "M05 §2.5"
        ]
      ]
    ],
    [
      5,
      "is6400-m05-hier-dbscan",
      "层次聚类链接准则与 DBSCAN 密度聚类",
      "M05 · 树状图与密度连通",
      [
        [
          "凝聚式层次聚类",
          "Agglomerative clustering",
          [],
          "每个样本起步各为一簇，每步合并邻近矩阵中距离最近的一对簇并生成嵌套树状图。",
          "Bottom-up hierarchical clustering starting with singleton points and repeatedly merging the closest pair of clusters.",
          "M05 §2.6"
        ],
        [
          "聚类树状图",
          "Dendrogram",
          [],
          "记录层次聚类历次合并或分裂顺序及合并高度的树形图，可在任意高度横截得簇。",
          "A tree diagram recording the sequence and distance heights at which clusters merge or split.",
          "M05 §2.6"
        ],
        [
          "单链接最近邻距离",
          "Single link",
          [
            "MIN linkage"
          ],
          "以两个簇之间最近一对跨簇样本的距离定义簇间距离，可识别细长形状但易受链式噪声牵连。",
          "Defining inter-cluster distance by the two closest points across clusters; handles non-elliptical shapes but chains noise.",
          "M05 §2.7"
        ],
        [
          "全链接最远邻距离",
          "Complete link",
          [
            "MAX linkage"
          ],
          "以两个簇之间最远一对跨簇样本的距离定义簇间距离，倾向生成紧凑等径簇。",
          "Defining inter-cluster distance by the two farthest points across clusters, favoring compact spherical clusters.",
          "M05 §2.7"
        ],
        [
          "沃德最小方差增量法",
          "Ward's method",
          [
            "Ward linkage"
          ],
          "在每步层次合并中选择使总簇内误差平方和（SSE）增加最小的一对簇。",
          "Merging the pair of clusters that produces the smallest increase in total within-cluster squared error.",
          "M05 §2.7"
        ],
        [
          "基于密度的噪声空间聚类",
          "DBSCAN",
          [],
          "利用邻域半径 Eps 与最少点数门槛连接高密度核心区域，自动剔除低密度噪声并识别任意形状簇。",
          "A density-based clustering algorithm grouping dense core regions within radius Eps while discarding sparse noise points.",
          "M05 §2.9"
        ],
        [
          "密度核心点",
          "Core point",
          [],
          "在半径 Eps 邻域内包含至少 MinPts 个样本（含自身）的高密度内部点。",
          "A point having at least MinPts observations within its Eps-radius neighborhood, including itself.",
          "M05 §2.9"
        ],
        [
          "密度边界点",
          "Border point",
          [],
          "自身邻域点数不足 MinPts 门槛、但落在某个核心点 Eps 邻域内的簇边缘点。",
          "A non-core point that lies within the Eps neighborhood of at least one core point.",
          "M05 §2.9"
        ],
        [
          "密度噪声点",
          "Noise point",
          [],
          "既不是核心点也不在任何核心点邻域内的孤立低密度点，在 DBSCAN 中不归入任何簇。",
          "An observation that is neither a core point nor a border point and is excluded from clusters.",
          "M05 §2.9"
        ],
        [
          "轮廓系数",
          "Silhouette coefficient",
          [
            "Silhouette score"
          ],
          "对比样本到同簇平均距离与最近他簇平均距离的几何分离指标，不是有监督分类准确率。",
          "An internal cluster-separation score comparing intra-cluster cohesion against nearest-neighbor cluster distance.",
          "T05 §2.18"
        ]
      ]
    ],
    [
      6,
      "is6400-m06-ensembles",
      "决策树与集成学习家族",
      "M06 · 装袋、随机森林与提升",
      [
        [
          "决策树分类器",
          "Decision tree",
          [],
          "通过一系列基于特征阈值的条件测试递归划分特征空间，在叶节点给出预测类别。",
          "A predictive model that recursively partitions the feature space using conditional attribute tests.",
          "M06 §2.2"
        ],
        [
          "有放回自助抽样",
          "Bootstrap sampling",
          [
            "Bootstrap"
          ],
          "从原训练集有放回地抽取同规模样本集，允许部分记录重复出现而部分未被抽中。",
          "Sampling training observations with replacement to construct resampled datasets for ensemble diversity.",
          "M06 §2.6"
        ],
        [
          "自助装袋集成",
          "Bagging",
          [
            "Bootstrap aggregating"
          ],
          "在多份自助抽样集上并行独立训练基模型并投票或平均，主要降低预测方差。",
          "Training independent base models on bootstrap samples and aggregating their outputs to reduce variance.",
          "M06 §2.6"
        ],
        [
          "随机森林",
          "Random forest",
          [],
          "在装袋基础上每次节点分裂仅从随机抽取的特征子集中寻优，降低树间相关性。",
          "An ensemble of bootstrapped trees where each split searches only a fresh random subset of features.",
          "M06 §2.6"
        ],
        [
          "自适应提升算法",
          "AdaBoost",
          [
            "Adaptive boosting"
          ],
          "串行训练基分类器，每轮调高上一轮分错样本的权重，最终按分类器准确度加权投票。",
          "Sequentially fitting base learners by up-weighting misclassified samples and combining models via accuracy-based weights.",
          "M06 §2.7"
        ],
        [
          "堆叠元学习集成",
          "Stacking",
          [
            "Stacked generalization"
          ],
          "用各基模型在训练折外的交叉预测作为输入特征，再训练顶层元模型整合决策。",
          "Training a meta-learner on out-of-fold predictions generated by diverse base models.",
          "M06 §2.8"
        ],
        [
          "折外预测",
          "Out-of-fold prediction",
          [],
          "样本仅由未曾见过该行的训练折模型所给出的预测值，防止堆叠集成训练泄漏。",
          "A prediction for a training row produced by a model fitted strictly without that row.",
          "M06 §2.8"
        ]
      ]
    ],
    [
      6,
      "is6400-m06-svm-imbalance",
      "支持向量机 SVM 与类别不平衡",
      "M06 · 间隔核函数与重采样",
      [
        [
          "支持向量机",
          "Support Vector Machine",
          [
            "SVM"
          ],
          "寻找使两类样本间隔最大化的分类超平面，必要时配合核映射与惩罚松弛处理复杂边界。",
          "A classifier seeking a maximum-margin decision boundary while allowing penalized violations when needed.",
          "M06 §2.9"
        ],
        [
          "支持向量",
          "Support vector",
          [],
          "恰好落在间隔边界上或违背间隔约束的关键训练点，直接决定超平面位置。",
          "A critical training observation lying on or inside the margin that determines the SVM boundary.",
          "M06 §2.9"
        ],
        [
          "软间隔分类",
          "Soft margin",
          [],
          "引入非负松弛变量允许线性不可分样本有代价地越过间隔边界，平衡间隔宽度与违规惩罚。",
          "Permitting penalized margin violations via nonnegative slack variables when classes are not cleanly separable.",
          "M06 §2.10"
        ],
        [
          "核技巧",
          "Kernel trick",
          [],
          "直接用核函数计算高维特征空间的内积而无需显式构造高维坐标，实现非线性分隔。",
          "Computing inner products in a transformed feature space directly via a kernel without explicit coordinate mapping.",
          "M06 §2.11"
        ],
        [
          "径向基核函数",
          "RBF kernel",
          [
            "Radial Basis Function kernel"
          ],
          "随两样本欧氏距离平方呈指数衰减的非线性局部相似度核函数。",
          "A nonlinear kernel measuring similarity that decays exponentially with squared Euclidean distance.",
          "M06 §2.11"
        ],
        [
          "类别不平衡",
          "Class imbalance",
          [],
          "少数关键正类（如欺诈交易）样本远少于多数类，导致总体准确率失真失效的场景。",
          "A classification setting where target minority cases are far rarer than majority observations.",
          "M06 §2.13"
        ],
        [
          "代价敏感分类",
          "Cost-sensitive classification",
          [],
          "为漏报与误报赋予不对等损失代价，依据最低期望成本而非固定五成阈值作决策。",
          "Making class predictions that minimize asymmetric misclassification costs rather than raw error counts.",
          "M06 §2.14"
        ],
        [
          "合成少数类过采样",
          "SMOTE",
          [
            "Synthetic Minority Over-sampling Technique"
          ],
          "仅在训练折内沿少数类样本与其近邻连线插值合成新少数类样本，严禁用于验证或测试集。",
          "Synthesizing training minority examples by interpolating between neighboring minority instances.",
          "M06 §2.16"
        ]
      ]
    ],
    [
      7,
      "is6400-m07-smoothing",
      "时间序列 I：平滑、趋势与季节分解",
      "M07 · 移动平均与指数平滑",
      [
        [
          "时间序列",
          "Time series",
          [],
          "按固定时间间隔顺序索引的观测序列，行顺序承载时间依赖，绝不可随机打乱切分。",
          "A sequence of observations ordered at regular time intervals whose serial order must be preserved.",
          "M07 §2.2"
        ],
        [
          "季节性波动",
          "Seasonality",
          [
            "Seasonal pattern"
          ],
          "绑定已知固定的日历周期（如季度、星期）重复出现的规律波动，不同于时长不定的经济周期。",
          "A repeating fluctuation tied to a fixed, known calendar period, unlike variable-length business cycles.",
          "M07 §2.3"
        ],
        [
          "简单移动平均",
          "Simple moving average",
          [
            "SMA"
          ],
          "用预测起点之前最近固定窗口 k 期观测的算术平均值作为下一期水平预测。",
          "Forecasting the next level as the unweighted arithmetic mean of the most recent k observations.",
          "M07 §2.4"
        ],
        [
          "简单指数平滑",
          "Simple exponential smoothing",
          [
            "SES"
          ],
          "对近期观测赋权重 α、对历史旧观测赋指数递减权重递推更新水平状态的预测法。",
          "A recursive level-forecasting method assigning exponentially decaying weights to older observations.",
          "M07 §2.4"
        ],
        [
          "双重移动平均",
          "Double moving average",
          [
            "DMA"
          ],
          "对移动平均序列再做一次移动平均，利用单重与双重平滑之差估计局部线性趋势，并非 MA(2)。",
          "Smoothing a moving average a second time to estimate both local level and linear trend.",
          "M07 §2.5"
        ],
        [
          "霍尔特线性趋势法",
          "Holt's linear trend",
          [
            "Holt linear"
          ],
          "使用两个平滑参数分别递推更新序列水平与斜率趋势状态的双参数指数平滑模型。",
          "An exponential smoothing method recursively updating both a level state and a linear trend state.",
          "M07 §2.6"
        ],
        [
          "霍尔特温特斯三参数平滑",
          "Holt-Winters method",
          [
            "Holt-Winters"
          ],
          "同时递推更新水平、趋势和季节分量的指数平滑法，可采用加法或乘法季节规格。",
          "Triple exponential smoothing updating level, trend and seasonal states in additive or multiplicative form.",
          "M07 §2.6"
        ],
        [
          "误差趋势季节框架",
          "ETS model",
          [
            "Error-Trend-Seasonality"
          ],
          "通过明确指定误差、趋势与季节三项组件的无/加/乘形式统一定制指数平滑模型。",
          "A state-space taxonomy specifying exponential smoothing models by their Error, Trend and Seasonal components.",
          "M07 §2.7"
        ],
        [
          "滞后输入特征",
          "Lag feature",
          [
            "Lagged feature"
          ],
          "严格提取预测起点之前已知历史期的观测值构造回归输入，防止未来信息泄漏。",
          "A predictor constructed from values observed a fixed number of periods before the forecast origin.",
          "M07 §2.10"
        ]
      ]
    ],
    [
      8,
      "is6400-m08-arima",
      "时间序列 II：平稳性、自相关与 ARIMA",
      "M08 · 差分与自回归移动平均",
      [
        [
          "白噪声序列",
          "White noise",
          [],
          "均值为零、方差恒定且在所有非零滞后阶上均无序列自相关的纯随机波动过程。",
          "A zero-mean, constant-variance sequence exhibiting zero autocorrelation at every nonzero time lag.",
          "M08 §2.2"
        ],
        [
          "自相关函数",
          "Autocorrelation function",
          [
            "ACF"
          ],
          "衡量序列当前值与其滞后 k 期值之间总线性相关系数随滞后阶变化的曲线。",
          "The linear correlation between a time series and its own lagged values across lags.",
          "M08 §2.2"
        ],
        [
          "偏自相关函数",
          "Partial autocorrelation function",
          [
            "PACF"
          ],
          "剔除中间滞后项 1 至 k−1 的线性传递效应后，序列与滞后 k 期之间的净相关系数。",
          "Correlation between a series and its k-th lag after removing linear effects of intermediate lags.",
          "M08 §2.5"
        ],
        [
          "随机游走",
          "Random walk",
          [],
          "当前值等于上一期值加不可预测新息（及可选常数漂移），方差随时间增长故非平稳。",
          "A nonstationary process where each value equals the prior value plus an unpredictable innovation.",
          "M08 §2.3"
        ],
        [
          "弱平稳性",
          "Weak stationarity",
          [
            "Covariance stationarity"
          ],
          "均值与方差不随时间改变，且任意两期协方差仅取决于它们之间的时间滞后间隔。",
          "A process with constant mean and variance whose autocovariance depends solely on the lag separation.",
          "M08 §2.6"
        ],
        [
          "差分运算",
          "Differencing",
          [],
          "用当期值减去滞后值以消除随机趋势或季节非平稳性，预测后须从已知基准累加还原。",
          "Subtracting lagged observations to remove stochastic trends before fitting stationary time-series models.",
          "M08 §2.7"
        ],
        [
          "自回归模型",
          "Autoregressive model",
          [
            "AR model"
          ],
          "将序列当前值表示为自身过去 p 期历史观测值线性组合加当期新息的模型。",
          "A time-series model predicting the current observation from a linear combination of its own past values.",
          "M08 §2.4"
        ],
        [
          "移动平均误差模型",
          "Moving average model",
          [
            "MA model"
          ],
          "将当前值表示为当期及过去 q 期不可观测预测新息误差线性组合的模型，不同于移动平均平滑。",
          "Modeling the current value as a linear combination of current and past forecast innovations.",
          "M08 §2.5"
        ],
        [
          "自回归积分移动平均",
          "ARIMA",
          [
            "Autoregressive Integrated Moving Average"
          ],
          "对序列做 d 次差分达平稳后联合拟合 p 阶自回归与 q 阶移动平均新息的经典模型。",
          "A time-series model combining p autoregressive lags, d differencing steps and q moving-average error lags.",
          "M08 §2.8"
        ],
        [
          "平稳性原假设检验",
          "KPSS test",
          [],
          "原假设为序列围绕常数或确定性趋势平稳的检验，p 值显著极小时拒绝平稳原假设（与 ADF 相反）。",
          "A stationarity test whose null hypothesis is level or trend stationarity, opposite to unit-root ADF.",
          "M08 §2.6"
        ],
        [
          "滚动预测起点评估",
          "Rolling-origin evaluation",
          [
            "Rolling forecast origin"
          ],
          "保持时间先后，随预测起点逐步前移反复用历史窗口拟合并对后续未知期做同尺度评估。",
          "Time-ordered evaluation repeatedly training on available history and forecasting ahead from advancing origins.",
          "M08 §2.9"
        ]
      ]
    ],
    [
      9,
      "is6400-m10-eval",
      "模型评估、交叉验证与树剪枝",
      "M10 · 选模协议与无偏评估",
      [
        [
          "泛化误差",
          "Generalization error",
          [],
          "模型在来自同一目标场景但未参与训练的新样本上的期望预测损失。",
          "The expected prediction loss of a fitted model on unseen observations from the target distribution.",
          "M10 p.19"
        ],
        [
          "K 折交叉验证",
          "K-fold cross-validation",
          [
            "Cross-validation"
          ],
          "将开发数据均分为 K 折，轮流以一折作验证、其余 K−1 折训练并汇总平均表现。",
          "Partitioning data into K folds so each fold serves once for validation while the remaining folds train.",
          "M10 p.25"
        ],
        [
          "分层交叉验证",
          "Stratified cross-validation",
          [
            "StratifiedKFold"
          ],
          "划分交叉验证各折时保持每折内各类别样本比例与总体近似一致，尤为适合分类与不平衡数据。",
          "Cross-validation preserving approximate class proportions inside every fold.",
          "T11 cell 48"
        ],
        [
          "嵌套交叉验证",
          "Nested cross-validation",
          [],
          "内层循环做特征与超参数选择，外层循环独立评估整套选模程序，消除选择乐观偏差。",
          "Pairing an inner hyperparameter-tuning loop with a separate outer loop to estimate unbiased generalization.",
          "M10 p.49"
        ],
        [
          "模型选择偏差",
          "Selection bias",
          [
            "Optimization bias"
          ],
          "直接拿挑选最优超参数时所用的同一份验证分数充当最终泛化证据而造成的乐观高估。",
          "Optimistic bias caused by reporting the same validation scores used to pick the winning configuration.",
          "M10 p.48"
        ],
        [
          "参数网格搜索",
          "Grid search",
          [
            "GridSearchCV"
          ],
          "遍历预设参数网格的全部组合完成交叉验证选优后，在完整开发训练集上重拟合优胜配置。",
          "Exhaustively evaluating a parameter grid via cross-validation before refitting the winner on development training data.",
          "T11 cell 43"
        ],
        [
          "成本复杂度剪枝",
          "Cost-complexity pruning",
          [
            "Post-pruning"
          ],
          "在决策树叶不纯度与叶节点总数惩罚项之间权衡，按有效阈值 α 剪除泛化弱的子树。",
          "Simplifying a grown decision tree by trading leaf impurity against a penalty on the number of leaves.",
          "T11 cell 28"
        ],
        [
          "宏平均指标",
          "Macro average",
          [],
          "先分别算出每个类别的精确率或召回率再做无权算术平均，赋予稀有小类与大类同等权重。",
          "Computing a metric separately per class and taking their unweighted arithmetic mean, treating minority classes equally.",
          "T11 cell 60"
        ],
        [
          "消融对比测试",
          "Ablation test",
          [
            "Ablation study"
          ],
          "在固定其余条件不变的前提下单独移除或替换某一模块，以归因该组件的真实贡献。",
          "A controlled experiment removing or altering one component at a time to isolate its performance contribution.",
          "M10 p.82"
        ],
        [
          "均方根误差",
          "Root mean squared error",
          [
            "RMSE"
          ],
          "配对预测误差平方平均后再开平方根，对大误差更敏感且量纲回到目标变量原单位。",
          "The square root of mean squared prediction errors, penalizing large errors in the target's original units.",
          "T02 §3.5"
        ]
      ]
    ]
  ],
  "EF5560": [
    [
      1,
      "ef5560-l01-returns",
      "金融收益口径、风险与投资组合",
      "L01 · 价格复权与风险",
      [
        [
          "自然语言辅助编码",
          "Vibe coding",
          [
            "AI-assisted coding"
          ],
          "用清晰自然语言规格驱动 AI 编写运行小段金融代码，再由人严格挑战数据时点与逻辑。",
          "Describing tasks clearly for an AI coding tool, then inspecting outputs and challenging timing and logic.",
          "L01 p.7"
        ],
        [
          "简单收益率",
          "Simple return",
          [],
          "期末价格除以前一期价格减一；同期的横截面组合收益等于各资产简单收益按权重加权。",
          "Ending price divided by prior price minus one; portfolio return aggregates linearly across asset weights.",
          "L01 p.19"
        ],
        [
          "对数收益率",
          "Log return",
          [
            "Logarithmic return"
          ],
          "期末与期初价格比值的自然对数，跨多期具有时间可加性但横截面组合不可直接线性相加。",
          "The natural logarithm of gross return, additive across time periods for a single asset.",
          "L01 p.20"
        ],
        [
          "复合年增长率",
          "Compound annual growth rate",
          [
            "CAGR"
          ],
          "期末与期初资本按实际价格间隔期数折算的几何年化增长率；240 个价格含 239 个区间。",
          "The geometric annualized growth rate implied by beginning and ending wealth over actual return intervals.",
          "L01 p.44"
        ],
        [
          "复权收盘价",
          "Adjusted close",
          [
            "Adjusted closing price"
          ],
          "对拆股和现金分红做可比经济调整后的历史价格序列，避免拆股被误算为暴跌亏损。",
          "A historical price series adjusted for stock splits and dividends onto a comparable economic basis.",
          "L01 p.22"
        ],
        [
          "年化波动率",
          "Annualized volatility",
          [],
          "在独立同分布近似下由单期收益率标准差乘以每年期数的平方根；序列相关时须另核协方差。",
          "Period return standard deviation multiplied by the square root of periods per year under time-scaling.",
          "L01 p.44"
        ],
        [
          "最大回撤",
          "Maximum drawdown",
          [
            "Drawdown"
          ],
          "累计财富曲线相对于此前历史运行峰值的最大百分比跌幅，衡量最坏阶段性亏损体验。",
          "The worst percentage decline from a running historical wealth peak to a subsequent trough.",
          "L01 p.51"
        ],
        [
          "美元中性组合",
          "Dollar-neutral",
          [
            "Dollar-neutral portfolio"
          ],
          "多头与空头投入相等美元金额使净资金敞口为零，但并不自动消除市场 beta 或行业风险。",
          "Equal dollar weights held long and short so net dollar exposure is zero, though factor risks remain.",
          "L01 p.15"
        ],
        [
          "主动收益",
          "Active return",
          [],
          "个股或策略收益减去同期基准市场指数收益（区别于减去无风险利率的超额收益）。",
          "Asset or portfolio return minus the contemporaneous benchmark market return.",
          "L01 p.41"
        ]
      ]
    ],
    [
      1,
      "ef5560-l01-timing",
      "预测时钟与金融数据时点纪律",
      "L01 · 防泄漏铁律",
      [
        [
          "预测时钟",
          "Forecast clock",
          [],
          "明确规定交易信号在何时点利用已知信息生成、以及对应预测哪一段未来实现收益。",
          "The explicit specification of when a signal is formed and which future return period it targets.",
          "L01 p.10"
        ],
        [
          "数据泄漏",
          "Data leakage",
          [],
          "预测变量中混入了在做出预测决策那一刻尚未公开或不可观测的未来信息。",
          "Using predictor information that was not yet observable at the declared forecast cutoff time.",
          "L01 p.48"
        ],
        [
          "前视偏差",
          "Look-ahead bias",
          [],
          "用事后才公布的修订值、未来价格或事后挑出的有效因子来回测历史策略的失真偏差。",
          "Evaluating a historical strategy using information or factor selections that only became available afterward.",
          "L01 p.48"
        ],
        [
          "生存者偏差",
          "Survivorship bias",
          [],
          "仅用今天仍存活留在指数中的公司回溯历史，漏掉退市破产股票从而虚增回测表现。",
          "Selecting historical samples based on later survival, excluding delisted firms and biasing backtest performance.",
          "L01 p.25"
        ],
        [
          "时点原始数据",
          "Point-in-time data",
          [
            "Vintage data"
          ],
          "按历史上每一决策日当天实际可见、未经日后统计修订的原貌记录的数据序列。",
          "Historical data recorded exactly as observable on each past date prior to subsequent revisions.",
          "L01 p.33"
        ],
        [
          "安全发布滞后",
          "Release lag",
          [],
          "因参考期不等于公开披露日而预留的安全等待期（本课宏观常加 1 个月、财报加 3 个月）。",
          "Safety waiting time added between an accounting or macro reference period and forecast availability.",
          "L01 p.33"
        ],
        [
          "价格动量特征",
          "Momentum",
          [],
          "严格截止于预测期之前的过去多期累计价格涨跌幅，避免混入当期期末价格。",
          "Cumulative past price return measured strictly prior to the forecast period.",
          "L01 p.44"
        ],
        [
          "买卖报价价差",
          "Bid-ask spread",
          [],
          "市场卖方要价与买方出价之间的差额，是衡量证券流动性与交易执行成本的直接代理。",
          "The gap between ask and bid quotes serving as a direct proxy for transaction execution cost.",
          "L01 p.15"
        ]
      ]
    ],
    [
      2,
      "ef5560-l02-oos",
      "回归预测与样本外评估基准",
      "L02 · 时间切分与样本外 R²",
      [
        [
          "厨房水槽回归",
          "Kitchen sink",
          [
            "Kitchen sink regression"
          ],
          "把所有可得预测变量一股脑塞进同一回归；样本内拟合虽高，样本外往往严重崩溃。",
          "Including every available predictor in one unconstrained regression, yielding strong in-sample fit but poor out-of-sample forecasts.",
          "L02 p.28"
        ],
        [
          "按时间顺序切分",
          "Chronological split",
          [],
          "严格用早期历史拟合、晚期数据验证与测试，绝不允许像横截面任务那样随机洗牌打乱时间。",
          "Splitting earlier dates for estimation and later dates for evaluation without ever shuffling time rows.",
          "L02 p.37"
        ],
        [
          "滚动时间窗口",
          "Rolling window",
          [],
          "随评估起点前移只保留最近固定长度历史样本重新拟合模型，适应潜在结构变化。",
          "Refitting a model sequentially on a moving fixed-length window of the most recent historical observations.",
          "L02 p.40"
        ],
        [
          "扩展时间窗口",
          "Expanding window",
          [],
          "固定最初训练起点，随评估推进把新近走完的历史期不断纳入训练集重新估计。",
          "Refitting a model from a fixed start date while expanding the training sample as new periods conclude.",
          "L02 p.40"
        ],
        [
          "样本外决定系数",
          "Out-of-sample R-squared",
          [
            "OOS R-squared",
            "OOS R2"
          ],
          "一减去模型相对指定可行基准的测试误差平方和之比；大于零代表击败该基准预测。",
          "One minus model test squared error divided by a stated benchmark's squared error; positive beats the benchmark.",
          "L02 p.43"
        ],
        [
          "方向命中率",
          "Hit rate",
          [],
          "预测收益符号与真实实现收益符号一致的期数比例，须与正收益基础占比（总猜涨基准）对照。",
          "The fraction of forecast periods where predicted return sign matches realized return sign.",
          "L02 p.43"
        ],
        [
          "历史均值基准",
          "Historical average",
          [
            "Historical average benchmark"
          ],
          "把所有预测斜率设为零、仅用历史平均收益作预测，是金融时间序列极难击败的硬基准。",
          "A zero-slope forecast using past mean returns that serves as a tough out-of-sample benchmark in finance.",
          "L02 p.36"
        ],
        [
          "发表后信号衰减偏差",
          "Post-publication bias",
          [],
          "异象因子公开发表后吸引套利资金涌入，导致其后续样本外收益相较论文样本期显著减弱。",
          "Attenuation of an anomaly's return predictability after academic publication and subsequent trading competition.",
          "L02 p.36"
        ]
      ]
    ],
    [
      3,
      "ef5560-l03-shrinkage",
      "线性收缩回归、降维与截面分组排序",
      "L03 · 惩罚项与多空价差",
      [
        [
          "无风险超额收益",
          "Excess return",
          [],
          "资产总收益减去持有期匹配的短期国债等无风险收益率，对应零超额收益基准。",
          "Asset return minus the period-matched risk-free rate, distinct from market-adjusted active return.",
          "L03 p.33"
        ],
        [
          "系数收缩惩罚",
          "Shrinkage",
          [],
          "在训练损失中对整体斜率幅度施加惩罚（截距不罚）以抑制噪声过拟合，由验证集选惩罚强度。",
          "Adding a slope-size penalty to training loss—leaving the intercept unpenalized—to curb estimation noise.",
          "L03 p.12"
        ],
        [
          "弹性网回归",
          "Elastic Net",
          [],
          "在同一目标中混合 L1 稀疏置零与 L2 二次平滑惩罚，缓解高相关信号被单选丢弃。",
          "Regularized regression combining L1 and L2 penalties to balance sparsity with correlated-signal stability.",
          "L03 p.17"
        ],
        [
          "软阈值算子",
          "Soft-thresholding",
          [],
          "单标准化输入下 LASSO 把系数向零压缩 λ 并在阈值区间内精确截断为零的机制。",
          "Shrinking an estimate's magnitude by lambda toward zero and setting values within the threshold exactly to zero.",
          "L03 p.15"
        ],
        [
          "中心化截面排名",
          "Centered rank",
          [
            "Cross-sectional rank"
          ],
          "将同一周内各股特征排名除以有效股票数再减 0.5，抑制极端离群值并保持截面相对次序。",
          "Within-date characteristic rank divided by valid stock count minus one-half to tame cross-sectional outliers.",
          "L03 p.32"
        ],
        [
          "主成分回归",
          "Principal Component Regression",
          [
            "PCR"
          ],
          "先仅按训练期预测变量自身方差提取少数主成分，再用成分得分对目标收益率做线性回归。",
          "Extracting components from training predictor variance alone before regressing target returns on component scores.",
          "L03 p.41"
        ],
        [
          "偏最小二乘回归",
          "Partial Least Squares",
          [
            "PLS"
          ],
          "提取同时兼顾预测变量变化且与训练目标收益协方差最大的方向来构造回归成分。",
          "Constructing predictive components by choosing directions that covary directly with the training return target.",
          "L03 p.44"
        ],
        [
          "高低分组多空价差",
          "High-minus-low spread",
          [
            "Top-bottom spread"
          ],
          "事前按预测收益将股票分为五组，计算最高预测组与最低预测组的同期实现超额收益之差。",
          "The realized return difference between the highest and lowest ex-ante forecast-sorted portfolio groups.",
          "L03 p.54"
        ],
        [
          "斯皮尔曼等级相关",
          "Spearman rank correlation",
          [
            "Spearman's rank correlation"
          ],
          "衡量配对预测排名与实现收益排名一致性的次序指标；只反映横截面排序能力而不直接等于投资回报。",
          "Correlation between predicted and realized asset ranks, measuring cross-sectional ordering rather than level error.",
          "L03 p.54"
        ]
      ]
    ],
    [
      4,
      "ef5560-l04-nonlinear",
      "非线性机器学习：回归树、提升与神经网络",
      "L04 · 交互效应与置换重要性",
      [
        [
          "回归树模型",
          "Regression tree",
          [],
          "按特征阈值递归划分状态空间，落入同一叶节点的样本以该叶训练集平均收益作为预测。",
          "Partitioning observations via threshold splits into terminal leaves where each forecast equals the leaf's training mean.",
          "L04 p.5"
        ],
        [
          "最小叶样本数约束",
          "Minimum leaf size",
          [],
          "限制每个叶节点最少包含的训练样本数，防止树模型在寥寥几个极端月份上过拟合噪声。",
          "Requiring a minimum number of training observations per leaf to prevent noisy small-sample regime fits.",
          "L04 p.13"
        ],
        [
          "非线性交互效应",
          "Interaction",
          [
            "Interaction effect"
          ],
          "一个信号的作用大小或正负号取决于另一状态变量（如动量效应随波动率高低变号）。",
          "When one predictor's return relationship depends on the level of another variable, captured naturally by sequential splits.",
          "L04 p.15"
        ],
        [
          "梯度提升树",
          "Gradient boosting",
          [],
          "从训练均值起步，串行用浅树拟合当前预测残差并乘以学习率逐步叠加修正。",
          "Sequentially fitting shallow trees to current forecast residuals and adding scaled updates controlled by learning rate.",
          "L04 p.22"
        ],
        [
          "验证集早停机制",
          "Early stopping",
          [],
          "随提升树棵数或神经网络训练轮数增加跟踪按时间划分的验证损失，不再改善时立即停止。",
          "Halting iterative training once chronological validation loss stops improving to control effective model complexity.",
          "L04 p.24"
        ],
        [
          "线性整流激活函数",
          "ReLU activation",
          [
            "ReLU"
          ],
          "神经网络隐藏层将加权输入负数截为零、正数原样通过，拼接形成连续分段线性预测面。",
          "An activation function outputting max of zero and input, creating continuous piecewise-linear representations.",
          "L04 p.30"
        ],
        [
          "置换特征重要性",
          "Permutation importance",
          [],
          "打乱某一特征列取值后测试集误差上升的幅度，衡量已选模型对该特征的依赖而非因果系数。",
          "The increase in evaluation error when one feature is randomly shuffled, measuring model reliance rather than causality.",
          "L04 p.36"
        ],
        [
          "投资组合授权约束",
          "Investment mandate",
          [],
          "资产管理人必须遵守的做空禁令、单股持仓上限与风险预算等硬性操作边界。",
          "Operational constraints such as long-only rules, concentration limits and risk budgets governing portfolio construction.",
          "L04 p.52"
        ]
      ]
    ],
    [
      5,
      "ef5560-l05-portfolio",
      "可解释预测、仓位授权与风险调整绩效",
      "L05 · 夏普比率与 CAPM 归因",
      [
        [
          "置零特征重要性",
          "Drop-to-zero importance",
          [],
          "固定已训模型将某标准化输入置零所引起的拟合分数下降，若置零反而减损噪声则可为负。",
          "Change in fit score when setting one predictor to zero inside a fixed model without refitting.",
          "L05 §2.5"
        ],
        [
          "只做多投资授权",
          "Long-only mandate",
          [],
          "禁止卖空、所有权重非负且总和为一；看空某股只能相对基准指数低配至零。",
          "A portfolio constraint requiring nonnegative weights summing to one, expressing negative views via benchmark underweighting.",
          "L05 §2.11"
        ],
        [
          "总杠杆毛敞口",
          "Gross exposure",
          [],
          "组合内所有多头与空头持仓权重绝对值之和，反映策略动用的总头寸杠杆规模。",
          "The sum of absolute portfolio weights across all long and short positions.",
          "L05 §2.13"
        ],
        [
          "带符号净敞口",
          "Net exposure",
          [],
          "保留多正空负号计算的持仓权重代数和；美元中性策略的净敞口为零。",
          "The signed sum of long and short portfolio weights, equal to zero in a dollar-neutral book.",
          "L05 §2.13"
        ],
        [
          "事前波动率目标缩放",
          "Volatility targeting",
          [],
          "利用交易前已知的历史波动率估计动态缩放当期仓位，使策略风险接近目标年化波动。",
          "Scaling position sizes inversely with ex-ante estimated volatility to stabilize realized portfolio risk.",
          "L05 §2.13"
        ],
        [
          "夏普比率",
          "Sharpe ratio",
          [],
          "平均超额收益除以同频率超额收益标准差，衡量每承担一单位总波动所获风险补偿。",
          "Mean excess return divided by excess-return standard deviation at a consistent frequency.",
          "L05 §2.17"
        ],
        [
          "组合换手率",
          "Turnover",
          [],
          "每期调仓买卖金额占组合资本的比例，须注明双边或单边口径，高换手会放大交易成本损耗。",
          "Portfolio trading volume relative to capital during rebalancing, driving transaction cost drag.",
          "L05 §2.28"
        ],
        [
          "资本资产定价阿尔法",
          "CAPM alpha",
          [
            "Alpha"
          ],
          "策略超额收益对本地市场超额收益回归的截距项，代表扣除市场 beta 风险敞口后的平均异常收益。",
          "The regression intercept of strategy excess return on market excess return, measuring return beyond market beta.",
          "L05 §2.32"
        ],
        [
          "异方差自相关稳健标准误",
          "Newey-West standard error",
          [
            "Newey-West"
          ],
          "在给定滞后阶内同时校正残差异方差与时间序列相关性的回归标准误，使 alpha 显著性检验更稳健。",
          "Standard errors adjusted for both heteroskedasticity and serial correlation up to a specified lag.",
          "L05 §2.34"
        ]
      ]
    ],
    [
      6,
      "ef5560-l06-blockchain",
      "FinTech 商业经济学与区块链共识基础",
      "L06 · 规模经济与共享账本",
      [
        [
          "平台支付流水",
          "Payment volume",
          [],
          "流经支付或金融科技平台的交易总金额，绝不能直接混同于平台自身赚取的手续费营业收入。",
          "Total monetary value of transactions processed through a platform, strictly distinct from the firm's fee revenue.",
          "L06 §2.5"
        ],
        [
          "规模经济效应",
          "Economies of scale",
          [],
          "高固定技术研发成本分摊到更大交易笔数上，使每笔交易平均处理成本随规模下降。",
          "Declining average cost per transaction as fixed technology infrastructure costs are spread over higher volume.",
          "L06 §2.5"
        ],
        [
          "准入许可区块链",
          "Permissioned network",
          [],
          "限定经批准机构参与读写与验证的共享业务账本，便于贸易融资对账并防止重复质押融资。",
          "A shared ledger restricting access and validation rights to approved institutional participants.",
          "L06 §2.9"
        ],
        [
          "密码学哈希函数",
          "Cryptographic hash",
          [
            "Hash"
          ],
          "把任意长度输入映射为固定长度摘要，微小篡改即彻底改变输出且极难人为构造碰撞。",
          "A deterministic fixed-length digest sensitive to any input change and computationally resistant to collisions.",
          "L06 §2.10"
        ],
        [
          "非对称数字签名",
          "Digital signature",
          [],
          "用私钥签名授权交易并供全网用公钥验真，证明特定消息确由密钥持有人签发且未被篡改。",
          "Cryptographic proof linking a message to a private key, publicly verifiable via the corresponding public key.",
          "L06 §2.11"
        ],
        [
          "重复支付双花问题",
          "Double spending",
          [],
          "试图将同一笔数字资金重复支付给多方；区块链通过共识协议选定唯一公认历史加以阻止。",
          "Attempting to spend the same digital funds twice, prevented by consensus rules selecting one canonical history.",
          "L06 §2.12"
        ],
        [
          "工作量证明共识",
          "Proof of work",
          [
            "PoW"
          ],
          "矿工消耗算力搜索满足难度门槛的哈希候选块、全网节点低成本独立验真的去中心化共识机制。",
          "Securing consensus by expending computational effort to find a valid block hash easily verified by nodes.",
          "L06 §2.13"
        ],
        [
          "权益证明共识",
          "Proof of stake",
          [
            "PoS"
          ],
          "验证者质押原生代币参与投票确认检查点，通过奖励与违规罚没机制维护账本终局共识。",
          "Consensus secured by validators staking tokens, casting attestations and facing slashing penalties for equivocation.",
          "L06 §2.13"
        ],
        [
          "香港转数快基础设施",
          "Faster Payment System",
          [
            "FPS"
          ],
          "连接香港各商业银行与储值支付工具的实时跨行转账清算基础设施，本身并非独立存款银行。",
          "Hong Kong's real-time interbank payment rail connecting banks and e-wallets rather than holding retail deposits itself.",
          "L06 §2.4"
        ]
      ]
    ],
    [
      7,
      "ef5560-l07-crypto-amm",
      "比特币供给、以太坊智能合约与自动做市商",
      "L07 · 链上结算与 AMM 定价",
      [
        [
          "区块发行减半",
          "Halving",
          [
            "Block halving"
          ],
          "比特币协议按固定区块高度周期将新出块补贴奖励减半，使新增供给渐近收敛于上限。",
          "The scheduled protocol reduction cutting Bitcoin's new-block subsidy in half at fixed block intervals.",
          "L07 §2.2"
        ],
        [
          "净资产价值",
          "Net asset value",
          [
            "NAV"
          ],
          "基金或持币主体所持资产市值减去相关负债后的净值，常按每股口径与二级市场交易价格对比折溢价。",
          "Underlying asset value minus liabilities, often measured per share to evaluate market premiums or discounts.",
          "L07 §2.6"
        ],
        [
          "链上智能合约",
          "Smart contract",
          [],
          "部署在区块链上、由交易触发并按预定代码规则确定性执行状态变更的程序。",
          "Deterministic program code stored on a blockchain and executed automatically when triggered by transactions.",
          "L07 §2.12"
        ],
        [
          "链外数据预言机",
          "Oracle",
          [],
          "将链下现实市场价格、储备证明或外部事件结果传入链上智能合约的信息桥接机制。",
          "A mechanism supplying external off-chain prices or real-world event data to on-chain smart contracts.",
          "L07 §2.13"
        ],
        [
          "链上原子结算",
          "Atomic settlement",
          [],
          "同一笔链上组合交易中的多步资产划转要么全部同时成功执行，要么整体回滚不留单边违约。",
          "Linked on-chain transfers that either complete together in full or revert entirely without partial settlement risk.",
          "L07 §2.14"
        ],
        [
          "二层批处理扩容",
          "Rollup",
          [
            "Layer 2 rollup"
          ],
          "将大量交易放到以太坊主网之外批处理执行，再把压缩数据与有效性或欺诈证明发回主网结算。",
          "Executing transactions in off-chain batches while posting compressed data and settlement proofs to Ethereum Layer 1.",
          "L07 §2.17"
        ],
        [
          "自动做市商",
          "Automated market maker",
          [
            "AMM"
          ],
          "利用智能合约流动性池与恒定乘积等定价公式直接为交易报价换币，无需传统买卖订单簿撮合。",
          "A smart-contract trading mechanism pricing swaps algorithmically against pooled reserves rather than an order book.",
          "L07 §2.19"
        ],
        [
          "交易价格冲击",
          "Price impact",
          [],
          "在自动做市商池中因单笔交易量相对池内储备规模较大而直接推高自身成交均价的不利滑点。",
          "Adverse execution price movement caused directly by a trade's size relative to liquidity pool reserves.",
          "L07 §2.20"
        ],
        [
          "保证金强制清算",
          "Liquidation",
          [],
          "杠杆衍生品或借贷头寸的担保权益跌破维持门槛时，由系统或清算人按规则强制减仓平仓。",
          "Forced reduction or closure of a leveraged or collateralized position once margin support falls below maintenance rules.",
          "L07 §2.22"
        ]
      ]
    ],
    [
      8,
      "ef5560-l08-defi-rwa",
      "DeFi 借贷清算与现实世界资产代币化",
      "L08 · 健康因子与 RWA 赎回",
      [
        [
          "总锁仓价值",
          "Total value locked",
          [
            "TVL"
          ],
          "按特定口径统计存放在 DeFi 协议智能合约中的资产存量市值，不等于交易流水或活跃用户数。",
          "The reported market value of assets deposited in protocol contracts, distinct from trading volume or user count.",
          "L08 §2.2"
        ],
        [
          "非同质化代币",
          "Non-fungible token",
          [
            "NFT"
          ],
          "链上唯一标识的数字代币；持有代币本身不自动赋予底层作品版权或链外实物所有权，须核法律条款。",
          "A uniquely identified on-chain token whose legal copyright or off-chain asset claims require separate verification.",
          "L08 §2.3"
        ],
        [
          "现实世界资产代币化",
          "Tokenization",
          [
            "Asset tokenization"
          ],
          "用链上代币表征债券、基金份额等链下资产请求权，仍依赖链下托管人、法律可执行性与赎回安排。",
          "Representing specified rights to off-chain assets via blockchain tokens backed by legal claims and custody.",
          "L08 §2.4"
        ],
        [
          "券款对付结算",
          "Delivery versus payment",
          [
            "DvP"
          ],
          "将证券或代币交付与资金支付绑定同步完成，消除先交券收不到钱或先付款拿不到券的本金风险。",
          "A settlement mechanism linking asset delivery directly to payment so neither leg completes without the other.",
          "L08 §2.7"
        ],
        [
          "超额抵押机制",
          "Over-collateralization",
          [],
          "无信用审查链上借贷要求借款人锁定的抵押物初始市值显著高于所借债务金额以缓冲币价下跌。",
          "Requiring borrowers to pledge collateral initially worth substantially more than the debt it secures.",
          "L08 §2.10"
        ],
        [
          "抵押贷款价值比",
          "Loan-to-value",
          [
            "LTV"
          ],
          "借款债务市值除以抵押物市值；新增借款受最高借款 LTV 限制，越过清算阈值则触发清算。",
          "The ratio of debt value to collateral value, governing maximum borrowing capacity in lending protocols.",
          "L08 §2.12"
        ],
        [
          "借贷头寸健康因子",
          "Health factor",
          [],
          "清算阈值折算后的抵押价值除以当前负债；课件模型中跌破 1 即允许清算人介入代偿并折价拿走抵押物。",
          "Liquidation-threshold-adjusted collateral value divided by debt; falling below one makes a loan eligible for liquidation.",
          "L08 §2.12"
        ],
        [
          "资金池利用率",
          "Utilization rate",
          [],
          "借贷资金池中已被借出的资产占总存入供给资产的比例，直接驱动协议借贷利率曲线升降。",
          "Borrowed funds divided by total supplied assets in a lending pool, determining protocol interest rates.",
          "L08 §2.13"
        ],
        [
          "跨链桥系统",
          "Cross-chain bridge",
          [],
          "在不同区块链间传递资产凭证或消息的托管与验证系统，常因合约漏洞或验证密钥失守成为攻击重灾区。",
          "Infrastructure connecting assets or messages across separate blockchains, introducing additional smart-contract and validator risk.",
          "L08 §2.14"
        ]
      ]
    ],
    [
      9,
      "ef5560-l09-stable-cbdc",
      "稳定币储备机制与央行数字货币",
      "L09 · 铸币赎回与双层架构",
      [
        [
          "法币锚定稳定币",
          "Stablecoin",
          [],
          "旨在锚定美元等参考面值的链上代币，依赖高流动性储备资产与合资格一级市场赎回维持平价，并非银行存款。",
          "A token designed to track a reference currency value via reserve backing and redemption, distinct from insured bank deposits.",
          "L09 p.5"
        ],
        [
          "一级市场赎回",
          "Redemption",
          [],
          "合资格持有人按产品条款把稳定币或基金份额交回发行方换取等值法定资金或底层资产的机制。",
          "Returning tokens or fund shares to the issuer in exchange for reserve cash or underlying assets under product rules.",
          "L09 p.5"
        ],
        [
          "储备利息收入",
          "Reserve income",
          [],
          "稳定币发行方持有短期国债等储备资产所赚取的利息毛收入，须扣除渠道分发分成成本后才是利润。",
          "Gross interest revenue earned on assets backing circulating stablecoins prior to deducting distribution costs.",
          "L09 p.17"
        ],
        [
          "结算终局性",
          "Settlement finality",
          [
            "Finality"
          ],
          "资金或代币转移在系统规则下达到不可单方撤销的最终状态；链上终局不等同于商业银行法币已到账。",
          "The point at which a transfer becomes unconditional and irrevocable under the governing payment system rules.",
          "L09 p.7"
        ],
        [
          "中央银行数字货币",
          "Central Bank Digital Currency",
          [
            "CBDC"
          ],
          "由中央银行直接作为数字负债发行、通常通过商业银行双层架构面向公众分发的法定数字货币。",
          "Digital sovereign currency issued as a direct liability of the central bank, typically distributed via commercial intermediaries.",
          "L09 p.40"
        ],
        [
          "货币发行铸币收益",
          "Seigniorage",
          [],
          "货币发行主体从支持资产所获收益扣除货币负债利息与发行运营成本后的净经济所得，并非逐笔交易税。",
          "Net economic income earned by a currency issuer from backing-asset returns minus liability and operating costs.",
          "L09 p.44"
        ]
      ]
    ],
    [
      10,
      "ef5560-l10-payments",
      "支付四步链路、收单经济学与先买后付",
      "L10 · 授权清算结算与 BNPL",
      [
        [
          "支付交易授权",
          "Authorization",
          [],
          "结账时核验卡户真伪与可用额度并冻结许可的第一步，此时商户尚未真正收到结算资金。",
          "Verifying account validity and reserving funds at checkout without yet transferring settled cash to the merchant.",
          "L10 p.5"
        ],
        [
          "跨行清算轧差",
          "Clearing",
          [],
          "支付网络按规则汇总交易指令、计算各发卡行与收单行之间应收应付净头寸的对账过程。",
          "Exchanging transaction details through payment rails to calculate net interbank obligations prior to settlement.",
          "L10 p.5"
        ],
        [
          "机构间资金结算",
          "Settlement",
          [],
          "金融机构之间通过央行准备金或清算账户实际划转资金以最终清偿应收应付义务。",
          "The actual transfer of funds between financial institutions to discharge payment obligations.",
          "L10 p.5"
        ],
        [
          "发卡行交换费",
          "Interchange fee",
          [
            "Interchange"
          ],
          "在四方卡组织模式中由商户收单行转付给消费者发卡行的核心跨行定价分成。",
          "A fee paid by the merchant's acquiring bank to the cardholder's issuing bank within card-network transactions.",
          "L10 p.22"
        ],
        [
          "商户收单服务",
          "Acquiring",
          [
            "Merchant acquiring"
          ],
          "为商户提供刷卡与电子支付受理、风险核查及扣除费率后净资金拨付的机构服务。",
          "Financial service enabling merchants to accept card payments, process captures and receive net payouts.",
          "L10 p.22"
        ],
        [
          "先买后付嵌入式分期",
          "Buy now, pay later",
          [
            "BNPL"
          ],
          "在结账环节嵌入免息或低息分期信贷，主要靠更高的商户折扣费率变现并自行承担消费者违约风险。",
          "Point-of-sale installment credit funded largely by merchant fees while exposing the provider to borrower default risk.",
          "L10 p.44"
        ]
      ]
    ],
    [
      11,
      "ef5560-l11-lending",
      "数字信贷核保、概率校准与众筹契约",
      "L11 · PD/LGD 与首损担保",
      [
        [
          "信贷风险核保评估",
          "Underwriting",
          [],
          "评估借款人还款能力与信用风险，据此决定是否批贷以及设定利率、额度与期限条件。",
          "Assessing borrower credit risk to decide loan approval, pricing, credit limits and contractual terms.",
          "L11 p.6"
        ],
        [
          "违约概率",
          "Probability of default",
          [
            "PD"
          ],
          "借款人在明确给定的未来观察期内发生合同违约的估计概率。",
          "The estimated likelihood that a borrower will default within a specified time horizon.",
          "L11 p.26"
        ],
        [
          "违约损失率",
          "Loss given default",
          [
            "LGD"
          ],
          "一旦借款人发生违约，扣除催收与抵押处置回收净额后实际无法收回的敞口比例。",
          "The fraction of credit exposure actually lost conditional on borrower default after net recoveries.",
          "L11 p.26"
        ],
        [
          "违约概率校准",
          "Calibration",
          [
            "Probability calibration"
          ],
          "模型给出的预测违约概率数值与同分段借款人真实观测违约频率相吻合，不同于单纯风险排序。",
          "Agreement between predicted probabilities and observed outcome frequencies, distinct from borrower rank-ordering.",
          "L11 p.46"
        ],
        [
          "首损担保增信",
          "First-loss guarantee",
          [],
          "合作方承诺在约定上限额度内优先吸收资产池的首批违约损失，超出上限后的尾部损失仍由出资方承担。",
          "A contractual credit enhancement absorbing initial portfolio defaults up to an agreed cap before senior funders lose principal.",
          "L11 p.27"
        ],
        [
          "全有或全无众筹",
          "All-or-nothing funding",
          [],
          "众筹项目必须在截止期前筹满目标总额才实际扣款立项，否则退回全部承诺款以过滤需求不足项目。",
          "Collecting contributor pledges only if the crowdfunding campaign reaches its target amount by the deadline.",
          "L11 p.31"
        ]
      ]
    ],
    [
      12,
      "ef5560-l12-robo-regtech",
      "智能投顾适当性、网络韧性与监管科技",
      "L12 · 风险承受力与合规筛查",
      [
        [
          "数字化智能投顾",
          "Robo-advising",
          [],
          "依据客户信息数字化匹配资产配置方案，并持续提供自动监控与再平衡的投资顾问服务。",
          "A digital investment service mapping client profiles to automated portfolio allocation, monitoring and rebalancing.",
          "L12 p.5"
        ],
        [
          "客观亏损承受能力",
          "Capacity for loss",
          [],
          "客户在资产出现实质下跌后仍不危及必要生活支出与刚性财务目标的客观承受底线，不同于主观风险偏好。",
          "A client's objective financial ability to absorb investment losses without jeopardizing essential spending needs.",
          "L12 p.8"
        ],
        [
          "投资适当性义务",
          "Suitability",
          [],
          "投资建议与组合风险必须契合客户的财务状况、投资期限、流动性约束和亏损承受力。",
          "Ensuring recommended investments match a client's financial situation, horizon, liquidity needs and loss capacity.",
          "L12 p.14"
        ],
        [
          "业务运营韧性",
          "Operational resilience",
          [],
          "金融机构在遭受网络攻击、系统故障或外部中断时维持关键业务运转并按预案快速恢复的能力。",
          "The ability of an institution to maintain and restore critical operations through cyber or operational disruptions.",
          "L12 p.26"
        ],
        [
          "金融监管科技",
          "RegTech",
          [
            "Regulatory technology"
          ],
          "运用自动化规则与数据分析协助金融机构高效执行、留痕并核查合规义务的技术体系。",
          "Technology helping financial institutions execute, monitor and document regulatory compliance obligations.",
          "L12 p.29"
        ],
        [
          "客户身份尽职调查",
          "Know your customer",
          [
            "KYC"
          ],
          "开户与存续期核实客户真实身份、受益所有人与账户控制关系的法定反洗钱基础程序。",
          "Verifying client identity and beneficial ownership to prevent illicit financial activity.",
          "L12 p.30"
        ],
        [
          "反洗钱交易监测",
          "Anti-money-laundering monitoring",
          [
            "AML monitoring"
          ],
          "持续扫描异常资金流向与拆分交易模式并生成可疑警报交合规人员调查核实，需权衡误报与漏报。",
          "Flagging unusual transaction patterns for compliance investigation while balancing false positives against missed violations.",
          "L12 p.30"
        ]
      ]
    ]
  ],
  "IS5542": [
    [
      1,
      "is5542-m01-paradigms",
      "AI 四范式演进与 Transformer 生成机制",
      "M01 · 范式并存与自注意力",
      [
        [
          "生成式人工智能",
          "Generative AI",
          [],
          "从学习到的概率分布中生成全新文本、代码或多模态输出，而非仅从预设固定选项里挑选答案。",
          "AI that produces new outputs from learned probability distributions rather than selecting only from fixed responses.",
          "M01 §2.2"
        ],
        [
          "符号主义人工智能",
          "Symbolic AI",
          [],
          "用显式符号、逻辑与条件规则表征知识，优势是透明可审，局限是在现实模糊例外面前脆弱难扩展。",
          "Representing knowledge with explicit symbols and rules—transparent in logic but brittle under real-world ambiguity.",
          "M01 §2.4"
        ],
        [
          "规则可扩展性墙",
          "Scalability wall",
          [],
          "手写专家规则库随边缘例外膨胀的速度超过团队维护上限，导致传统规则系统停滞失效的临界点。",
          "The point where hand-coded rule bases grow faster with exceptions than engineering teams can maintain.",
          "M01 §2.4"
        ],
        [
          "部署后环境漂移",
          "Data drift",
          [
            "Drift"
          ],
          "模型上线后外部真实业务环境与输入分布发生变化（变的是世界而非模型代码），导致预测性能退化。",
          "Post-deployment change in the real-world data-generating environment that degrades a static model's performance.",
          "M01 §2.4"
        ],
        [
          "大规模基础模型",
          "Foundation model",
          [],
          "经大规模自监督预训练习得通用表征、可跨多种下游业务任务适配的大模型（未必全属生成式）。",
          "A large pretrained model learning reusable representations at scale and adaptable across diverse downstream tasks.",
          "M01 §2.4"
        ],
        [
          "序列位置编码",
          "Positional encoding",
          [],
          "叠加在词元嵌入向量上的位置信息，使并行处理的注意力机制能够区分词元在句子中的先后顺序。",
          "Information added to token embeddings so a sequence model distinguishes where each token appears.",
          "M01 §2.5"
        ],
        [
          "自注意力机制",
          "Self-attention",
          [],
          "按当前上下文动态学习句内各词元之间的关联权重，使同一词元在不同语境获得不同上下文表征。",
          "Each token attending to other tokens using learned context-dependent weights rather than fixed dictionary meanings.",
          "M01 §2.5"
        ],
        [
          "自回归逐词生成",
          "Autoregressive generation",
          [],
          "训练虽可全序列并行，生成时仍每次预测下一词元分布、采样一个追加到末尾再重复下一步。",
          "Predicting a probability distribution over the next token, appending the chosen token and repeating step by step.",
          "M01 §2.6"
        ],
        [
          "解码采样温度",
          "Temperature",
          [],
          "推理阶段调节下一词元分布平坦度的控制参数，直接暴露输出确定一致性与创造多样性之间的权衡。",
          "A decoding parameter controlling the trade-off between deterministic consistency and output diversity.",
          "M01 §2.6"
        ]
      ]
    ],
    [
      1,
      "is5542-m01-vectors",
      "企业选型六向量、复合架构与风险治理",
      "M01 · 六向量与可信三支柱",
      [
        [
          "业务任务契合度",
          "Mission fit",
          [],
          "最好的企业模型并非榜单最高分，而是在运营成本、延迟与治理合规约束内最可靠达成业务目标的方案。",
          "Choosing the system that meets business objectives within operational, cost and governance constraints.",
          "M01 §2.8"
        ],
        [
          "首字响应延迟",
          "Time To First Token",
          [
            "TTFT"
          ],
          "从发出请求到用户看见第一个输出词元的总耗时，涵盖排队、可选检索工具、提示预填充与首词解码。",
          "Elapsed time from request submission to the first visible token, including queueing, retrieval and prefill.",
          "M01 §2.8"
        ],
        [
          "有效上下文长度",
          "Effective context",
          [
            "Effective context length"
          ],
          "模型在任务准确率不跌破阈值的前提下真正能可靠利用的上下文长度，往往远低于厂商标称最大窗口。",
          "The context span a model actually uses reliably above an accuracy threshold, often far below advertised limits.",
          "M01 §2.8"
        ],
        [
          "中间信息迷失",
          "Lost in the Middle",
          [],
          "在输入总长度固定不变时，模型对文档开头与结尾约束的利用准确率显著高于埋在中间段落的信息。",
          "Stronger recall and use of information placed near the start or end of a fixed-length prompt than in the middle.",
          "M01 §2.8"
        ],
        [
          "复合人工智能系统",
          "Compound AI",
          [],
          "通过请求路由器按任务类型与难度将工作选择性分配给小模型、检索、工具或人工复核以兼顾成本与控制。",
          "Combining routers, specialized models, retrieval and tools to optimize cost and control via selective allocation.",
          "M01 §2.8"
        ],
        [
          "输出分布评估",
          "Distributional evaluation",
          [],
          "针对概率生成系统跨多场景多次运行评估输出质量分布，绝非多机分布式计算，单次演示成功不算可靠。",
          "Repeated evaluation across scenarios to measure output distributions rather than trusting a single demo.",
          "M01 §2.9"
        ],
        [
          "证据接地控制",
          "Grounding",
          [],
          "将生成输出严格绑定到经批准的外部证据与受控系统动作，遵循接地、留痕、校验与升级四步闭环。",
          "Connecting generated claims to approved source evidence alongside logging, validation and escalation controls.",
          "M01 §2.9"
        ],
        [
          "检索知识库投毒",
          "Poisoned retrieval",
          [],
          "攻击者污染企业知识库或待检索源文档，导致即使开启检索增强也会基于被篡改的“获批证据”输出错误行动。",
          "Contaminating the underlying retrieval corpus so grounded generation relies on compromised source material.",
          "M01 §2.9"
        ],
        [
          "数据主权与流向控制",
          "Data sovereignty",
          [],
          "核清敏感业务数据、外部工具调用与系统日志究竟在何处处理及谁可访问，本地跑开源权重不自动等于零外泄。",
          "Governing where sensitive data, tool payloads and audit logs are processed, stored and accessed.",
          "Review p.5"
        ]
      ]
    ],
    [
      2,
      "is5542-m02-eval",
      "模型全景、基准饱和污染与提示契约",
      "M02 · 评测协议与结构化提示",
      [
        [
          "开放权重模型",
          "Open-weight model",
          [],
          "公开可下载训练后参数权重、便于企业私有部署与微调控本的模型，具体商用与分发仍受各自许可证约束。",
          "A model with publicly released trained weights enabling local deployment and customization under license terms.",
          "M02 §2.4"
        ],
        [
          "低精度权重量化",
          "Quantization",
          [],
          "用更低比特数值精度表示模型权重以缩减显存与存储开销，实际提速与精度损耗取决于格式、硬件和负载。",
          "Representing model weights at lower numerical precision to reduce memory footprint under hardware trade-offs.",
          "M02 §2.4"
        ],
        [
          "师生模型知识蒸馏",
          "Distillation",
          [],
          "利用大型强教师模型的输出分布或监督信号训练轻量学生模型，以更低推理成本逼近特定任务表现。",
          "Training a smaller student model using supervision signals produced by a stronger teacher model.",
          "M02 §2.4"
        ],
        [
          "稀疏混合专家架构",
          "Mixture of Experts",
          [
            "MoE"
          ],
          "路由器为每个词元仅激活少数专家子网的稀疏架构；总参数决定显存容量，单步激活参数影响计算开销。",
          "A sparse architecture activating only selected expert subnetworks per token, separating total from active parameters.",
          "M02 §2.5"
        ],
        [
          "基准分数饱和",
          "Benchmark saturation",
          [
            "Saturation"
          ],
          "众多模型得分逼近基准测试天花板导致区分度丧失的现象（区别于训练时见过考题的数据污染）。",
          "Scores clustering near a benchmark's ceiling so the evaluation loses power to distinguish stronger models.",
          "M02 §2.8"
        ],
        [
          "训练基准数据污染",
          "Data contamination",
          [],
          "训练阶段在语义、信息、原题或答案标签层面接触过测试集，导致旧题虚高而同难度新题显著掉分。",
          "Exposure to benchmark items during training that inflates scores and weakens evidence about unseen tasks.",
          "M02 §2.8"
        ],
        [
          "模仿式常见谬误",
          "Imitative falsehood",
          [],
          "因训练语料充斥人类普遍误解而自信复述流俗错误说法的现象，参数更大的模型在此类测试上未必更诚实。",
          "Confidently repeating common human misconceptions learned from web text, as tested by TruthfulQA.",
          "M02 §2.8"
        ],
        [
          "每接受任务真实成本",
          "Cost per accepted task",
          [],
          "将包含失败重试、检索工具调用与人工复核在内的总工作负载开销除以最终验收合格的任务数量。",
          "Total evaluated workload expenditure—including retries and review—divided by the count of accepted deliverables.",
          "M02 §2.10"
        ],
        [
          "结构化输出契约",
          "Output contract",
          [],
          "在提示词中明确规定输出字段、长度、允许标签与缺失值格式以便下游解析；格式合法仍须另做事实核验。",
          "Explicit specification of required fields, allowed labels and missing-value handling for downstream consumption.",
          "M02 §2.11"
        ],
        [
          "改版回归测试",
          "Regression testing",
          [],
          "提示词、模型版本或工具升级后重跑既有固定评测集与高风险切片，及时捕捉原本通过而新版退化的故障。",
          "Re-running established evaluation cases after prompt, model or harness updates to catch newly broken behaviors.",
          "Review p.7"
        ]
      ]
    ],
    [
      3,
      "is5542-m03-harness",
      "AI Agent 循环、运行支架与上下文腐烂",
      "M03 · Harness 与记忆管理",
      [
        [
          "目标导向代理系统",
          "Agent",
          [],
          "围绕目标自主选择外部工具、观察真实执行反馈，并在应用强制设定的权限边界内继续、停止或求助的系统。",
          "A system pursuing a goal by choosing tools and observing results within application-enforced control limits.",
          "M03 §2.4"
        ],
        [
          "人在环上监督模式",
          "Human-on-the-loop",
          [],
          "人类通过实时监控与异常干预监督部分自主代理而不必逐拍审批每一步，但高危不可逆操作仍须事前审批。",
          "Oversight via active monitoring and intervention capability without manually approving every routine low-risk step.",
          "M03 §2.4"
        ],
        [
          "外围运行支架系统",
          "Harness",
          [],
          "包裹在模型外围负责执行循环、工具目录、上下文管理、持久记忆、钩子拦截与验证核查的运行时工程层。",
          "The runtime layer around a model managing loops, tools, context, memory, permissions and verification.",
          "M03 §2.5"
        ],
        [
          "推理与行动循环",
          "ReAct",
          [
            "Reason and Act"
          ],
          "先显式推理下一步意图、再调用外部工具执行动作、读取真实返回观察并循环迭代直至满足终止条件。",
          "The canonical agent loop interleaving reasoning, external tool execution and observation of real results.",
          "M03 §2.7"
        ],
        [
          "模型上下文协议",
          "Model Context Protocol",
          [
            "MCP"
          ],
          "连接大模型应用与外部数据源及工具服务器的统一开放接口标准，使代理无需重训即可发现并调用工具。",
          "A standard protocol connecting AI applications to external data sources and tool servers.",
          "M03 §2.7"
        ],
        [
          "多轮上下文腐烂",
          "Context rot",
          [],
          "随连续检索和工具返回不断堆积，早在触及最大窗口上限前系统就丢失预算等关键约束追踪的退化现象。",
          "Degraded constraint tracking and evidence use as accumulated multi-turn context grows, even below token limits.",
          "M03 §2.7"
        ],
        [
          "上下文历史压缩",
          "Compaction",
          [],
          "在上下文膨胀失控前清除冗余工具原始输出，浓缩保留已确认硬约束、关键决定、来源编号与未解问题。",
          "Summarizing accumulated session history by discarding stale tool dumps while retaining verified constraints and source IDs.",
          "M03 §2.7"
        ],
        [
          "即时按需加载检索",
          "Just-in-time retrieval",
          [],
          "上下文中平时只保留文件路径或轻量标识符，仅在当前推理步骤确实需要时才按需加载正文细节。",
          "Holding lightweight references in context and loading full document contents only when a step requires them.",
          "M03 §2.7"
        ]
      ]
    ],
    [
      3,
      "is5542-m03-security",
      "Agent 沙箱边界、审批门、双模型隔离与零信任",
      "M03 · 零信任与 Petrov 规则",
      [
        [
          "强制人工审批门",
          "Approval gate",
          [],
          "在执行转账、改单或外发等高影响动作前由支架代码强制挂起并等待授权人批准，工具提示文字绝不算批准。",
          "An application-enforced check pausing sensitive actions until an authorized human explicitly grants approval.",
          "M03 §2.7"
        ],
        [
          "彼得罗夫人工终审规则",
          "The Petrov Rule",
          [
            "Petrov Rule"
          ],
          "高风险不可逆决策必须保留有资质的人类审核质疑并拍板确认，因为最终道德与法律责任永远无法转嫁给 AI。",
          "High-stakes consequential actions must require human confirmation because ultimate moral responsibility remains human.",
          "M03 §2.7"
        ],
        [
          "间接提示注入攻击",
          "Indirect prompt injection",
          [],
          "攻击者把恶意指令藏在外部邮件、网页或文档中，代理读取不可信内容后被劫持跨越授权边界调用高权限工具。",
          "Malicious instructions embedded in untrusted external documents or emails that hijack an agent's tool actions.",
          "Review p.13"
        ],
        [
          "双模型权限隔离模式",
          "Dual LLM",
          [
            "Dual LLM pattern"
          ],
          "让无工具权限的受限读取模型处理外部不可信文本并只输出受约束摘要，与握有工具权限的规划模型物理隔离。",
          "Separating an unprivileged LLM that reads untrusted data from a privileged planner LLM that controls tools.",
          "Review p.13"
        ],
        [
          "即时临时权限提升",
          "Just-in-time privilege elevation",
          [
            "JIT privilege"
          ],
          "代理平时不持有任何常驻管理员密钥，仅在特定获批子任务执行瞬间申请短效、最小范围的临时访问令牌。",
          "Issuing short-lived, task-scoped access tokens on demand rather than granting agents standing administrative keys.",
          "M03 §2.7"
        ],
        [
          "完整执行轨迹日志",
          "Trajectory logging",
          [],
          "逐拍记录代理每次观察、决策、工具入参与单步成本的可观测性日志，是事后审计与排查非确定性故障的基础。",
          "Recording every observe-decide-act step and cost of an agent run for post-hoc debugging and auditability.",
          "M03 §2.7"
        ],
        [
          "上线前影子运行模式",
          "Shadow mode",
          [
            "Draft mode"
          ],
          "新代理在真实业务流中生成草稿建议但必须先经人工审核才对外生效，持续监测人工修改率与审校负担。",
          "Running an agent where outputs are human-reviewed before any customer-facing effect while tracking correction rates.",
          "M03 §2.10"
        ]
      ]
    ],
    [
      4,
      "is5542-m04-ideation",
      "设计思维、待完成工作与业务优先级矩阵",
      "M04 · JTBD 与价值复杂度",
      [
        [
          "待完成工作框架",
          "Jobs To Be Done",
          [
            "JTBD"
          ],
          "不盯产品表面功能，而聚焦客户在特定处境下真正试图达成的进展与业务结果。",
          "A framework identifying the underlying progress or outcome a user is trying to achieve in a given context.",
          "M04 §2.3"
        ],
        [
          "情境动机结果工作故事",
          "Job story",
          [],
          "用“当处于某情境、我想要某动机、以便达成某预期结果”三段式锚定真实需求而不预设技术方案。",
          "Framing user needs as When-situation, I-want-motivation, So-I-can-outcome without prematurely fixing a technical solution.",
          "M04 §2.4"
        ],
        [
          "开放式机会提问",
          "How Might We",
          [
            "HMW"
          ],
          "把痛点转化为宽窄适度、不提前锁死单一解法的开放式创新发问。",
          "An open question framing a design opportunity broadly enough for ideation without dictating a single solution.",
          "M04 §2.7"
        ],
        [
          "以人为本设计思维",
          "Design thinking",
          [],
          "串联共情理解、问题界定、发散构思、快速原型与真实测试的双钻迭代创新流程。",
          "A human-centered iterative process linking empathy, problem definition, ideation, prototyping and testing.",
          "M04 §2.6"
        ],
        [
          "价值与复杂度优先矩阵",
          "Value-complexity matrix",
          [
            "Value–Complexity Matrix"
          ],
          "同时对比组织业务价值与数据集成合规复杂度，优先推进高价值低复杂度的速赢项目。",
          "A prioritization grid weighing organizational business value against technical, data and governance implementation complexity.",
          "M04 §2.8"
        ],
        [
          "客户终身价值",
          "Customer lifetime value",
          [
            "CLV"
          ],
          "对客户关系未来净贡献的财务估计，不代表人的尊严价值；用于客服路由时须兼顾服务承诺与公平。",
          "Estimated future financial contribution from a customer relationship, requiring fairness safeguards when used in service routing.",
          "M04 §2.9"
        ]
      ]
    ],
    [
      5,
      "is5542-m05-fde",
      "代理式结果交付、成果计价与前线部署工程师",
      "M05 · 任务束与最后一公里",
      [
        [
          "年化收入运行率",
          "Revenue run rate",
          [],
          "把短期收入节奏简单年化推算的规模口径，既不是已实现全年收入也不等于企业净利润。",
          "An annualized scale extrapolated from a short revenue window, distinct from realized annual revenue or profit.",
          "M05 §2.1"
        ],
        [
          "按验收成果计价",
          "Outcome-based pricing",
          [],
          "不再按软件席位或词元调用量收费，而是对代理端到端完成并通过业务验收的合格成果计价。",
          "Charging clients for verified, accepted business deliverables rather than software seats or raw token calls.",
          "M05 §2.3"
        ],
        [
          "岗位任务束拆解",
          "Task bundle",
          [],
          "将岗位拆解为可分离的具体任务束，区分哪些保持人工、由 AI 增强、自动执行或衍生全新职责。",
          "Viewing a job as separable tasks that AI may leave unchanged, augment, automate or newly create.",
          "M05 §2.5"
        ],
        [
          "前线部署工程师",
          "Forward Deployed Engineer",
          [
            "FDE"
          ],
          "深入客户业务现场诊断痛点、打通最后一公里数据权限与评测并将个案沉淀为可复用产品模块的工程师。",
          "An engineer embedding with clients to diagnose workflows, ship production integrations and extract reusable product patterns.",
          "M05 §2.6"
        ],
        [
          "最后一公里生产落地",
          "Last-mile deployment",
          [],
          "把前沿模型真正接入企业脏数据、身份权限、安全审计、业务评测与可衡量结果的工程闭环。",
          "Connecting frontier models to enterprise data, identity controls, security, evaluation and measurable user outcomes.",
          "M05 §2.7"
        ],
        [
          "基于角色的访问控制",
          "Role-Based Access Control",
          [
            "RBAC"
          ],
          "按经授权的组织岗位角色分配系统数据读取与工具执行权限的安全控制机制。",
          "Restricting data visibility and system actions strictly according to a user's or service's authorized organizational role.",
          "M05 §2.7"
        ]
      ]
    ],
    [
      6,
      "is5542-m06-marketing",
      "AI 营销研究、合成画像与增量效果测量",
      "M06 · 创作简报与反事实增量",
      [
        [
          "AI 模拟合成人物画像",
          "Synthetic persona",
          [],
          "用大模型模拟特定客群反应以辅助早期创意构思，并非独立真实人类受访者，不能替代实证调研。",
          "An AI-simulated customer persona useful for early hypothesis generation, not an independent human research respondent.",
          "M06 p.10"
        ],
        [
          "营销创作简报",
          "Creative brief",
          [],
          "在生成素材前明确战役目标、目标受众、核心信息与合规边界的结构化任务说明书。",
          "A structured task specification stating campaign objective, target audience, core message and brand constraints.",
          "M06 p.7"
        ],
        [
          "质量把关评审代理",
          "Critic agent",
          [],
          "在素材外发前对照品牌规范、合规红线与质量标准自动审校初稿的专门检验代理。",
          "A dedicated review agent checking generated drafts against quality rubrics and brand safety rules before launch.",
          "M06 p.63"
        ],
        [
          "每次有效互动成本",
          "Cost per Engagement",
          [
            "CPE"
          ],
          "营销投放总支出除以按事先明确口径计数的有效互动次数，跨渠道比较必须对齐分母定义。",
          "Campaign expenditure divided by counted user engagements under an explicitly stated measurement rule.",
          "M06 p.43"
        ],
        [
          "广告点击率",
          "Click-through rate",
          [
            "CTR"
          ],
          "点击次数占有效曝光次数的比例；点击传播高不自动证明相对反事实对照组产生了新增购买。",
          "Clicks divided by impressions under a stated counting rule—an attention metric distinct from causal sales lift.",
          "M06 p.52"
        ],
        [
          "反事实增量效果",
          "Incremental effect",
          [],
          "相对无该营销干预的合格反事实基线所额外带来的净业务提升，须靠严谨测量计划与对照实验识别。",
          "The net causal lift attributable to an intervention relative to an appropriate counterfactual control baseline.",
          "M06 p.60"
        ]
      ]
    ],
    [
      7,
      "is5542-m07-banking",
      "金融业 AI 治理、了解你的代理与认知债务",
      "M07 · KYA 与控制面安全阀",
      [
        [
          "了解你的软件代理",
          "Know Your Agent",
          [
            "KYA"
          ],
          "区别于核查客户本人的 KYC，专门核查代表用户行事的软件代理的身份、授权范围、限额及责任主体。",
          "Verifying a software agent's identity, delegated authority, action limits and accountable human principal.",
          "M07 §2.67"
        ],
        [
          "受控测试监管沙盒",
          "Sandbox",
          [
            "Regulatory sandbox"
          ],
          "在隔离边界与保护措施下测试创新金融 AI 方案的受控环境；参与沙盒测试不等于获得正式投产批准。",
          "A controlled environment for testing financial AI innovations under safeguards, distinct from full production approval.",
          "M07 §2.67"
        ],
        [
          "数据与结论来源追溯",
          "Provenance",
          [],
          "将每一条抽取指标、知识图谱关系或文档修改精确连接回原始出处文件、版本与时间戳的审计记录。",
          "Audit records linking an extracted claim, graph relation or state change back to its exact origin and version.",
          "M07 §2.72"
        ],
        [
          "外包思考型认知债务",
          "Cognitive debt",
          [],
          "长期把理解与起草全盘外包给 AI，导致团队丧失独立掌握业务机理和审查复杂系统错误的能力。",
          "Erosion of human domain understanding and verification skill caused by over-delegating thinking tasks to AI.",
          "M07 §2.56"
        ],
        [
          "任务与证据意图核查",
          "Intent audit",
          [],
          "验收时不仅看交付格式流畅度，更核查代理产出是否真正契合最初业务任务目标、获批证据与范围边界。",
          "Auditing whether delegated agent output genuinely satisfies the stated business task, evidence basis and scope.",
          "M07 §2.53"
        ],
        [
          "治理控制面",
          "Control plane",
          [],
          "独立于大模型推理之外集中掌管权限校验、人工审批与熔断急停安全阀的架构治理层。",
          "The architectural governance layer enforcing authority checks, approvals and emergency stopping rules outside model inference.",
          "M07 §2.47"
        ]
      ]
    ],
    [
      8,
      "is5542-m08-creator",
      "研究型产品经理、强化学习评分器与再创作生态",
      "M08 · SFT/RL 与训练环境",
      [
        [
          "研究型产品经理",
          "Research Product Manager",
          [],
          "衔接前沿模型能力目标、专家与众包数据需求、后训练协作及评测验收标准的跨界产品角色。",
          "A product role bridging model capability goals, training data design, research iteration and evaluation evidence.",
          "M08 p.8"
        ],
        [
          "监督微调",
          "Supervised finetuning",
          [
            "SFT"
          ],
          "利用高质量输入与目标示范回答对调整预训练模型参数，使其学会遵循特定任务结构与交互规范。",
          "Adapting a pretrained model using curated input-and-target-response demonstration pairs.",
          "M08 p.13"
        ],
        [
          "领域专家标注数据",
          "Expert data",
          [],
          "由具备法律、金融、编程等专业背景人士提供的高质量示范与评判数据，支撑高难度后训练与评测。",
          "High-skill domain annotations and judgments supplied by qualified specialists for complex reasoning tasks.",
          "M08 p.14"
        ],
        [
          "强化学习自动评分器",
          "Grader",
          [],
          "在交互训练环境中对照明确任务标准检验代理产出并给出奖励信号的组件，设计不当易诱发刷分投机。",
          "A component checking candidate outputs against stated task criteria to supply reward signals in post-training.",
          "M08 p.15"
        ],
        [
          "合规模块化再创作",
          "Remix",
          [],
          "在明确授权范围与来源追溯前提下，调用可拆解的多模态内容组件重新组合创作新作品。",
          "Recombining authorized creative building blocks with tracked provenance into a new derivative work.",
          "M08 p.20"
        ]
      ]
    ],
    [
      9,
      "is5542-m09-legal",
      "AI 法律边界：版权独创性、过失责任与客户保密",
      "M09 · 法域、合理使用与 PDPO",
      [
        [
          "适用法律管辖法域",
          "Jurisdiction",
          [],
          "分析任何 AI 版权、侵权或隐私争议的第一前提：必须先锁定适用哪国或哪地区的具体法律体系而非空谈通则。",
          "The specific legal system governing a dispute, which must be identified first rather than assumed universally.",
          "M09 p.12"
        ],
        [
          "法定电脑产生作品",
          "Computer-generated work",
          [],
          "部分普通法法域针对无人类作者直接创作情形专门设立的法定版权类别，保护前提与期限依当地条文而定。",
          "A statutory copyright category in certain jurisdictions addressing works generated by computer without a human author.",
          "M09 p.13"
        ],
        [
          "美国版权合理使用原则",
          "Fair use",
          [],
          "综合权衡使用目的与方式、原作性质、摘用比例及对原作潜在市场影响的四要素抗辩；换用 AI 工具不自动免责。",
          "US copyright doctrine weighing purpose, nature, amount copied and market harm across four statutory factors.",
          "M09 p.21"
        ],
        [
          "文本与数据挖掘例外",
          "Text and data mining",
          [
            "TDM"
          ],
          "对大批量材料作计算分析的复制行为能否享受版权豁免，严格受当地科研或商业法定条件及权利人保留限制。",
          "Computational analysis of large corpora whose copyright exception depends on strict jurisdictional rules and opt-outs.",
          "M09 p.21"
        ],
        [
          "合理谨慎注意标准",
          "Standard of care",
          [],
          "过失侵权法中按同业合理专业人士在同等情境下应尽的客观谨慎水平核定责任，不以被告主观自信免责。",
          "The objective level of reasonable care legally required under the circumstances to avoid foreseeable harm.",
          "M09 p.29"
        ],
        [
          "自动驾驶运行设计域",
          "Operational design domain",
          [
            "ODD"
          ],
          "自动化系统按工程设计能够安全独立运行的特定道路、天气与速度边界；超出边界须移交人工或安全停靠。",
          "The specific operating conditions—road type, weather and speed—within which an automated system is designed to function.",
          "M09 p.36"
        ],
        [
          "私隐条例规定同意",
          "Prescribed consent",
          [],
          "香港个人资料私隐条例下改变客户资料原定收集用途（如外发外部模型）前必须取得的明确自愿法定同意。",
          "Explicit, informed and voluntary consent required under Hong Kong's PDPO before using personal data for a new purpose.",
          "M09 p.46"
        ],
        [
          "专业法律保密特权",
          "Legal professional privilege",
          [
            "LPP"
          ],
          "保护合格律师与客户保密法律通讯免受强制披露的独立法律特权，随意输入外部公共 AI 可能危及保密性。",
          "Legal protection shielding qualifying confidential lawyer-client communications from compelled disclosure.",
          "M09 p.47"
        ]
      ]
    ],
    [
      10,
      "is5542-m10-rai-fairness",
      "责任 AI：公平指标冲突与模型可解释工具",
      "M10 · 公平权衡与 LIME/SHAP",
      [
        [
          "均等赔率公平准则",
          "Equalized odds",
          [],
          "要求模型在不同受保护群体之间同时实现相等的真正例率（TPR）和相等的假正例率（FPR）。",
          "A group fairness criterion requiring both equal true-positive rates and equal false-positive rates across groups.",
          "M10 p.25"
        ],
        [
          "反事实因果公平",
          "Counterfactual fairness",
          [],
          "在因果图模型下检验：若仅将同一名个体的敏感属性替换为反事实取值，模型对他的预测结果是否保持不变。",
          "Testing whether a prediction for the same individual remains unchanged under a causal counterfactual change to a sensitive attribute.",
          "M10 p.27"
        ],
        [
          "多重身份交叉性视角",
          "Intersectionality",
          [],
          "审查性别、年龄、族裔等多重身份重叠交织出的复合弱势群体，防止单项汇总达标却掩盖交叉子群受损。",
          "Examining compounded disadvantage across overlapping demographic identities that single-axis fairness checks can miss.",
          "M10 p.29"
        ],
        [
          "局部可解释替代模型",
          "LIME",
          [
            "Local surrogate model"
          ],
          "在单个待解释预测样本邻域内扰动采样并拟合简单线性或浅树模型，近似解释复杂黑盒在该点的局部决策依据。",
          "Fitting a simple interpretable approximation locally around one target prediction to explain black-box behavior.",
          "M10 p.41"
        ],
        [
          "夏普利加性特征归因",
          "SHAP",
          [
            "SHapley Additive exPlanations"
          ],
          "基于合作博弈论夏普利值，将单次预测相对基准均值的差额公平、加性地分摊到各个输入特征上。",
          "Allocating a prediction's deviation from a baseline reference additively across input features using Shapley values.",
          "M10 p.41"
        ],
        [
          "梯度加权类激活映射",
          "Grad-CAM",
          [],
          "利用目标类别得分对卷积内部特征图的梯度加权求和，生成粗粒度视觉热力图定位模型关注的图像区域。",
          "Weighting internal convolutional feature maps by target-score gradients to highlight influential image regions.",
          "M10 p.42"
        ]
      ]
    ],
    [
      10,
      "is5542-m10-governance",
      "责任 AI 治理落地：模型卡、RACI、红队与数字水印",
      "M10 · 组织问责与 SynthID",
      [
        [
          "版本化模型卡",
          "Model card",
          [],
          "记录模型预期用途、禁用场景、训练评估数据概况、分组指标表现与已知局限的版本化透明文档。",
          "Versioned documentation disclosing a model's intended uses, evaluation slices, data boundaries and known limitations.",
          "M10 p.43"
        ],
        [
          "四角色权责分配矩阵",
          "RACI matrix",
          [
            "RACI"
          ],
          "明确区分具体执行（R）、最终拍板担责（A）、事前咨询（C）与事后知会（I），防止多团队协作中问责落空。",
          "A governance matrix clarifying who is Responsible, Accountable, Consulted and Informed across AI lifecycle decisions.",
          "M10 p.50"
        ],
        [
          "算法影响评估",
          "Algorithmic impact assessment",
          [
            "AIA"
          ],
          "在高风险系统上线前系统盘点业务目的、受影响干系人、潜在危害、缓解控制与持续监督方案的结构化评估。",
          "A structured pre-deployment review of system purpose, affected stakeholders, risks, mitigations and human oversight.",
          "M10 p.51"
        ],
        [
          "对抗性红队测试",
          "Red teaming",
          [],
          "组织跨学科人员模拟恶意攻击者与极端边缘情境主动试探模型和运行支架漏洞，不等同于常规功能测试。",
          "Structured adversarial testing simulating malicious or edge-case attacks to uncover vulnerabilities before harm occurs.",
          "M10 p.62"
        ],
        [
          "生成内容隐形数字水印",
          "SynthID",
          [
            "Digital watermarking"
          ],
          "在生成图像像素或文本词元采样分布中嵌入人眼难辨但专用检测器可识别的溯源信号；仅助辨识AI来源，不证事实真伪。",
          "Embedding imperceptible statistical watermarks into generated media or text to aid AI-origin detection without proving factual truth.",
          "Review p.15"
        ]
      ]
    ]
  ]
};
