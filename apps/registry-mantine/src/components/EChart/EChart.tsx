import * as echarts from 'echarts';
import type { ECharts, EChartsOption } from 'echarts';
import React, { useEffect, useRef } from 'react';

export interface EChartProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Apache ECharts configuration option */
  option: EChartsOption;
  /** Chart container height (defaults to 400px) */
  height?: number | string;
  /** Chart container width (defaults to 100%) */
  width?: number | string;
}

/**
 * Lightweight React wrapper around Apache ECharts with automatic container resizing.
 */
export const EChart: React.FC<EChartProps> = ({
  option,
  height = 400,
  width = '100%',
  style,
  ...rest
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<ECharts | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = echarts.init(container);
    chartRef.current = chart;

    const resizeObserver = new ResizeObserver(() => {
      chart.resize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(option, { notMerge: true });
  }, [option]);

  return (
    <div
      ref={containerRef}
      data-testid="echarts-chart"
      style={{ width, height, ...style }}
      {...rest}
    />
  );
};
