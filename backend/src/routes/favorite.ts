import express from 'express';
import {
  addFavorite,
  getFavoritesByUser,
  getFavoritesByFolder,
  deleteFavorite,
  getFavoriteFolders
} from '../models/Favorite';
import { addNote, getNotesByUser, getNotesByArticle, updateNote, deleteNote } from '../models/Note';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const folder = req.query.folder as string || '';
    
    let favorites;
    if (folder) {
      favorites = await getFavoritesByFolder(userId, folder);
    } else {
      favorites = await getFavoritesByUser(userId);
    }
    
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: '获取收藏列表失败', error });
  }
});

router.get('/folders', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const folders = await getFavoriteFolders(userId);
    res.json(folders);
  } catch (error) {
    res.status(500).json({ message: '获取收藏夹列表失败', error });
  }
});

router.post('/', async (req, res) => {
  try {
    const { userId, articleType, articleId, folderName } = req.body;
    const id = await addFavorite(userId, articleType, articleId, folderName);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ message: '添加收藏失败', error });
  }
});

router.delete('/', async (req, res) => {
  try {
    const { userId, articleType, articleId } = req.body;
    await deleteFavorite(userId, articleType, articleId);
    res.json({ message: '取消收藏成功' });
  } catch (error) {
    res.status(500).json({ message: '取消收藏失败', error });
  }
});

router.get('/notes', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const articleType = req.query.articleType as string || '';
    const articleId = parseInt(req.query.articleId as string) || 0;
    
    let notes;
    if (articleType && articleId) {
      notes = await getNotesByArticle(userId, articleType, articleId);
    } else {
      notes = await getNotesByUser(userId);
    }
    
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: '获取笔记失败', error });
  }
});

router.post('/notes', async (req, res) => {
  try {
    const { userId, articleType, articleId, content, highlightText } = req.body;
    const id = await addNote(userId, articleType, articleId, content, highlightText);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ message: '添加笔记失败', error });
  }
});

router.put('/notes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { content, highlightText } = req.body;
    await updateNote(id, content, highlightText);
    res.json({ message: '更新笔记成功' });
  } catch (error) {
    res.status(500).json({ message: '更新笔记失败', error });
  }
});

router.delete('/notes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await deleteNote(id);
    res.json({ message: '删除笔记成功' });
  } catch (error) {
    res.status(500).json({ message: '删除笔记失败', error });
  }
});

export default router;