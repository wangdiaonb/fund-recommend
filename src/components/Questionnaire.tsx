import { useState } from 'react';
import type { UserProfile, FundType } from '../types/fund';

interface QuestionnaireProps {
  onComplete: (profile: UserProfile) => void;
}

const questions = [
  {
    id: 'risk',
    title: '您的风险承受能力如何？',
    subtitle: '当投资出现亏损时，您的心理承受范围是？',
    options: [
      { label: '极低 - 不能接受任何亏损', value: 1 },
      { label: '较低 - 可接受 5% 以内亏损', value: 2 },
      { label: '中等 - 可接受 10-15% 亏损', value: 3 },
      { label: '较高 - 可接受 20-25% 亏损', value: 4 },
      { label: '很高 - 可接受 30% 以上亏损', value: 5 },
    ],
  },
  {
    id: 'horizon',
    title: '您的投资期限是多长？',
    subtitle: '这笔资金计划投资多长时间？',
    options: [
      { label: '3个月以内 - 随时可能要用', value: 1 },
      { label: '3-12个月 - 短期理财', value: 2 },
      { label: '1-3年 - 中期投资', value: 3 },
      { label: '3-5年 - 长期投资', value: 4 },
      { label: '5年以上 - 超长期持有', value: 5 },
    ],
  },
  {
    id: 'types',
    title: '您偏好哪些基金类型？',
    subtitle: '可多选，选出您感兴趣的基金类型',
    options: [
      { label: '货币型 - 低风险现金管理', value: '货币型' },
      { label: '债券型 - 稳健收益', value: '债券型' },
      { label: '混合型 - 股债均衡', value: '混合型' },
      { label: '股票型/指数型 - 高成长', value: '指数型' },
      { label: 'QDII - 海外配置', value: 'QDII' },
    ],
    multiSelect: true,
  },
  {
    id: 'drawdown',
    title: '您能承受的最大回撤是多少？',
    subtitle: '投资过程中最大亏损幅度的容忍度',
    options: [
      { label: '不超过 3%', value: 3 },
      { label: '不超过 8%', value: 8 },
      { label: '不超过 15%', value: 15 },
      { label: '不超过 25%', value: 25 },
      { label: '30% 以上也可以', value: 35 },
    ],
  },
  {
    id: 'fee',
    title: '您对基金费率敏感吗？',
    subtitle: '管理费、托管费、申购费等',
    options: [
      { label: '不敏感 - 只看收益', value: 1 },
      { label: '不太敏感', value: 2 },
      { label: '一般 - 会关注但不作为主要依据', value: 3 },
      { label: '比较敏感 - 费率低优先', value: 4 },
      { label: '非常敏感 - 只选低费率', value: 5 },
    ],
  },
];

export default function Questionnaire({ onComplete }: QuestionnaireProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string | string[]>>({});

  const current = questions[step];
  const isLast = step === questions.length - 1;

  const handleSelect = (value: number | string) => {
    if (current.multiSelect) {
      const currentVals = (answers[current.id] as string[]) || [];
      const strVal = value as string;
      const newVals = currentVals.includes(strVal)
        ? currentVals.filter(v => v !== strVal)
        : [...currentVals, strVal];
      setAnswers(prev => ({ ...prev, [current.id]: newVals }));
    } else {
      setAnswers(prev => ({ ...prev, [current.id]: value }));
    }
  };

  const handleNext = () => {
    if (isLast) {
      const profile: UserProfile = {
        riskTolerance: (answers.risk as number) || 3,
        investmentHorizon: (answers.horizon as number) || 3,
        preferredTypes: (answers.types as FundType[]) || ['混合型'],
        maxDrawdownTolerance: (answers.drawdown as number) || 15,
        feePreference: (answers.fee as number) || 3,
      };
      onComplete(profile);
    } else {
      setStep(step + 1);
    }
  };

  const canProceed = current.multiSelect
    ? ((answers[current.id] as string[]) || []).length > 0
    : answers[current.id] !== undefined;

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      {/* Progress */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {questions.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 4, borderRadius: 2,
            background: i <= step ? 'linear-gradient(90deg, #667eea, #764ba2)' : '#e8e8e8',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      <div style={{ marginBottom: 8, fontSize: 13, color: '#999' }}>
        问题 {step + 1} / {questions.length}
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#1a1a2e' }}>
        {current.title}
      </h2>
      <p style={{ fontSize: 14, color: '#888', marginBottom: 28 }}>{current.subtitle}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {current.options.map((opt) => {
          const isSelected = current.multiSelect
            ? ((answers[current.id] as string[]) || []).includes(opt.value as string)
            : answers[current.id] === opt.value;

          return (
            <button
              key={opt.value as string}
              onClick={() => handleSelect(opt.value)}
              style={{
                padding: '14px 20px',
                borderRadius: 10,
                border: isSelected ? '2px solid #667eea' : '2px solid #e8e8e8',
                background: isSelected ? '#f0f3ff' : '#fff',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: 15,
                color: isSelected ? '#667eea' : '#333',
                fontWeight: isSelected ? 600 : 400,
                transition: 'all 0.2s',
              }}
            >
              {isSelected ? '✓ ' : ''}{opt.label}
            </button>
          );
        })}
      </div>

      <button
        onClick={handleNext}
        disabled={!canProceed}
        style={{
          marginTop: 32,
          width: '100%',
          padding: '14px',
          borderRadius: 10,
          border: 'none',
          background: canProceed
            ? 'linear-gradient(135deg, #667eea, #764ba2)'
            : '#e8e8e8',
          color: canProceed ? '#fff' : '#999',
          fontSize: 16,
          fontWeight: 600,
          cursor: canProceed ? 'pointer' : 'not-allowed',
          transition: 'all 0.2s',
        }}
      >
        {isLast ? '查看推荐结果' : '下一题'}
      </button>
    </div>
  );
}
