import { useState, useEffect } from 'react';

export interface MLResults {
  intentions: string[];
  class_names: string[];
  num_samples: number;
  sequence_length: number;
  num_features: number;
  feature_names: string[];
  models: {
    [key: string]: {
      accuracy: number;
      history: {
        train_loss: number[];
        val_loss: number[];
        train_acc: number[];
        val_acc: number[];
      };
      classification_report: Record<string, any>;
      confusion_matrix: number[][];
      predictions_sample: number[];
      actuals_sample: number[];
    };
  };
  simulation: {
    timestep: number;
    speed: number;
    acceleration: number;
    steering_angle: number;
    yaw_rate: number;
    lane_position: number;
    actual_intention: string;
    predicted_intention: string;
    correct: boolean;
  }[];
  dataset_stats: {
    samples_per_class: number;
    total_samples: number;
    train_size: number;
    val_size: number;
    test_size: number;
  };
}

export function useMLResults() {
  const [data, setData] = useState<MLResults | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/ml-results/results.json')
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { data, loading };
}
