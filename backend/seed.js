const bcrypt = require('bcryptjs');
const db = require('./config/db');
require('dotenv').config();

async function seed() {
  const hash = await bcrypt.hash('jobprogram', 10);
  await db.query(
    'INSERT INTO users (email, password, role) VALUES (?,?,?) ON DUPLICATE KEY UPDATE password=?',
    ['training@jalaacademy.com', hash, 'user', hash]
  );
  console.log('User seeded!');
  process.exit();
}
seed();