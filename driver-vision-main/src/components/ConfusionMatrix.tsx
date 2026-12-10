import type { MLResults } from '@/hooks/useMLResults';

interface ConfusionMatrixProps {
  data: MLResults;
  model: 'LSTM' | 'GRU';
}

const ConfusionMatrix = ({ data, model }: ConfusionMatrixProps) => {
  const cm = data.models[model].confusion_matrix;
  const labels = data.class_names;
  const maxVal = Math.max(...cm.flat());

  const shortLabel = (l: string) =>
    l.replace('Lane Change ', 'LC ').replace('Lane Keep', 'LK').replace('Acceleration', 'Accel').replace('Braking', 'Brake');

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-5 pb-3">
        <h3 className="section-title">{model} — Confusion Matrix</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Predicted vs. actual class distribution</p>
      </div>
      <div className="px-5 pb-5 overflow-x-auto">
        <table className="w-full text-xs border-separate" style={{ borderSpacing: '2px' }}>
          <thead>
            <tr>
              <th className="p-1.5 text-muted-foreground text-left text-[10px] uppercase tracking-wider">Actual ↓</th>
              {labels.map((l) => (
                <th key={l} className="p-1.5 text-muted-foreground text-center text-[10px]" style={{ writingMode: 'vertical-rl', maxWidth: 22 }}>
                  {shortLabel(l)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cm.map((row, i) => (
              <tr key={i}>
                <td className="p-1.5 text-muted-foreground whitespace-nowrap text-[10px] font-medium">
                  {shortLabel(labels[i])}
                </td>
                {row.map((val, j) => {
                  const intensity = maxVal > 0 ? val / maxVal : 0;
                  const isDiag = i === j;
                  return (
                    <td
                      key={j}
                      className="p-1.5 text-center font-mono font-semibold rounded-md transition-colors"
                      style={{
                        backgroundColor: isDiag
                          ? `hsl(199 89% 48% / ${0.1 + intensity * 0.6})`
                          : val > 0
                          ? `hsl(0 72% 51% / ${0.05 + intensity * 0.35})`
                          : 'hsl(222 14% 10%)',
                        color: intensity > 0.4 ? 'hsl(210 20% 95%)' : 'hsl(215 12% 50%)',
                        minWidth: 32,
                      }}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ConfusionMatrix;
