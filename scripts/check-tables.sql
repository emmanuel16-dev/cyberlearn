-- ============================================================
-- Supabase Database Table Check Script
-- Run this directly in Supabase SQL Editor
-- ============================================================

-- 1. Check current database and user
SELECT 
    current_database() as "Database Name",
    current_user as "Current User",
    version() as "PostgreSQL Version";

-- 2. List all tables in public schema
SELECT 
    table_name as "Table Name",
    table_type as "Type"
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- 3. Count records in each table (if tables exist)
-- Uncomment the tables that exist to see counts

-- SELECT 'User' as table_name, COUNT(*) as record_count FROM "User"
-- UNION ALL
-- SELECT 'Account', COUNT(*) FROM "Account"
-- UNION ALL
-- SELECT 'Session', COUNT(*) FROM "Session"
-- UNION ALL
-- SELECT 'VerificationToken', COUNT(*) FROM "VerificationToken"
-- UNION ALL
-- SELECT 'QuizResult', COUNT(*) FROM "QuizResult"
-- UNION ALL
-- SELECT 'Achievement', COUNT(*) FROM "Achievement"
-- UNION ALL
-- SELECT 'UserAchievement', COUNT(*) FROM "UserAchievement"
-- UNION ALL
-- SELECT 'LearningPath', COUNT(*) FROM "LearningPath"
-- UNION ALL
-- SELECT 'Module', COUNT(*) FROM "Module"
-- UNION ALL
-- SELECT 'UserProgress', COUNT(*) FROM "UserProgress";

-- 4. Check User table structure (if exists)
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_name = 'User'
-- ORDER BY ordinal_position;

-- 5. Check for admin users (if User table exists)
-- SELECT id, email, role, "createdAt"
-- FROM "User"
-- WHERE role = 'admin';

-- 6. List all users (if User table exists)
-- SELECT id, email, role, "createdAt"
-- FROM "User"
-- ORDER BY "createdAt" DESC
-- LIMIT 10;

-- ============================================================
-- INSTRUCTIONS:
-- 1. Run the first two queries (they're safe)
-- 2. If tables exist, uncomment and run the count query
-- 3. Uncomment other queries as needed
-- ============================================================
