import express from 'express';
import {
  createSubscription,
  getActiveSubscription,
  getAllSubscriptions,
  extendSubscription,
  cancelSubscription
} from '../models/Subscription';
import { redeemCode } from '../models/RedeemCode';

const router = express.Router();

router.get('/active', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const subscription = await getActiveSubscription(userId);
    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: '获取订阅状态失败', error });
  }
});

router.get('/', async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const subscriptions = await getAllSubscriptions(userId);
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: '获取订阅列表失败', error });
  }
});

router.post('/', async (req, res) => {
  try {
    const { userId, type, durationDays } = req.body;
    
    const startDate = new Date().toISOString();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + durationDays);
    
    const id = await createSubscription(userId, type, startDate, endDate.toISOString());
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ message: '创建订阅失败', error });
  }
});

router.post('/extend', async (req, res) => {
  try {
    const { userId, days } = req.body;
    await extendSubscription(userId, days);
    res.json({ message: '续费成功' });
  } catch (error) {
    res.status(500).json({ message: '续费失败', error });
  }
});

router.post('/cancel/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await cancelSubscription(id);
    res.json({ message: '取消订阅成功' });
  } catch (error) {
    res.status(500).json({ message: '取消订阅失败', error });
  }
});

router.post('/redeem', async (req, res) => {
  try {
    const { userId, code } = req.body;
    const durationDays = await redeemCode(code, userId);
    
    if (durationDays === null) {
      return res.status(400).json({ message: '兑换码无效或已使用' });
    }
    
    await extendSubscription(userId, durationDays);
    res.json({ message: '兑换成功', durationDays });
  } catch (error) {
    res.status(500).json({ message: '兑换失败', error });
  }
});

export default router;