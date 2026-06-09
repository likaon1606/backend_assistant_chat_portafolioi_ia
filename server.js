const dotenv = require('dotenv');

dotenv.config();

const { app } = require('./app');

const PORT = Number(process.env.PORT) || 3004;

app.listen(PORT, () => {
  console.log(`Asistente del portafolio escuchando en http://localhost:${PORT}`);
});
