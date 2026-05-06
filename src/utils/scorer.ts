import type { Fund, ScoredFund, UserProfile } from '../types/fund';

function normalize(value: number, min: number, max: number): number {
  if (max === min) return 50;
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
}

function scoreReturns(funds: Fund[]): Map<string, number> {
  const yearlyReturns = funds.map(f => f.yearlyReturn);
  const min = Math.min(...yearlyReturns);
  const max = Math.max(...yearlyReturns);
  const scores = new Map<string, number>();
  funds.forEach(f => {
    scores.set(f.id, normalize(f.yearlyReturn, min, max));
  });
  return scores;
}

function scoreRisk(funds: Fund[]): Map<string, number> {
  // Lower volatility and drawdown = higher score
  const sharpeRatios = funds.map(f => f.sharpeRatio);
  const maxSharpe = Math.max(...sharpeRatios);
  const minSharpe = Math.min(...sharpeRatios);

  const scores = new Map<string, number>();
  funds.forEach(f => {
    const sharpeScore = normalize(f.sharpeRatio, minSharpe, maxSharpe);
    const drawdownScore = normalize(Math.abs(f.maxDrawdown), 0, 40); // less drawdown = higher
    const volScore = normalize(f.volatility, 0, 45); // less vol = higher
    // Weighted: sharpe is most important
    const score = sharpeScore * 0.5 + drawdownScore * 0.25 + (100 - volScore) * 0.25 + volScore * 0;
    scores.set(f.id, Math.min(100, Math.max(0, score)));
  });
  return scores;
}

function scoreFees(funds: Fund[]): Map<string, number> {
  const totalFees = funds.map(f => f.managementFee + f.custodyFee + f.purchaseFee);
  const min = Math.min(...totalFees);
  const max = Math.max(...totalFees);
  const scores = new Map<string, number>();
  funds.forEach(f => {
    const total = f.managementFee + f.custodyFee + f.purchaseFee;
    // Lower fee = higher score
    scores.set(f.id, 100 - normalize(total, min, max));
  });
  return scores;
}

function scoreManager(funds: Fund[]): Map<string, number> {
  const scores = new Map<string, number>();
  funds.forEach(f => {
    const tenureScore = normalize(f.manager.tenure, 0, 20);
    const returnScore = normalize(f.manager.annualizedReturn, 0, 25);
    const score = tenureScore * 0.4 + returnScore * 0.6;
    scores.set(f.id, score);
  });
  return scores;
}

function scoreSize(funds: Fund[]): Map<string, number> {
  const scores = new Map<string, number>();
  funds.forEach(f => {
    // Sweet spot: 20-200亿 is ideal
    if (f.fundSize >= 20 && f.fundSize <= 200) {
      scores.set(f.id, 90);
    } else if (f.fundSize > 200) {
      scores.set(f.id, Math.max(50, 90 - (f.fundSize - 200) / 100));
    } else {
      scores.set(f.id, Math.max(30, f.fundSize / 20 * 70));
    }
  });
  return scores;
}

function scoreMatch(fund: Fund, profile: UserProfile): number {
  let score = 50;

  // Risk level matching
  const riskMap: Record<string, number> = {
    '低风险': 1, '中低风险': 2, '中风险': 3, '中高风险': 4, '高风险': 5
  };
  const fundRisk = riskMap[fund.riskLevel] || 3;
  const riskDiff = Math.abs(fundRisk - profile.riskTolerance);
  score += (4 - riskDiff) * 10;

  // Type preference
  if (profile.preferredTypes.includes(fund.type)) {
    score += 15;
  }

  // Drawdown tolerance
  if (Math.abs(fund.maxDrawdown) <= profile.maxDrawdownTolerance) {
    score += 10;
  } else {
    score -= 10;
  }

  // Fee sensitivity
  if (profile.feePreference >= 4) {
    const totalFee = fund.managementFee + fund.custodyFee;
    if (totalFee < 0.5) score += 10;
    else if (totalFee > 1.5) score -= 10;
  }

  // Investment horizon
  if (profile.investmentHorizon >= 4 && fund.threeYearReturn > 30) {
    score += 10;
  }
  if (profile.investmentHorizon <= 2 && fund.type === '货币型') {
    score += 15;
  }

  return Math.max(0, Math.min(100, score));
}

export function recommendFunds(funds: Fund[], profile: UserProfile, topN: number = 10): ScoredFund[] {
  const returnScores = scoreReturns(funds);
  const riskScores = scoreRisk(funds);
  const feeScores = scoreFees(funds);
  const managerScores = scoreManager(funds);
  const sizeScores = scoreSize(funds);

  const scored: ScoredFund[] = funds.map(fund => {
    const rs = returnScores.get(fund.id) || 0;
    const rk = riskScores.get(fund.id) || 0;
    const fs = feeScores.get(fund.id) || 0;
    const ms = managerScores.get(fund.id) || 0;
    const ss = sizeScores.get(fund.id) || 0;
    const match = scoreMatch(fund, profile);

    // Weighted total
    const totalScore =
      rs * 0.25 +
      rk * 0.25 +
      fs * 0.10 +
      ms * 0.15 +
      ss * 0.05 +
      match * 0.20;

    return {
      fund,
      totalScore: Math.round(totalScore * 10) / 10,
      scores: {
        returnScore: Math.round(rs),
        riskScore: Math.round(rk),
        feeScore: Math.round(fs),
        managerScore: Math.round(ms),
        sizeScore: Math.round(ss),
        matchScore: Math.round(match),
      }
    };
  });

  scored.sort((a, b) => b.totalScore - a.totalScore);
  return scored.slice(0, topN);
}

export function getDefaultProfile(): UserProfile {
  return {
    riskTolerance: 3,
    investmentHorizon: 3,
    preferredTypes: ['混合型', '指数型'],
    maxDrawdownTolerance: 20,
    feePreference: 3,
  };
}
