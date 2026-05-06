import { useParams, Link } from 'react-router-dom';
import { fundData } from '../data/funds';
import NavChart from '../components/NavChart';

export default function FundDetail() {
  const { id } = useParams<{ id: string }>();
  const fund = fundData.find(f => f.id === id);

  if (!fund) {
    return (
      <div style={{ textAlign: 'center', padding: 80 }}>
        <h2>基金未找到</h2>
        <Link to="/funds" style={{ color: '#667eea' }}>返回列表</Link>
      </div>
    );
  }

  const returns = [
    { label: '日涨跌', value: fund.dailyReturn },
    { label: '周涨跌', value: fund.weeklyReturn },
    { label: '月涨跌', value: fund.monthlyReturn },
    { label: '近一年', value: fund.yearlyReturn },
    { label: '近三年', value: fund.threeYearReturn },
  ];

  return (
    <div>
      <Link to="/funds" style={{ color: '#667eea', fontSize: 14, textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
        ← 返回列表
      </Link>

      {/* Header */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '28px 32px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
        marginBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>{fund.name}</h1>
              <span style={{
                fontSize: 12, padding: '3px 10px', borderRadius: 4,
                background: '#f0f5ff', color: '#1890ff',
              }}>
                {fund.type}
              </span>
              <span style={{
                fontSize: 12, padding: '3px 10px', borderRadius: 4,
                background: '#fff7e6', color: '#fa8c16',
              }}>
                {fund.riskLevel}
              </span>
            </div>
            <div style={{ color: '#999', fontSize: 14 }}>
              {fund.code} · 成立于 {fund.establishedDate}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: fund.yearlyReturn >= 0 ? '#f5222d' : '#52c41a' }}>
              {fund.yearlyReturn >= 0 ? '+' : ''}{fund.yearlyReturn.toFixed(2)}%
            </div>
            <div style={{ fontSize: 14, color: '#999' }}>近一年收益率</div>
          </div>
        </div>

        <p style={{ color: '#666', fontSize: 15, lineHeight: 1.7, marginTop: 16, marginBottom: 0 }}>
          {fund.description}
        </p>

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {fund.tags.map(tag => (
            <span key={tag} style={{
              padding: '4px 12px', borderRadius: 16, fontSize: 12,
              background: '#f5f5f5', color: '#666',
            }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Returns */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '24px 32px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
        marginBottom: 20,
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#333' }}>收益概览</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          {returns.map(r => (
            <div key={r.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 22, fontWeight: 700,
                color: r.value >= 0 ? '#f5222d' : '#52c41a',
                marginBottom: 4,
              }}>
                {r.value >= 0 ? '+' : ''}{r.value.toFixed(2)}%
              </div>
              <div style={{ fontSize: 12, color: '#999' }}>{r.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '24px 32px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
        marginBottom: 20,
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#333' }}>净值走势</h3>
        <NavChart history={fund.history} height={240} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Risk Metrics */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: '24px 32px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#333' }}>风险指标</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>最新净值</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.nav.toFixed(4)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>夏普比率</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: fund.sharpeRatio >= 1.5 ? '#52c41a' : '#faad14' }}>
                {fund.sharpeRatio.toFixed(2)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>最大回撤</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: '#f5222d' }}>
                {fund.maxDrawdown.toFixed(1)}%
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>年化波动率</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.volatility.toFixed(1)}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
              <span style={{ color: '#666', fontSize: 14 }}>基金规模</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.fundSize} 亿元</span>
            </div>
          </div>
        </div>

        {/* Fees + Manager */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: '24px 32px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#333' }}>费率 & 基金经理</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>管理费</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.managementFee}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>托管费</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.custodyFee}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>申购费</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.purchaseFee}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>最低申购</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.minPurchase} 元</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>基金经理</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.manager.name}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ color: '#666', fontSize: 14 }}>任职年限</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{fund.manager.tenure} 年</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
              <span style={{ color: '#666', fontSize: 14 }}>经理年化回报</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: '#52c41a' }}>
                {fund.manager.annualizedReturn.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
