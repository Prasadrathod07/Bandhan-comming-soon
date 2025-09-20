#!/usr/bin/env node

/**
 * Vercel Deployment Helper Script
 * This script helps prepare your project for Vercel deployment
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Preparing project for Vercel deployment...\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found. Make sure you are in the project root.');
  process.exit(1);
}

// Check if .env.local exists
if (!fs.existsSync('.env.local')) {
  console.log('⚠️  .env.local not found. Creating template...');
  
  const envTemplate = `# MongoDB Connection
MONGODB_URI=mongodb+srv://psychouser:Psycho%401234@psychometriccluster.jryoayj.mongodb.net/waiting_user?retryWrites=true&w=majority&appName=PsychometricCluster

# Database Name
DB_NAME=waiting_user

# Email Configuration (optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
`;

  fs.writeFileSync('.env.local', envTemplate);
  console.log('✅ Created .env.local template');
}

// Check if .gitignore exists
if (!fs.existsSync('.gitignore')) {
  console.log('⚠️  .gitignore not found. Creating one...');
  
  const gitignore = `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Next.js
.next/
out/

# Environment variables
.env*.local

# Vercel
.vercel

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
`;

  fs.writeFileSync('.gitignore', gitignore);
  console.log('✅ Created .gitignore');
}

// Check if vercel.json exists
if (!fs.existsSync('vercel.json')) {
  console.log('⚠️  vercel.json not found. Creating one...');
  
  const vercelConfig = {
    "version": 2,
    "builds": [
      {
        "src": "package.json",
        "use": "@vercel/next"
      }
    ],
    "env": {
      "MONGODB_URI": "@mongodb_uri",
      "DB_NAME": "@db_name"
    }
  };

  fs.writeFileSync('vercel.json', JSON.stringify(vercelConfig, null, 2));
  console.log('✅ Created vercel.json');
}

console.log('\n🎉 Project is ready for Vercel deployment!');
console.log('\n📋 Next steps:');
console.log('1. Push your code to GitHub');
console.log('2. Go to vercel.com and sign up');
console.log('3. Import your GitHub repository');
console.log('4. Add environment variables in Vercel dashboard:');
console.log('   - MONGODB_URI: Your MongoDB connection string');
console.log('   - DB_NAME: waiting_user');
console.log('5. Deploy! 🚀');
console.log('\n💡 Or use Vercel CLI:');
console.log('   npm i -g vercel');
console.log('   vercel');
console.log('\n✨ Happy deploying!');
