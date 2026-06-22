import Highcharts from "highcharts";
import type { SeriesInput } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;
const EDGE_PADDING_DAYS = 0.13;

function toMs(date: string | number): number {
  return typeof date === "number" ? date : new Date(date).getTime();
}

function areaFill(color: string): Highcharts.GradientColorObject {
  return {
    linearGradient: {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: 1,
    },
    stops: [
      [0, Highcharts.color(color).setOpacity(0.76).get("rgba") as string],
      [1, Highcharts.color(color).setOpacity(0.48).get("rgba") as string],
    ],
  };
}

function setGreenLineWidth(chart: Highcharts.Chart, pointIndex?: number): void {
  const greenSeries = chart.series.find(
    (chartSeries) => chartSeries.name === "ROI confirmed",
  );

  if (!greenSeries?.graph) {
    return;
  }

  let width = 5;

  if (pointIndex === 0 || pointIndex === 1 || pointIndex === 4) {
    width = 2.4;
  }

  if (pointIndex === 2 || pointIndex === 3) {
    width = 6.5;
  }

  greenSeries.graph.attr({
    "stroke-width": width,
  });
}

export function buildOptions(series: SeriesInput[]): Highcharts.Options {
  const timestamps = series.flatMap((item) =>
    item.data.map((point) => toMs(point.date)),
  );

  const edgePadding = EDGE_PADDING_DAYS * DAY_MS;

  const minimumDate =
    timestamps.length > 0 ? Math.min(...timestamps) - edgePadding : undefined;

  const maximumDate =
    timestamps.length > 0 ? Math.max(...timestamps) + edgePadding : undefined;

  const metadata = Object.fromEntries(
    series.map((item) => [
      item.name,
      {
        color: item.color,
        decimals: item.decimals ?? 2,
      },
    ]),
  ) as Record<
    string,
    {
      color: string;
      decimals: number;
    }
  >;

  const yAxes: Highcharts.YAxisOptions[] = series.map((item) => {
    const values = item.data.map((point) => point.value);
    const maximum = Math.max(...values);

    const axis: Highcharts.YAxisOptions = {
      title: {
        text: undefined,
      },
      min: 0,
      max: maximum * 1.12,
      startOnTick: false,
      endOnTick: false,
      opposite: false,
      visible: false,
      gridLineWidth: 0,
      lineWidth: 0,
      tickWidth: 0,
      labels: {
        enabled: false,
      },
    };

    if (item.type === "bar") {
      axis.min = 0;
      axis.max = maximum * 60;
    }

    return axis;
  });

  const chartSeries: Highcharts.SeriesOptionsType[] = series.map(
    (item, index) => {
      const common = {
        name: item.name,
        yAxis: index,
        data: item.data.map((point) => [toMs(point.date), point.value]),
        animation: false,
        enableMouseTracking: true,
        stickyTracking: true,
        cursor: "pointer",
      };

      if (item.type === "area") {
        return {
          ...common,
          type: "area",
          color: item.color,
          lineColor: "#ffe870",
          lineWidth: 1,
          fillColor: areaFill(item.color),
          threshold: 0,
          marker: {
            enabled: false,
            radius: 3,
            lineWidth: 2,
            lineColor: "#ffffff",
            fillColor: item.color,
            states: {
              hover: {
                enabled: true,
                radius: 3,
                lineWidth: 2,
                lineColor: "#ffffff",
                fillColor: item.color,
              },
            },
          },
          states: {
            inactive: {
              opacity: 1,
            },
            hover: {
              enabled: true,
              lineWidthPlus: 0,
              halo: {
                size: 15,
                opacity: 0.25,
              },
            },
          },
          zIndex: 1,
        } as Highcharts.SeriesAreaOptions;
      }

      if (item.type === "bar") {
        return {
          ...common,
          type: "column",
          color: item.color,
          borderColor: item.color,
          borderWidth: 0,
          borderRadius: 3,
          pointWidth: 26,
          pointPlacement: 0,
          threshold: 0,
          groupPadding: 0,
          pointPadding: 0,
          minPointLength: 4,
          states: {
            inactive: {
              opacity: 1,
            },
            hover: {
              enabled: true,
              brightness: 0,
              halo: {
                size: 0,
                opacity: 0,
              },
            },
          },
          zIndex: 3,
        } as Highcharts.SeriesColumnOptions;
      }

      if (item.type === "spline") {
        return {
          ...common,
          type: "spline",
          color: item.color,
          lineWidth: 5,
          marker: {
            enabled: false,
            radius: 3,
            lineWidth: 2,
            lineColor: "#ffffff",
            fillColor: item.color,
            states: {
              hover: {
                enabled: true,
                radius: 3,
                lineWidth: 2,
                lineColor: "#ffffff",
                fillColor: item.color,
              },
            },
          },
          states: {
            inactive: {
              opacity: 1,
            },
            hover: {
              enabled: true,
              lineWidthPlus: 0,
              halo: {
                size: 15,
                opacity: 0.25,
              },
            },
          },
          zIndex: 4,
        } as Highcharts.SeriesSplineOptions;
      }

      return {
        ...common,
        type: "line",
        color: item.color,
        lineWidth: 2,
        marker: {
          enabled: true,
          symbol: "square",
          radius: 6,
          lineWidth: 0,
          lineColor: "#ffffff",
          fillColor: item.color,
          states: {
            hover: {
              enabled: true,
              radius: 5,
              lineWidth: 2,
              lineColor: "#ffffff",
              fillColor: item.color,
            },
          },
        },
        states: {
          inactive: {
            opacity: 1,
          },
          hover: {
            enabled: true,
            lineWidthPlus: 0,
            halo: {
              size: 15,
              opacity: 0.25,
            },
          },
        },
        zIndex: 6,
      } as Highcharts.SeriesLineOptions;
    },
  );

  return {
    chart: {
      backgroundColor: "transparent",
      plotBackgroundColor: "#f8dddd",
      plotBorderColor: "#bcc3c3",
      plotBorderWidth: 2,
      marginTop: 0,
      marginRight: 0,
      marginBottom: 0,
      marginLeft: 0,
      spacing: [0, 0, 0, 0],
      style: {
        fontFamily: "Arial, Helvetica, sans-serif",
      },
      animation: false,
    },

    title: {
      text: undefined,
    },

    credits: {
      enabled: false,
    },

    legend: {
      enabled: false,
    },

    xAxis: {
      type: "datetime",
      min: minimumDate,
      max: maximumDate,
      minPadding: 0,
      maxPadding: 0,
      tickLength: 0,
      lineWidth: 0,
      gridLineWidth: 0,
      startOnTick: false,
      endOnTick: false,
      labels: {
        enabled: false,
      },
      crosshair: false,
    },

    yAxis: yAxes,

    plotOptions: {
      series: {
        animation: false,
        clip: true,
        allowPointSelect: false,
        cursor: "pointer",
        point: {
          events: {
            mouseOver: function (this: Highcharts.Point) {
              setGreenLineWidth(this.series.chart, this.index);
            },
            mouseOut: function (this: Highcharts.Point) {
              setGreenLineWidth(this.series.chart);
            },
          },
        },
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },

      column: {
        grouping: false,
      },

      area: {
        fillOpacity: 1,
        threshold: 0,
      },
    },

    tooltip: {
      shared: true,
      useHTML: true,
      followPointer: false,
      outside: false,
      stickOnContact: false,
      backgroundColor: "#ffffff",
      borderColor: "#c9c9c9",
      borderWidth: 1,
      borderRadius: 4,
      padding: 0,
      shadow: {
        color: "rgba(0, 0, 0, 0.35)",
        offsetX: 3,
        offsetY: 5,
        opacity: 0.3,
        width: 8,
      },
      style: {
        color: "#333333",
        fontSize: "16px",
        pointerEvents: "none",
      },

      positioner: function (labelWidth, labelHeight, point) {
        const chart = this.chart;
        const cursorX = chart.plotLeft + point.plotX;
        const cursorY = chart.plotTop + point.plotY;
        const middleX = chart.plotLeft + chart.plotWidth / 2;
        const gap = 26;

        let x = cursorX < middleX ? cursorX + gap : cursorX - labelWidth - gap;

        let y = cursorY - labelHeight / 2;

        x = Math.max(
          chart.plotLeft + 8,
          Math.min(x, chart.chartWidth - labelWidth - 8),
        );

        y = Math.max(
          chart.plotTop + 8,
          Math.min(y, chart.plotTop + chart.plotHeight - labelHeight - 8),
        );

        return { x, y };
      },

      formatter: function (
        this: Highcharts.TooltipFormatterContextObject,
      ): string {
        const date = Highcharts.dateFormat("%d.%m.%Y", this.x as number);

        const rows = (this.points ?? [])
          .map((point) => {
            const item = metadata[point.series.name];
            const value = Number(point.y).toFixed(item.decimals);

            return `
              <div class="custom-tooltip__row">
                <span
                  class="custom-tooltip__dot"
                  style="background:${item.color}"
                ></span>
                <span class="custom-tooltip__label">
                  ${point.series.name}:
                  <strong>${value}</strong>
                </span>
              </div>
            `;
          })
          .join("");

        return `
          <div class="custom-tooltip">
            <div class="custom-tooltip__date">${date}</div>
            ${rows}
          </div>
        `;
      },
    },

    series: chartSeries,
  };
}
