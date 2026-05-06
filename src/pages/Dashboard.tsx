import { Link } from 'react-router-dom';
import { fundData } from '../data/funds';
import FundCard from '../components/FundCard';

export default function Dashboard() {
  const topGainers = [...fundData].sort((a, b) => b.yearlyReturn - a.yearlyReturn).slice(0, 5);
  const topSharpe = [...fundData].sort((a, b) => b.sharpeRatio - a.sharpeRatio).slice(0, 5);
  const lowRisk = fundData.filter(f => f.riskLevel === '低风险' || f.riskLevel === '中低风险');

  const stats = {
    total: fundData.length,
    avgReturn: (fundData.reduce((s, f) => s + f.yearlyReturn, 0) / fundData.length).toFixed(2),
    totalSize: fundData.reduce((s, f) => s + f.fundSize, 0).toFixed(0),
    types: [...new Set(fundData.map(f => f.type))].length,
  };

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 16,
        padding: '40px 48px',
        marginBottom: 32,
        color: '#fff',
      }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12 }}>
          智选基金，科学配置
        </h1>
        <p style={{ fontSize: 16, opacity: 0.9, marginBottom: 24, maxWidth: 500 }}>
          基于多维度综合评分，为您智能推荐优质基金。收益、风险、费率、基金经理全面评估。
        </p>
        <Link to="/recommend" style={{
          display: 'inline-block',
          padding: '12px 32px',
          background: '#fff',
          color: '#667eea',
          borderRadius: 8,
          fontWeight: 700,
          fontSize: 16,
          textDecoration: 'none',
          transition: 'transform 0.2s',
        }}>
          开始智能推荐 →
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: '基金总数', value: stats.total, unit: '只', color: '#667eea' },
          { label: '平均年收益', value: stats.avgReturn, unit: '%', color: '#f5222d' },
          { label: '总管理规模', value: stats.totalSize, unit: '亿', color: '#1890ff' },
          { label: '基金类型', value: stats.types, unit: '类', color: '#52c41a' },
        ].map((s, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 12, padding: '20px 24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
          }}>
            <div style={{ fontSize: 13, color: '#999', marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>
              {s.value}<span style={{ fontSize: 14, fontWeight: 400, marginLeft: 4 }}>{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Top Gainers */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1a1a2e' }}>近一年收益排行</h2>
          <Link to="/funds" style={{ color: '#667eea', fontSize: 14, textDecoration: 'none' }}>
            查看全部 →
          </Link>
        </div>
        {topGainers.map((fund, i) => (
          <FundCard key={fund.id} fund={fund} rank={i + 1} />
        ))}
      </div>

      {/* Best Sharpe */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1a1a2e' }}>夏普比率排行</h2>
          <Link to="/funds" style={{ color: '#667eea', fontSize: 14, textDecoration: 'none' }}>
            查看全部 →
          </Link>
        </div>
        {topSharpe.map((fund, i) => (
          <FundCard key={fund.id} fund={fund} rank={i + 1} />
        ))}
      </div>

      {/* Low Risk */}
      {lowRisk.length > 0 && (
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1a1a2e', marginBottom: 16 }}>
            稳健之选（低风险）
          </h2>
          {lowRisk.map(fund => (
            <FundCard key={fund.id} fund={fund} />
          ))}
        </div>
      )}
    </div>
  );
}
