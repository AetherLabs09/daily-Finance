import db from '../database';

export interface Cache {
  id: number;
  user_id: number;
  article_type: string;
  article_id: number;
  content: string;
  created_at: string;
}

export const addCache = (
  userId: number,
  articleType: string,
  articleId: number,
  content: string
): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT OR REPLACE INTO caches (user_id, article_type, article_id, content) VALUES (?, ?, ?, ?)',
      [userId, articleType, articleId, content],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};

export const getCachesByUser = (userId: number): Promise<Cache[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM caches WHERE user_id = ? ORDER BY created_at DESC',
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Cache[]);
      }
    );
  });
};

export const getCacheById = (userId: number, articleType: string, articleId: number): Promise<Cache | undefined> => {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT * FROM caches WHERE user_id = ? AND article_type = ? AND article_id = ?',
      [userId, articleType, articleId],
      (err, row) => {
        if (err) reject(err);
        else resolve(row as Cache | undefined);
      }
    );
  });
};

export const deleteCache = (userId: number, articleType: string, articleId: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run(
      'DELETE FROM caches WHERE user_id = ? AND article_type = ? AND article_id = ?',
      [userId, articleType, articleId],
      (err) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
};

export const clearAllCaches = (userId: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM caches WHERE user_id = ?', [userId], (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};