import express from 'express';
import prestadorRoutes from './routes/prestadorRoutes';
import path from 'path';

const app = express();
const PORT = 3000;

// Servir arquivos estáticos da pasta views
app.use(express.static(path.join(__dirname, 'views')));

// Rota para servir a tela principal ao acessar /
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'search.html'));
});

// Rotas
app.use('/prestador', prestadorRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
