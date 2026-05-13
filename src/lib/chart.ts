import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Colors,
  DoughnutController,
  Filler,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PieController,
  PointElement,
  PolarAreaController,
  RadarController,
  RadialLinearScale,
  Tooltip
} from "chart.js";

// Single point of Chart.js registration so charts work in any client component
// without each one repeating registrations.
Chart.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  PieController,
  DoughnutController,
  RadarController,
  PolarAreaController,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
  Colors
);

// UX4G-aligned palette
export const PALETTE = {
  primary: "#613AF5",
  primaryHover: "#774BFF",
  secondary: "#938BB6",
  success: "#3C9718",
  info: "#00AAFF",
  warning: "#B77224",
  danger: "#B7131A",
  series: [
    "#613AF5",
    "#00AAFF",
    "#3C9718",
    "#B77224",
    "#B7131A",
    "#9333EA",
    "#0EA5E9",
    "#F59E0B"
  ]
};

export const COMMON_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom" as const,
      labels: { color: "#5C5C6E", boxWidth: 10, font: { size: 11 } }
    },
    tooltip: {
      backgroundColor: "#212121",
      cornerRadius: 8,
      titleFont: { size: 12, weight: 600 as const },
      bodyFont: { size: 11 },
      padding: 10
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "#8A8AA0", font: { size: 11 } }
    },
    y: {
      grid: { color: "#F0F0F6" },
      ticks: { color: "#8A8AA0", font: { size: 11 } },
      beginAtZero: true
    }
  }
};
