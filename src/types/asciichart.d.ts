declare module 'asciichart' {
  interface PlotConfig {
    height?: number;
    colors?: any[];
    format?: (x: number) => string;
  }

  function plot(series: number[], config?: PlotConfig): string;

  const blue: any;
  const green: any;
  const red: any;
  const yellow: any;

  export default {
    plot,
    blue,
    green,
    red,
    yellow
  };
}
