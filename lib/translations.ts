export interface Translation {
  // Navigation
  dashboard: string
  materials: string
  quiz: string
  profile: string
  settings: string

  // Dashboard
  welcome: string
  welcomeMessage: string
  quickStats: string
  coursesCompleted: string
  totalQuizzes: string
  studyHours: string
  averageScore: string
  progressOverview: string
  upcomingQuizzes: string
  recentAssignments: string
  viewAll: string
  takeQuiz: string
  viewDetails: string

  // Study Materials
  studyMaterials: string
  searchMaterials: string
  filterBySubject: string
  filterByType: string
  sortBy: string
  newest: string
  oldest: string
  alphabetical: string
  allSubjects: string
  allTypes: string
  pdf: string
  video: string
  article: string
  noMaterialsFound: string

  // Quiz
  startQuiz: string
  question: string
  of: string
  next: string
  previous: string
  submit: string
  timeRemaining: string
  results: string
  score: string
  correct: string
  incorrect: string
  congratulations: string
  wellDone: string

  // Profile
  personalInfo: string
  courseProgress: string
  assignmentHistory: string
  name: string
  email: string
  joinedDate: string
  editProfile: string

  // Settings
  appearance: string
  theme: string
  light: string
  dark: string
  system: string
  language: string
  notifications: string
  emailNotifications: string
  pushNotifications: string
  privacy: string
  dataSharing: string
  analytics: string

  // Common
  save: string
  cancel: string
  loading: string
  error: string
  success: string
  close: string
  open: string
  search: string
  filter: string
  sort: string

  // Subjects
  mathematics: string
  science: string
  history: string
  languages: string
  technology: string

  // Difficulty
  easy: string
  medium: string
  hard: string

  // Status
  completed: string
  pending: string
  inProgress: string
}

export const translations: Record<string, Translation> = {
  en: {
    // Navigation
    dashboard: "Dashboard",
    materials: "Study Materials",
    quiz: "Quiz",
    profile: "Profile",
    settings: "Settings",

    // Dashboard
    welcome: "Welcome back",
    welcomeMessage: "Ready to continue your learning journey?",
    quickStats: "Quick Stats",
    coursesCompleted: "Courses Completed",
    totalQuizzes: "Total Quizzes",
    studyHours: "Study Hours",
    averageScore: "Average Score",
    progressOverview: "Progress Overview",
    upcomingQuizzes: "Upcoming Quizzes",
    recentAssignments: "Recent Assignments",
    viewAll: "View All",
    takeQuiz: "Take Quiz",
    viewDetails: "View Details",

    // Study Materials
    studyMaterials: "Study Materials",
    searchMaterials: "Search materials...",
    filterBySubject: "Filter by Subject",
    filterByType: "Filter by Type",
    sortBy: "Sort by",
    newest: "Newest",
    oldest: "Oldest",
    alphabetical: "Alphabetical",
    allSubjects: "All Subjects",
    allTypes: "All Types",
    pdf: "PDF",
    video: "Video",
    article: "Article",
    noMaterialsFound: "No materials found matching your criteria",

    // Quiz
    startQuiz: "Start Quiz",
    question: "Question",
    of: "of",
    next: "Next",
    previous: "Previous",
    submit: "Submit",
    timeRemaining: "Time Remaining",
    results: "Results",
    score: "Score",
    correct: "Correct",
    incorrect: "Incorrect",
    congratulations: "Congratulations!",
    wellDone: "Well done on completing the quiz!",

    // Profile
    personalInfo: "Personal Information",
    courseProgress: "Course Progress",
    assignmentHistory: "Assignment History",
    name: "Name",
    email: "Email",
    joinedDate: "Joined Date",
    editProfile: "Edit Profile",

    // Settings
    appearance: "Appearance",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Language",
    notifications: "Notifications",
    emailNotifications: "Email Notifications",
    pushNotifications: "Push Notifications",
    privacy: "Privacy",
    dataSharing: "Data Sharing",
    analytics: "Analytics",

    // Common
    save: "Save",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    success: "Success",
    close: "Close",
    open: "Open",
    search: "Search",
    filter: "Filter",
    sort: "Sort",

    // Subjects
    mathematics: "Mathematics",
    science: "Science",
    history: "History",
    languages: "Languages",
    technology: "Technology",

    // Difficulty
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",

    // Status
    completed: "Completed",
    pending: "Pending",
    inProgress: "In Progress",
  },

  hi: {
    // Navigation
    dashboard: "डैशबोर्ड",
    materials: "अध्ययन सामग्री",
    quiz: "प्रश्नोत्तरी",
    profile: "प्रोफ़ाइल",
    settings: "सेटिंग्स",

    // Dashboard
    welcome: "वापसी पर स्वागत है",
    welcomeMessage: "अपनी सीखने की यात्रा जारी रखने के लिए तैयार हैं?",
    quickStats: "त्वरित आंकड़े",
    coursesCompleted: "पूर्ण किए गए कोर्स",
    totalQuizzes: "कुल प्रश्नोत्तरी",
    studyHours: "अध्ययन के घंटे",
    averageScore: "औसत स्कोर",
    progressOverview: "प्रगति अवलोकन",
    upcomingQuizzes: "आगामी प्रश्नोत्तरी",
    recentAssignments: "हाल के असाइनमेंट",
    viewAll: "सभी देखें",
    takeQuiz: "प्रश्नोत्तरी लें",
    viewDetails: "विवरण देखें",

    // Study Materials
    studyMaterials: "अध्ययन सामग्री",
    searchMaterials: "सामग्री खोजें...",
    filterBySubject: "विषय के अनुसार फ़िल्टर करें",
    filterByType: "प्रकार के अनुसार फ़िल्टर करें",
    sortBy: "इसके अनुसार क्रमबद्ध करें",
    newest: "नवीनतम",
    oldest: "सबसे पुराना",
    alphabetical: "वर्णानुक्रम",
    allSubjects: "सभी विषय",
    allTypes: "सभी प्रकार",
    pdf: "पीडीएफ",
    video: "वीडियो",
    article: "लेख",
    noMaterialsFound: "आपके मानदंडों से मेल खाने वाली कोई सामग्री नहीं मिली",

    // Quiz
    startQuiz: "प्रश्नोत्तरी शुरू करें",
    question: "प्रश्न",
    of: "का",
    next: "अगला",
    previous: "पिछला",
    submit: "जमा करें",
    timeRemaining: "शेष समय",
    results: "परिणाम",
    score: "स्कोर",
    correct: "सही",
    incorrect: "गलत",
    congratulations: "बधाई हो!",
    wellDone: "प्रश्नोत्तरी पूरी करने के लिए बहुत बढ़िया!",

    // Profile
    personalInfo: "व्यक्तिगत जानकारी",
    courseProgress: "कोर्स प्रगति",
    assignmentHistory: "असाइनमेंट इतिहास",
    name: "नाम",
    email: "ईमेल",
    joinedDate: "शामिल होने की तारीख",
    editProfile: "प्रोफ़ाइल संपादित करें",

    // Settings
    appearance: "दिखावट",
    theme: "थीम",
    light: "हल्का",
    dark: "गहरा",
    system: "सिस्टम",
    language: "भाषा",
    notifications: "सूचनाएं",
    emailNotifications: "ईमेल सूचनाएं",
    pushNotifications: "पुश सूचनाएं",
    privacy: "गोपनीयता",
    dataSharing: "डेटा साझाकरण",
    analytics: "विश्लेषण",

    // Common
    save: "सहेजें",
    cancel: "रद्द करें",
    loading: "लोड हो रहा है...",
    error: "त्रुटि",
    success: "सफलता",
    close: "बंद करें",
    open: "खोलें",
    search: "खोजें",
    filter: "फ़िल्टर",
    sort: "क्रमबद्ध करें",

    // Subjects
    mathematics: "गणित",
    science: "विज्ञान",
    history: "इतिहास",
    languages: "भाषाएं",
    technology: "प्रौद्योगिकी",

    // Difficulty
    easy: "आसान",
    medium: "मध्यम",
    hard: "कठिन",

    // Status
    completed: "पूर्ण",
    pending: "लंबित",
    inProgress: "प्रगति में",
  },

  pa: {
    // Navigation
    dashboard: "ਡੈਸ਼ਬੋਰਡ",
    materials: "ਅਧਿਐਨ ਸਮੱਗਰੀ",
    quiz: "ਪ੍ਰਸ਼ਨ-ਉੱਤਰ",
    profile: "ਪ੍ਰੋਫਾਈਲ",
    settings: "ਸੈਟਿੰਗਾਂ",

    // Dashboard
    welcome: "ਵਾਪਸੀ ਤੇ ਸੁਆਗਤ ਹੈ",
    welcomeMessage: "ਆਪਣੀ ਸਿੱਖਣ ਦੀ ਯਾਤਰਾ ਜਾਰੀ ਰੱਖਣ ਲਈ ਤਿਆਰ ਹੋ?",
    quickStats: "ਤੁਰੰਤ ਅੰਕੜੇ",
    coursesCompleted: "ਪੂਰੇ ਕੀਤੇ ਕੋਰਸ",
    totalQuizzes: "ਕੁੱਲ ਪ੍ਰਸ਼ਨ-ਉੱਤਰ",
    studyHours: "ਅਧਿਐਨ ਦੇ ਘੰਟੇ",
    averageScore: "ਔਸਤ ਸਕੋਰ",
    progressOverview: "ਪ੍ਰਗਤੀ ਦਾ ਸਿੰਹਾਵਲੋਕਨ",
    upcomingQuizzes: "ਆਉਣ ਵਾਲੇ ਪ੍ਰਸ਼ਨ-ਉੱਤਰ",
    recentAssignments: "ਹਾਲ ਦੇ ਅਸਾਈਨਮੈਂਟ",
    viewAll: "ਸਭ ਵੇਖੋ",
    takeQuiz: "ਪ੍ਰਸ਼ਨ-ਉੱਤਰ ਲਓ",
    viewDetails: "ਵੇਰਵੇ ਵੇਖੋ",

    // Study Materials
    studyMaterials: "ਅਧਿਐਨ ਸਮੱਗਰੀ",
    searchMaterials: "ਸਮੱਗਰੀ ਖੋਜੋ...",
    filterBySubject: "ਵਿਸ਼ੇ ਦੁਆਰਾ ਫਿਲਟਰ ਕਰੋ",
    filterByType: "ਕਿਸਮ ਦੁਆਰਾ ਫਿਲਟਰ ਕਰੋ",
    sortBy: "ਇਸ ਦੁਆਰਾ ਕ੍ਰਮਬੱਧ ਕਰੋ",
    newest: "ਸਭ ਤੋਂ ਨਵਾਂ",
    oldest: "ਸਭ ਤੋਂ ਪੁਰਾਣਾ",
    alphabetical: "ਵਰਣਮਾਲਾ ਅਨੁਸਾਰ",
    allSubjects: "ਸਾਰੇ ਵਿਸ਼ੇ",
    allTypes: "ਸਾਰੀਆਂ ਕਿਸਮਾਂ",
    pdf: "ਪੀਡੀਐਫ",
    video: "ਵੀਡੀਓ",
    article: "ਲੇਖ",
    noMaterialsFound: "ਤੁਹਾਡੇ ਮਾਪਦੰਡਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਕੋਈ ਸਮੱਗਰੀ ਨਹੀਂ ਮਿਲੀ",

    // Quiz
    startQuiz: "ਪ੍ਰਸ਼ਨ-ਉੱਤਰ ਸ਼ੁਰੂ ਕਰੋ",
    question: "ਪ੍ਰਸ਼ਨ",
    of: "ਦਾ",
    next: "ਅਗਲਾ",
    previous: "ਪਿਛਲਾ",
    submit: "ਜਮ੍ਹਾਂ ਕਰੋ",
    timeRemaining: "ਬਾਕੀ ਸਮਾਂ",
    results: "ਨਤੀਜੇ",
    score: "ਸਕੋਰ",
    correct: "ਸਹੀ",
    incorrect: "ਗਲਤ",
    congratulations: "ਵਧਾਈਆਂ!",
    wellDone: "ਪ੍ਰਸ਼ਨ-ਉੱਤਰ ਪੂਰਾ ਕਰਨ ਲਈ ਬਹੁਤ ਵਧੀਆ!",

    // Profile
    personalInfo: "ਨਿੱਜੀ ਜਾਣਕਾਰੀ",
    courseProgress: "ਕੋਰਸ ਪ੍ਰਗਤੀ",
    assignmentHistory: "ਅਸਾਈਨਮੈਂਟ ਇਤਿਹਾਸ",
    name: "ਨਾਮ",
    email: "ਈਮੇਲ",
    joinedDate: "ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਤਾਰੀਖ",
    editProfile: "ਪ੍ਰੋਫਾਈਲ ਸੰਪਾਦਿਤ ਕਰੋ",

    // Settings
    appearance: "ਦਿੱਖ",
    theme: "ਥੀਮ",
    light: "ਹਲਕਾ",
    dark: "ਗੂੜ੍ਹਾ",
    system: "ਸਿਸਟਮ",
    language: "ਭਾਸ਼ਾ",
    notifications: "ਸੂਚਨਾਵਾਂ",
    emailNotifications: "ਈਮੇਲ ਸੂਚਨਾਵਾਂ",
    pushNotifications: "ਪੁਸ਼ ਸੂਚਨਾਵਾਂ",
    privacy: "ਗੁਪਤਤਾ",
    dataSharing: "ਡੇਟਾ ਸਾਂਝਾਕਰਨ",
    analytics: "ਵਿਸ਼ਲੇਸ਼ਣ",

    // Common
    save: "ਸੇਵ ਕਰੋ",
    cancel: "ਰੱਦ ਕਰੋ",
    loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
    error: "ਗਲਤੀ",
    success: "ਸਫਲਤਾ",
    close: "ਬੰਦ ਕਰੋ",
    open: "ਖੋਲ੍ਹੋ",
    search: "ਖੋਜੋ",
    filter: "ਫਿਲਟਰ",
    sort: "ਕ੍ਰਮਬੱਧ ਕਰੋ",

    // Subjects
    mathematics: "ਗਣਿਤ",
    science: "ਵਿਗਿਆਨ",
    history: "ਇਤਿਹਾਸ",
    languages: "ਭਾਸ਼ਾਵਾਂ",
    technology: "ਤਕਨਾਲੋਜੀ",

    // Difficulty
    easy: "ਆਸਾਨ",
    medium: "ਮੱਧਮ",
    hard: "ਔਖਾ",

    // Status
    completed: "ਪੂਰਾ",
    pending: "ਬਾਕੀ",
    inProgress: "ਪ੍ਰਗਤੀ ਵਿੱਚ",
  },
}

export type Language = keyof typeof translations

export const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
]
