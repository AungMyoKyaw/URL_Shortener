# URL Shortener

A simple URL shortener service built with Node.js, Express, and MongoDB.

## Features

- Create shortened URLs from valid URLs
- Redirect short URLs to original URLs
- Simple REST API

## Prerequisites

- Node.js (v14 or higher recommended)
- MongoDB database

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/aungmyokyaw/URL_Shortener.git
   cd URL_Shortener
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=8080
   MONGODB_URI=mongodb://your-mongodb-connection-string
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Usage

### Shorten a URL

**Endpoint:** `GET /new/:url`

Replace `:url` with the URL you want to shorten.

**Example:**
```
GET /new/https://www.google.com
```

**Response:**
```json
{
  "original_url": "https://www.google.com",
  "short_url": "http://localhost:8080/abc123"
}
```

### Redirect to Original URL

**Endpoint:** `GET /:id`

Replace `:id` with the short URL identifier.

**Example:**
```
GET /abc123
```

This will redirect to the original URL.

## Project Structure

```
URL_Shortener/
  ├── public/
  │   └── index.html    # Landing page
  ├── server.js         # Main server file
  ├── package.json      # Project dependencies
  └── .env              # Environment variables (not included in repo)
```

## Dependencies

- [express](https://www.npmjs.com/package/express) - Web framework
- [mongodb](https://www.npmjs.com/package/mongodb) - MongoDB driver
- [shortid](https://www.npmjs.com/package/shortid) - Short ID generator
- [valid-url](https://www.npmjs.com/package/valid-url) - URL validation

## License

ISC

## Author

Aung Myo Kyaw
