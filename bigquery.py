import os
from pathlib import Path

from google.cloud import bigquery

# Configura la ruta al JSON
os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = str(
    Path(__file__).parent / "backend" / "astral-pipe-479213-r5-a8691614c0a6.json"
)

# Inicializa cliente BigQuery
client = bigquery.Client()

# Verifica proyecto
print("Proyecto conectado:", client.project)

# Consulta SQL
query = """
SELECT *
FROM `astral-pipe-479213-r5.dataset.ventas`
LIMIT 100
"""

# Ejecuta consulta
query_job = client.query(query)

# Mostrar resultados
print("Resultados:")

for row in query_job:
    print(row)