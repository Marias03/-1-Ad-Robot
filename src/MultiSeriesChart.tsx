import { useMemo } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import type { SeriesInput } from "./types";
import { buildOptions } from "./chartConfig";

interface Props {
  series: SeriesInput[];
  height?: number;
}

export default function MultiSeriesChart({ series, height = 390 }: Props) {
  const options = useMemo<Highcharts.Options>(() => {
    const baseOptions = buildOptions(series);

    return {
      ...baseOptions,
      chart: {
        ...baseOptions.chart,
        height,
      },
    };
  }, [series, height]);

  return (
    <HighchartsReact
      highcharts={Highcharts}
      options={options}
      containerProps={{
        style: {
          width: "100%",
          height: `${height}px`,
        },
      }}
    />
  );
}
