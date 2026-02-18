import prisma from './lib/prisma';

async function testConnection() {
  try {
    console.log('--- Database Connection Test ---');
    console.log('🔄 Connecting to MongoDB...');
    
    // Explicitly connect
    await prisma.$connect();
    console.log('✅ Successfully connected to the database.');

    // Perform a simple query to verify data access
    console.log('🔄 Fetching UserAdmin count...');
    const adminCount = await prisma.userAdmin.count();
    console.log(`📊 Current UserAdmin count: ${adminCount}`);

    console.log('✅ Database check completed successfully!');
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error(error);
  } finally {
    // Disconnect after test
    await prisma.$disconnect();
    process.exit(0);
  }
}

testConnection();
