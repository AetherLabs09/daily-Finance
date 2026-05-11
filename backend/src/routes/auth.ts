import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, getUserByEmail } from '../models/User';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await getUserByEmail(email);
    
    if (existingUser) {
      return res.status(400).json({ message: '邮箱已被注册' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await createUser(username, email, hashedPassword);
    
    const token = jwt.sign({ userId }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    
    res.status(201).json({ userId, username, email, token });
  } catch (error) {
    res.status(500).json({ message: '注册失败', error });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    
    if (!user) {
      return res.status(401).json({ message: '邮箱或密码错误' });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    
    if (!isValid) {
      return res.status(401).json({ message: '邮箱或密码错误' });
    }
    
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    
    res.json({ userId: user.id, username: user.username, email: user.email, token });
  } catch (error) {
    res.status(500).json({ message: '登录失败', error });
  }
});

export default router;