// Creates a Chart.js chart and keeps it in step with the data and language.
import { onBeforeUnmount, onMounted, watch } from 'vue';
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, Legend, LineController, LineElement, LinearScale, PointElement, Tooltip);
// Same font as the pages, so Khmer labels are clear.
Chart.defaults.font.family = "'Kantumruy Pro', system-ui, sans-serif";
Chart.defaults.font.size = 12;

function readColors() {
  const styles = getComputedStyle(document.querySelector('.sp-root') ?? document.documentElement);
  const read = (name) => styles.getPropertyValue(name.replace('--', '--sp-')).trim();
  return {
    text: read('--text-muted'),
    grid: read('--border'),
    chartIn: read('--chart-in'),
    chartOut: read('--chart-out'),
  };
}

export function axisOptions(colors, { grid = true } = {}) {
  return {
    ticks: { color: colors.text, maxRotation: 0, autoSkipPadding: 12 },
    grid: { color: colors.grid, display: grid },
    border: { color: colors.grid },
  };
}

/**
 * @param {import('vue').Ref<HTMLCanvasElement>} canvas
 * @param {(colors: object) => object} buildConfig  reactive values read here trigger an update
 */
export function useChart(canvas, buildConfig) {
  let chart = null;

  const config = () => {
    const result = buildConfig(readColors());
    result.options.responsive = true;
    result.options.maintainAspectRatio = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) result.options.animation = false;
    return result;
  };

  function redraw(mode) {
    if (!chart) return;
    const next = config();
    chart.data = next.data;
    chart.options = next.options;
    chart.update(mode);
  }

  // Watchers are registered during setup so Vue stops them with the component.
  watch(
    () => JSON.stringify(buildConfig(readColors()).data),
    () => redraw(),
  );

  onMounted(() => (chart = new Chart(canvas.value, config())));
  onBeforeUnmount(() => {
    chart?.destroy();
    chart = null;
  });
}
