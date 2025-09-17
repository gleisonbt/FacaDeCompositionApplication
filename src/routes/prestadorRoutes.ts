import express, { Request, Response } from 'express';
import { PrestadorController } from '../controllers/PrestadorController';

const router = express.Router();
const controller = new PrestadorController();

router.get('/search', async (req: Request, res: Response) => {
  const query = req.query.query as string;
  if (!query) {
    return res.status(400).json({ error: 'Query não informada.' });
  }
  try {
    const result = await controller.search(query);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar dados.' });
  }
});

export default router;
