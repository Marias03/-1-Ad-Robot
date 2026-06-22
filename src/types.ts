export interface DataPoint {
  date: string | number;
  value: number;
}

export type SeriesType = 'area' | 'spline' | 'line' | 'bar';

export type ValueFormat = 'currency' | 'percent' | 'number';

export interface SeriesInput {
  name: string;
  type: SeriesType;
  color: string;
  format: ValueFormat;
  decimals?: number;
  data: DataPoint[];
}
