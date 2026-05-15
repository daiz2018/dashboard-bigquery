import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";
 
ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend
);
 
const COLORS = ["#6366f1", "#22d3ee", "#f59e0b", "#10b981", "#ef4444", "#a855f7"];
 
const darkTooltip = {
  plugins: {
    legend: { labels: { color: "#e2e8f0" } },
    tooltip: { backgroundColor: "#1e293b", titleColor: "#f1f5f9", bodyColor: "#94a3b8" }
  },
  scales: {
    x: { ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } },
    y: { ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } }
  }
};
 
const darkTooltipNoScales = {
  plugins: {
    legend: { labels: { color: "#e2e8f0" } },
    tooltip: { backgroundColor: "#1e293b", titleColor: "#f1f5f9", bodyColor: "#94a3b8" }
  }
};
 
function App() {
  const [ciudad, setCiudad] = useState([]);
  const [categoria, setCategoria] = useState([]);
  const [mes, setMes] = useState([]);
  const [pago, setPago] = useState([]);
  const [productos, setProductos] = useState([]);
 
  useEffect(() => {
    fetch("http://localhost:3000/api/ventas-por-ciudad")
      .then(r => r.json()).then(setCiudad);
    fetch("http://localhost:3000/api/ventas-por-categoria")
      .then(r => r.json()).then(setCategoria);
    fetch("http://localhost:3000/api/ventas-por-mes")
      .then(r => r.json()).then(setMes);
    fetch("http://localhost:3000/api/ventas-por-pago")
      .then(r => r.json()).then(setPago);
    fetch("http://localhost:3000/api/top-productos")
      .then(r => r.json()).then(setProductos);
  }, []);
 
  const ciudadData = {
    labels: ciudad.map(d => d.Ciudad),
    datasets: [{ label: "Total Ventas $", data: ciudad.map(d => d.total), backgroundColor: "#6366f1", borderRadius: 8 }]
  };
 
  const categoriaData = {
    labels: categoria.map(d => d.Categoria),
    datasets: [{ data: categoria.map(d => d.total), backgroundColor: COLORS }]
  };
 
  const mesData = {
    labels: mes.map(d => d.mes),
    datasets: [{ label: "Ventas $", data: mes.map(d => d.total), borderColor: "#22d3ee", backgroundColor: "rgba(34,211,238,0.15)", tension: 0.4, fill: true }]
  };
 
  const pagoData = {
    labels: pago.map(d => d.Metodo_Pago),
    datasets: [{ label: "Cantidad", data: pago.map(d => d.cantidad), backgroundColor: "#10b981", borderRadius: 8 }]
  };
 
  const productosData = {
    labels: productos.map(d => d.Producto),
    datasets: [
      { label: "Total Ventas $", data: productos.map(d => d.total), backgroundColor: "#f59e0b", borderRadius: 8 },
      { label: "Unidades", data: productos.map(d => d.unidades), backgroundColor: "#a855f7", borderRadius: 8 }
    ]
  };
 
  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", padding: "32px", fontFamily: "sans-serif", color: "#f1f5f9" }}>
      <h1 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "8px", color: "#6366f1" }}>
        📊 Dashboard de Ventas
      </h1>
      <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: "40px" }}>
        BigQuery — Proyecto Astral Pipe
      </p>
 
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
 
        <div style={card}>
          <h2 style={titulo}>🏙️ Ventas por Ciudad</h2>
          <Bar data={ciudadData} options={darkTooltip} />
        </div>
 
        <div style={card}>
          <h2 style={titulo}>📦 Ventas por Categoría</h2>
          <Pie data={categoriaData} options={darkTooltipNoScales} />
        </div>
 
        <div style={card}>
          <h2 style={titulo}>📅 Ventas por Mes</h2>
          <Line data={mesData} options={darkTooltip} />
        </div>
 
        <div style={card}>
          <h2 style={titulo}>💳 Métodos de Pago</h2>
          <Bar data={pagoData} options={darkTooltip} />
        </div>
 
        <div style={{ ...card, gridColumn: "1 / -1" }}>
          <h2 style={titulo}>🏆 Top Productos</h2>
          <Bar data={productosData} options={darkTooltip} />
        </div>
 
      </div>
    </div>
  );
}
 
const card = {
  background: "#1e293b",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 4px 24px rgba(0,0,0,0.3)"
};
 
const titulo = {
  fontSize: "1rem",
  fontWeight: "600",
  marginBottom: "16px",
  color: "#e2e8f0"
};
 
export default App;