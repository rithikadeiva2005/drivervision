import { Car, Brain, Database, Cpu, Shield } from 'lucide-react';

const sections = [
  {
    icon: Car,
    title: 'What is Driver Intention Prediction?',
    content: 'It\'s like teaching a computer to read a driver\'s mind! By analyzing sensor data (speed, steering angle, etc.) over time, the model learns patterns that predict what the driver will do next — turn, brake, change lanes, or keep going straight.',
  },
  {
    icon: Brain,
    title: 'How Do the Models Work?',
    content: 'We use LSTM and GRU neural networks — special architectures designed for time-series data. They remember past sensor readings (like the last 3 seconds) and use that memory to predict the next action. Think of it as the model "watching" the driving pattern unfold.',
  },
  {
    icon: Database,
    title: 'The Data Pipeline',
    content: 'Raw sensor data → Feature engineering (computing changes in speed, steering rate) → Normalization → Sliding window sequences → Model input. Each sequence is 30 timesteps with 8 features, giving the model a rich temporal context.',
  },
  {
    icon: Cpu,
    title: 'Use in Autonomous Vehicles',
    content: 'In self-driving cars, this model helps the vehicle anticipate what nearby human drivers will do. If the model predicts a lane change, the AV can proactively adjust its trajectory. This makes autonomous driving safer and more natural.',
  },
  {
    icon: Shield,
    title: 'Real-World Considerations',
    content: 'Production systems would use real CAN bus data, camera feeds, and LiDAR. Models would need to handle edge cases, adverse weather, and diverse driving styles. Transfer learning and continuous retraining keep the model current.',
  },
];

const AutonomousExplainer = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {sections.map((s, i) => (
        <div
          key={s.title}
          className={`glass-card p-6 ${i === sections.length - 1 && sections.length % 2 !== 0 ? 'md:col-span-2' : ''}`}
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <s.icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-1.5">{s.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AutonomousExplainer;
