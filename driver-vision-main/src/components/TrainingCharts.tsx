import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import type { MLResults } from '@/hooks/useMLResults';

interface TrainingChartsProps {
  data: MLResults;
}

const chartColors = {
  train: 'hsl(199, 89%, 48%)',
  val: 'hsl(160, 84%, 39%)',
  grid: 'hsl(222, 14%, 12%)',
  axis: 'hsl(215, 12%, 40%)',
};

const tooltipStyle = {
  backgroundColor: 'hsl(222, 20%, 7%)',
  border: '1px solid hsl(222, 14%, 14%)',
  borderRadius: '8px',
  fontSize: 12,
  padding: '8px 12px',
};

const TrainingCharts = ({ data }: TrainingChartsProps) => {
  const models = ['LSTM', 'GRU'] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {models.map((name) => {
        const h = data.models[name].history;
        const chartData = h.train_loss.map((_, i) => ({
          epoch: i + 1,
          trainLoss: +h.train_loss[i].toFixed(4),
          valLoss: +h.val_loss[i].toFixed(4),
          trainAcc: +(h.train_acc[i] * 100).toFixed(1),
          valAcc: +(h.val_acc[i] * 100).toFixed(1),
        }));

        return (
          <div key={name} className="glass-card overflow-hidden">
            {/* Header */}
            <div className="p-5 pb-0 flex items-center justify-between">
              <div>
                <h3 className="section-title">{name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Training & validation curves</p>
              </div>
              <div className="badge-info">
                {(data.models[name].accuracy * 100).toFixed(1)}%
              </div>
            </div>

            {/* Loss Chart */}
            <div className="px-5 pt-4">
              <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Loss</p>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id={`trainGrad-${name}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={chartColors.train} stopOpacity={0.15} />
                        <stop offset="100%" stopColor={chartColors.train} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                    <XAxis dataKey="epoch" stroke={chartColors.axis} fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke={chartColors.axis} fontSize={10} tickLine={false} axisLine={false} width={35} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area type="monotone" dataKey="trainLoss" stroke={chartColors.train} strokeWidth={2} fill={`url(#trainGrad-${name})`} name="Train" />
                    <Line type="monotone" dataKey="valLoss" stroke={chartColors.val} strokeWidth={2} dot={false} name="Val" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Accuracy Chart */}
            <div className="px-5 pt-3 pb-5">
              <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Accuracy (%)</p>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id={`accGrad-${name}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={chartColors.val} stopOpacity={0.15} />
                        <stop offset="100%" stopColor={chartColors.val} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                    <XAxis dataKey="epoch" stroke={chartColors.axis} fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke={chartColors.axis} fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} width={35} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line type="monotone" dataKey="trainAcc" stroke={chartColors.train} strokeWidth={2} dot={false} name="Train" />
                    <Area type="monotone" dataKey="valAcc" stroke={chartColors.val} strokeWidth={2} fill={`url(#accGrad-${name})`} name="Val" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Legend */}
            <div className="px-5 pb-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 rounded-full" style={{ backgroundColor: chartColors.train }} />
                Train
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 rounded-full" style={{ backgroundColor: chartColors.val }} />
                Validation
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TrainingCharts;
