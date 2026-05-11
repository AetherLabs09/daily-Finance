import express from 'express';
import {
  addCache,
  getCachesByUser,
  getCacheById,
  deleteCache,
  clearAllCaches
} from '../models/Cache';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const caches = await getCachesByUser(userId);
    res.json(caches);
  } catch (error) {
    res.status(500).json({ message: '获取缓存列表失败', error });
  }
});

router.get('/check', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const articleType = req.query.articleType as string;
    const articleId = parseInt(req.query.articleId as string);
    
    const cache = await getCacheById(userId, articleType, articleId);
    res.json({ exists: !!cache });
  } catch (error) {
    res.status(500).json({ message: '检查缓存失败', error });
  }
});

router.post('/', async (req, res) => {
  try {
    const { userId, articleType, articleId, content } = req.body;
    const id = await addCache(userId, articleType, articleId, content);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ message: '添加缓存失败', error });
  }
});

router.delete('/', async (req, res) => {
  try {
    const { userId, articleType, articleId } = req.body;
    await deleteCache(userId, articleType, articleId);
    res.json({ message: '删除缓存成功' });
  } catch (error) {
    res.status(500).json({ message: '删除缓存失败', error });
  }
});

router.delete('/all', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    await clearAllCaches(userId);
    res.json({ message: '清空缓存成功' });
  } catch (error) {
    res.status(500).json({ message: '清空缓存失败', error });
  }
});

export default router;