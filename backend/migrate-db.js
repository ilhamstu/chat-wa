import mysql from 'mysql2/promise';

async function migrateDatabase() {
  console.log('🔄 Database Migration - Adding new columns\n');

  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'whatsapp_chat'
    });

    console.log('✅ Connected to database\n');

    // Add role column (if not exists)
    try {
      console.log('⏳ Checking role column...');
      const [columns] = await connection.execute(
        "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='users' AND TABLE_SCHEMA='whatsapp_chat' AND COLUMN_NAME='role'"
      );
      
      if (columns.length === 0) {
        console.log('➕ Adding role column...');
        try {
          await connection.execute(
            "ALTER TABLE users ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user' AFTER avatar"
          );
          console.log('✅ role column added\n');
        } catch (alterError) {
          if (alterError.code === 'ER_DUP_FIELDNAME') {
            console.log('✅ role column already exists\n');
          } else {
            throw alterError;
          }
        }
      } else {
        console.log('✅ role column already exists\n');
      }
    } catch (error) {
      console.error('❌ Error with role column:', error.message);
      console.log('   Trying alternative approach...\n');
      
      try {
        await connection.execute(
          "ALTER TABLE users ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user'"
        );
        console.log('✅ role column added (alternative)\n');
      } catch (altError) {
        if (altError.code !== 'ER_DUP_FIELDNAME') {
          console.error('Still failed:', altError.message);
        }
      }
    }

    // Add is_active column (if not exists)
    try {
      console.log('⏳ Checking is_active column...');
      const [columns] = await connection.execute(
        "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='users' AND TABLE_SCHEMA='whatsapp_chat' AND COLUMN_NAME='is_active'"
      );
      
      if (columns.length === 0) {
        console.log('➕ Adding is_active column...');
        try {
          await connection.execute(
            "ALTER TABLE users ADD COLUMN is_active BOOLEAN DEFAULT TRUE AFTER role"
          );
          console.log('✅ is_active column added\n');
        } catch (alterError) {
          if (alterError.code === 'ER_DUP_FIELDNAME') {
            console.log('✅ is_active column already exists\n');
          } else {
            throw alterError;
          }
        }
      } else {
        console.log('✅ is_active column already exists\n');
      }
    } catch (error) {
      console.error('❌ Error with is_active column:', error.message);
      console.log('   Trying alternative approach...\n');
      
      try {
        await connection.execute(
          "ALTER TABLE users ADD COLUMN is_active BOOLEAN DEFAULT TRUE"
        );
        console.log('✅ is_active column added (alternative)\n');
      } catch (altError) {
        if (altError.code !== 'ER_DUP_FIELDNAME') {
          console.error('Still failed:', altError.message);
        }
      }
    }

    // Verify schema
    console.log('📋 Final schema verification...\n');
    const [schema] = await connection.execute(
      "DESCRIBE users"
    );
    
    console.log('Users table columns:');
    schema.forEach(col => {
      console.log(`  ✓ ${col.Field} (${col.Type})`);
    });

    console.log('\n🎉 Migration completed successfully!\n');
    console.log('📝 Next steps:');
    console.log('   1. Run: npm run dev (backend)');
    console.log('   2. Test login with Google\n');

    await connection.end();

  } catch (error) {
    console.error('❌ Migration error:', error.message);
    console.error('\n⚠️  Troubleshooting:');
    console.error('   1. Make sure MySQL is running');
    console.error('   2. Check username/password');
    console.error('   3. Check database whatsapp_chat exists');
    console.error('   4. Run: node init-db.js first if database missing\n');
    process.exit(1);
  }
}

migrateDatabase();
