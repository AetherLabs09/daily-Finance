import express from 'express';
import {
  getAllMagazines,
  getMagazineById,
  getMagazineArticles,
  searchMagazines,
  getMagazineCount
} from '../models/Magazine';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const magazines = await getAllMagazines(page, limit);
    const total = await getMagazineCount();
    
    res.json({ magazines, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取杂志列表失败', error });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const magazine = await getMagazineById(id);
    
    if (!magazine) {
      return res.status(404).json({ message: '杂志不存在' });
    }
    
    res.json(magazine);
  } catch (error) {
    res.status(500).json({ message: '获取杂志详情失败', error });
  }
});

router.get('/:id/articles', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const articles = await getMagazineArticles(id);
    
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: '获取杂志文章失败', error });
  }
});

router.get('/search', async (req, res) => {
  try {
    const keyword = req.query.keyword as string || '';
    const category = req.query.category as string || '';
    
    const magazines = await searchMagazines(keyword, category || undefined);
    
    res.json(magazines);
  } catch (error) {
    res.status(500).json({ message: '搜索杂志失败', error });
  }
});

export default router;