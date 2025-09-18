export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Course {
  id: string
  title: string
  subject: string
  color: string
  progress: number
  totalLessons: number
  completedLessons: number
}

export interface StudyMaterial {
  id: string
  title: string
  subject: string
  author: string
  uploadDate: string
  description: string
  type: "pdf" | "video" | "article"
  duration?: string
}

export interface Quiz {
  id: string
  title: string
  subject: string
  totalQuestions: number
  estimatedTime: number
  difficulty: "easy" | "medium" | "hard"
  questions: Question[]
}

export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  category: string
}

export interface QuizResult {
  id: string
  quizId: string
  score: number
  totalQuestions: number
  timeSpent: number
  completedAt: string
  answers: number[]
}

// Sample user data
export const currentUser: User = {
  id: "1",
  name: "Priya Sharma",
  email: "priya.sharma@educonnect.com",
  avatar: "/diverse-user-avatars.png",
}

// Sample courses data
export const courses: Course[] = [
  {
    id: "1",
    title: "Advanced Mathematics",
    subject: "Mathematics",
    color: "#2563EB",
    progress: 75,
    totalLessons: 20,
    completedLessons: 15,
  },
  {
    id: "2",
    title: "Biology Fundamentals",
    subject: "Science",
    color: "#10B981",
    progress: 60,
    totalLessons: 15,
    completedLessons: 9,
  },
  {
    id: "3",
    title: "World History",
    subject: "History",
    color: "#F59E0B",
    progress: 40,
    totalLessons: 25,
    completedLessons: 10,
  },
  {
    id: "4",
    title: "Spanish Language",
    subject: "Languages",
    color: "#14B8A6",
    progress: 85,
    totalLessons: 30,
    completedLessons: 25,
  },
  {
    id: "5",
    title: "Computer Science Basics",
    subject: "Technology",
    color: "#8B5CF6",
    progress: 55,
    totalLessons: 18,
    completedLessons: 10,
  },
  {
    id: "6",
    title: "Physics Fundamentals",
    subject: "Science",
    color: "#EF4444",
    progress: 30,
    totalLessons: 22,
    completedLessons: 7,
  },
]

// Sample study materials
export const studyMaterials: StudyMaterial[] = [
  {
    id: "1",
    title: "Calculus Fundamentals",
    subject: "Mathematics",
    author: "Dr. Sarah Johnson",
    uploadDate: "2024-01-15",
    description: "Comprehensive guide to differential and integral calculus with practical examples",
    type: "pdf",
  },
  {
    id: "2",
    title: "Cell Biology Overview",
    subject: "Science",
    author: "Prof. Michael Chen",
    uploadDate: "2024-01-12",
    description: "Introduction to cellular structures and functions with 3D animations",
    type: "video",
    duration: "45 min",
  },
  {
    id: "3",
    title: "Renaissance Period",
    subject: "History",
    author: "Dr. Emily Rodriguez",
    uploadDate: "2024-01-10",
    description: "Art, culture, and politics during the Renaissance era",
    type: "article",
  },
  {
    id: "4",
    title: "Spanish Grammar Basics",
    subject: "Languages",
    author: "Maria Gonzalez",
    uploadDate: "2024-01-08",
    description: "Essential grammar rules for Spanish learners with interactive exercises",
    type: "pdf",
  },
  {
    id: "5",
    title: "Introduction to Programming",
    subject: "Technology",
    author: "Alex Kumar",
    uploadDate: "2024-01-20",
    description: "Learn programming fundamentals with Python",
    type: "video",
    duration: "60 min",
  },
  {
    id: "6",
    title: "Quantum Physics Explained",
    subject: "Science",
    author: "Dr. Lisa Wang",
    uploadDate: "2024-01-18",
    description: "Understanding quantum mechanics for beginners",
    type: "article",
  },
  {
    id: "7",
    title: "Ancient Civilizations",
    subject: "History",
    author: "Prof. James Miller",
    uploadDate: "2024-01-16",
    description: "Exploring ancient Egypt, Greece, and Rome",
    type: "pdf",
  },
  {
    id: "8",
    title: "French Pronunciation Guide",
    subject: "Languages",
    author: "Sophie Dubois",
    uploadDate: "2024-01-14",
    description: "Master French pronunciation with audio examples",
    type: "video",
    duration: "30 min",
  },
  {
    id: "9",
    title: "Linear Algebra Applications",
    subject: "Mathematics",
    author: "Dr. Robert Singh",
    uploadDate: "2024-01-22",
    description: "Real-world applications of linear algebra in engineering",
    type: "pdf",
  },
  {
    id: "10",
    title: "Web Development Basics",
    subject: "Technology",
    author: "Jennifer Lee",
    uploadDate: "2024-01-25",
    description: "HTML, CSS, and JavaScript fundamentals",
    type: "video",
    duration: "90 min",
  },
]

// Multiple sample quizzes for different subjects
export const allQuizzes: Quiz[] = [
  {
    id: "1",
    title: "Algebra Basics",
    subject: "Mathematics",
    totalQuestions: 5,
    estimatedTime: 10,
    difficulty: "medium",
    questions: [
      {
        id: "1",
        question: "What is the value of x in the equation 2x + 3 = 11?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 1,
        category: "Algebra",
      },
      {
        id: "2",
        question: "Simplify: 3(x + 2) - 2x",
        options: ["x + 6", "5x + 6", "x + 2", "3x + 2"],
        correctAnswer: 0,
        category: "Algebra",
      },
      {
        id: "3",
        question: "What is the slope of the line y = 2x + 5?",
        options: ["2", "5", "2x", "7"],
        correctAnswer: 0,
        category: "Linear Equations",
      },
      {
        id: "4",
        question: "Factor: x² - 9",
        options: ["(x - 3)(x + 3)", "(x - 9)(x + 1)", "x(x - 9)", "(x - 3)²"],
        correctAnswer: 0,
        category: "Factoring",
      },
      {
        id: "5",
        question: "Solve for y: 2y - 4 = 10",
        options: ["6", "7", "8", "9"],
        correctAnswer: 1,
        category: "Algebra",
      },
    ],
  },
  {
    id: "2",
    title: "Cell Structure",
    subject: "Science",
    totalQuestions: 4,
    estimatedTime: 8,
    difficulty: "easy",
    questions: [
      {
        id: "1",
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"],
        correctAnswer: 1,
        category: "Cell Biology",
      },
      {
        id: "2",
        question: "Which organelle controls cell activities?",
        options: ["Nucleus", "Vacuole", "Cell wall", "Chloroplast"],
        correctAnswer: 0,
        category: "Cell Biology",
      },
      {
        id: "3",
        question: "What surrounds the cell and controls what enters and exits?",
        options: ["Cell wall", "Cell membrane", "Cytoplasm", "Nucleus"],
        correctAnswer: 1,
        category: "Cell Biology",
      },
      {
        id: "4",
        question: "Where does photosynthesis occur in plant cells?",
        options: ["Mitochondria", "Nucleus", "Chloroplast", "Ribosome"],
        correctAnswer: 2,
        category: "Cell Biology",
      },
    ],
  },
  {
    id: "3",
    title: "World War II",
    subject: "History",
    totalQuestions: 6,
    estimatedTime: 12,
    difficulty: "hard",
    questions: [
      {
        id: "1",
        question: "In which year did World War II begin?",
        options: ["1938", "1939", "1940", "1941"],
        correctAnswer: 1,
        category: "World War II",
      },
      {
        id: "2",
        question: "Which event brought the United States into WWII?",
        options: ["Pearl Harbor", "D-Day", "Battle of Britain", "Fall of France"],
        correctAnswer: 0,
        category: "World War II",
      },
      {
        id: "3",
        question: "Who was the leader of Nazi Germany?",
        options: ["Mussolini", "Stalin", "Hitler", "Churchill"],
        correctAnswer: 2,
        category: "World War II",
      },
      {
        id: "4",
        question: "What was Operation Overlord?",
        options: ["Invasion of Poland", "D-Day landings", "Battle of Stalingrad", "Bombing of London"],
        correctAnswer: 1,
        category: "World War II",
      },
      {
        id: "5",
        question: "Which cities were targeted by atomic bombs?",
        options: ["Tokyo and Osaka", "Hiroshima and Nagasaki", "Kyoto and Kobe", "Yokohama and Sendai"],
        correctAnswer: 1,
        category: "World War II",
      },
      {
        id: "6",
        question: "When did World War II end in Europe?",
        options: ["May 8, 1945", "August 15, 1945", "September 2, 1945", "December 7, 1945"],
        correctAnswer: 0,
        category: "World War II",
      },
    ],
  },
]

// Keep the original sampleQuiz for backward compatibility
export const sampleQuiz = allQuizzes[0]

// Expanded upcoming quizzes
export const upcomingQuizzes = [
  {
    id: "1",
    title: "Algebra Basics",
    subject: "Mathematics",
    date: "2024-01-20",
    difficulty: "medium" as const,
  },
  {
    id: "2",
    title: "Cell Structure",
    subject: "Science",
    date: "2024-01-22",
    difficulty: "easy" as const,
  },
  {
    id: "3",
    title: "World War II",
    subject: "History",
    date: "2024-01-25",
    difficulty: "hard" as const,
  },
  {
    id: "4",
    title: "Spanish Verbs",
    subject: "Languages",
    date: "2024-01-28",
    difficulty: "medium" as const,
  },
  {
    id: "5",
    title: "Programming Logic",
    subject: "Technology",
    date: "2024-01-30",
    difficulty: "hard" as const,
  },
]

// Expanded recent assignments
export const recentAssignments = [
  {
    id: "1",
    title: "Calculus Problem Set",
    subject: "Mathematics",
    dueDate: "2024-01-18",
    status: "completed" as const,
    score: 85,
  },
  {
    id: "2",
    title: "History Essay",
    subject: "History",
    dueDate: "2024-01-16",
    status: "completed" as const,
    score: 92,
  },
  {
    id: "3",
    title: "Spanish Vocabulary",
    subject: "Languages",
    dueDate: "2024-01-25",
    status: "pending" as const,
  },
  {
    id: "4",
    title: "Biology Lab Report",
    subject: "Science",
    dueDate: "2024-01-24",
    status: "pending" as const,
  },
  {
    id: "5",
    title: "Physics Homework",
    subject: "Science",
    dueDate: "2024-01-26",
    status: "pending" as const,
  },
  {
    id: "6",
    title: "Programming Project",
    subject: "Technology",
    dueDate: "2024-01-28",
    status: "in-progress" as const,
  },
]

// Additional dummy data for notifications
export const notifications = [
  {
    id: "1",
    title: "New Assignment Posted",
    message: "Physics Homework has been assigned",
    type: "assignment" as const,
    timestamp: "2024-01-19T10:30:00Z",
    read: false,
  },
  {
    id: "2",
    title: "Quiz Reminder",
    message: "Algebra Basics quiz is due tomorrow",
    type: "reminder" as const,
    timestamp: "2024-01-19T09:15:00Z",
    read: false,
  },
  {
    id: "3",
    title: "Grade Updated",
    message: "Your History Essay has been graded: 92/100",
    type: "grade" as const,
    timestamp: "2024-01-18T14:20:00Z",
    read: true,
  },
]

// Achievement data
export const achievements = [
  {
    id: "1",
    title: "Quiz Master",
    description: "Complete 10 quizzes with 80% or higher",
    icon: "🏆",
    unlocked: true,
    progress: 10,
    total: 10,
  },
  {
    id: "2",
    title: "Study Streak",
    description: "Study for 7 consecutive days",
    icon: "🔥",
    unlocked: true,
    progress: 7,
    total: 7,
  },
  {
    id: "3",
    title: "Perfect Score",
    description: "Get 100% on any quiz",
    icon: "⭐",
    unlocked: false,
    progress: 0,
    total: 1,
  },
]
