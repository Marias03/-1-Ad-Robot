import type { SeriesInput } from "../types";

const dates = [
  "2026-06-10T12:00:00",
  "2026-06-11T12:00:00",
  "2026-06-12T12:00:00",
  "2026-06-13T12:00:00",
  "2026-06-14T12:00:00",
];

const points = (values: number[]) =>
  values.map((value, index) => ({
    date: dates[index],
    value,
  }));

export const sampleSeries: SeriesInput[] = [
  {
    name: "Cost",
    type: "area",
    color: "#ffec8a",
    format: "currency",
    decimals: 2,
    data: points([2.04, 25.85, 44.36, 55.65, 63.75]),
  },
  {
    name: "CPA",
    type: "bar",
    color: "#3674f4",
    format: "currency",
    decimals: 2,
    data: points([0.68, 0.86, 1.23, 0.79, 0.71]),
  },
  {
    name: "ROI confirmed",
    type: "spline",
    color: "#159514",
    format: "percent",
    decimals: 2,
    data: points([610.78, 180.5, 161.47, 56.33, 357.25]),
  },
  {
    name: "Conversions",
    type: "line",
    color: "#c000e8",
    format: "number",
    decimals: 0,
    data: points([3, 30, 36, 70, 90]),
  },
];
