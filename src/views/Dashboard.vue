<script setup lang="ts">
import { ref } from 'vue';
import EChartCard, { type ChartItem } from '../components/EChartCard.vue';
import LineChartCard from '../components/LineChartCard.vue';
import PieChartCard from '../components/PieChartCard.vue';

const items = ref<ChartItem[]>([
  { name: 'A区', value: 120 },
  { name: 'B区', value: 200 },
  { name: 'C区', value: 150 },
  { name: 'D区', value: 80 },
  { name: 'E区', value: 70 },
  { name: 'F区', value: 110 }
]);
</script>

<template>

    <div class="container">
      <header class="header panel flex-center" style="padding-top: 12px;">
        <div class="logo">智慧大屏框架</div>
        <dv-decoration-5 style="width: 300px; height: 30px; margin-left: 16px;" />
        <div class="header-right">
          <dv-digital-flop :config="{ number: [2024], content: '{nt}', style: { fontSize: 18 } }" style="height: 22px" />
          <span class="env-label">演示环境</span>
        </div>
      </header>

      <aside class="left">
        <dv-border-box-8 :reverse="true" style="width:100%; height:100%;">
          <div style="height:100%; padding:8px; box-sizing:border-box;">
            <EChartCard title="左侧-指标统计" :items="items" />
          </div>
        </dv-border-box-8>
      </aside>

      <main class="main">
        <dv-border-box-1 style="width:100%; height:100%;">
            <div style="height:100%; padding:8px; box-sizing:border-box; display:grid; grid-template-rows: 1fr 1fr; gap: 8px;">
            <LineChartCard title="中心-趋势分析" :items="items" />
            <LineChartCard title="中心-增长率" :items="items" />
          </div>
        </dv-border-box-1>
      </main>

      <aside class="right">
        <dv-border-box-10 style="width:100%; height:100%;">
          <div style="height:100%; padding:8px; box-sizing:border-box;">
            <PieChartCard title="右侧-分布占比" :items="items" />
          </div>
        </dv-border-box-10>
      </aside>

      <footer class="footer panel flex-center" style="opacity:.7; font-size:12px;">
        © 2024 智慧大屏框架 | Vue3 + TypeScript + Vite + ECharts + DataV
      </footer>
    </div>

</template>

<style scoped>
.header {
  position: relative;
}

.header-right {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: 0.9;
}

.env-label {
  font-size: 14px;
  white-space: nowrap;
}
</style>
