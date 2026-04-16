import Database from 'better-sqlite3'; import path from 'path'; const db = new Database(path.join(process.cwd(), 'storepulse.db')); db.exec("CREATE TABLE IF NOT EXISTS inventory (id TEXT PRIMARY KEY, title TEXT, price REAL, stock INTEGER);"); export default db;

// WAL mode setting
