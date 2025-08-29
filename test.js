const axios = require('axios');

const API_URL = 'http://localhost:3000/bfhl';

// Test cases from the problem statement
const testCases = [
    {
        name: 'Example A',
        data: ["a", "1", "334", "4", "R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334", "4"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        }
    },
    {
        name: 'Example B',
        data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2", "4", "92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103",
            concat_string: "ByA"
        }
    },
    {
        name: 'Example C',
        data: ["A", "ABcD", "DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A", "ABCD", "DOE"],
            special_characters: [],
            sum: "0",
            concat_string: "EoDdCbAa"
        }
    }
];

async function runTests() {
    console.log('🧪 Running API Tests...\n');

    for (const testCase of testCases) {
        try {
            console.log(`Testing ${testCase.name}:`);
            console.log(`Input: ${JSON.stringify(testCase.data)}`);
            
            const response = await axios.post(API_URL, {
                data: testCase.data
            });

            console.log(`✅ Response received:`);
            console.log(JSON.stringify(response.data, null, 2));
            console.log('---\n');

        } catch (error) {
            console.log(`❌ Error in ${testCase.name}:`, error.message);
            if (error.response) {
                console.log('Response data:', error.response.data);
            }
            console.log('---\n');
        }
    }

    // Test GET endpoint
    try {
        console.log('Testing GET /bfhl:');
        const getResponse = await axios.get(API_URL);
        console.log('✅ GET Response:', JSON.stringify(getResponse.data, null, 2));
    } catch (error) {
        console.log('❌ Error in GET test:', error.message);
    }
}

// Add axios as dependency if not already installed
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { runTests };
