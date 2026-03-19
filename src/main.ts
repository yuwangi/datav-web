import { createApp } from 'vue';
import App from './App.vue';
import './styles.css';
import './plugins/echarts';

import DataV from '@kjgl77/datav-vue3';
import VueECharts from 'vue-echarts';

const app = createApp(App);
app.use(DataV);
app.component('v-chart', VueECharts);
app.mount('#app');
