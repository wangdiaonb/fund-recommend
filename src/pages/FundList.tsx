import { useState, useMemo } from 'react';
import { fundData, fundTypes } from '../data/funds';
import type { FundType } from '../types/fund';
import FundCard from '../components/FundCard';

type SortKey = 'yearlyReturn' | 'sharpeRatio' | 'maxDrawdown' | 'fundSize' | 'nav';

export default function FundList() {
  const [typeFilter, setTypeFilter] = useState<FundType | '全部'>('全部');
  const [sortBy, setSortBy] = useState<SortKey>('yearlyReturn');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = [...fundData];

    if (typeFilter !== '全部') {
      result = result.filter(f => f.type === typeFilter);
    }

    if (search) {
      const s = search.toLowerCase();
      result = result.filter(f =>
        f.name.toLowerCase().includes(s) ||
        f.code.includes(s) ||
        f.manager.name.includes(s) ||
        f.tags.some(t => t.includes(s))
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'yearlyReturn': return b.yearlyReturn - a.yearlyReturn;
        case 'sharpeRatio': return b.sharpeRatio - a.sharpeRatio;
        case 'maxDrawdown': return Math.abs(a.maxDrawdown) - Math.abs(b.maxDrawdown);
        case 'fundSize': return b.fundSize - a.fundSize;
        case 'nav': return b.nav - a.nav;
        default: return 0;
      }
    });

    return result;
  }, [typeFilter, sortBy, search]);

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#1a1a2e' }}>基金列表</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="搜索基金名称、代码、经理..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%', padding: '12px 16px', borderRadius: 10,
          border: '2px solid #e8e8e8', fontSize: 15, marginBottom: 16,
          outline: 'none', boxSizing: 'border-box',
          transition: 'border-color 0.2s',
        }}
        onFocus={e => e.target.style.borderColor = '#667eea'}
        onBlur={e => e.target.style.borderColor = '#e8e8e8'}
      />

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        {['全部', ...fundTypes].map(type => (
          <button
            key={type}
            onClick={() => setTypeFilter(type as FundType | '全部')}
            style={{
              padding: '8px 18px', borderRadius: 20,
              border: typeFilter === type ? 'none' : '1px solid #e8e8e8',
              background: typeFilter === type
                ? 'linear-gradient(135deg, #667eea, #764ba2)'
                : '#fff',
              color: typeFilter === type ? '#fff' : '#666',
              cursor: 'pointer', fontSize: 14, fontWeight: typeFilter === type ? 600 : 400,
              transition: 'all 0.2s',
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <span style={{ fontSize: 14, color: '#999' }}>排序：</span>
        {([
          ['yearlyReturn', '年收益'],
          ['sharpeRatio', '夏普比率'],
          ['maxDrawdown', '回撤最小'],
          ['fundSize', '规模'],
        ] as [SortKey, string][]).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSortBy(key)}
            style={{
              padding: '6px 14px', borderRadius: 6,
              border: sortBy === key ? 'none' : '1px solid #e8e8e8',
              background: sortBy === key ? '#667eea' : '#fff',
              color: sortBy === key ? '#fff' : '#666',
              cursor: 'pointer', fontSize: 13,
              transition: 'all 0.2s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Results */}
      <div style={{ fontSize: 13, color: '#999', marginBottom: 12 }}>
        共 {filtered.length} 只基金
      </div>
      {filtered.map(fund => (
        <FundCard key={fund.id} fund={fund} />
      ))}
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: '#999', fontSize: 16 }}>
          未找到匹配的基金
        </div>
      )}
    </div>
  );
}
