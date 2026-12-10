import { Brain, Activity, Gauge, Target, TrendingUp, TrendingDown } from 'lucide-react';
import type { MLResults } from '@/hooks/useMLResults';

interface StatsGridProps {
  data: MLResults;
}

const StatsGrid = ({ data }: StatsGridProps) => {
  const lstmAcc = data.models.LSTM.accuracy;
  const gruAcc = data.models.GRU.accuracy;
  const bestModel = lstmAcc >= gruAcc ? 'LSTM' : 'GRU';
  const bestAcc = Math.max(lstmAcc, gruAcc);
  const diff = Math.abs(lstmAcc - gruAcc) * 100;

  const stats = [
    {
      label: 'Best Model',
      value: bestModel,
      sub: `${(bestAcc * 100).toFixed(1)}% accuracy`,
      icon: Brain,
      color: 'text-primary',
      highlight: true,
    },
    {
      label: 'Total Samples',
      value: data.dataset_stats.total_samples.toLocaleString(),
      sub: `${data.dataset_stats.samples_per_class} per class`,
      icon: Activity,
      color: 'text-accent',
      highlight: false,
    },
    {
      label: 'Input Shape',
      value: `${data.sequence_length}×${data.num_features}`,
      sub: `${data.sequence_length} timesteps · ${data.num_features} features`,
      icon: Gauge,
      color: 'text-chart-warn',
      highlight: false,
    },
    {
      label: 'Classes',
      value: data.intentions.length.toString(),
      sub: 'Driver intentions',
      icon: Target,
      color: 'text-chart-info',
      highlight: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`glass-card p-5 transition-all duration-200 hover:border-border/80 ${
            s.highlight ? 'glow-primary' : ''
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{s.label}</span>
            <div className={`w-8 h-8 rounded-lg bg-muted flex items-center justify-center`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
          </div>
          <div className={`stat-value ${s.color}`}>{s.value}</div>
          <div className="text-xs text-muted-foreground mt-1.5">{s.sub}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
