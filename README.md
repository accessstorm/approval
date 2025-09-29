# 🚀 Real-Time Approval System

A comprehensive, full-stack, real-time approval system built with the MERN stack (MongoDB, Express.js, React, Node.js) and Socket.IO for instant communication. This application enables seamless workflow management between clients who submit approval requests and hosts who review and approve them.

## ✨ Features

### 🔄 Real-Time Communication
- **Instant Notifications**: Real-time updates when requests are submitted, approved, or rejected
- **Live Dashboard Updates**: No page refresh needed - see changes instantly
- **Socket.IO Integration**: Bidirectional communication between client and server
- **Room-Based Messaging**: Targeted notifications to specific user groups

### 👥 Dual User Roles
- **Client Dashboard**: Submit and track approval requests
- **Host Dashboard**: Review, approve, or reject incoming requests
- **Role-Based Navigation**: Easy switching between client and host views
- **Separate Workflows**: Optimized interfaces for each user type

### 🎨 Modern User Interface
- **Clean, Minimalist Design**: Uncluttered interface following modern UX principles
- **Yellow Accent Theme**: Custom color scheme with #ffda03 primary color
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Interactive Components**: Modals, cards, and smooth transitions
- **Toast Notifications**: User-friendly feedback for all actions

### 📋 Request Management
- **Comprehensive Request Tracking**: Full lifecycle from submission to completion
- **Status Indicators**: Clear visual status (Pending, Approved, Rejected)
- **Rejection Reasons**: Detailed feedback when requests are rejected
- **Request History**: Complete audit trail with timestamps
- **Expandable Details**: Click to view full request information

## 🛠️ Technology Stack

### Frontend Technologies
- **React 18**: Latest React with hooks and modern patterns
- **Vite**: Lightning-fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **React Router DOM**: Client-side routing for navigation
- **Socket.IO Client**: Real-time communication library
- **React Toastify**: Beautiful toast notifications
- **Axios**: HTTP client for API requests
- **Date-fns**: Modern date utility library

### Backend Technologies
- **Node.js**: JavaScript runtime environment
- **Express.js**: Fast, unopinionated web framework
- **MongoDB**: NoSQL document database
- **Mongoose**: MongoDB object modeling for Node.js
- **Socket.IO**: Real-time bidirectional event-based communication
- **CORS**: Cross-Origin Resource Sharing middleware
- **Dotenv**: Environment variable management

### Development Tools
- **Nodemon**: Auto-restart server during development
- **Concurrently**: Run multiple commands simultaneously
- **ESLint**: Code linting and formatting
- **PostCSS**: CSS processing with Autoprefixer

## 📁 Project Structure

```
approval-system/
├── 📁 client/                    # React frontend application
│   ├── 📁 public/               # Static assets
│   ├── 📁 src/
│   │   ├── 📁 components/       # React components
│   │   │   ├── 📄 App.jsx              # Main application component
│   │   │   ├── 📄 Layout.jsx           # Navigation and layout wrapper
│   │   │   ├── 📄 ClientDashboard.jsx  # Client request management
│   │   │   ├── 📄 HostDashboard.jsx    # Host approval management
│   │   │   ├── 📄 CreateRequestModal.jsx # Request creation modal
│   │   │   ├── 📄 RequestCard.jsx      # Individual request display
│   │   │   ├── 📄 PendingRequestCard.jsx # Pending request display
│   │   │   ├── 📄 ConfirmationModal.jsx # Approval/rejection confirmation
│   │   │   └── 📄 RejectionModal.jsx   # Rejection reason input
│   │   ├── 📁 hooks/            # Custom React hooks
│   │   │   └── 📄 useSocket.js         # Socket.IO connection hook
│   │   ├── 📁 services/         # API and external services
│   │   │   └── 📄 api.js              # Axios API configuration
│   │   ├── 📄 main.jsx          # Application entry point
│   │   ├── 📄 App.jsx           # Root component with routing
│   │   └── 📄 index.css         # Global styles and Tailwind imports
│   ├── 📄 index.html            # HTML template
│   ├── 📄 package.json          # Frontend dependencies
│   ├── 📄 vite.config.js        # Vite configuration
│   ├── 📄 tailwind.config.js    # Tailwind CSS configuration
│   └── 📄 postcss.config.js     # PostCSS configuration
├── 📁 server/                   # Node.js backend application
│   ├── 📁 config/              # Configuration files
│   │   └── 📄 database.js            # MongoDB connection setup
│   ├── 📁 models/              # Mongoose data models
│   │   └── 📄 ApprovalRequest.js     # Request schema definition
│   ├── 📁 routes/              # Express.js API routes
│   │   └── 📄 requests.js            # Request CRUD operations
│   ├── 📄 server.js            # Main server file with Socket.IO
│   ├── 📄 package.json         # Backend dependencies
│   └── 📄 .env                 # Environment variables (create this)
├── 📄 package.json             # Root package.json with scripts
├── 📄 README.md               # This documentation file
└── 📄 .gitignore              # Git ignore rules
```

### 📋 Component Architecture

#### Frontend Components
- **`App.jsx`**: Main application with routing and toast container
- **`Layout.jsx`**: Navigation bar and page layout wrapper
- **`ClientDashboard.jsx`**: Client interface for managing requests
- **`HostDashboard.jsx`**: Host interface for reviewing requests
- **`CreateRequestModal.jsx`**: Modal for submitting new requests
- **`RequestCard.jsx`**: Display component for individual requests
- **`PendingRequestCard.jsx`**: Specialized card for pending requests
- **`ConfirmationModal.jsx`**: Confirmation dialog for approve/reject actions
- **`RejectionModal.jsx`**: Modal for entering rejection reasons

#### Backend Structure
- **`server.js`**: Express server with Socket.IO integration
- **`database.js`**: MongoDB connection configuration
- **`ApprovalRequest.js`**: Mongoose schema for request data
- **`requests.js`**: API routes for CRUD operations

## 🚀 Setup Instructions

### 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one of the following:
  - **Local MongoDB**: [Download and install](https://www.mongodb.com/try/download/community)
  - **MongoDB Atlas**: [Free cloud database](https://www.mongodb.com/atlas)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for version control)

### 🔧 Installation Steps

#### Option 1: Quick Setup (Recommended)

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd approval-system
   ```

2. **Install all dependencies at once:**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables:**
   Create a `.env` file in the `server` directory:
   ```bash
   # For local MongoDB
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/approval-system
   NODE_ENV=development
   
   # For MongoDB Atlas (replace with your connection string)
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/approval-system
   ```

4. **Start MongoDB:**
   - **Local MongoDB**: Start the MongoDB service
   - **MongoDB Atlas**: Ensure your cluster is running and accessible

5. **Start both servers:**
   ```bash
   npm run dev
   ```
   
   This command will start:
   - Backend server on `http://localhost:5000`
   - Frontend development server on `http://localhost:5173`

#### Option 2: Manual Setup

If you prefer to set up each part separately:

1. **Backend setup:**
   ```bash
   cd server
   npm install
   # Create .env file with environment variables
   npm run dev
   ```

2. **Frontend setup (in a new terminal):**
   ```bash
   cd client
   npm install
   npm run dev
   ```

### 🌐 Access the Application

Once both servers are running:

1. **Open your browser** and navigate to `http://localhost:5173`
2. **Client Dashboard**: Go to `/client` to submit and track requests
3. **Host Dashboard**: Go to `/host` to review and approve requests

### 🔍 Troubleshooting

#### Common Issues:

1. **Port already in use:**
   ```bash
   # Kill process using port 5000
   npx kill-port 5000
   # Kill process using port 5173
   npx kill-port 5173
   ```

2. **MongoDB connection issues:**
   - Ensure MongoDB is running locally
   - Check your connection string in `.env`
   - Verify network access for MongoDB Atlas

3. **Dependencies issues:**
   ```bash
   # Clear npm cache and reinstall
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Socket.IO connection issues:**
   - Check that both frontend and backend are running
   - Verify CORS settings in `server/server.js`
   - Check browser console for connection errors

## 📖 Usage Guide

### 🎯 Getting Started

1. **Access the application:**
   - Open your browser and navigate to `http://localhost:5173`
   - The application will automatically redirect to the client dashboard

2. **Navigation:**
   - Use the navigation bar to switch between Client and Host dashboards
   - Both dashboards are accessible without authentication for development purposes

### 👤 Client Dashboard (`/client`)

The client dashboard is designed for users who need to submit approval requests:

#### 📋 Viewing Requests
- **Request List**: See all your submitted requests in chronological order
- **Status Indicators**: Visual status badges (Pending ⏳, Approved ✅, Rejected ❌)
- **Timestamps**: Relative time display (e.g., "2 hours ago")
- **Request Details**: Click to view full information and drive links

#### ➕ Creating New Requests
1. **Click "Create New Approval"** button (prominent yellow button)
2. **Fill out the modal form:**
   - **Drive Link**: Paste your Google Drive link (URL validation included)
   - **Information**: Describe the purpose and context of your request
3. **Submit**: Click "Send" to submit the request
4. **Confirmation**: Toast notification confirms successful submission

#### 🔔 Real-Time Updates
- **Instant Notifications**: Receive toast notifications when requests are processed
- **Status Changes**: See status updates without refreshing the page
- **Rejection Feedback**: View detailed rejection reasons when applicable

### 🏢 Host Dashboard (`/host`)

The host dashboard is designed for administrators who review and approve requests:

#### 📊 Dashboard Overview
- **Pending Counter**: See the number of pending requests at a glance
- **Request Queue**: All pending requests displayed as expandable cards
- **Real-Time Alerts**: Instant notifications when new requests arrive

#### 🔍 Reviewing Requests
1. **Request Cards**: Each pending request is displayed as a card
2. **Expand Details**: Click the "+" button to view full request information
3. **Drive Link Access**: Click links to open Google Drive files directly
4. **Information Review**: Read the full context and purpose of each request

#### ✅ Approval Process
1. **Click "Approve"** on the expanded request
2. **Confirmation Modal**: Confirm your decision with "Yes, Approve"
3. **Instant Update**: Request status changes to "Approved"
4. **Client Notification**: Client receives success notification
5. **Queue Update**: Request is removed from pending queue

#### ❌ Rejection Process
1. **Click "Reject"** on the expanded request
2. **Confirmation Modal**: Confirm your decision with "Yes, Reject"
3. **Reason Input**: Provide a detailed reason for rejection
4. **Submit Rejection**: Click "Submit Rejection" to complete
5. **Client Notification**: Client receives rejection notification with reason
6. **Queue Update**: Request is removed from pending queue

## 🔌 API Documentation

### REST Endpoints

#### `GET /api/requests`
- **Description**: Retrieve all approval requests
- **Response**: Array of request objects
- **Usage**: Used by both client and host dashboards

#### `POST /api/requests`
- **Description**: Create a new approval request
- **Body**:
  ```json
  {
    "driveLink": "https://drive.google.com/...",
    "infoText": "Description of the request"
  }
  ```
- **Response**: Created request object
- **Socket Event**: Emits `new_request_submitted` to host room

#### `PUT /api/requests/:id`
- **Description**: Update request status (approve/reject)
- **Body**:
  ```json
  {
    "status": "Approved" | "Rejected",
    "rejectionReason": "Optional reason for rejection"
  }
  ```
- **Response**: Updated request object
- **Socket Event**: Emits `request_status_updated` to client room

### 🔌 Socket.IO Events

#### Client Events
- **`join-client`**: Join the client room for status updates
- **`request_status_updated`**: Listen for status changes on submitted requests

#### Host Events
- **`join-host`**: Join the host room for new request notifications
- **`new_request_submitted`**: Listen for new incoming requests

#### Server Events
- **`new_request_submitted`**: Emitted to host room when a new request is created
- **`request_status_updated`**: Emitted to client room when request status changes

## 📊 Data Model

### ApprovalRequest Schema

```javascript
{
  _id: ObjectId,              // MongoDB unique identifier
  driveLink: {
    type: String,
    required: true,
    trim: true
  },
  infoText: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  rejectionReason: {
    type: String,
    default: ''
  },
  createdAt: Date,            // Auto-generated creation timestamp
  updatedAt: Date             // Auto-generated update timestamp
}
```

### Request Lifecycle

1. **Creation**: Request created with status "Pending"
2. **Review**: Host reviews request details
3. **Decision**: Host approves or rejects with optional reason
4. **Notification**: Client receives real-time status update
5. **Completion**: Request marked as "Approved" or "Rejected"

## 🛠️ Development

### 🔧 Development Tools

- **Backend**: Uses nodemon for auto-restart on file changes
- **Frontend**: Uses Vite for fast development and hot module replacement
- **Styling**: Tailwind CSS with custom configuration for yellow accent color
- **Code Quality**: ESLint for code linting and formatting
- **Hot Reload**: Both frontend and backend support hot reloading

### 📝 Available Scripts

#### Root Level Scripts
```bash
npm run dev          # Start both frontend and backend
npm run server       # Start only the backend server
npm run client       # Start only the frontend client
npm run install-all  # Install dependencies for all packages
```

#### Backend Scripts (server/)
```bash
npm start           # Start production server
npm run dev         # Start development server with nodemon
```

#### Frontend Scripts (client/)
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Run ESLint
```

### 🎨 Customization

#### Styling
- **Primary Color**: Yellow (#ffda03) - defined in `tailwind.config.js`
- **Custom Components**: All components use Tailwind utility classes
- **Responsive Design**: Mobile-first approach with breakpoints

#### Configuration Files
- **Vite**: `client/vite.config.js` - Development server and build configuration
- **Tailwind**: `client/tailwind.config.js` - Custom theme and color palette
- **PostCSS**: `client/postcss.config.js` - CSS processing configuration

## 🚀 Production Deployment

### Building for Production

1. **Build the frontend:**
   ```bash
   cd client
   npm run build
   ```
   The built files will be in the `client/dist` directory.

2. **Set production environment variables:**
   ```bash
   # server/.env
   PORT=5000
   MONGODB_URI=your-production-mongodb-uri
   NODE_ENV=production
   ```

3. **Start the production server:**
   ```bash
   cd server
   npm start
   ```

### 🐳 Docker Deployment (Optional)

Create a `Dockerfile` in the root directory:

```dockerfile
# Multi-stage build
FROM node:18-alpine AS builder

# Build frontend
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Build backend
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --only=production
COPY server/ ./

# Production image
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/server ./
COPY --from=builder /app/client/dist ./public
EXPOSE 5000
CMD ["npm", "start"]
```

### ☁️ Cloud Deployment Options

- **Heroku**: Easy deployment with MongoDB Atlas
- **Vercel**: Frontend deployment with serverless functions
- **AWS**: EC2 for backend, S3 for frontend
- **DigitalOcean**: App Platform for full-stack deployment

## 🔧 Environment Variables

### Required Environment Variables

Create a `.env` file in the `server` directory:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/approval-system

# For MongoDB Atlas (production)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/approval-system
```

### Environment-Specific Configurations

#### Development
```bash
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/approval-system
PORT=5000
```

#### Production
```bash
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/approval-system
PORT=5000
```

## 🧪 Testing

### Manual Testing Checklist

#### Client Dashboard
- [ ] Create new approval request
- [ ] View request list
- [ ] Receive real-time status updates
- [ ] View rejection reasons

#### Host Dashboard
- [ ] View pending requests
- [ ] Expand request details
- [ ] Approve requests
- [ ] Reject requests with reasons
- [ ] Receive new request notifications

#### Real-Time Features
- [ ] New request notifications
- [ ] Status update notifications
- [ ] Socket.IO connection stability

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes:**
   - Follow the existing code style
   - Add comments for complex logic
   - Test your changes thoroughly
4. **Commit your changes:**
   ```bash
   git commit -m "Add: your feature description"
   ```
5. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Submit a pull request**

### 📋 Contribution Guidelines

- **Code Style**: Follow ESLint configuration
- **Commits**: Use conventional commit messages
- **Testing**: Test all new features manually
- **Documentation**: Update README if needed
- **Issues**: Check existing issues before creating new ones

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing frontend framework
- **Express.js Team** for the robust backend framework
- **Socket.IO Team** for real-time communication
- **Tailwind CSS Team** for the utility-first CSS framework
- **MongoDB Team** for the flexible database solution

## 📞 Support

If you encounter any issues or have questions:

1. **Check the troubleshooting section** above
2. **Search existing issues** in the repository
3. **Create a new issue** with detailed information
4. **Contact the maintainers** for urgent issues

---

**Happy Coding! 🚀**
