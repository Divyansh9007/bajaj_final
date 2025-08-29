# BFHL API - VIT Full Stack Question Paper Solution

A REST API built with Node.js and Express that processes arrays according to VIT specifications.

## Features

- Processes input arrays and categorizes elements
- Separates odd and even numbers
- Converts alphabets to uppercase
- Identifies special characters
- Calculates sum of all numbers
- Creates concatenated string with alternating caps in reverse order

## API Endpoints

### POST /bfhl
Processes an array and returns categorized data.

**Request Body:**
```json
{
    "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
    "is_success": true,
    "user_id": "john_doe_17091999",
    "email": "john@xyz.com",
    "roll_number": "ABCD123",
    "odd_numbers": ["1"],
    "even_numbers": ["334", "4"],
    "alphabets": ["A", "R"],
    "special_characters": ["$"],
    "sum": "339",
    "concat_string": "Ra"
}
```

### GET /bfhl
Returns basic API information.

### GET /health
Health check endpoint.

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd bfhl-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update user information:**
   Edit the `USER_INFO` object in `server.js` with your details:
   ```javascript
   const USER_INFO = {
       full_name: "your_name", // Your full name in lowercase
       birth_date: "ddmmyyyy", // Your birth date
       email: "your@email.com", // Your email
       roll_number: "YOUR123" // Your college roll number
   };
   ```

4. **Run the server:**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Test the API:**
   The server will run on `http://localhost:3000`

## Testing Examples

### Example A
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R", "$"]}'
```

### Example B
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["2","a", "y", "4", "&", "-", "*", "5","92","b"]}'
```

### Example C
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["A","ABcD","DOE"]}'
```

## Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Railway
1. Connect your GitHub repository to Railway
2. Deploy automatically

### Render
1. Connect your GitHub repository to Render
2. Set build command: `npm install`
3. Set start command: `npm start`

## Project Structure

```
bfhl-api/
├── server.js          # Main application file
├── package.json       # Project dependencies and scripts
├── README.md         # Project documentation
└── vercel.json       # Vercel deployment configuration
```

## Error Handling

The API includes comprehensive error handling for:
- Invalid input data
- Malformed requests
- Server errors
- 404 routes

## License

MIT License
