// Simple script to test the API endpoint
const fetch = require('node-fetch');

async function testGemApi() {
  try {
    // Test GET endpoint with a valid ID
    const response = await fetch('http://localhost:3000/api/gems/15');
    const data = await response.json();
    
    console.log('API Response:', data);
    console.log('Test completed successfully');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testGemApi();
