import { useState } from 'react';
import { fundData } from '../data/funds';
import { recommendFunds, getDefaultProfile } from '../utils/scorer';
import type { UserProfile, ScoredFund } from '../types/fund';
import Questionnaire from '../components/Questionnaire';
import FundCard from '../components/FundCard';
import ScoreBar from '../components/ScoreBar';

export default function Recommend() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [results, setResults] = useState<ScoredFund[]>([]);
  const [selectedFund, setSelectedFund] = useState<ScoredFund | null>(null);

  const handleComplete = (p: UserProfile) => {
    setProfile(p);
    const scored = recommendFunds(fundData, p, 10);
    setResults(scored);
  };

  const handleQuickStart = () => {
    const defaultProfile = getDefaultProfile();
    setProfile(defaultProfile);
    const scored = recommendFunds(fundData, defaultProfile, 10);
    setResults(scored);
  };

  const riskLabels: Record<number, string> = {
    1: '极低风险', 2: '低风险', 3: '中等风险', 4: '较高风险', 5: '高风险',
  };

  const horizonLabels: Record<number, string> = {
    1: '3个月内', 2: '3-12个月', 3: '1-3年', 4: '3-5年', 5: '5年以上',
  };

  if (!profile) {
    return (
      <div>
        <div style={{
          textAlign: 'center', marginBottom: 40,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 16, padding: '40px 48px', color: '#fff',
        }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>个性化基金推荐</h1>
          <p style={{ fontSize: 16, opacity: 0.9, marginBottom: 8 }}>
            回答几个简单问题，为您量身推荐最适合的基金
          </p>
          <button
            onClick={handleQuickStart}
            style={{
              marginTop: 12, padding: '10px 28px', borderRadius: 8,
              border: '2px solid rgba(255,255,255,0.5)', background: 'transparent',
              color: '#fff', fontSize: 14, cursor: 'pointer', fontWeight: 600,
            }}
          >
            跳过问卷，直接推荐
          </button>
        </div>
        <Questionnaire onComplete={handleComplete} />
      </div>
    );
  }

  return (
    <div>
      {/* Profile Summary */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '24px 32px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
        marginBottom: 24,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: '#1a1a2e' }}>
            您的投资画像
          </h2>
          <button
            onClick={() => { setProfile(null); setResults([]); setSelectedFund(null); }}
            style={{
              padding: '6px 16px', borderRadius: 6,
              border: '1px solid #e8e8e8', background: '#fff',
              cursor: 'pointer', fontSize: 13, color: '#666',
            }}
          >
            重新评估
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          <div style={{ padding: 12, background: '#f8f9ff', borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>风险偏好</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#667eea' }}>{riskLabels[profile.riskTolerance]}</div>
          </div>
          <div style={{ padding: 12, background: '#f8f9ff', borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>投资期限</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#667eea' }}>{horizonLabels[profile.investmentHorizon]}</div>
          </div>
          <div style={{ padding: 12, background: '#f8f9ff', borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>偏好类型</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#667eea' }}>{profile.preferredTypes.join('、')}</div>
          </div>
          <div style={{ padding: 12, background: '#f8f9ff', borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>最大回撤容忍</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#667eea' }}>{profile.maxDrawdownTolerance}%</div>
          </div>
        </div>
      </div>

      {/* Results */}
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' }}>
        为您推荐 Top {results.length}
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <div>
          {results.map((sf, i) => (
            <div
              key={sf.fund.id}
              onClick={() => setSelectedFund(sf)}
              style={{ cursor: 'pointer' }}
            >
              <FundCard fund={sf.fund} score={sf.totalScore} rank={i + 1} />
            </div>
          ))}
        </div>

        {/* Score Detail Panel */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
          position: 'sticky', top: 20, alignSelf: 'flex-start',
          height: 'fit-content',
        }}>
          {selectedFund ? (
            <>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: '#333' }}>
                评分明细
              </h3>
              <p style={{ fontSize: 13, color: '#999', marginBottom: 20 }}>
                {selectedFund.fund.name}
              </p>

              <div style={{
                textAlign: 'center', marginBottom: 24, padding: '16px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: 12, color: '#fff',
              }}>
                <div style={{ fontSize: 40, fontWeight: 800 }}>{selectedFund.totalScore.toFixed(1)}</div>
                <div style={{ fontSize: 13, opacity: 0.8 }}>综合评分</div>
              </div>

              <ScoreBar label="收益评分" score={selectedFund.scores.returnScore} />
              <ScoreBar label="风险评分" score={selectedFund.scores.riskScore} />
              <ScoreBar label="费率评分" score={selectedFund.scores.feeScore} />
              <ScoreBar label="经理评分" score={selectedFund.scores.managerScore} />
              <ScoreBar label="规模评分" score={selectedFund.scores.sizeScore} />
              <ScoreBar label="匹配评分" score={selectedFund.scores.matchScore} color="#764ba2" />

              <div style={{ marginTop: 16, padding: 12, background: '#f8f9ff', borderRadius: 8, fontSize: 12, color: '#666', lineHeight: 1.6 }}>
                <strong>评分权重：</strong><br />
                收益 25% · 风险 25% · 匹配度 20% · 经理 15% · 费率 10% · 规模 5%
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#ccc', fontSize: 14 }}>
              ← 点击左侧基金查看评分详情
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
