# 🔧 Database Diagnostic Scripts

This folder contains safe diagnostic scripts to check your Supabase database connection and tables.

## 📁 Available Scripts

### 1. `check-supabase-db.js` - Node.js Diagnostic Script

**What it does:**
- ✅ Tests database connection
- ✅ Checks if all required tables exist
- ✅ Counts records in each table
- ✅ Shows sample users
- ✅ Displays database information
- ✅ Provides helpful error diagnosis

**How to run:**

```bash
# Make sure you have DATABASE_URL set in your environment
# You can create a .env file with your Supabase connection string

# Run the script
node scripts/check-supabase-db.js
```

**For production (Vercel) database:**
```bash
# Set your production DATABASE_URL temporarily
$env:DATABASE_URL="your-supabase-connection-string"
node scripts/check-supabase-db.js
```

**Expected Output:**
```
🔍 Starting Supabase Database Diagnostics...
============================================================

📡 TEST 1: Database Connection
------------------------------------------------------------
✅ Successfully connected to database

📊 TEST 2: Table Existence Check
------------------------------------------------------------
✅ User                 - EXISTS (5 records)
✅ Account              - EXISTS (0 records)
✅ Session              - EXISTS (2 records)
...
```

---

### 2. `check-tables.sql` - SQL Script for Supabase

**What it does:**
- ✅ Shows current database name and user
- ✅ Lists all tables in your database
- ✅ Provides commented queries to check data
- ✅ 100% safe - only reads data, never modifies

**How to run:**

1. Go to your **Supabase Dashboard**
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the contents of `check-tables.sql`
5. Click **Run** (or press Ctrl+Enter)

**What to look for:**
- If you see tables like `User`, `Account`, `Session` → ✅ Database is set up
- If you see no tables or empty results → ❌ Need to run migrations

---

## 🚨 Common Issues & Solutions

### Issue 1: "Tenant or user not found"

**Cause:** Wrong DATABASE_URL or invalid credentials

**Solution:**
1. Go to Supabase → Settings → Database
2. Copy the **Transaction pooler** connection string
3. Update your DATABASE_URL in Vercel
4. Redeploy

---

### Issue 2: No tables found

**Cause:** Database schema not created

**Solution:**
```bash
# Run Prisma migration
npx prisma db push

# Or generate and deploy
npx prisma generate
npx prisma migrate deploy
```

---

### Issue 3: Cannot connect locally

**Cause:** DATABASE_URL not set in local environment

**Solution:**
Create `.env` file in project root:
```env
DATABASE_URL="your-supabase-connection-string"
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3001"
```

---

## 📊 Understanding the Output

### ✅ Healthy Database
```
✅ Existing tables: 10/10
✅ All tables exist! Database is properly configured.
```

### ⚠️ Missing Tables
```
❌ Missing tables: 5/10
⚠️  WARNING: Some tables are missing!
   You need to run: npx prisma db push
```

### ❌ Connection Failed
```
❌ FATAL ERROR: Cannot connect to database
Error: Tenant or user not found
```

---

## 🔐 Security Notes

- ✅ These scripts are **read-only** - they never modify data
- ✅ Passwords are masked in output
- ✅ Safe to run in production
- ✅ No destructive operations

---

## 💡 Tips

1. **Run locally first** - Test with your local database before checking production
2. **Check Supabase status** - Ensure your Supabase project is active
3. **Verify connection string** - Use Transaction pooler (port 6543) for Vercel
4. **URL encode passwords** - If password has special characters like `@`, `#`, `&`

---

## 🆘 Need Help?

If diagnostics show errors:

1. **Check Supabase Dashboard** - Is your project active?
2. **Verify Environment Variables** - Are they set correctly in Vercel?
3. **Review Connection String** - Does it match Supabase settings?
4. **Check Logs** - Look at Vercel function logs for details

---

**Created for:** CyberSecure Learning Platform  
**Purpose:** Database diagnostics and troubleshooting  
**Safe to run:** Yes - read-only operations only
