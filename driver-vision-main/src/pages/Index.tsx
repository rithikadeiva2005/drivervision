import { useState } from 'react';
import { useMLResults } from '@/hooks/useMLResults';
import StatsGrid from '@/components/StatsGrid';
import TrainingCharts from '@/components/TrainingCharts';
import ConfusionMatrix from '@/components/ConfusionMatrix';
import ClassificationReport from '@/components/ClassificationReport';
import RealTimeSimulator from '@/components/RealTimeSimulator';
import AutonomousExplainer from '@/components/AutonomousExplainer';
import { Brain, BarChart3, PlayCircle, BookOpen, Layers } from 'lucide-react';

const tabs = [
  { id: 'overview', label: 'Overview', icon: BarChart3, desc: 'Key metrics & training' },
  { id: 'models', label: 'Model Analysis', icon: Layers, desc: 'Confusion matrices & reports' },
  { id: 'simulator', label: 'Simulator', icon: PlayCircle, desc: 'Real-time prediction demo' },
  { id: 'learn', label: 'How It Works', icon: BookOpen, desc: 'Beginner-friendly guide' },
] as const;

type TabId = typeof tabs[number]['id'];

const Index = () => {
  const { data, loading } = useMLResults();
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Loading ML results…</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="glass-card p-8 text-center max-w-md">
          <div className="w-12 h-12 rounded-xl bg-destructive/15 flex items-center justify-center mx-auto mb-4">
            <Brain className="w-6 h-6 text-destructive" />
          </div>
          <h2 className="text-lg font-semibold mb-2">Pipeline Not Run</h2>
          <p className="text-muted-foreground text-sm">Failed to load results. Ensure the ML pipeline has been executed first.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-sm font-semibold tracking-tight">
                Driver Intention Prediction
              </h1>
              <span className="hidden sm:inline text-xs text-muted-foreground">
                LSTM · GRU · Temporal ML
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge-success">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {data.num_samples.toLocaleString()} samples
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-6">
        {/* Navigation tabs */}
        <nav className="flex gap-1 mb-6 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`nav-tab whitespace-nowrap ${
                activeTab === tab.id ? 'nav-tab-active' : 'nav-tab-inactive'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Page title for active section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-tight">
            {tabs.find(t => t.id === activeTab)?.label}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tabs.find(t => t.id === activeTab)?.desc}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 animate-fade-in" key={activeTab}>
          {activeTab === 'overview' && (
            <>
              <StatsGrid data={data} />
              <TrainingCharts data={data} />

              {/* Dataset Split */}
              <div className="glass-card p-6">
                <h3 className="section-title mb-4">Dataset Split</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Training', value: data.dataset_stats.train_size, pct: data.dataset_stats.train_size / (data.dataset_stats.train_size + data.dataset_stats.val_size + data.dataset_stats.test_size) * 100, color: 'bg-primary' },
                    { label: 'Validation', value: data.dataset_stats.val_size, pct: data.dataset_stats.val_size / (data.dataset_stats.train_size + data.dataset_stats.val_size + data.dataset_stats.test_size) * 100, color: 'bg-accent' },
                    { label: 'Test', value: data.dataset_stats.test_size, pct: data.dataset_stats.test_size / (data.dataset_stats.train_size + data.dataset_stats.val_size + data.dataset_stats.test_size) * 100, color: 'bg-chart-warn' },
                  ].map((s) => (
                    <div key={s.label} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{s.label}</span>
                        <span className="text-sm font-mono font-medium">{s.value.toLocaleString()}</span>
                      </div>
                      <div className="metric-bar">
                        <div className={`metric-bar-fill ${s.color}`} style={{ width: `${s.pct}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{s.pct.toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'models' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ConfusionMatrix data={data} model="LSTM" />
                <ConfusionMatrix data={data} model="GRU" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ClassificationReport data={data} model="LSTM" />
                <ClassificationReport data={data} model="GRU" />
              </div>
            </>
          )}

          {activeTab === 'simulator' && <RealTimeSimulator data={data} />}

          {activeTab === 'learn' && <AutonomousExplainer />}
        </div>
      </div>
    </div>
  );
};

export default Index;
