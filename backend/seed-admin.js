import mysql from 'mysql2/promise';
import { v4 as uuidv4 } from 'uuid';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function seedAdmin() {
  console.log('\n🔐 WhatsApp Chat System - Admin User Setup\n');

  try {
    const adminEmail = await question('Enter admin email: ');
    const adminName = await question('Enter admin name: ');

    if (!adminEmail || !adminName) {
      console.error('❌ Email and name are required');
      rl.close();
      process.exit(1);
    }

    // Connect to database
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'whatsapp_chat'
    });

    console.log('\n⏳ Creating admin user...\n');

    // Check if user already exists
    const [existing] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      [adminEmail]
    );

    if (existing.length > 0) {
      console.log('⚠️  User already exists. Updating to admin role...\n');
      await connection.execute(
        'UPDATE users SET role = ?, is_active = ? WHERE email = ?',
        ['admin', true, adminEmail]
      );
    } else {
      // Create new admin user
      const userId = uuidv4();
      await connection.execute(
        'INSERT INTO users (id, email, name, role, is_active) VALUES (?, ?, ?, ?, ?)',
        [userId, adminEmail, adminName, 'admin', true]
      );
    }

    console.log('✅ Admin user created/updated successfully!\n');
    console.log('📋 Admin Details:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Name: ${adminName}`);
    console.log(`   Role: admin`);
    console.log(`\n🔗 Next steps:`);
    console.log(`   1. Restart backend: npm run dev`);
    console.log(`   2. Login with Google using: ${adminEmail}`);
    console.log(`   3. You can now manage users via /api/admin endpoints\n`);

    await connection.end();
    rl.close();

  } catch (error) {
    console.error('❌ Error:', error.message);
    rl.close();
    process.exit(1);
  }
}

seedAdmin();
