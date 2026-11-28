/**
 * VIGRID TIMELINE — 世界观年表
 * 所有条目取自站内正文；年份为设定内年份，不是现实年份。
 */

export const ERAS = [
  { id: 'pre', label: 'PRELIMINARY', cn: '前史', range: '1973 — 2001' },
  { id: 'rise', label: 'ESCALATION', cn: '升级', range: '2025 — 2028' },
  { id: 'war', label: 'OPEN CONFLICT', cn: '热战', range: '2027 — 2029' },
  { id: 'post', label: 'POST-ACCORD', cn: '和约之后', range: '2029 — 2030' }
]

export const TIMELINE = [
  {
    era: 'pre',
    date: '1973.10.16',
    cn: '第一次石油危机爆发',
    en: 'OIL EMBARGO',
    body: '第四次中东战争爆发，石油输出国组织宣布石油禁运，暂停出口，西方经济遭受沉重打击。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1974.02.11',
    cn: 'E3C 成立',
    en: 'ANGLO-AMERICAN ENERGY CONTINGENCY COMMUNICATION CELL',
    body: '美国及 13 国于华盛顿召开石油消费国会议，成立「能源协调小组」与 E3C。后者由中情局、国务院、财政部、能源部官员组成，类似「白宫水管工」，并邀请大企业高管担任特别顾问，直接向尼克松特别顾问查尔斯·科尔森汇报。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1975',
    cn: '能源独立法',
    en: 'ENERGY INDEPENDENCE ACT',
    body: 'E3C 游说福特总统颁布《1975 年能源独立法》与《1975 年能源政策与节约法》。油价飙升，而 E3C 特别顾问团中的华尔街投机客获利甚巨。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1977',
    cn: 'E3C 进入低潮',
    en: 'MARGINALISED',
    body: '卡特政府成立联邦能源部并对石油课以重税，E3C 被排除出决策核心，但并未解散。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1981',
    cn: '重入决策核心',
    en: 'THE PRESIDENT’S ECONOMIC CIA',
    body: '里根上台，E3C 改称「英美经济沟通和协调组」并维持 E3C 简写，被重新接纳进决策核心，随后配合大规模私有化，官员与资本家相互勾结、大肆中饱私囊。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1982',
    cn: '「斯特灵酒馆」代号诞生',
    en: 'OPERATION CORPORATE',
    body: '马岛战争爆发，E3C 改称「英美紧急情况沟通和协调组」并吸纳英美军方高级官员，职责转向国防、军事与外交情报合作。因合署办公地点（苏格兰因弗内斯）在政府公文中被以「斯特灵酒馆」指代，此名沿用至今。',
    refs: ['stirling', 'stirling-bar'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1990',
    cn: '扩展至「自愿联盟」34 国',
    en: 'COALITION OF THE WILLING',
    body: '海湾战争爆发，斯特灵酒馆借对伊军事行动把影响力从英美扩展至 34 个国家；加拿大、澳大利亚、新西兰的军方与安全部门高级官员被拉拢。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'pre',
    date: '1991',
    cn: '维格里德「迅速消失」',
    en: 'DEPOPULATION',
    body: '红色帝国消散，维格里德各地人们在 1991 年以后「迅速消失」，小镇最少时没有常驻居民，只剩背包客把这里当作废弃城镇的打卡点。',
    refs: ['vigrid', 'town'],
    source: '/Motive/ProjectFenrir'
  },
  {
    era: 'pre',
    date: '2001',
    cn: '9/11 与情报体制失灵',
    en: 'INTELLIGENCE FAILURE',
    body: '据称斯特灵酒馆动用其在情报部门的影响力，导致美国情报体制失灵、忽视可能的恐袭情报。其动机是借反恐战争投资军工共同体、大发战争财并扩张影响力。',
    refs: ['stirling'],
    source: '/Interludium/TheBar'
  },
  {
    era: 'rise',
    date: '2025',
    cn: '刺杀美国总统失败',
    en: 'ASSASSINATION ATTEMPT',
    body: '刺杀美国总统的尝试失败，共和党在此后统治这个国家四年。同年留下关于圣杯铃兰「恩赐」的报道——热爱健身的人力大如牛，情绪化的人能让同处一室的人哭笑不止。',
    refs: ['fenrir', 'grail-lily'],
    source: '/Motive/ProjectFenrir'
  },
  {
    era: 'rise',
    date: '2027.03',
    cn: '哈拉斯首次公开活动',
    en: 'MOSUL BROADCAST',
    body: '摩苏尔，两百余名武装极端分子在网络转播中宣布建立「真正的哈里发国」，并通过精准斩首行动清除多名伊拉克情报部门高级官员，随后消失。',
    refs: ['haras'],
    source: '/Motive/Haras'
  },
  {
    era: 'rise',
    date: '2027',
    cn: '全球细胞网络成形',
    en: 'CELLULAR NETWORK',
    body: '突尼斯清真寺爆炸、马里水源投毒、菲律宾苏禄海城镇被占三天、巴基斯坦俾路支省学校遭枪击。中情局分析师发现这些案件共享同一套战术逻辑与加密通讯技术。',
    refs: ['haras'],
    source: '/Motive/Haras'
  },
  {
    era: 'war',
    date: '2028',
    cn: '中情局评估：支持者逾百万',
    en: 'ESTIMATE',
    body: '2028 年底报告估计哈拉斯全球支持者超过一百万，其中约四万五千人为有组织战斗人员，另有数百名同情哈拉斯的 AI 研究员。组织已购买 5 台 8 卡 NVIDIA VR200 服务器训练专用大模型。',
    refs: ['haras'],
    source: '/Motive/Haras'
  },
  {
    era: 'war',
    date: '2029',
    cn: '民主党重新掌权',
    en: 'ELECTION',
    body: '2029 年大选，民主党政府重新掌权。首当其冲的威胁是哈拉斯在世界各地的活动。CIA 与 JSOC 罕见达成一致，重启冷战期间被弃置的神经控制计划。',
    refs: ['fenrir', 'haras'],
    source: '/Motive/ProjectFenrir'
  },
  {
    era: 'war',
    date: '2029 · 斋月',
    cn: '禁寺事件',
    en: 'GRAND MOSQUE SIEGE',
    body: '约两百名武装分子以伪造朝觐身份进入麦加大清真寺，劫持约三万人质，要求释放全球被监禁的同志、承认其宗教权威、外国驻军与以色列定居者撤出。对峙七天后，他们在政府突袭时引爆人群中的钢珠炸弹，并出动无人机攻击外围军警。官方统计 2100 人死亡。',
    refs: ['haras'],
    source: '/Motive/Haras'
  },
  {
    era: 'post',
    date: '2029+',
    cn: '哈拉斯被列为恐怖组织',
    en: 'DESIGNATION',
    body: '直到禁寺事件以后，美国政府才将哈拉斯列为恐怖组织。事件后两周内加入申请增加三倍；欧洲监狱中被关押的激进分子开始改信以哈拉斯为圭臬的萨拉菲意识形态。',
    refs: ['haras'],
    source: '/Motive/Haras'
  },
  {
    era: 'post',
    date: '2030',
    cn: '现在',
    en: 'PRESENT DAY',
    body: '纷乱，无序，熵增。世界并未如我们所愿变得更美好——欢迎来到 2030 年。维格里德在蒙特勒和约之后由 VMFO 分区管制，小镇被封锁，芬里尔计划的参与者仍在那片雪原上执行没有保障的高危任务。',
    refs: ['vigrid', 'vmfo', 'montreux', 'fenrir'],
    source: '/Motive/Vigrid'
  }
]
