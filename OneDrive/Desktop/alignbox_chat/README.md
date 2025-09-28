# Alignbox Chat

A real-time chat application built with Node.js, Express, Socket.io, and MySQL. This project allows users to send messages in real-time, with options for anonymous posting and message history retrieval.

## Features

- **Real-time Messaging**: Instant message delivery using Socket.io.
- **Anonymous Mode**: Users can toggle between anonymous and named messaging.
- **Message History**: Retrieve and display the last 100 messages.
- **Responsive UI**: Simple and clean chat interface.
- **Database Integration**: Messages stored in MySQL database.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Real-time Communication**: Socket.io
- **Database**: MySQL
- **Frontend**: HTML, CSS, JavaScript
- **Other**: CORS, dotenv for environment variables

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd alignbox-chat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   - Create a MySQL database.
   - Run the schema script:
     ```bash
     mysql -u your_username -p < schema.sql
     ```

4. Create a `.env` file in the root directory with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=your_db_user
   DB_PASS=your_db_password
   DB_NAME=alignbox_chat
   PORT=3000
   ```

## Running the Application

- For production:
  ```bash
  npm start
  ```

- For development (with nodemon):
  ```bash
  npm run dev
  ```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## Usage

1. Open your browser and navigate to `http://localhost:3000`.
2. Toggle the "Anonymous" checkbox to switch between anonymous and named mode.
3. Enter your name if not anonymous.
4. Type a message and press Enter or click the send button.
5. Messages will appear in real-time for all connected users.

## API Endpoints

- `GET /api/messages`: Retrieve the last 100 messages.
- `POST /api/messages`: Send a new message (fallback for REST).

## Project Structure

```
alignbox-chat/
├── server.js          # Main server file
├── db.js              # Database connection
├── schema.sql         # Database schema
├── package.json       # Dependencies and scripts
├── public/
│   ├── index.html     # Main HTML page
│   ├── style.css      # Stylesheet
│   └── app.js         # Frontend JavaScript
└── README.md          # This file
```

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

## License

This project is licensed under the MIT License.
