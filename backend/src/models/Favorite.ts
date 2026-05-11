import db from '../database';

export interface Favorite {
  id: number;
  user_id: number;
  article_type: string;
  article_id: number;
  folder_name: string;
  created_at: string;
}

export const addFavorite = (
  userId: number,
  articleType: string,
  articleId: number,
  folderName: string = '默认收藏夹'
): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO favorites (user_id, article_type, article_id, folder_name) VALUES (?, ?, ?, ?)',
      [userId, articleType, articleId, folderName],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};

export const getFavoritesByUser = (userId: number): Promise<Favorite[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC',
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Favorite[]);
      }
    );
  });
};

export const getFavoritesByFolder = (userId: number, folderName: string): Promise<Favorite[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM favorites WHERE user_id = ? AND folder_name = ? ORDER BY created_at DESC',
      [userId, folderName],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Favorite[]);
      }
    );
  });
};

export const deleteFavorite = (userId: number, articleType: string, articleId: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run(
      'DELETE FROM favorites WHERE user_id = ? AND article_type = ? AND article_id = ?',
      [userId, articleType, articleId],
      (err) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
};

export const getFavoriteFolders = (userId: number): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT DISTINCT folder_name FROM favorites WHERE user_id = ?',
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve((rows as { folder_name: string }[]).map(row => row.folder_name));
      }
    );
  });
};