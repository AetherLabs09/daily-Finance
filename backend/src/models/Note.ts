import db from '../database';

export interface Note {
  id: number;
  user_id: number;
  article_type: string;
  article_id: number;
  content: string;
  highlight_text: string;
  created_at: string;
}

export const addNote = (
  userId: number,
  articleType: string,
  articleId: number,
  content: string,
  highlightText: string = ''
): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO notes (user_id, article_type, article_id, content, highlight_text) VALUES (?, ?, ?, ?, ?)',
      [userId, articleType, articleId, content, highlightText],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};

export const getNotesByUser = (userId: number): Promise<Note[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC',
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Note[]);
      }
    );
  });
};

export const getNotesByArticle = (userId: number, articleType: string, articleId: number): Promise<Note[]> => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM notes WHERE user_id = ? AND article_type = ? AND article_id = ? ORDER BY created_at DESC',
      [userId, articleType, articleId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows as Note[]);
      }
    );
  });
};

export const updateNote = (id: number, content: string, highlightText?: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (highlightText) {
      db.run(
        'UPDATE notes SET content = ?, highlight_text = ? WHERE id = ?',
        [content, highlightText, id],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    } else {
      db.run(
        'UPDATE notes SET content = ? WHERE id = ?',
        [content, id],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    }
  });
};

export const deleteNote = (id: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM notes WHERE id = ?', [id], (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};