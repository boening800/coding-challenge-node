const express = require('express');
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 8080;

// Función para multiplicar matrices
function multiplicarMatrices(A, B) {
  const filasA = A.length;
  const colsA = A[0].length;
  const filasB = B.length;
  const colsB = B[0].length;

  if (colsA !== filasB) {
    throw new Error("Dimensiones incompatibles para multiplicación");
  }

  const resultado = Array.from({ length: filasA }, () => Array(colsB).fill(0));

  for (let i = 0; i < filasA; i++) {
    for (let j = 0; j < colsB; j++) {
      for (let k = 0; k < colsA; k++) {
        resultado[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return resultado;
}

// Ruta para procesar matrices
app.post('/procesar', (req, res) => {
  try {
    const { Q, R } = req.body;

    if (!Q || !R) {
      return res.status(400).json({ error: "Debe enviar matrices Q y R" });
    }

    // Operación adicional: multiplicar Q * R
    const M = multiplicarMatrices(Q, R);

    res.json({ Q, R, M });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API de operaciones adicionales corriendo en puerto ${PORT}`);
});