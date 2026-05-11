import db from '../database';

export interface Magazine {
  id: number;
  title: string;
  issue_date: string;
  cover_image: string;
  category: string;
  description: string;
  price: number;
  is_published: number;
  created_at: string;
}

export interface MagazineArticle {
  id: number;
  magazine_id: number;
  title: string;
  author: string;
  content: string;
  column: string;
  page_number: number;
  created_at: string;
}

export const getAllMagazines = (page: number, limit: number): Promise<Magazine[]> => {
  return new Promise((resolve, reject) => {
    const offset = (page - 1) * limit;
    db.all(
      'SELECT * FROM magazines WHERE is_published = 1 ORDER BY issue_date DESC LIMIT ? OFFSET ?',
      [limit, offset],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Magazine[]);
      }
    );
  });
};

export const getMagazineById = (id: number): Promise<Magazine | undefined> => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM magazines WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row as Magazine | undefined);
    });
  });
};

export const getMagazineArticles = (magazineId: number): Promise<MagazineArticle[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM magazine_articles WHERE magazine_id = ? ORDER BY page_number',
      [magazineId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as MagazineArticle[]);
      }
    );
  });
};

export const searchMagazines = (keyword: string, category?: string): Promise<Magazine[]> => {
  return new Promise((resolve, reject) => {
    let query = 'SELECT * FROM magazines WHERE is_published = 1 AND (title LIKE ? OR description LIKE ?)';
    const params: string[] = [`%${keyword}%`, `%${keyword}%`];
    
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    
    db.all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Magazine[]);
    });
  });
};

export const getMagazineCount = (): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.get('SELECT COUNT(*) as count FROM magazines WHERE is_published = 1', (err, row) => {
      if (err) reject(err);
      else resolve((row as { count: number }).count);
    });
  });
};