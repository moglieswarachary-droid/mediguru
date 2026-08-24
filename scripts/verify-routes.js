/**
 * SwasthyaSetu Route Verification Script
 */

const http = require('http');

const routes = [
  '/',
  '/hospitals',
  '/emergency',
  '/highway-response',
  '/schemes',
  '/telemedicine',
  '/portals/patient',
  '/portals/govt-hospital',
  '/portals/private-hospital',
  '/portals/doctor',
  '/portals/ambulance',
  '/portals/insurance',
  '/portals/admin',
  '/portals/superadmin',
];

async function checkRoute(path) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:3000${path}`, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        const isSuccess = res.statusCode === 200;
        resolve({
          path,
          statusCode: res.statusCode,
          success: isSuccess,
          contentLength: data.length,
          hasBrand: data.includes('SwasthyaSetu') || data.includes('स्वास्थ्यसेतु'),
        });
      });
    });

    req.on('error', (err) => {
      resolve({ path, statusCode: 0, success: false, error: err.message });
    });
  });
}

async function verifyAll() {
  console.log('====================================================');
  console.log('🌐 Verifying SwasthyaSetu Next.js Routes on Port 3000...');
  console.log('====================================================\n');

  let passed = 0;
  for (const route of routes) {
    const res = await checkRoute(route);
    if (res.success) {
      console.log(`✅ [200 OK] ${route.padEnd(28)} (${res.contentLength} bytes)`);
      passed++;
    } else {
      console.error(`❌ [FAILED] ${route} -> Status: ${res.statusCode} ${res.error || ''}`);
    }
  }

  console.log('\n====================================================');
  console.log(`📊 Result: ${passed}/${routes.length} Routes Live & Responding 200 OK`);
  console.log('====================================================\n');

  if (passed === routes.length) {
    console.log('🎉 Full Web Application is Live, Verified, and Functional!');
    process.exit(0);
  } else {
    process.exit(1);
  }
}

verifyAll();
