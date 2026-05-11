import express from 'express';
import {
  getAllTopics,
  getTopicById,
  getTopicArticles,
  getHotTopics
} from '../models/Topic';
import { getNewsById } from '../models/News';
import { getMagazineArticles, getMagazineById } from '../models/Magazine';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const topics = await getAllTopics();
    res.json(topics);
  } catch (error) {
    res.status(500).json({ message: '获取专题列表失败', error });
  }
});

router.get('/hot', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 5;
    const topics = await getHotTopics(limit);
    res.json(topics);
  } catch (error) {
    res.status(500).json({ message: '获取热门专题失败', error });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const topic = await getTopicById(id);
    
    if (!topic) {
      return res.status(404).json({ message: '专题不存在' });
    }
    
    res.json(topic);
  } catch (error) {
    res.status(500).json({ message: '获取专题详情失败', error });
  }
});

router.get('/:id/articles', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const topicArticles = await getTopicArticles(id);
    
    const articles = await Promise.all(
      topicArticles.map(async (item) => {
        if (item.article_type === 'news') {
          return await getNewsById(item.article_id);
        } else if (item.article_type === 'magazine') {
          const magazine = await getMagazineById(item.article_id);
          if (magazine) {
            const magazineArticles = await getMagazineArticles(item.article_id);
            return { ...magazine, articles: magazineArticles };
          }
          return null;
        }
        return null;
      })
    );
    
    res.json(articles.filter(Boolean));
  } catch (error) {
    res.status(500).json({ message: '获取专题文章失败', error });
  }
});

export default router;