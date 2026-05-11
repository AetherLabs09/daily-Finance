import db from '../database';

export interface RedeemCode {
  id: number;
  code: string;
  type: string;
  duration_days: number;
  is_used: number;
  used_by: number | null;
  used_at: string | null;
  created_at: string;
}

export const redeemCode = (code: string, userId: number): Promise<number | null> => {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT * FROM redeem_codes WHERE code = ? AND is_used = 0',
      [code],
      (err, row) => {
        if (err) reject(err);
        else if (!row) resolve(null);
        else {
          const redeemCode = row as RedeemCode;
          db.run(
            'UPDATE redeem_codes SET is_used = 1, used_by = ?, used_at = CURRENT_TIMESTAMP WHERE id = ?',
            [userId, redeemCode.id],
            (updateErr) => {
              if (updateErr) reject(updateErr);
              else resolve(redeemCode.duration_days);
            }
          );
        }
      }
    );
  });
};

export const createRedeemCode = (code: string, type: string, durationDays: number): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO redeem_codes (code, type, duration_days) VALUES (?, ?, ?)',
      [code, type, durationDays],
      function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
};