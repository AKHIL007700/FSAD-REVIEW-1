# Student Performance Analytics and Reporting System

A comprehensive web application built with React and Vite for tracking and analyzing student academic performance. This system allows teachers to manage student records, generate detailed reports, and provides students with personalized performance insights and recommendations.

## Features

### For Teachers
- Secure authentication with email and password
- Add student performance data (Math, Science, English marks)
- View comprehensive reports with all student records
- Automatic calculation of total marks, average, and performance levels
- Dashboard with quick access to all features

### For Students
- Secure authentication with email and password
- View personal performance reports
- Get personalized recommendations based on performance
- Track academic progress over time
- Performance categorization (Excellent, Good, Average, Needs Improvement)

### Performance Categories
- **Excellent**: Average ≥ 75
- **Good**: Average ≥ 60
- **Average**: Average ≥ 40
- **Needs Improvement**: Average < 40

## Tech Stack

- **Frontend**: React 18 with functional components
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Custom CSS (no external UI libraries)

## Project Structure

```
project/
├── src/
│   ├── pages/
│   │   ├── Home.jsx                 # Landing page with login options
│   │   ├── TeacherSignIn.jsx        # Teacher login page
│   │   ├── TeacherSignUp.jsx        # Teacher registration page
│   │   ├── StudentSignIn.jsx        # Student login page
│   │   ├── StudentSignUp.jsx        # Student registration page
│   │   ├── TeacherDashboard.jsx     # Teacher main dashboard
│   │   ├── AddStudent.jsx           # Form to add student records
│   │   ├── Reports.jsx              # View all student reports
│   │   └── StudentDashboard.jsx     # Student personal dashboard
│   ├── styles/
│   │   ├── Home.css                 # Home page styles
│   │   ├── Auth.css                 # Authentication pages styles
│   │   ├── Dashboard.css            # Teacher dashboard styles
│   │   ├── Form.css                 # Form styles
│   │   ├── Reports.css              # Reports page styles
│   │   └── StudentDashboard.css     # Student dashboard styles
│   ├── App.jsx                      # Main app with routing
│   ├── AuthContext.jsx              # Authentication context
│   ├── ProtectedRoute.jsx           # Route protection component
│   ├── supabaseClient.js            # Supabase client configuration
│   ├── main.jsx                     # App entry point
│   └── index.css                    # Global styles
├── supabase/
│   └── migrations/                  # Database migrations
├── .env                             # Environment variables
├── index.html                       # HTML template
├── package.json                     # Dependencies
└── vite.config.js                   # Vite configuration
```

## Installation and Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps to Run Locally

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment variables are already configured**
   The `.env` file contains the Supabase credentials:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

## Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy the project**
   ```bash
   vercel
   ```

4. **Follow the prompts**
   - Project name: Choose a name or press Enter for default
   - Framework preset: Vite should be auto-detected
   - Build command: `npm run build`
   - Output directory: `dist`

5. **Set environment variables**
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```

6. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Visit [Vercel Dashboard](https://vercel.com)**
   - Sign in with GitHub
   - Click "Add New Project"
   - Import your repository

3. **Configure project settings**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add environment variables**
   - Go to Project Settings → Environment Variables
   - Add `VITE_SUPABASE_URL` with your Supabase URL
   - Add `VITE_SUPABASE_ANON_KEY` with your Supabase Anon Key

5. **Deploy**
   Click "Deploy" and wait for the build to complete

## Usage Guide

### For Teachers

1. **Sign Up/Sign In**
   - Go to home page
   - Click "Teacher Login"
   - Sign up with email, mobile, and password
   - Or sign in if you already have an account

2. **Add Student Records**
   - From dashboard, click "Add Student Data"
   - Enter student name
   - Enter marks for Math, Science, and English (0-100)
   - Click "Save Student Record"

3. **View Reports**
   - From dashboard, click "View Reports"
   - See all student records in table format
   - View summary statistics
   - Performance levels are automatically calculated

### For Students

1. **Sign Up/Sign In**
   - Go to home page
   - Click "Student Login"
   - Sign up with email, mobile, and password
   - Or sign in if you already have an account

2. **View Your Performance**
   - Dashboard shows your performance records
   - View marks for each subject
   - See total marks and average
   - Read personalized recommendations
   - Follow tips for improvement

## Database Schema

### Users Table
- `id` (uuid, primary key)
- `email` (text, unique)
- `mobile` (text)
- `role` (text) - 'teacher' or 'student'
- `name` (text)
- `created_at` (timestamptz)

### Student Records Table
- `id` (uuid, primary key)
- `student_name` (text)
- `math_marks` (integer, 0-100)
- `science_marks` (integer, 0-100)
- `english_marks` (integer, 0-100)
- `total_marks` (integer)
- `average_marks` (numeric)
- `performance_level` (text)
- `teacher_id` (uuid, foreign key)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

## Security Features

- Row Level Security (RLS) enabled on all tables
- Teachers can only insert and view student records
- Students can view all records to find their own
- Authentication required for all protected routes
- Password validation (minimum 6 characters)
- Role-based access control

## Future Enhancements

- Export reports to PDF
- Advanced filtering and search
- Performance trends and charts
- Email notifications
- Bulk student upload
- Subject-wise detailed analysis
- Teacher-student messaging

## Support

For any issues or questions, please contact your system administrator.

## License

This project is created for educational purposes as part of a college assignment.
