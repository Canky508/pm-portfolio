const topics = [
  {
    "name": "KIBS国际化与知识管理",
    "count": 20,
    "finding": "人力资本（H1）和关系资本（H2）均对出口导向有显著正向影响，假设得到支持。",
    "cite": "Shafiee et al. (2024)·JKM",
    "title": "Do human capital and relational capital influence knowledge-intensive firm competitiveness? The roles of export orientation and marketing knowledge capability"
  },
  {
    "name": "跨国公司知识转移与共享",
    "count": 13,
    "finding": "子公司意愿对RKT程度有显著正向影响（t=4.31），假设得到强支持。这是全模型中对RKT直接影响最强的路径，确立了意愿在反向知识转移中的核心地位。",
    "cite": "Najafi-Tavani et al. (2012)·MIR",
    "title": "Mediating Effects in Reverse Knowledge Transfer Processes: The Case of Knowledge-Intensive Services in the U.K."
  },
  {
    "name": "吸收能力与组织学习",
    "count": 15,
    "finding": "知识获取能力对企业创新绩效具有显著正向影响（β=0.378, p<0.01），H1成立。作者认为外部知识获取是企业提升创新绩效的根本途径，为后续吸收环节提供必要的知识来源。",
    "cite": "Xie et al. (2018)·JBR",
    "title": "Knowledge absorptive capacity and innovation performance in high-tech companies: A multi-mediating analysis"
  },
  {
    "name": "知识创新与动态能力",
    "count": 6,
    "finding": "跨子公司知识共享对三种动态能力均有显著正向影响，全部得到支持。其中，KSC→TRA效应最强（β=0.46, p<0.01），其次是KSC→SEI（β=0.31, p<0.05），KSC→SEN效应最弱（β=0.23, p<0.01）。",
    "cite": "Chatterjee et al. (2022)·IMR",
    "title": "Knowledge sharing in international markets for product and process innovation: moderating role of firm's absorptive capacity"
  },
  {
    "name": "知识整合与组合",
    "count": 2,
    "finding": "服务创业精神对 episodic 学习能力有显著正向影响，在两个样本中均得到支持。澳大利亚样本：β=0.38, p<0.001；美国样本：β=0.44, p<0.001。服务创业精神是 episodic 学习能力的重要驱动因素，创业型管理者通过战略选择和行动有目的地构建了从项目经验中学习的组织能力。",
    "cite": "Salunke et al. (2019)·IMM",
    "title": "The central role of knowledge integration capability in service innovation-based competitive strategy"
  },
  {
    "name": "国际化进入模式与市场选择",
    "count": 3,
    "finding": "经验型资源整体对建立模式选择有显著正向效应（r̄z=0.100, p<0.001，k=23, n=10,779），即经验越丰富的企业越倾向于选择并购。",
    "cite": "Klier et al. (2017)·JMS",
    "title": "Which Resources Matter How and Where? A Meta-Analysis on Firms' Foreign Establishment Mode Choice"
  },
  {
    "name": "数字化AI与知识管理",
    "count": 1,
    "finding": "促进因素包括易用性（6位受访者强调）、与现有系统集成（4位受访者确认）、随时随地访问（3位受访者）——嵌入内网后”我不必去另一个工具，而是我工作的一部分”。",
    "cite": "Chin et al. (2015)·JOCEC",
    "title": "Exploring Factors Influencing the Use of Enterprise Social Networks in Multinational Professional Service Firms"
  },
  {
    "name": "新兴市场国际化与知识",
    "count": 3,
    "finding": "CBKT对LK的总效应显著为正向（β=0.076, t=3.63, p<0.001，95%CI [0.037, 0.119]）。这表明SME从外国商业伙伴获取的知识越多，越有可能将其转化为适用于本土经济情境的本地化知识。但效应量（β=0.076）在所有显著路径中偏小，暗示CBKT对LK的直接贡献有限",
    "cite": "Ibidunni (2024)·TFSC",
    "title": "Cross-border knowledge transfer and the innovation performance of developing economy small and medium enterprises: A moderated mediation effect of industry networks and localization of knowledge"
  },
  {
    "name": "国际化绩效与知识",
    "count": 1,
    "finding": "创业导向对营销能力有显著正向影响（β=0.37, t=3.99, p<0.01），假设得到支持。具有创业文化的INV更愿意持续搜索机会和解决方案，发展出难以交易或模仿的营销组织惯例",
    "cite": "Martin et al. (2019)·JBR",
    "title": "Explaining performance determinants: A knowledge based view of international new ventures"
  },
  {
    "name": "知识网络与关系嵌入",
    "count": 8,
    "finding": "获支持。隐性知识共享对创新能力具有显著正向影响（β = 0.612，f² = 0.743，t = 7.793，p = 0.000），为大效应量。R² = 0.502表明隐性知识共享和知识质量共同解释了创新能力超过50%的方差。",
    "cite": "Ganguly et al. (2019)·JKM",
    "title": "Evaluating the role of social capital, tacit knowledge sharing, knowledge quality and reciprocity in determining innovation capability of an organization"
  },
  {
    "name": "人力资本与人才管理",
    "count": 6,
    "finding": "高层管理者胜任力对子公司绩效具有显著正向影响（β=0.23，p<0.05），假设1得到支持。高管不仅需要具备适应能力、教导能力和领导能力，还需要运用这些能力创造一个开放、信任的环境来激励员工完成任务。如Rastogi（2003）所指出的，高管角色的本质是持续动员和部署组织成员的集体知识、才能、智慧和热情。",
    "cite": "Jaw et al. (2006)·IJHRM",
    "title": "Knowledge Flows and Performance of Multinational Subsidiaries: The Perspective of Human Capital"
  },
  {
    "name": "其他综合",
    "count": 3,
    "finding": "知识战略与知识能力是相互关联、共同决定的（jointly determined），而非单向的因果关系",
    "cite": "Casselman et al. (2007)·TASM",
    "title": "Aligning Knowledge Strategy and Knowledge Capabilities"
  },
  {
    "name": "制度文化与语言视角下的知识传递",
    "count": 7,
    "finding": "面对欧盟的居留/国籍限制，澳大利亚企业采取了独特的应对策略：识别总部中拥有欧洲血统（如英国）并具有双重国籍/居留权资格的员工，将其派遣至欧盟办公室担任边界跨越角色，以实现组织内隐性知识转移。",
    "cite": "Findlay et al. (2022)·JKM",
    "title": "Internationalization and Knowledge Management Strategies of Service Firms: Impact of Regulatory Environment in Regional Markets"
  }
];
const connections = [[0, 1], [0, 5], [0, 6], [0, 12], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [1, 9], [1, 10], [1, 12], [2, 3], [2, 4], [2, 7], [2, 8], [2, 10], [3, 9], [4, 6], [4, 8], [4, 9], [4, 11], [4, 12], [5, 6], [5, 12], [6, 11], [7, 10], [10, 11]];
