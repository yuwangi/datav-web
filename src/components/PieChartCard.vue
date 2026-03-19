<script setup lang="ts">
import { reactive, watchEffect, ref, onMounted, onUnmounted } from 'vue';
import type { EChartsOption } from 'echarts';

export interface ChartItem {
  name: string;
  value: number;
}

const props = defineProps<{
  title?: string;
  items?: ChartItem[];
}>();

const chartRef = ref<any>(null);

const option = reactive<EChartsOption>({
  backgroundColor: 'transparent',
  tooltip: { trigger: 'item' },
  legend: {
    orient: 'vertical',
    right: 10,
    top: 'center',
    textStyle: { color: '#9aa4b2' }
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 5,
        borderColor: '#0f172a',
        borderWidth: 2
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 16,
          fontWeight: 'bold',
          color: '#fff'
        }
      },
      labelLine: {
        show: false
      },
      data: []
    }
  ]
});

watchEffect(() => {
  option.series[0].data = props.items ?? [];
});

const handleResize = () => {
  chartRef.value?.chart?.resize();
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<template>
  <div class="panel" style="height: 100%">
    <div class="panel-title">
      <dv-decoration-8 style="width: 200px; height: 18px" />
      <span>{{ props.title || '分布图' }}</span>
    </div>
    <div class="panel-body">
      <v-chart ref="chartRef" :option="option" autoresize style="width: 100%; height: 100%" />
    </div>
  </div>
</template>

<style scoped>
</style>
