<script setup lang="ts">
import { reactive, watchEffect } from 'vue';

export interface ChartItem {
  name: string;
  value: number;
}

const props = defineProps<{
  title?: string;
  items?: ChartItem[];
  percentage?: boolean;
}>();

const option = reactive<any>({
  backgroundColor: 'transparent',
  tooltip: { trigger: 'axis', formatter: (params: any) => {
    if (!params || !params.length) return '';
    const item = params[0];
    const value = props.percentage ? `${item.value}%` : item.value;
    return `${item.name}<br/>${item.marker}${item.seriesName}: ${value}`;
  } },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: {
    type: 'category',
    data: [],
    boundaryGap: false,
    axisLabel: { color: '#9aa4b2' },
    axisLine: { lineStyle: { color: '#1f2d3d' } }
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#9aa4b2', formatter: (val: number) => props.percentage ? `${val}%` : val },
    splitLine: { lineStyle: { color: '#1f2d3d' } }
  },
  series: [
    {
      type: 'line',
      name: '值',
      data: [],
      smooth: true,
      showSymbol: false,
      lineStyle: {
        width: 3,
        color: {
          type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
          colorStops: [
            { offset: 0, color: '#34d399' },
            { offset: 1, color: '#10b981' }
          ]
        }
      },
      areaStyle: {
        opacity: 0.3,
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#34d399' },
            { offset: 1, color: 'transparent' }
          ]
        }
      }
    }
  ]
});

watchEffect(() => {
  const names = (props.items ?? []).map(i => i.name);
  const values = (props.items ?? []).map(i => i.value);
  option.xAxis.data = names;
  option.series[0].data = values;
});
</script>

<template>
  <div class="panel" style="height: 100%">
    <div class="panel-title">
      <dv-decoration-8 style="width: 200px; height: 18px" />
      <span>{{ props.title || '趋势图' }}</span>
    </div>
    <div class="panel-body">
      <v-chart :option="option" autoresize style="width: 100%; height: 100%" />
    </div>
  </div>
</template>

<style scoped>
</style>
