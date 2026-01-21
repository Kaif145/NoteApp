#!/usr/bin/env node

const crypto = require('crypto');

// Generate a secure random JWT secret
const jwtSecret = crypto.randomBytes(32).toString('hex');

console.log('\n=== JWT Secret Generated ===\n');
console.log('Copy this to your .env file:\n');
console.log(`JWT_SECRET=${jwtSecret}\n`);
console.log('=== Keep this secret safe! ===\n');
