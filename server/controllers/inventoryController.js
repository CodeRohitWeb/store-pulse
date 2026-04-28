import db from '../db/schema.js'; export function getInventory(req, res) { res.json(db.prepare('SELECT * FROM inventory').all()); }

// Error handler

// Sanitize query
