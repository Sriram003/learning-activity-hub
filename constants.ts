import { Activity, ActivityType, ActivityStatus } from './types';

// This file contains static mock data for development purposes.
// In a real application, this would be fetched from an API.

const now = new Date();

export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'Introduction to Generative AI',
    type: ActivityType.CLASS,
    status: ActivityStatus.UPCOMING,
    dueDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    instructor: 'Dr. Evelyn Reed',
    durationMinutes: 90,
  },
  {
    id: '2',
    title: 'Neural Networks Basics',
    type: ActivityType.ASSIGNMENT,
    status: ActivityStatus.IN_PROGRESS,
    dueDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    instructor: 'Prof. David Chen',
    durationMinutes: null,
  },
  {
    id: '3',
    title: 'Module 1 Checkpoint',
    type: ActivityType.QUIZ,
    status: ActivityStatus.COMPLETED,
    dueDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    instructor: 'Dr. Maria Garcia',
    durationMinutes: 30,
  },
  {
    id: '4',
    title: 'Ethical Implications of AI',
    type: ActivityType.DISCUSSION,
    status: ActivityStatus.GRADED,
    dueDate: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    instructor: 'Prof. Samuel Jones',
    durationMinutes: null,
  },
  {
    id: '5',
    title: 'Advanced Cloud Architecture',
    type: ActivityType.CLASS,
    status: ActivityStatus.COMPLETED,
    dueDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    instructor: 'Dr. Ben Carter',
    durationMinutes: 120,
  },
  {
    id: '6',
    title: 'Final Project Submission',
    type: ActivityType.ASSIGNMENT,
    status: ActivityStatus.UPCOMING,
    dueDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
    instructor: 'Prof. Aisha Khan',
    durationMinutes: null,
  },
    {
    id: '7',
    title: 'Live Q&A Session',
    type: ActivityType.CLASS,
    status: ActivityStatus.IN_PROGRESS,
    dueDate: new Date(now.getTime() + 30 * 60 * 1000), // 30 mins from now
    instructor: 'Dr. Kenji Tanaka',
    durationMinutes: 60,
  },
   {
    id: '8',
    title: 'Peer Review: Neural Networks',
    type: ActivityType.DISCUSSION,
    status: ActivityStatus.IN_PROGRESS,
    dueDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
    instructor: 'Prof. David Chen',
    durationMinutes: null,
  },
  {
    id: '9',
    title: 'Capstone Project Kick-off',
    type: ActivityType.CLASS,
    status: ActivityStatus.UPCOMING,
    dueDate: new Date(now.getTime() + 8 * 24 * 60 * 60 * 1000), // 8 days from now
    instructor: 'Dr. Evelyn Reed',
    durationMinutes: 45,
  },
];