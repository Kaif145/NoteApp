# Notes App

A simple and elegant notes application built with Node.js, Express, and MongoDB.

## Features

- User authentication (Register/Login)
- Create, read, update, and delete notes
- Categorize notes (Personal, Work, Ideas, Todo)
- Pin important notes
- Responsive design
- Secure password handling with bcryptjs
- JWT-based authentication

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Frontend:** EJS, HTML, CSS
- **Authentication:** JWT, bcryptjs
- **Other:** Cookie-parser, Dotenv

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd notes-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:

   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/notes-app
   JWT_SECRET=your-secret-key-here
   NODE_ENV=development
   ```

5. Start MongoDB server (if running locally):

   ```bash
   mongod
   ```

6. Run the application:

   ```bash
   npm start
   ```

   For development with auto-reload:

   ```bash
   npm run dev
   ```

7. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
notes-app/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── authController.js  # Authentication logic
│   └── noteController.js  # Note operations logic
├── middleware/
│   ├── authMiddleware.js  # JWT verification
│   └── errorMiddleware.js # Error handling
├── models/
│   ├── User.js           # User schema
│   └── Note.js           # Note schema
├── routes/
│   ├── authRoutes.js     # Auth endpoints
│   └── noteRoutes.js     # Note endpoints
├── views/
│   ├── layouts/
│   │   └── main.ejs      # Main layout
│   ├── login.ejs         # Login page
│   ├── register.ejs      # Register page
│   ├── dashboard.ejs     # Dashboard page
│   └── noteForm.ejs      # Note form page
├── public/
│   └── css/
│       └── style.css     # Styles
├── app.js                # Main application file
├── package.json          # Project dependencies
├── .env.example          # Example environment variables
└── README.md             # Project documentation
```

## Usage

### Register a New Account

1. Navigate to the register page
2. Enter your username, email, and password
3. Click "Register"

### Login

1. Navigate to the login page
2. Enter your email and password
3. Click "Login"

### Create a Note

1. Click "New Note" in the navigation
2. Enter the title, select a category, and write your content
3. Click "Create Note"

### Edit a Note

1. Click "Edit" on any note in the dashboard
2. Modify the content
3. Click "Update Note"

### Delete a Note

1. Click "Delete" on any note in the dashboard
2. Confirm the deletion

### Pin a Note

1. Click the pin icon on any note in the dashboard
2. The note will move to the top

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login a user
- `GET /auth/logout` - Logout a user

### Notes

- `GET /notes` - Get all notes (requires authentication)
- `GET /notes/new` - Get note creation form
- `POST /notes` - Create a new note
- `GET /notes/:id` - Get a specific note
- `POST /notes/:id` - Update a note
- `GET /notes/:id/delete` - Delete a note
- `POST /notes/:id/pin` - Toggle pin status

## Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for secure authentication
- HTTP-only cookies for token storage
- MongoDB injection prevention with Mongoose
- CORS-ready structure

## Future Enhancements

- Search functionality
- Note sharing
- Dark mode
- Markdown support
- Note export (PDF, Word)
- Collaboration features
- Advanced categorization

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod`
- Check the MONGODB_URI in your `.env` file
- Verify MongoDB is installed and properly configured

### Port Already in Use

- Change the PORT in `.env` file
- Or kill the process using the port

### Module Not Found

- Run `npm install` to ensure all dependencies are installed
- Check that you're in the correct project directory

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the ISC License.

## Author

Kaifur Rahaman

## Support

For support, email kaifur.rahaman.145@gamil.com or open an issue in the repository.
