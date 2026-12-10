import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { MLResults } from '@/hooks/useMLResults';

interface SimulatorProps {
  data: MLResults;
}

const INTENTION_COLORS: Record<string, string> = {
  'Lane Keep': 'bg-primary/10 text-primary border-primary/20',
  'Lane Change Left': 'bg-chart-info/10 text-chart-info border-chart-info/20',
  'Lane Change Right': 'bg-chart-warn/10 text-chart-warn border-chart-warn/20',
  'Turn Left': 'bg-accent/10 text-accent border-accent/20',
  'Turn Right': 'bg-chart-gru/10 text-chart-gru border-chart-gru/20',
  'Braking': 'bg-destructive/10 text-destructive border-destructive/20',
  'Acceleration': 'bg-primary/10 text-primary border-primary/20',
};

const INTENTION_EMOJI: Record<string, string> = {
  'Lane Keep': '⬆️',
  'Lane Change Left': '⬅️',
  'Lane Change Right': '➡️',
  'Turn Left': '↩️',
  'Turn Right': '↪️',
  'Braking': '🛑',
  'Acceleration': '🚀',
};

const RealTimeSimulator = ({ data }: SimulatorProps) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const sim = data.simulation;

  const reset = useCallback(() => {
    setCurrentIdx(0);
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => {
        if (prev >= sim.length - 1) { setPlaying(false); return prev; }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [playing, sim.length]);

  const current = sim[currentIdx];
  const history = sim.slice(0, currentIdx + 1);
  const correctCount = history.filter((s) => s.correct).length;
  const accuracy = history.length > 0 ? (correctCount / history.length * 100).toFixed(1) : '0.0';
  const progress = (currentIdx / (sim.length - 1)) * 100;

  const sensors = [
    { label: 'Speed', value: `${current.speed.toFixed(1)} km/h`, icon: '🏎️' },
    { label: 'Acceleration', value: `${current.acceleration.toFixed(2)} m/s²`, icon: '📈' },
    { label: 'Steering', value: `${current.steering_angle.toFixed(1)}°`, icon: '🎯' },
    { label: 'Yaw Rate', value: `${current.yaw_rate.toFixed(2)}°/s`, icon: '🔄' },
  ];

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="section-title">Prediction Playback</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Watch the model classify driving intentions in real time</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPlaying(!playing)}
              className="gap-1.5"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pause' : 'Play'}
            </Button>
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className="flex-1 metric-bar">
            <div className="metric-bar-fill bg-primary" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs font-mono text-muted-foreground w-16 text-right">
            {currentIdx + 1}/{sim.length}
          </span>
        </div>
      </div>

      {/* Prediction cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Actual */}
        <div className="glass-card p-5 text-center">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Actual</p>
          <div className="text-3xl mb-2">{INTENTION_EMOJI[current.actual_intention]}</div>
          <span className={`inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold border ${INTENTION_COLORS[current.actual_intention]}`}>
            {current.actual_intention}
          </span>
        </div>

        {/* Predicted */}
        <div className="glass-card p-5 text-center">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Predicted</p>
          <div className="text-3xl mb-2">{INTENTION_EMOJI[current.predicted_intention]}</div>
          <span className={`inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold border ${INTENTION_COLORS[current.predicted_intention]}`}>
            {current.predicted_intention}
          </span>
          <div className="mt-3">
            {current.correct ? (
              <span className="badge-success">
                <CheckCircle2 className="w-3 h-3" />
                Correct
              </span>
            ) : (
              <span className="badge-error">
                <XCircle className="w-3 h-3" />
                Incorrect
              </span>
            )}
          </div>
        </div>

        {/* Sensors */}
        <div className="glass-card p-5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Sensor Readings</p>
          <div className="space-y-2.5">
            {sensors.map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <span className="text-xs">{s.icon}</span>
                  {s.label}
                </span>
                <span className="text-xs font-mono font-medium">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Running accuracy */}
      <div className="glass-card p-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Running Accuracy</p>
          <p className="text-2xl font-bold font-display text-accent mt-1">{accuracy}%</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">
            <span className="font-mono font-medium text-foreground">{correctCount}</span> / {history.length} correct
          </p>
        </div>
      </div>
    </div>
  );
};

export default RealTimeSimulator;
