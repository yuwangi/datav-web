<script setup lang="ts">
import { reactive, watchEffect } from 'vue';

export interface ChartItem {
  name: string;
  value: number;
}

const props = defineProps<{
  title?: string;
  items?: ChartItem[];
}>();

const option = reactive<any>({
  backgroundColor: 'transparent',
  tooltip: { trigger: 'axis' },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: { type: 'category', data: [], axisLabel: { color: '#9aa4b2' }, axisLine: { lineStyle: { color: '#1f2d3d' } } },
  yAxis: { type: 'value', axisLabel: { color: '#9aa4b2' }, splitLine: { lineStyle: { color: '#1f2d3d' } } },
  series: [
    {
      type: 'bar',
      data: [],
      barWidth: 16,
      itemStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#60a5fa' },
            { offset: 1, color: '#2563eb' }
          ]
        },
        borderRadius: [4, 4, 0, 0]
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
      <span>{{ props.title || '统计图' }}</span>
    </div>
    <div class="panel-body">
      <v-chart :option="option" autoresize style="width: 100%; height: 100%" />
    </div>
  </div>
</template>

<style scoped>
</style>
