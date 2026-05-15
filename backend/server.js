const express = require("express");
const cors = require("cors");
const { BigQuery } = require("@google-cloud/bigquery");

const app = express();
app.use(cors());

const bigquery = new BigQuery({
  keyFilename: "astral-pipe-479213-r5-a8691614c0a6.json",
  projectId: "astral-pipe-479213-r5",
});

// Todas las ventas
app.get("/api/ventas", async (req, res) => {
  try {
    const query = `SELECT * FROM \`astral-pipe-479213-r5.dataset.ventas\` LIMIT 100`;
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error consultando BigQuery");
  }
});

// Ventas por ciudad
app.get("/api/ventas-por-ciudad", async (req, res) => {
  try {
    const query = `
      SELECT Ciudad, SUM(Total_Venta) as total
      FROM \`astral-pipe-479213-r5.dataset.ventas\`
      GROUP BY Ciudad
      ORDER BY total DESC
    `;
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error consultando BigQuery");
  }
});

// Ventas por categoria
app.get("/api/ventas-por-categoria", async (req, res) => {
  try {
    const query = `
      SELECT Categoria, SUM(Total_Venta) as total
      FROM \`astral-pipe-479213-r5.dataset.ventas\`
      GROUP BY Categoria
      ORDER BY total DESC
    `;
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error consultando BigQuery");
  }
});

// Ventas por mes
app.get("/api/ventas-por-mes", async (req, res) => {
  try {
    const query = `
      SELECT 
        FORMAT_TIMESTAMP('%Y-%m', Fecha) as mes,
        SUM(Total_Venta) as total
      FROM \`astral-pipe-479213-r5.dataset.ventas\`
      GROUP BY mes
      ORDER BY mes ASC
    `;
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error consultando BigQuery");
  }
});

// Ventas por metodo de pago
app.get("/api/ventas-por-pago", async (req, res) => {
  try {
    const query = `
      SELECT Metodo_Pago, COUNT(*) as cantidad
      FROM \`astral-pipe-479213-r5.dataset.ventas\`
      GROUP BY Metodo_Pago
      ORDER BY cantidad DESC
    `;
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error consultando BigQuery");
  }
});

// Top productos mas vendidos
app.get("/api/top-productos", async (req, res) => {
  try {
    const query = `
      SELECT Producto, SUM(Cantidad) as unidades, SUM(Total_Venta) as total
      FROM \`astral-pipe-479213-r5.dataset.ventas\`
      GROUP BY Producto
      ORDER BY total DESC
      LIMIT 10
    `;
    const [rows] = await bigquery.query(query);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error consultando BigQuery");
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});