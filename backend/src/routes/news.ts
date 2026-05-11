import express from 'express';
import {
  getAllNews,
  getNewsById,
  searchNews,
  getHotNews,
  updateReadCount,
  getNewsCount
} from '../models/News';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string || '';
    
    const news = await getAllNews(page, limit, category || undefined);
    const total = await getNewsCount(category || undefined);
    
    res.json({ news, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取新闻列表失败', error });
  }
});

router.get('/hot', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const news = await getHotNews(limit);
    
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: '获取热门新闻失败', error });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const news = await getNewsById(id);
    
    if (!news) {
      return res.status(404).json({ message: '新闻不存在' });
    }
    
    await updateReadCount(id);
    
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: '获取新闻详情失败', error });
  }
});

router.get('/search', async (req, res) => {
  try {
    const keyword = req.query.keyword as string || '';
    const category = req.query.category as string || '';
    
    const news = await searchNews(keyword, category || undefined);
    
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: '搜索新闻失败', error });
  }
});

export default router;