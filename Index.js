const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/convert/celsius-to-fahrenheit/:value', (req, res) => {
  try {
    const celsius = parseFloat(req.params.value);
    
    if (isNaN(celsius)) {
      return res.status(400).json({ error: 'El valor debe ser un número' });
    }
    
    const fahrenheit = (celsius * 9/5) + 32;
    res.json({
      celsius: celsius,
      fahrenheit: fahrenheit.toFixed(2),
      formula: `${celsius}°C × 9/5 + 32 = ${fahrenheit.toFixed(2)}°F`
    });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.get('/convert/fahrenheit-to-celsius/:value', (req, res) => {
  try {
    const fahrenheit = parseFloat(req.params.value);
    
    if (isNaN(fahrenheit)) {
      return res.status(400).json({ error: 'El valor debe ser un número' });
    }
    
    const celsius = (fahrenheit - 32) * 5/9;
    res.json({
      fahrenheit: fahrenheit,
      celsius: celsius.toFixed(2),
      formula: `(${fahrenheit}°F - 32) × 5/9 = ${celsius.toFixed(2)}°C`
    });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.get('/convert/km-to-miles/:value', (req, res) => {
  try {
    const km = parseFloat(req.params.value);
    
    if (isNaN(km)) {
      return res.status(400).json({ error: 'El valor debe ser un número' });
    }
    
    const miles = km * 0.621371;
    res.json({
      kilometers: km,
      miles: miles.toFixed(4),
      formula: `${km} km × 0.621371 = ${miles.toFixed(4)} millas`
    });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.get('/', (req, res) => {
  res.json({
    message: 'API de Conversión de Unidades',
    endpoints: {
      'Celsius a Fahrenheit': '/convert/celsius-to-fahrenheit/:value',
      'Fahrenheit a Celsius': '/convert/fahrenheit-to-celsius/:value',
      'Kilómetros a Millas': '/convert/km-to-miles/:value'
    }
  });
});

app.listen(port, () => {
  console.log(`Servidor ejecutándose en http://localhost:${port}`);
});