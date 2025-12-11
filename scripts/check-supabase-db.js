/**
 * Supabase Database Diagnostic Script
 * 
 * This script safely checks:
 * 1. Database connection
 * 2. Existing tables
 * 3. Table schemas
 * 4. Sample data counts
 * 
 * Usage: node scripts/check-supabase-db.js
 */

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
})

async function checkDatabase() {
  console.log('🔍 Starting Supabase Database Diagnostics...\n')
  console.log('=' .repeat(60))

  try {
    // Test 1: Basic Connection
    console.log('\n📡 TEST 1: Database Connection')
    console.log('-'.repeat(60))
    await prisma.$connect()
    console.log('✅ Successfully connected to database')

    // Test 2: Check if tables exist by querying each model
    console.log('\n📊 TEST 2: Table Existence Check')
    console.log('-'.repeat(60))

    const tables = [
      { name: 'User', query: () => prisma.user.count() },
      { name: 'Account', query: () => prisma.account.count() },
      { name: 'Session', query: () => prisma.session.count() },
      { name: 'VerificationToken', query: () => prisma.verificationToken.count() },
      { name: 'QuizResult', query: () => prisma.quizResult.count() },
      { name: 'Achievement', query: () => prisma.achievement.count() },
      { name: 'UserAchievement', query: () => prisma.userAchievement.count() },
      { name: 'LearningPath', query: () => prisma.learningPath.count() },
      { name: 'Module', query: () => prisma.module.count() },
      { name: 'UserProgress', query: () => prisma.userProgress.count() },
    ]

    const tableResults = []

    for (const table of tables) {
      try {
        const count = await table.query()
        tableResults.push({ name: table.name, exists: true, count })
        console.log(`✅ ${table.name.padEnd(20)} - EXISTS (${count} records)`)
      } catch (error) {
        tableResults.push({ name: table.name, exists: false, error: error.message })
        console.log(`❌ ${table.name.padEnd(20)} - MISSING or ERROR`)
        console.log(`   Error: ${error.message.substring(0, 80)}...`)
      }
    }

    // Test 3: Check for users (most important table)
    console.log('\n👥 TEST 3: User Table Details')
    console.log('-'.repeat(60))
    
    try {
      const userCount = await prisma.user.count()
      console.log(`Total users: ${userCount}`)

      if (userCount > 0) {
        const users = await prisma.user.findMany({
          select: {
            id: true,
            email: true,
            role: true,
            createdAt: true,
          },
          take: 5,
        })

        console.log('\nSample users (first 5):')
        users.forEach((user, index) => {
          console.log(`  ${index + 1}. ${user.email} (${user.role}) - Created: ${user.createdAt.toISOString().split('T')[0]}`)
        })

        // Check for admin users
        const adminCount = await prisma.user.count({
          where: { role: 'admin' }
        })
        console.log(`\n👑 Admin users: ${adminCount}`)
      } else {
        console.log('⚠️  No users found in database')
      }
    } catch (error) {
      console.log('❌ Cannot query User table')
      console.log(`   Error: ${error.message}`)
    }

    // Test 4: Database Info
    console.log('\n🗄️  TEST 4: Database Information')
    console.log('-'.repeat(60))
    
    try {
      // Use raw query to get database info
      const dbInfo = await prisma.$queryRaw`
        SELECT 
          current_database() as database_name,
          current_user as current_user,
          version() as postgres_version
      `
      
      console.log('Database Name:', dbInfo[0].database_name)
      console.log('Current User:', dbInfo[0].current_user)
      console.log('PostgreSQL Version:', dbInfo[0].postgres_version.split(',')[0])
    } catch (error) {
      console.log('⚠️  Could not retrieve database info')
      console.log(`   Error: ${error.message}`)
    }

    // Summary
    console.log('\n' + '='.repeat(60))
    console.log('📋 SUMMARY')
    console.log('='.repeat(60))

    const existingTables = tableResults.filter(t => t.exists).length
    const missingTables = tableResults.filter(t => !t.exists).length

    console.log(`✅ Existing tables: ${existingTables}/${tables.length}`)
    console.log(`❌ Missing tables: ${missingTables}/${tables.length}`)

    if (missingTables > 0) {
      console.log('\n⚠️  WARNING: Some tables are missing!')
      console.log('   You need to run: npx prisma db push')
      console.log('   Or apply migrations to create missing tables')
    } else {
      console.log('\n✅ All tables exist! Database is properly configured.')
    }

    // Connection string info (without password)
    console.log('\n🔗 Connection Info:')
    const dbUrl = process.env.DATABASE_URL || 'Not set'
    if (dbUrl !== 'Not set') {
      // Mask password in connection string
      const maskedUrl = dbUrl.replace(/:([^@]+)@/, ':****@')
      console.log(`   ${maskedUrl}`)
    } else {
      console.log('   ❌ DATABASE_URL environment variable not set')
    }

  } catch (error) {
    console.log('\n❌ FATAL ERROR: Cannot connect to database')
    console.log('='.repeat(60))
    console.log('Error Type:', error.constructor.name)
    console.log('Error Message:', error.message)
    
    if (error.message.includes('Tenant or user not found')) {
      console.log('\n🔧 DIAGNOSIS: Invalid Supabase credentials')
      console.log('   - Check your DATABASE_URL in Vercel environment variables')
      console.log('   - Verify the connection string in Supabase dashboard')
      console.log('   - Ensure you\'re using Transaction pooler (port 6543)')
      console.log('   - Confirm password is correct and URL-encoded if needed')
    } else if (error.message.includes('timeout')) {
      console.log('\n🔧 DIAGNOSIS: Connection timeout')
      console.log('   - Check your internet connection')
      console.log('   - Verify Supabase project is active')
      console.log('   - Check firewall settings')
    } else {
      console.log('\n🔧 DIAGNOSIS: Unknown connection error')
      console.log('   - Verify DATABASE_URL format')
      console.log('   - Check Supabase project status')
      console.log('   - Review full error above')
    }
  } finally {
    await prisma.$disconnect()
    console.log('\n' + '='.repeat(60))
    console.log('✅ Diagnostic complete. Connection closed.')
    console.log('='.repeat(60) + '\n')
  }
}

// Run the diagnostic
checkDatabase()
  .catch((error) => {
    console.error('Unexpected error:', error)
    process.exit(1)
  })
