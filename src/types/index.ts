export interface Lesson {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // en minutos
  category: 'astronomia' | 'historia' | 'ciencia' | 'cultura' | 'exploracion';
  image?: string;
  objectives: string[];
  prerequisites?: string[];
  sections: LessonSection[];
  quiz: Quiz;
  activities?: Activity[];
  /** Preguntas abiertas para indagar, argumentar y debatir en clase. */
  inquiryQuestions?: string[];
  /** Advertencia de seguridad que debe mostrarse antes del contenido. */
  safetyNote?: string;
  /** Fuentes y lecturas recomendadas para el docente. */
  sources?: LessonSource[];
  keyConcepts: string[];
}

export interface LessonSource {
  title: string;
  url?: string;
}

export interface LessonSection {
  id: string;
  title: string;
  content: string;
  type: 'theory' | 'interactive' | 'video' | 'activity';
  image?: string;
  duration?: number;
}

export interface Quiz {
  questions: Question[];
  passingScore?: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
  type: 'multiple-choice' | 'true-false';
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  type: 'observation' | 'experiment' | 'research' | 'creative';
  instructions: string[];
  materials?: string[];
}
