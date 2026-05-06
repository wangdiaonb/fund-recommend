interface ScoreBarProps {
  label: string;
  score: number;
  color?: string;
}

export default function ScoreBar({ label, score, color = '#1890ff' }: ScoreBarProps) {
  const getScoreColor = (s: number) => {
    if (s >= 80) return '#52c41a';
    if (s >= 60) return '#1890ff';
    if (s >= 40) return '#faad14';
    return '#f5222d';
  };

  const barColor = color === '#1890ff' ? getScoreColor(score) : color;

  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: '#666' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: barColor }}>{score}</span>
      </div>
      <div style={{ height: 8, background: '#f0f0f0', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${score}%`,
          background: `linear-gradient(90deg, ${barColor}dd, ${barColor})`,
          borderRadius: 4,
          transition: 'width 0.6s ease',
        }} />
      </div>
    </div>
  );
}
