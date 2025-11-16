/**
 * Enum representing the different types of learning activities available.
 */
export enum ActivityType {
  CLASS = 'Class',
  ASSIGNMENT = 'Assignment',
  QUIZ = 'Quiz',
  DISCUSSION = 'Discussion',
}

/**
 * Enum representing the possible statuses of a learning activity.
 */
export enum ActivityStatus {
  UPCOMING = 'Upcoming',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  GRADED = 'Graded',
}

/**
 * Interface describing the structure of a single learning activity.
 */
export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  status: ActivityStatus;
  dueDate: Date | null;
  instructor: string;
  durationMinutes: number | null;
}