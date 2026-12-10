import type { MLResults } from '@/hooks/useMLResults';

interface ClassReportProps {
  data: MLResults;
  model: 'LSTM' | 'GRU';
}

const MetricCell = ({ value, highlight }: { value: number | undefined; highlight?: boolean }) => {
  if (value === undefined) return <td className="p-2.5 text-right">—</td>;
  const pct = value * 100;
  return (
    <td className={`p-2.5 text-right font-mono text-xs ${highlight ? 'text-primary font-semibold' : ''}`}>
      {value.toFixed(3)}
    </td>
  );
};

const ClassificationReport = ({ data, model }: ClassReportProps) => {
  const report = data.models[model].classification_report;
  const labels = data.class_names;

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-5 pb-3">
        <h3 className="section-title">{model} — Classification Report</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Per-class precision, recall, and F1-score</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Class</th>
              <th className="text-right p-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Prec.</th>
              <th className="text-right p-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Recall</th>
              <th className="text-right p-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">F1</th>
              <th className="text-right p-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Support</th>
            </tr>
          </thead>
          <tbody>
            {labels.map((label) => {
              const r = report[label];
              if (!r) return null;
              return (
                <tr key={label} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                  <td className="p-2.5 font-mono text-xs">{label}</td>
                  <MetricCell value={r.precision} />
                  <MetricCell value={r.recall} />
                  <MetricCell value={r['f1-score']} highlight />
                  <td className="p-2.5 text-right font-mono text-xs text-muted-foreground">{r.support}</td>
                </tr>
              );
            })}
            <tr className="bg-muted/20 font-semibold">
              <td className="p-2.5 text-xs">Weighted Avg</td>
              <MetricCell value={report['weighted avg']?.precision} />
              <MetricCell value={report['weighted avg']?.recall} />
              <td className="p-2.5 text-right font-mono text-xs text-accent font-semibold">
                {report['weighted avg']?.['f1-score']?.toFixed(3)}
              </td>
              <td className="p-2.5 text-right font-mono text-xs text-muted-foreground">
                {report['weighted avg']?.support}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClassificationReport;
