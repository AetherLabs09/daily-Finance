import db from '../database';

export interface Topic {
  id: number;
  title: string;
  description: string;
  cover_image: string;
  is_hot: number;
  created_at: string;
}

export const getAllTopics = (): Promise<Topic[]> => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM topics ORDER BY is_hot DESC, created_at DESC', (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Topic[]);
    });
  });
};

export const getTopicById = (id: number): Promise<Topic | undefined> => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM topics WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row as Topic | undefined);
    });
  });
};

export const getTopicArticles = (topicId: number): Promise<{ article_type: string; article_id: number }[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT article_type, article_id FROM topic_articles WHERE topic_id = ?',
      [topicId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as { article_type: string; article_id: number }[]);
      }
    );
  });
};

export const getHotTopics = (limit: number): Promise<Topic[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM topics WHERE is_hot = 1 ORDER BY created_at DESC LIMIT ?',
      [limit],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Topic[]);
      }
    );
  });
};