import db from '../database';

export interface News {
  id: number;
  title: string;
  content: string;
  author: string;
  category: string;
  hot: number;
  read_count: number;
  is_published: number;
  created_at: string;
}

export const getAllNews = (page: number, limit: number, category?: string): Promise<News[]> => {
  return new Promise((resolve, reject) => {
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM news WHERE is_published = 1';
    const params: (number | string)[] = [];
    
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    db.all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as News[]);
    });
  });
};

export const getNewsById = (id: number): Promise<News | undefined> => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM news WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row as News | undefined);
    });
  });
};

export const searchNews = (keyword: string, category?: string): Promise<News[]> => {
  return new Promise((resolve, reject) => {
    let query = 'SELECT * FROM news WHERE is_published = 1 AND (title LIKE ? OR content LIKE ?)';
    const params: string[] = [`%${keyword}%`, `%${keyword}%`];
    
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    
    query += ' ORDER BY created_at DESC';
    
    db.all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as News[]);
    });
  });
};

export const getHotNews = (limit: number): Promise<News[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM news WHERE is_published = 1 ORDER BY hot DESC LIMIT ?',
      [limit],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as News[]);
      }
    );
  });
};

export const updateReadCount = (id: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE news SET read_count = read_count + 1 WHERE id = ?',
      [id],
      (err) => {
        if (err) reject(err);
        else resolve();
      }
    );
  });
};

export const getNewsCount = (category?: string): Promise<number> => {
  return new Promise((resolve, reject) => {
    let query = 'SELECT COUNT(*) as count FROM news WHERE is_published = 1';
    const params: string[] = [];
    
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    
    db.get(query, params, (err, row) => {
      if (err) reject(err);
      else resolve((row as { count: number }).count);
    });
  });
};