import express from 'express';
import sensors from './data/sensors.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Головний маршрут
app.get('/', (req, res) => {
  res.json({
    message: 'Acoustic Watch API is running — lab 10 completed',
    author: 'Охрін Олег',
    group: 'КН-42'
  });
});

// Усі датчики
app.get('/api/sensors', (req, res) => {
  res.json(sensors);
});

// Самостійний маршрут: активні датчики
// Має бути перед маршрутом /:id.
app.get('/api/sensors/active', (req, res) => {
  const activeSensors = sensors.filter(
    sensor => sensor.status === 'active'
  );

  res.json(activeSensors);
});

// Самостійний маршрут: датчики вибраного району
app.get('/api/sensors/district/:district', (req, res) => {
  const district = req.params.district
    .trim()
    .toLocaleLowerCase('uk-UA');

  const result = sensors.filter(
    sensor =>
      sensor.district.toLocaleLowerCase('uk-UA') === district
  );

  res.json(result);
});

// Один датчик за ID
app.get('/api/sensors/:id', (req, res) => {
  const sensorId = Number(req.params.id);
  const sensor = sensors.find(item => item.id === sensorId);

  if (!sensor) {
    return res.status(404).json({
      message: 'Sensor not found'
    });
  }

  res.json(sensor);
});

// Невідомий маршрут
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// Неочікувана серверна помилка
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  console.error(error);

  res.status(500).json({
    message: 'Internal server error'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});