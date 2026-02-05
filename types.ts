
export interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  category: string;
  image: string;
  students: number;
}

export interface StudentStats {
  attendance: number;
  gradeAverage: number;
  creditsEarned: number;
  pendingAssignments: number;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface PerformanceData {
  month: string;
  score: number;
}
