import type { Fund } from '../types/fund';
import { Link } from 'react-router-dom';

interface FundCardProps {
  fund: Fund;
  score?: number;
  rank?: number;
}

const riskColors: Record<string, string> = {
  '低风险': '#4caf50',
  '中低风险': '#8bc34a',
  '中风险': '#ff9800',
  '中高风险': '#f44336',
  '高风险': '#d32f2f',
};

export default function FundCard({ fund, score, rank }: FundCardProps) {
  return (
    <Link to={`/fund/${fund.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        background: '#fff',
        borderRadius: 12,
        padding: '20px 24px',
        marginBottom: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        border: '1px solid #f0f0f0',
        transition: 'all 0.2s',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
      }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {rank && (
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: rank <= 3 ? 'linear-gradient(135deg, #ff6b35, #f7c948)' : '#f5f5f5',
            color: rank <= 3 ? '#fff' : '#666',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 14, flexShrink: 0,
          }}>
            {rank}
          </div>
        )}

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontWeight: 600, fontSize: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {fund.name}
            </span>
            <span style={{
              fontSize: 11, padding: '2px 8px', borderRadius: 4,
              background: '#f0f5ff', color: '#1890ff', whiteSpace: 'nowrap',
            }}>
              {fund.type}
            </span>
            <span style={{
              fontSize: 11, padding: '2px 8px', borderRadius: 4,
              background: '#fff7e6', color: riskColors[fund.riskLevel] || '#666', whiteSpace: 'nowrap',
            }}>
              {fund.riskLevel}
            </span>
          </div>
          <div style={{ color: '#999', fontSize: 13 }}>
            {fund.code} · {fund.manager.name} · 规模 {fund.fundSize}亿
          </div>
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: fund.yearlyReturn >= 0 ? '#f5222d' : '#52c41a', marginBottom: 2 }}>
            {fund.yearlyReturn >= 0 ? '+' : ''}{fund.yearlyReturn.toFixed(2)}%
          </div>
          <div style={{ fontSize: 12, color: '#999' }}>近一年收益</div>
        </div>

        {score !== undefined && (
          <div style={{
            marginLeft: 16, padding: '8px 14px', borderRadius: 8,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: '#fff', textAlign: 'center', flexShrink: 0,
          }}>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{score.toFixed(1)}</div>
            <div style={{ fontSize: 10, opacity: 0.8 }}>综合评分</div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 16, marginLeft: 16, flexShrink: 0 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#333' }}>{fund.nav.toFixed(4)}</div>
            <div style={{ fontSize: 11, color: '#999' }}>净值</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: fund.dailyReturn >= 0 ? '#f5222d' : '#52c41a' }}>
              {fund.dailyReturn >= 0 ? '+' : ''}{fund.dailyReturn.toFixed(2)}%
            </div>
            <div style={{ fontSize: 11, color: '#999' }}>日涨跌</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
