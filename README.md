# TaskFlow Pro - Advanced AI-Powered Todo Application

## 🚀 Project Overview

TaskFlow Pro is a cutting-edge, full-stack todo application that combines a stunning Next.js frontend with a robust FastAPI backend. The application features advanced AI integration powered by Cohere, allowing users to manage tasks using natural language commands. Built with modern technologies and premium UI/UX design, it rivals top productivity apps like Todoist, Notion, and Linear.

## ✨ Key Features

### AI-Powered Task Management
- **Natural Language Processing**: Add, list, complete, update, and delete tasks using conversational commands
- **AI Chatbot Integration**: Intelligent assistant powered by Cohere's command-r-plus model
- **Context-Aware Conversations**: Maintains conversation history and context across interactions
- **Multi-Step Operations**: Chain multiple operations in a single message (e.g., "Add meeting and list all tasks")

### Frontend Excellence
- **Modern UI/UX**: Premium glassmorphism design with smooth animations and micro-interactions
- **Responsive Design**: Mobile-first approach with tablet and desktop support
- **Optimistic Updates**: Instant feedback for a smooth user experience
- **Advanced Filtering & Sorting**: Search, filter by priority/status/tags, and sort tasks
- **Dark Mode Support**: Automatic dark/light mode based on system preference

### Backend Capabilities
- **Secure Authentication**: JWT-based authentication with role-based access control
- **Database Integration**: Supabase integration for scalable data storage
- **RESTful API**: Well-documented API endpoints with comprehensive CRUD operations
- **Real-time Updates**: WebSocket support for live task updates

### Technical Features
- **Full CRUD Operations**: Create, Read, Update, Delete tasks with optimistic updates
- **Task Organization**: Priority levels (low, medium, high), status tracking (pending, in-progress, completed), tags, due dates
- **Progress Tracking**: Visual progress indicators and productivity metrics
- **Secure Data Handling**: Encrypted data transmission and secure session management

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom-built with accessibility in mind
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **API**: SWR for data fetching
- **Authentication**: Better Auth with JWT

### Backend
- **Framework**: FastAPI
- **Language**: Python
- **Database**: Supabase (PostgreSQL)
- **AI Integration**: Cohere API
- **Authentication**: JWT with PyJWT
- **Validation**: Pydantic
- **Web Server**: Uvicorn

## 📁 Project Structure

```
hackathon2_phase4/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API routes and endpoints
│   │   ├── core/           # Configuration and core utilities
│   │   ├── models/         # Database models
│   │   ├── services/       # Business logic
│   │   └── mcp/tools/      # AI Model Context Protocol tools
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Container configuration
├── frontend/               # Next.js frontend
│   ├── app/                # Next.js 13+ App Router pages
│   ├── components/         # Reusable UI components
│   ├── lib/                # Utilities and API clients
│   ├── hooks/              # Custom React hooks
│   ├── public/             # Static assets
│   ├── package.json        # Node.js dependencies
│   └── Dockerfile          # Container configuration
├── docker/                 # Docker configurations
├── charts/                 # Helm charts for Kubernetes
├── specs/                  # Project specifications
└── README.md               # Project documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- Docker (optional, for containerized deployment)
- Supabase account
- Cohere API key

### Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Update environment variables in .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
BETTER_AUTH_SECRET=your-secret-key

# Start development server
npm run dev
```

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Update environment variables in .env
COHERE_API_KEY=your-cohere-api-key
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Start the server
uvicorn app.main:app --reload
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Task Management
- `GET /api/tasks` - Get all tasks for user
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get specific task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PATCH /api/tasks/{id}/toggle-complete` - Toggle task completion

### AI Chatbot
- `POST /api/{user_id}/chat` - Send message to AI assistant

### Health Checks
- `GET /api/ping` - Ping endpoint
- `GET /health` - Health check
- `GET /test-db` - Database connectivity test

## 🤖 AI Chatbot Capabilities

The AI chatbot supports various natural language commands:

- "Add a task to buy groceries" → Creates a new task
- "List all my tasks" → Shows all tasks
- "Mark task 1 as complete" → Updates task status
- "Delete the meeting task" → Removes specified task
- "Update task 2 to be high priority" → Modifies task properties
- "Who am I?" → Retrieves current user information

## 🎨 UI/UX Highlights

### Premium Design Elements
- **Glassmorphism Effects**: Modern frosted glass UI elements
- **Smooth Animations**: Framer Motion-powered transitions
- **Thoughtful Micro-interactions**: Every button press has purposeful feedback
- **Visual Hierarchy**: Carefully crafted spacing and typography
- **Accessibility**: WCAG 2.1 AA compliance with proper ARIA attributes

### Responsive Excellence
- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Large tap targets and gesture support
- **Performance Optimized**: Lazy loading and efficient rendering

## 🚢 Deployment

### Docker Deployment
Both frontend and backend include Dockerfiles for easy containerization:

```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Kubernetes Deployment
Helm charts are included in the `charts/` directory for Kubernetes deployments:

```bash
# Deploy to Kubernetes
helm install taskflow-pro ./charts --namespace taskflow-pro --create-namespace
```

## 🧪 Testing

### Frontend Testing
```bash
# Run frontend tests
npm run test
```

### Backend Testing
```bash
# Run backend tests
python -m pytest
```

## 🤝 Contributing

This project follows a spec-first development approach. All features are fully specified before implementation begins. To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

<div align="center">

**TaskFlow Pro** - The premium way to organize your life and tasks. Beautifully designed, intelligently built.

⭐ Star this repository if you find it helpful!

</div>