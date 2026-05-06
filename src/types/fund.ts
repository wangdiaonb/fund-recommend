export type FundType = '股票型' | '混合型' | '债券型' | '指数型' | '货币型' | 'QDII';

export type RiskLevel = '低风险' | '中低风险' | '中风险' | '中高风险' | '高风险';

export interface FundManager {
  name: string;
  tenure: number; // 任职年限
  annualizedReturn: number; // 年化回报 %
  fundsManaged: number;
}

export interface FundHistory {
  date: string; // YYYY-MM
  nav: number; // 单位净值
}

export interface Fund {
  id: string;
  name: string;
  code: string;
  type: FundType;
  riskLevel: RiskLevel;
  nav: number; // 最新净值
  dailyReturn: number; // 日涨跌幅 %
  weeklyReturn: number; // 周涨跌幅 %
  monthlyReturn: number; // 月涨跌幅 %
  yearlyReturn: number; // 年涨跌幅 %
  threeYearReturn: number; // 三年累计 %
  sharpeRatio: number;
  maxDrawdown: number; // 最大回撤 %
  volatility: number; // 年化波动率 %
  managementFee: number; // 管理费 %
  custodyFee: number; // 托管费 %
  purchaseFee: number; // 申购费 %
  minPurchase: number; // 最低申购金额
  fundSize: number; // 基金规模 亿元
  establishedDate: string;
  manager: FundManager;
  history: FundHistory[];
  tags: string[];
  description: string;
}

export interface QuestionnaireAnswer {
  questionId: number;
  score: number; // 1-5
}

export interface UserProfile {
  riskTolerance: number; // 1-5 风险承受能力
  investmentHorizon: number; // 1-5 投资期限偏好 (1短期 - 5长期)
  preferredTypes: FundType[];
  maxDrawdownTolerance: number; // 最大可承受回撤 %
  feePreference: number; // 1-5 费率敏感度 (1不敏感 - 5非常敏感)
}

export interface ScoredFund {
  fund: Fund;
  totalScore: number;
  scores: {
    returnScore: number;
    riskScore: number;
    feeScore: number;
    managerScore: number;
    sizeScore: number;
    matchScore: number;
  };
}
