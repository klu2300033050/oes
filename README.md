# Online Examination System

A modern React-based online examination system that supports both students and teachers with comprehensive exam management features.

## Features

### For Students
- **Dashboard**: View available exams, enrolled exams, and recent results
- **Exam Taking**: Interactive exam interface with real-time timer
- **Question Navigation**: Easy navigation between questions with progress tracking
- **Results**: Detailed exam results with question review and feedback
- **Performance Analytics**: Track progress and performance over time

### For Teachers
- **Teacher Dashboard**: Overview of all created exams and student performance
- **Exam Creation**: Create exams with multiple choice questions
- **Exam Management**: Edit, activate, and manage exam settings
- **Student Monitoring**: Track student enrollments and performance
- **Analytics**: View statistics and performance metrics

### System Features
- **Role-based Access**: Separate interfaces for students and teachers
- **Secure Authentication**: JWT-based authentication with role management
- **Real-time Timer**: Countdown timer for exam sessions
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Mock Data Support**: Runs standalone with mock data for testing

## Technology Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Styling**: Custom CSS with responsive design

## Project Structure

```
src/
├── components/           # React components
│   ├── Dashboard.jsx     # Student dashboard
│   ├── ExamPage.jsx      # Exam taking interface
│   ├── Results.jsx       # Results and review
│   ├── TeacherPage.jsx   # Teacher dashboard
│   ├── Login.jsx         # Authentication
│   ├── Signup.jsx        # User registration
│   ├── HomePage.jsx      # Main layout
│   ├── Aboutus.jsx       # About page
│   └── ProtectedRoute.jsx # Route protection
├── context/              # React Context
│   └── ExamContext.jsx   # Exam state management
├── services/             # API services
│   ├── authService.js    # Authentication API
│   ├── examService.js    # Exam-related API
│   └── enrollmentService.js # Enrollment API
└── App.jsx              # Main application component
```

## API Endpoints

The system is designed to work with a Spring Boot backend with the following endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `GET /auth/logout` - User logout

### Exams
- `GET /api/exams` - Get all exams
- `GET /api/exams/{id}` - Get exam details
- `POST /api/exams/submit` - Submit exam answers
- `GET /api/exams/results/{userId}` - Get user results

### Enrollments
- `POST /api/enrollments/enroll` - Enroll in exam
- `GET /api/enrollments/user/{userId}` - Get user enrollments
- `DELETE /api/enrollments/unenroll/{userId}/{examId}` - Unenroll from exam

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd online-examination-system
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Mock Data

The system includes mock data for testing purposes:
- Sample exams with questions
- Mock authentication (no real backend required)
- Sample results and performance data

## Usage

### Student Workflow
1. **Sign Up/Login** as a student
2. **Browse Available Exams** from the dashboard
3. **Enroll in Exams** you want to take
4. **Take Exams** with real-time timer
5. **View Results** and detailed feedback
6. **Track Progress** over time

### Teacher Workflow
1. **Sign Up/Login** as a teacher
2. **Create Exams** with questions and options
3. **Manage Exams** (edit, activate, deactivate)
4. **Monitor Students** and their performance
5. **View Analytics** and statistics

## Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
VITE_API_BASE_URL=http://localhost:8080
```

### Backend Integration
To connect with a real backend:
1. Update API URLs in service files
2. Implement proper error handling
3. Add authentication middleware
4. Configure CORS settings

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to GitHub Pages
```bash
npm run deploy
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.