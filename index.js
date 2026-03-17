const express = require('express');
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 8080;

// Función para obtener el valor máximo
function obtenerMaximo(Q, R) {
  let max = -Infinity;

  const procesarMatriz = (matriz) => {
    for (let i = 0; i < matriz.length; i++) {
      for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] > max) {
          max = matriz[i][j];
        }
      }
    }
  };

  procesarMatriz(Q);
  procesarMatriz(R);

  return max;
}


// Ruta para procesar matrices
app.post('/procesar', (req, res) => {
  try {
    const { Q, R } = req.body;

    if (!Q || !R) {
      return res.status(400).json({ error: "Debe enviar matrices Q y R" });
    }

    // Operación adicional: multiplicar Q * R
    const M = obtenerMaximo(Q, R);

    res.json({ Q, R, M });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API de operaciones adicionales corriendo en puerto ${PORT}`);
});