import mysql from 'mysql2/promise';

async function initDB() {
  console.log('🔧 Initializing MySQL database...\n');

  try {
    // Connect to MySQL server (without database)
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
    });

    console.log('✅ Connected to MySQL server\n');

    // Create database
    await connection.execute(
      'CREATE DATABASE IF NOT EXISTS whatsapp_chat CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'
    );
    console.log('✅ Database "whatsapp_chat" created/exists\n');

    // Create user
    try {
      await connection.execute(
        "CREATE USER IF NOT EXISTS 'chat_user'@'localhost' IDENTIFIED BY 'password'"
      );
      console.log('✅ User "chat_user" created/exists\n');
    } catch (e) {
      console.log('⚠️  User creation skipped (may already exist)\n');
    }

    // Grant privileges
    await connection.execute(
      "GRANT ALL PRIVILEGES ON whatsapp_chat.* TO 'chat_user'@'localhost'"
    );
    console.log('✅ Privileges granted\n');

    // Flush privileges
    await connection.execute('FLUSH PRIVILEGES');
    console.log('✅ Privileges flushed\n');

    // Now connect to the new database and create tables
    const dbConnection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'whatsapp_chat'
    });

    // Create tables
    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        google_id VARCHAR(255) UNIQUE,
        email VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255),
        avatar VARCHAR(500),
        role ENUM('user', 'admin') DEFAULT 'user',
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Table "users" created/exists');

    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS sessions (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36) NOT NULL,
        phone_number VARCHAR(20) NOT NULL UNIQUE,
        contact_name VARCHAR(255),
        last_message LONGTEXT,
        last_message_time DATETIME,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_user_id (user_id),
        INDEX idx_updated_at (updated_at)
      )
    `);
    console.log('✅ Table "sessions" created/exists');

    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS messages (
        id VARCHAR(36) PRIMARY KEY,
        session_id VARCHAR(36) NOT NULL,
        sender VARCHAR(50) NOT NULL,
        content LONGTEXT NOT NULL,
        message_type VARCHAR(50) DEFAULT 'text',
        status VARCHAR(50) DEFAULT 'received',
        timestamp DATETIME,
        external_id VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
        INDEX idx_session_id (session_id),
        INDEX idx_timestamp (timestamp)
      )
    `);
    console.log('✅ Table "messages" created/exists');

    await dbConnection.execute(`
      CREATE TABLE IF NOT EXISTS webhook_logs (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36),
        event_type VARCHAR(255),
        payload LONGTEXT,
        status VARCHAR(50),
        error_message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
        INDEX idx_user_id (user_id),
        INDEX idx_created_at (created_at)
      )
    `);
    console.log('✅ Table "webhook_logs" created/exists\n');

    await connection.end();
    await dbConnection.end();
    console.log('🎉 Database initialization complete!\n');
    console.log('📋 Next steps:');
    console.log('   1. Update backend/.env with Google OAuth credentials');
    console.log('   2. Run: npm run dev\n');

  } catch (error) {
    if (error.code === 'PROTOCOL_CONNECTION_LOST') {
      console.error('❌ MySQL server connection lost');
    } else if (error.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR') {
      console.error('❌ MySQL error occurred');
    } else if (error.code === 'PROTOCOL_ENQUEUE_AFTER_ROUTER_FATAL_ERROR') {
      console.error('❌ MySQL router error');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('❌ MySQL access denied - check username/password');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.error('❌ Database does not exist');
    } else {
      console.error('❌ Error:', error.message);
    }
    console.error('\n📝 Make sure MySQL is running. Try:');
    console.error('   - Windows: Start MySQL service from Services');
    console.error('   - Mac: brew services start mysql');
    console.error('   - Linux: sudo service mysql start');
    process.exit(1);
  }
}

initDB();
