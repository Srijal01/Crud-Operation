# User Management CRUD Application

A modern, beautiful, and fully functional CRUD (Create, Read, Update, Delete) application built with **Next.js 14** and **React 18**.

## Features

- ✅ **Create Users** - Add new users with name and email validation
- ✅ **Read Users** - Display all users in a beautiful grid layout
- ✅ **Delete Users** - Remove users with confirmation dialog
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **Beautiful UI** - Modern gradient design with smooth animations
- ✅ **Loading States** - User feedback during data fetching
- ✅ **Duplicate Prevention** - Prevents duplicate email entries

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd CRUD_Operation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
CRUD_Operation/
├── app/
│   ├── layout.js              # Root layout with metadata
│   ├── page.js                # Main page with form and user list
│   ├── globals.css            # Global styles
│   ├── page.css               # Page-specific styles
│   └── api/
│       └── users/
│           ├── route.js       # GET (fetch all), POST (create user)
│           └── [id]/
│               └── route.js   # DELETE (remove user), GET (fetch by ID)
├── package.json               # Project dependencies and scripts
├── .gitignore                 # Git ignore file
└── README.md                  # This file
```

## 🔌 API Endpoints

### GET /api/users
Retrieves all users

**Response:**
```json
[
  { "id": 1, "name": "Ram Kumar", "email": "ram@gmail.com" },
  { "id": 2, "name": "Shyam Singh", "email": "shyam@gmail.com" }
]
```

### POST /api/users
Creates a new user

**Request Body:**
```json
{ "name": "John Doe", "email": "john@example.com" }
```

**Validation:**
- Name must be at least 2 characters
- Email must be valid format
- Email must be unique (case-insensitive)

**Response:** `201 Created` with new user object

### GET /api/users/[id]
Retrieves a specific user by ID

**Response:**
```json
{ "id": 1, "name": "Ram Kumar", "email": "ram@gmail.com" }
```

### DELETE /api/users/[id]
Deletes a user by ID

**Response:** `200 OK` with deletion confirmation

## UI/UX Features

- **Beautiful Gradient Design** - Purple to pink gradient backgrounds
- **Smooth Animations** - Fade-in and slide animations
- **Card Layout** - Modern card-based design
- **Responsive Grid** - Auto-adjusting grid on mobile
- **Form Validation** - Real-time visual feedback
- **Success/Error Messages** - Clear feedback messages
- **Hover Effects** - Interactive hover states
- **Loading States** - Shows loading indicator while fetching

## Form Validation

The application validates both client-side and server-side:

**Client-Side:**
- Name length (minimum 2 characters)
- Valid email format
- Required fields

**Server-Side:**
- Name not empty and valid length
- Valid email format
- No duplicate emails

## Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **CSS3** - Modern styling with gradients and animations
- **JavaScript ES6+** - Modern JavaScript

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## State Management

The application uses React hooks for state management:
- `useState` - Managing users, form inputs, loading, and messages
- `useEffect` - Fetching users on component mount

## Production Notes

**Important:** This application uses in-memory storage. Data is reset on server restart.

### For Production:
1. Replace in-memory storage with a database (MongoDB, PostgreSQL, etc.)
2. Add authentication and authorization
3. Implement API rate limiting
4. Add request logging and monitoring
5. Use environment variables for configuration
6. Deploy using Vercel, AWS, or your preferred hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available for personal and commercial use.

## Future Enhancements

- [ ] Edit user functionality
- [ ] Search and filter users
- [ ] Pagination
- [ ] User avatar uploads
- [ ] User roles and permissions
- [ ] Dark mode support
- [ ] Export to CSV/Excel
- [ ] API documentation (Swagger)
- [ ] Unit and integration tests

## Support

For issues or questions, please open an GitHub issue or contact the developer.

---

**Made with ❤️ using Next.js**

© 2025 Srijal Dangol. All rights reserved.
