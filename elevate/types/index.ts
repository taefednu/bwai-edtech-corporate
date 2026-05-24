export type UserRole = 'employee' | 'manager';
export type Language = 'ru' | 'uz';
export type MistakeType = 'objection_handling' | 'closing' | 'rapport' | 'product_knowledge';
export type Signal = 'growing' | 'stagnating' | 'needs_attention';
export type Severity = 'low' | 'medium' | 'high';

export interface DbUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  language: Language;
  streak: number;
  manager_id: string | null;
  created_at: string;
}

export interface DbRecording {
  id: string;
  user_id: string;
  transcript: string | null;
  audio_url: string | null;
  duration_seconds: number | null;
  created_at: string;
}

export interface DbMistake {
  id: string;
  recording_id: string | null;
  user_id: string;
  type: string;
  description: string;
  moment_timestamp: number | null;
  script_fragment: string | null;
  severity: Severity | null;
  created_at: string;
}

export interface DbLesson {
  id: string;
  user_id: string;
  mistake_id: string | null;
  world_best_practice: string;
  bank_top_practice: string;
  personal_note: string;
  created_at: string;
}

export interface DbSession {
  id: string;
  user_id: string;
  lesson_id: string | null;
  skill_scores: Record<string, number> | null;
  summary: string | null;
  daily_tip: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface DbPracticeMessage {
  id: string;
  session_id: string;
  role: 'ai_client' | 'employee';
  content: string;
  created_at: string;
}

export interface UploadRecordingResponse {
  recordingId: string;
  audioUrl: string;
}

export interface AnalyzedMistake {
  id: string;
  type: MistakeType;
  description: string;
  scriptFragment: string;
  momentTimestamp: number;
}

export interface AnalyzeRecordingResponse {
  mistakes: AnalyzedMistake[];
}

export interface GenerateLessonResponse {
  lessonId: string;
  worldBestPractice: string;
  bankTopPractice: string;
  personalNote: string;
}

export interface PracticeChatResponse {
  response: string;
  isResolved: boolean;
}

export interface GenerateSummaryResponse {
  skillScores: {
    objectionHandling: number;
    rapport: number;
    closing: number;
  };
  summary: string;
  dailyTip: string;
  improvement: string;
}
