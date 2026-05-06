import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import FundList from './pages/FundList';
import FundDetail from './pages/FundDetail';
import Recommend from './pages/Recommend';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: '#f5f6fa' }}>
        {/* Nav */}
        <nav style={{
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          height: 56,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            fontSize: 20, fontWeight: 800,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginRight: 40,
          }}>
            FundPicker
          </div>
          {[
            { to: '/', label: '首页' },
            { to: '/funds', label: '基金列表' },
            { to: '/recommend', label: '智能推荐' },
          ].map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              style={({ isActive }) => ({
                textDecoration: 'none',
                padding: '8px 20px',
                borderRadius: 6,
                fontSize: 15,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? '#667eea' : '#666',
                background: isActive ? '#f0f3ff' : 'transparent',
                transition: 'all 0.2s',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Content */}
        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 20px' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/funds" element={<FundList />} />
            <Route path="/fund/:id" element={<FundDetail />} />
            <Route path="/recommend" element={<Recommend />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
