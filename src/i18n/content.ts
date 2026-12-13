// Chinese (zh) and Japanese (ja) versions of the prose kept in src/data/*.
// The English source stays in the data files; anything missing here falls
// back to English. Publication titles/authors are intentionally not
// translated (academic convention).
import type { Lang } from './config';

type Tr<T = string> = { zh: T; ja: T };
const get = <T>(lang: Lang, en: T, tr?: Tr<T>): T => (lang === 'en' || !tr ? en : tr[lang]);

// ---------------------------------------------------------------- site
const site = {
  labName: { zh: '环境监测/建模与人工智能实验室', ja: '環境モニタリング・モデリング＆AI研究室' },
  department: { zh: '环境工程系', ja: '環境工学科' },
  university: { zh: '岭南大学', ja: '嶺南大学' },
  address: {
    zh: '大韩民国 庆尚北道 庆山市 大学路280 岭南大学 E28栋 508室（邮编 38541）',
    ja: '〒38541 大韓民国 慶尚北道 慶山市 大学路280 嶺南大学 E28棟 508号室',
  },
  professorTitle: { zh: '助理教授', ja: '助教授' },
} satisfies Record<string, Tr>;

export type SiteKey = keyof typeof site;
export function siteText(lang: Lang, key: SiteKey, en: string): string {
  return get(lang, en, site[key]);
}

const collaborators: Record<string, Tr> = {
  'Korea Radioactive Waste Agency (KORAD)': { zh: '韩国原子力环境公团（KORAD）', ja: '韓国原子力環境公団（KORAD）' },
  'Korea Atomic Energy Research Institute (KAERI)': { zh: '韩国原子能研究院（KAERI）', ja: '韓国原子力研究院（KAERI）' },
  'Korea Institute of Ocean Science & Technology (KIOST)': { zh: '韩国海洋科学技术院（KIOST）', ja: '韓国海洋科学技術院（KIOST）' },
  'Korea Water Resources Corporation (K-water)': { zh: '韩国水资源公社（K-water）', ja: '韓国水資源公社（K-water）' },
  'Nakdonggang National Institute of Biological Resources': { zh: '国立洛东江生物资源馆', ja: '国立洛東江生物資源館' },
  'National Institute of Environmental Research (NIER)': { zh: '韩国国立环境科学院（NIER）', ja: '韓国国立環境科学院（NIER）' },
  'Electronics and Telecommunications Research Institute (ETRI)': { zh: '韩国电子通信研究院（ETRI）', ja: '韓国電子通信研究院（ETRI）' },
};
export const collaboratorText = (lang: Lang, en: string) => get(lang, en, collaborators[en]);

// ---------------------------------------------------------------- research
interface ResearchTr { title: string; description: string; methods: string[]; applications: string[] }
const research: Record<string, Tr<ResearchTr>> = {
  'environmental-ai': {
    zh: {
      title: '环境人工智能',
      description: '将可解释人工智能与深度学习技术应用于环境工程问题，开发融合领域知识与机器学习的可解释模型，实现可信赖的环境预测。',
      methods: ['可解释人工智能', '多模态人工智能', '迁移学习', '强化学习', '随机森林'],
      applications: ['水质预测', '浮游生物识别', '微塑料分析', '环境预测'],
    },
    ja: {
      title: '環境人工知能',
      description: '説明可能なAIとディープラーニングを環境工学の課題に応用します。ドメイン知識と機械学習を組み合わせた解釈可能なモデルを開発し、信頼できる環境予測を実現します。',
      methods: ['説明可能なAI', 'マルチモーダルAI', '転移学習', '強化学習', 'ランダムフォレスト'],
      applications: ['水質予測', 'プランクトン識別', 'マイクロプラスチック解析', '環境予測'],
    },
  },
  'digital-twin': {
    zh: {
      title: '数字孪生与代理建模',
      description: '将实时监测数据与模拟模型相结合，构建环境系统的数字孪生，用于持续评估和情景分析；开发代理模型，实现快速环境预测与化学事故模拟。',
      methods: ['代理模型', '世界模型', 'GNN-LSTM', '实时模拟', '物联网集成', '云计算'],
      applications: ['化学事故模拟', '水处理厂', '河流系统', '城市基础设施'],
    },
    ja: {
      title: 'デジタルツインとサロゲートモデリング',
      description: 'リアルタイムのモニタリングデータとシミュレーションモデルを統合し、環境システムのデジタルツインを構築して継続的な評価とシナリオ分析を行います。また、迅速な環境予測と化学事故シミュレーションのためのサロゲートモデルを開発します。',
      methods: ['サロゲートモデル', 'ワールドモデル', 'GNN-LSTM', 'リアルタイムシミュレーション', 'IoT連携', 'クラウドコンピューティング'],
      applications: ['化学事故シミュレーション', '水処理施設', '河川システム', '都市インフラ'],
    },
  },
  visualization: {
    zh: {
      title: '面向环境模拟的沉浸式数字孪生',
      description: '开发用于环境模拟与管理的增强现实（AR）和虚拟现实（VR）应用，将水力模型与三维可视化相结合，实现沉浸式洪水模拟、供水管网监测及化学品泄漏情景分析。',
      methods: ['增强现实', '虚拟现实', 'EPANET', 'SWMM', '三维可视化', 'Unity'],
      applications: ['城市洪水模拟', '供水管网监测', '化学品泄漏可视化', '风险教育'],
    },
    ja: {
      title: '環境シミュレーションのための没入型デジタルツイン',
      description: '環境シミュレーションと管理のための拡張現実（AR）・仮想現実（VR）アプリケーションを開発しています。水理モデルと3D可視化を統合し、没入型の洪水シミュレーション、配水管網のモニタリング、化学物質流出シナリオ分析を行います。',
      methods: ['拡張現実', '仮想現実', 'EPANET', 'SWMM', '3D可視化', 'Unity'],
      applications: ['都市洪水シミュレーション', '配水管網モニタリング', '化学物質流出の可視化', 'リスク教育'],
    },
  },
  neuromorphic: {
    zh: {
      title: '环保半导体与类脑（神经形态）环境建模',
      description: '探索基于忆阻器架构的神经形态计算范式，用于高能效的环境监测与建模应用。',
      methods: ['忆阻器器件', '突触神经网络', '神经形态计算', '边缘人工智能'],
      applications: ['低功耗水质预测', '边缘环境监测', '实时处理'],
    },
    ja: {
      title: '環境配慮型半導体とニューロモルフィック環境モデリング',
      description: 'メモリスタを用いたアーキテクチャによるニューロモルフィック・コンピューティングを探究し、省エネルギーな環境モニタリングとモデリングへの応用を目指します。',
      methods: ['メモリスタデバイス', 'シナプスニューラルネットワーク', 'ニューロモルフィック・コンピューティング', 'エッジAI'],
      applications: ['低消費電力の水質予測', 'エッジでの環境モニタリング', 'リアルタイム処理'],
    },
  },
};
export function researchText<T extends { id: string; title: string; description: string; methods: string[]; applications: string[] }>(
  lang: Lang,
  area: T,
): ResearchTr {
  const en = { title: area.title, description: area.description, methods: area.methods, applications: area.applications };
  return get(lang, en, research[area.id]);
}

// ---------------------------------------------------------------- awards
const awards: Record<string, Tr<{ title: string; organization: string }>> = {
  'award-top2-2026': {
    zh: { title: '爱思唯尔与斯坦福大学“全球前2%顶尖科学家”', organization: '爱思唯尔（Elsevier）/ 斯坦福大学' },
    ja: { title: 'Elsevier・スタンフォード大学「世界のトップ2%科学者」', organization: 'Elsevier / スタンフォード大学' },
  },
  'award-top2': {
    zh: { title: '爱思唯尔与斯坦福大学“全球前2%顶尖科学家”', organization: '爱思唯尔（Elsevier）/ 斯坦福大学' },
    ja: { title: 'Elsevier・スタンフォード大学「世界のトップ2%科学者」', organization: 'Elsevier / スタンフォード大学' },
  },
  'award-yu': {
    zh: { title: '优秀研究奖', organization: '岭南大学' },
    ja: { title: '優秀研究賞', organization: '嶺南大学' },
  },
  'award-1': {
    zh: { title: '优秀论文奖', organization: '韩国水资源学会' },
    ja: { title: '優秀論文賞', organization: '韓国水資源学会' },
  },
  'award-2': {
    zh: { title: 'EDISON 软件竞赛 一等奖', organization: '韩国科学技术信息通信部' },
    ja: { title: 'EDISON ソフトウェアコンテスト 最優秀賞', organization: '韓国科学技術情報通信部' },
  },
  'award-3': {
    zh: { title: '研究生论文竞赛 三等奖', organization: '蔚山发展研究院' },
    ja: { title: '大学院生論文コンテスト 3位', organization: '蔚山発展研究院' },
  },
  'award-4': {
    zh: { title: '大韩民国人才奖', organization: '韩国副总理兼教育部长官' },
    ja: { title: '大韓民国人材賞', organization: '韓国副総理兼教育部長官' },
  },
};
export const awardText = (lang: Lang, a: { id: string; title: string; organization: string }) =>
  get(lang, { title: a.title, organization: a.organization }, awards[a.id]);

// ---------------------------------------------------------------- people
const roles: Record<string, Tr> = {
  pi: { zh: '助理教授 / 课题组负责人', ja: '助教授 / 研究室主宰者' },
  postdoc: { zh: '博士后研究员', ja: '博士研究員（ポスドク）' },
  phd: { zh: '博士研究生', ja: '博士課程' },
  'ms-phd': { zh: '硕博连读研究生', ja: '修士・博士一貫課程' },
  ms: { zh: '硕士研究生', ja: '修士課程' },
  undergraduate: { zh: '本科生科研助理', ja: '学部生研究員' },
  visiting: { zh: '访问研究员', ja: '客員研究員' },
};
const roleLabels: Record<string, Tr> = {
  Researcher: { zh: '研究员', ja: '研究員' },
};
export function roleText(lang: Lang, p: { role: string; roleLabel: string }): string {
  return get(lang, p.roleLabel, roleLabels[p.roleLabel] ?? roles[p.role]);
}

/** "2022–present" -> "2022–至今" / "2022年–現在"; "Graduated 2025" -> "2025年毕业". */
export function periodText(lang: Lang, s: string): string {
  if (lang === 'en' || !s) return s;
  return s
    .replace('present', lang === 'zh' ? '至今' : '現在')
    .replace(/^Graduated (\d{4})$/, lang === 'zh' ? '$1年毕业' : '$1年修了');
}

const piInfo: Record<string, Tr> = {
  'Assistant Professor, Yeungnam University (2022–present)': {
    zh: '岭南大学 助理教授（2022–至今）',
    ja: '嶺南大学 助教授（2022–現在）',
  },
  'Editor, Water Research (2026–present)': {
    zh: 'Water Research 期刊 编辑（2026–至今）',
    ja: 'Water Research 誌 エディター（2026–現在）',
  },
  'Associate Editor, Water Research (2025–2026)': {
    zh: 'Water Research 期刊 副编辑（2025–2026）',
    ja: 'Water Research 誌 アソシエイトエディター（2025–2026）',
  },
  'Secretary, Academic Committee & Editorial Committee, Korean Society on Water Environment (2025–2026)': {
    zh: '韩国水环境学会 学术委员会及编辑委员会 干事（2025–2026）',
    ja: '韓国水環境学会 学術委員会・編集委員会 幹事（2025–2026）',
  },
  "Elsevier & Stanford World's Top 2% Scientists (2025, 2026)": {
    zh: '入选爱思唯尔与斯坦福大学“全球前2%顶尖科学家”（2025、2026）',
    ja: 'Elsevier・スタンフォード大学「世界のトップ2%科学者」選出（2025、2026）',
  },
};
export const piInfoText = (lang: Lang, en: string) => get(lang, en, piInfo[en]);

// ---------------------------------------------------------------- projects
const projects: Record<string, Tr<{ title: string; fundingAgency: string; summary?: string }>> = {
  'human-ai-star-fellowship': {
    zh: {
      title: '人形机器人制造人工智能枢纽（HuMAN）：面向制造业人形机器人的超低功耗AI半导体',
      fundingAgency: '韩国科学技术信息通信部 / 信息通信企划评价院（IITP）（AI明星研究员计划·地区产学合作方向）',
      summary: '参与岭南大学牵头的 HuMAN 联合体，开展神经形态超低功耗 AI 半导体研究。',
    },
    ja: {
      title: 'Humanoid Manufacturing AI Nexus（HuMAN）：製造業向けヒューマノイドのための超低消費電力AI半導体',
      fundingAgency: '韓国科学技術情報通信部 / 情報通信企画評価院（IITP）（AIスターフェローシップ・地域産学連携トラック）',
      summary: '嶺南大学が主導する HuMAN コンソーシアムにおいて、ニューロモルフィック超低消費電力AI半導体の研究に参画。',
    },
  },
  'trace-hazardous-substance-ai': {
    zh: { title: '结合可解释人工智能与数值模型的微量有害物质预测模型开发', fundingAgency: '韩国研究财团（NRF）' },
    ja: { title: '説明可能なAIと数値モデルを組み合わせた微量有害物質予測モデルの開発', fundingAgency: '韓国研究財団（NRF）' },
  },
  'spent-nuclear-fuel-center': {
    zh: { title: '乏燃料管理核心技术开发中心', fundingAgency: '韩国原子力环境公团（KORAD）' },
    ja: { title: '使用済み核燃料管理コア技術開発センター', fundingAgency: '韓国原子力環境公団（KORAD）' },
  },
  'daecheong-lake-algal-bloom': {
    zh: { title: '面向大清湖藻华削减的立体监测与基于人工智能的建模研究', fundingAgency: '韩国国立环境科学院（NIER）' },
    ja: { title: '大清湖のアオコ低減に向けた立体モニタリングとAIによるモデリング研究', fundingAgency: '韓国国立環境科学院（NIER）' },
  },
  'pna-digital-twin-transformer': {
    zh: { title: '面向部分亚硝化/厌氧氨氧化（PN/A）数字孪生系统的 Transformer 架构优化与情景分析', fundingAgency: '韩国教育部' },
    ja: { title: '部分亜硝酸化/アナモックス（PN/A）デジタルツインシステムのための Transformer アーキテクチャ最適化とシナリオ分析', fundingAgency: '韓国教育部' },
  },
  'upo-wetland-microalgae-carbon': {
    zh: { title: '微藻在淡水沉积环境中的碳吸收与储存功能研究（以牛浦湿地为中心）', fundingAgency: '国立洛东江生物资源馆（NNIBR）' },
    ja: { title: '淡水堆積環境における微細藻類の炭素吸収・貯留機能の解明（牛浦沼を中心に）', fundingAgency: '国立洛東江生物資源館（NNIBR）' },
  },
  'water-network-data-assimilation': {
    zh: { title: '基于人工智能与数值模型的供水管网数据同化及污染物控制系统开发', fundingAgency: '韩国电子通信研究院（ETRI）' },
    ja: { title: 'AIと数値モデルに基づく配水管網のデータ同化・汚染物質制御システムの開発', fundingAgency: '韓国電子通信研究院（ETRI）' },
  },
};
export const projectText = (lang: Lang, p: { id: string; title: string; fundingAgency: string; summary?: string }) =>
  get(lang, { title: p.title, fundingAgency: p.fundingAgency, summary: p.summary }, projects[p.id]);

const projectRoles: Record<string, Tr> = {
  PI: { zh: '项目负责人', ja: '研究代表者' },
  'Co-PI': { zh: '共同负责人', ja: '共同研究者' },
  Participant: { zh: '参与者', ja: '参加者' },
};
export const projectRoleText = (lang: Lang, r: string) => get(lang, r, projectRoles[r]);

// ---------------------------------------------------------------- gallery
const gallery: Record<string, Tr> = {
  '2026-kiost': { zh: 'KIOST 研究交流会', ja: 'KIOST 研究交流会' },
  '2026-egu': { zh: '2026 年欧洲地球科学联合会（EGU）大会', ja: 'EGU 総会 2026' },
  '2026-graduation': { zh: '毕业典礼（Na Hyeon Gwon）', ja: '卒業式（クォン・ナヒョン）' },
  '2025-kosenv': { zh: '2025 年韩国环境工程学会学术大会', ja: '大韓環境工学会 2025' },
  '2025-kiost': { zh: '访问 KIOST', ja: 'KIOST 訪問' },
  '2025-winter-retreat': { zh: '冬季团建（小白山）', ja: '冬の研究室合宿（小白山）' },
  '2024-agu': { zh: '2024 年美国地球物理联合会（AGU）秋季会议', ja: '2024 AGU 秋季大会' },
  '2024-autumn': { zh: '秋季郊游', ja: '秋の遠足' },
  '2024-farewell-sukyung': { zh: '欢送会（Sukyung Kim）', ja: '送別会（キム・スギョン）' },
  '2024-cherry-blossom': { zh: '赏樱花', ja: 'お花見' },
  '2024-graduation': { zh: '毕业典礼', ja: '卒業式' },
  '2024-apsan': { zh: '登前山', ja: '前山（アプサン）登山' },
  '2023-agu': { zh: '2023 年美国地球物理联合会（AGU）秋季会议', ja: '2023 AGU 秋季大会' },
  '2023-kosenv': { zh: '韩国环境工程学会学术大会', ja: '大韓環境工学会' },
  '2023-farewell-subin': { zh: '欢送会（Subin Kim）', ja: '送別会（キム・スビン）' },
  '2023-summer-retreat': { zh: '夏季团建', ja: '夏の研究室合宿' },
  '2023-teachers-day': { zh: '教师节', ja: '先生の日' },
  '2023-egu': { zh: '欧洲地球科学联合会（EGU）大会', ja: 'EGU 総会' },
  '2023-pops-forum': { zh: 'POPs 论坛', ja: 'POPs フォーラム' },
  '2023-winter-retreat': { zh: '冬季团建', ja: '冬の研究室合宿' },
  '2022-kosenv': { zh: '2022 年韩国环境工程学会学术大会', ja: '大韓環境工学会 2022' },
  '2022-outing': { zh: '学期末聚会', ja: '学期末パーティー' },
  '2022-birthday': { zh: 'Baek 教授生日会', ja: 'ペク教授の誕生日会' },
};
export const galleryText = (lang: Lang, e: { id: string; title: string }) => get(lang, e.title, gallery[e.id]);

// ---------------------------------------------------------------- news
const news: Record<string, Tr<{ title: string; summary: string }>> = {
  '2026-top-2-percent-scientists': {
    zh: {
      title: 'Sang-Soo Baek 教授入选 2026 年“全球前2%顶尖科学家”',
      summary: 'Baek 教授连续第二年入选爱思唯尔与斯坦福大学发布的“全球前2%顶尖科学家”榜单。',
    },
    ja: {
      title: 'ペク・サンス教授、2026年「世界のトップ2%科学者」に選出',
      summary: 'ペク教授が2年連続で Elsevier とスタンフォード大学による「世界のトップ2%科学者」リストに選ばれました。',
    },
  },
  '2025-top-2-percent-scientists': {
    zh: {
      title: 'Sang-Soo Baek 教授入选 2025 年“全球前2%顶尖科学家”',
      summary: 'Baek 教授入选爱思唯尔与斯坦福大学发布的“全球前2%顶尖科学家”榜单。',
    },
    ja: {
      title: 'ペク・サンス教授、2025年「世界のトップ2%科学者」に選出',
      summary: 'ペク教授が Elsevier とスタンフォード大学による「世界のトップ2%科学者」リストに選ばれました。',
    },
  },
  '2025-yu-outstanding-research-award': {
    zh: {
      title: 'EMAIL Lab 荣获 2025 年岭南大学优秀研究奖',
      summary: '本实验室荣获岭南大学颁发的优秀研究奖。',
    },
    ja: {
      title: 'EMAIL Lab、2025年 嶺南大学 優秀研究賞を受賞',
      summary: '本研究室が嶺南大学より優秀研究賞を受賞しました。',
    },
  },
};
export const newsText = (lang: Lang, id: string, en: { title: string; summary?: string }) =>
  get(lang, { title: en.title, summary: en.summary ?? '' }, news[id]);
