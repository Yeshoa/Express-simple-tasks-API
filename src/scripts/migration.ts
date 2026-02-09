import { pool } from '@db/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigrations() {
  try {
    // Hardcoded path to the migrations directory
    const migrationsDir = path.join(__dirname, '../db/migrations');
    
    if (!fs.existsSync(migrationsDir)) {
      fs.mkdirSync(migrationsDir, { recursive: true });
      console.log('Created migrations directory');
    }

    const files = fs.readdirSync(migrationsDir).sort();
    
    if (files.length === 0) {
      console.log('No migration files found');
      return;
    }

    for (const file of files) {
      if (file.endsWith('.sql')) {
        console.log(`\nRunning migration: ${file}`);
        const filePath = path.join(migrationsDir, file);
        const sql = fs.readFileSync(filePath, 'utf-8');
        
        await pool.query(sql);
        console.log(`Migration ${file} completed`);
      }
    }

    console.log('\nMigrations completed successfully!');
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();