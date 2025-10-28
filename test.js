// Simple test script for the API
import handler from './api/tier.js';

// Mock Request and Response
class MockRequest {
  constructor(query) {
    this.query = query;
    this.method = 'GET';
  }
}

class MockResponse {
  constructor() {
    this.statusCode = 200;
    this.headers = {};
    this.body = null;
  }

  status(code) {
    this.statusCode = code;
    return this;
  }

  setHeader(key, value) {
    this.headers[key] = value;
  }

  json(data) {
    this.body = data;
    console.log(`\nStatus: ${this.statusCode}`);
    console.log(JSON.stringify(data, null, 2));
  }

  end() {
    console.log('Response ended');
  }
}

async function testAPI() {
  console.log('='.repeat(60));
  console.log('DAO Tier Badges API - Local Test');
  console.log('='.repeat(60));

  // Test 1: Your wallet (Explorer)
  console.log('\nTest 1: Your wallet (Explorer tier)');
  const req1 = new MockRequest({ address: '0x0fbF3CBC43A7aD32528e7790cDb7b18FE404955b' });
  const res1 = new MockResponse();
  await handler(req1, res1);

  // Test 2: Pathfinder tier
  console.log('\n' + '='.repeat(60));
  console.log('\nTest 2: Pathfinder tier (1000 XP)');
  const req2 = new MockRequest({ address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0' });
  const res2 = new MockResponse();
  await handler(req2, res2);

  // Test 3: Artisan tier
  console.log('\n' + '='.repeat(60));
  console.log('\nTest 3: Artisan tier (5000 XP)');
  const req3 = new MockRequest({ address: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4' });
  const res3 = new MockResponse();
  await handler(req3, res3);

  // Test 4: Unknown address (defaults to Explorer)
  console.log('\n' + '='.repeat(60));
  console.log('\nTest 4: Unknown address (default Explorer)');
  const req4 = new MockRequest({ address: '0x1234567890123456789012345678901234567890' });
  const res4 = new MockResponse();
  await handler(req4, res4);

  // Test 5: Invalid address
  console.log('\n' + '='.repeat(60));
  console.log('\nTest 5: Invalid address format');
  const req5 = new MockRequest({ address: 'invalid' });
  const res5 = new MockResponse();
  await handler(req5, res5);

  // Test 6: Missing address
  console.log('\n' + '='.repeat(60));
  console.log('\nTest 6: Missing address parameter');
  const req6 = new MockRequest({});
  const res6 = new MockResponse();
  await handler(req6, res6);

  console.log('\n' + '='.repeat(60));
  console.log('✅ All tests completed!');
  console.log('='.repeat(60));
  console.log('\nNext steps:');
  console.log('1. Deploy to Vercel: npm run deploy');
  console.log('2. Test live URL: https://your-app.vercel.app/api/tier?address=0x...');
  console.log('3. Configure Guild.xyz with your API URL');
}

testAPI().catch(console.error);
