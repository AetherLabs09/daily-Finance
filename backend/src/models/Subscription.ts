import db from '../database';

export interface Subscription {
  id: number;
  user_id: number;
  type: string;
  start_date: string;
  end_date: string;
  status: string;
  created_at: string;
}

export const createSubscription = (
  userId: number,
  type: string,
  startDate: string,
  endDate: string
): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO subscriptions (user_id, type, start_date, end_date) VALUES (?, ?, ?, ?)',
      [userId, type, startDate, endDate],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};

export const getActiveSubscription = (userId: number): Promise<Subscription | undefined> => {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT * FROM subscriptions WHERE user_id = ? AND status = "active" AND end_date > CURRENT_TIMESTAMP ORDER BY end_date DESC LIMIT 1',
      [userId],
      (err, row) => {
        if (err) reject(err);
        else resolve(row as Subscription | undefined);
      }
    );
  });
};

export const getAllSubscriptions = (userId: number): Promise<Subscription[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC',
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Subscription[]);
      }
    );
  });
};

export const extendSubscription = (userId: number, days: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE subscriptions SET end_date = DATE(end_date, "+? days") WHERE user_id = ? AND status = "active"',
      [days, userId],
      (err) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
};

export const cancelSubscription = (subscriptionId: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE subscriptions SET status = "cancelled" WHERE id = ?',
      [subscriptionId],
      (err) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
};