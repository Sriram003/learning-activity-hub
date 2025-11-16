import React from 'react';
import { Activity, ActivityType, ActivityStatus } from '../types';
import { Icon } from './Icon';

interface ActivityCardProps {
  activity: Activity;
}

// A configuration object to map each activity type to its corresponding icon and color scheme.
// This makes it easy to change the visual representation of activity types in one place.
const typeDetails: { [key in ActivityType]: { icon: React.ComponentProps<typeof Icon>['name'], color: string } } = {
  [ActivityType.CLASS]: { icon: 'Video', color: 'bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300' },
  [ActivityType.ASSIGNMENT]: { icon: 'FileText', color: 'bg-sky-100 dark:bg-sky-900 text-sky-600 dark:text-sky-300' },
  [ActivityType.QUIZ]: { icon: 'CheckSquare', color: 'bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300' },
  [ActivityType.DISCUSSION]: { icon: 'MessageSquare', color: 'bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-300' },
};

// A configuration object to map each activity status to its specific colors for the status badge.
const statusDetails: { [key in ActivityStatus]: { color: string, textColor: string } } = {
  [ActivityStatus.UPCOMING]: { color: 'bg-blue-100 dark:bg-blue-900', textColor: 'text-blue-700 dark:text-blue-300' },
  // FIX: Use ActivityStatus.IN_PROGRESS enum member instead of incorrect Activity_PROGRESS.
  [ActivityStatus.IN_PROGRESS]: { color: 'bg-yellow-100 dark:bg-yellow-900', textColor: 'text-yellow-700 dark:text-yellow-300' },
  // FIX: Use ActivityStatus.COMPLETED enum member instead of incorrect Activity_COMPLETED.
  [ActivityStatus.COMPLETED]: { color: 'bg-green-100 dark:bg-green-900', textColor: 'text-green-700 dark:text-green-300' },
  // FIX: Use ActivityStatus.GRADED enum member instead of incorrect Activity_GRADED.
  [ActivityStatus.GRADED]: { color: 'bg-emerald-100 dark:bg-emerald-900', textColor: 'text-emerald-700 dark:text-emerald-300' },
};

/**
 * Determines the text and style for the action button based on the activity's status and type.
 * @param activity The activity object.
 * @returns An object with the button text and a boolean indicating if it's a primary action.
 */
const getActionDetails = (activity: Activity): { text: string; primary: boolean } => {
  switch (activity.status) {
    case ActivityStatus.UPCOMING:
      return activity.type === ActivityType.CLASS ? { text: 'Join Class', primary: true } : { text: 'Start', primary: true };
    case ActivityStatus.IN_PROGRESS:
      return activity.type === ActivityType.CLASS ? { text: 'Join Now', primary: true } : { text: 'Continue', primary: true };
    case ActivityStatus.COMPLETED:
    case ActivityStatus.GRADED:
      return { text: 'Review', primary: false };
    default:
      // A fallback for any unexpected status types.
      return { text: 'View', primary: false };
  }
};

/**
 * A card component that displays the details of a single learning activity.
 * It includes information like title, type, status, instructor, and a call-to-action button.
 */
const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
  const { icon, color } = typeDetails[activity.type];
  const { color: statusColor, textColor: statusTextColor } = statusDetails[activity.status];
  const { text: actionText, primary: isPrimaryAction } = getActionDetails(activity);

  // Format the due date for display, or show a fallback message.
  const formattedDate = activity.dueDate
    ? activity.dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'No due date';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col md:flex-row items-start md:items-center p-4 md:p-6 space-y-4 md:space-y-0 md:space-x-6 animate-fade-in">
        <div className={`flex-shrink-0 w-14 h-14 rounded-lg flex items-center justify-center ${color}`}>
            <Icon name={icon} className="w-7 h-7" />
        </div>
        <div className="flex-grow">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                 <h2 className="text-lg font-bold text-slate-800 dark:text-white pr-4">{activity.title}</h2>
                 <div className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${statusColor} ${statusTextColor}`}>
                    {activity.status}
                </div>
            </div>
            <div className="flex flex-wrap text-sm text-slate-500 dark:text-slate-400 gap-x-4 gap-y-1">
                <div className="flex items-center space-x-1.5">
                    <Icon name="User" className="w-4 h-4" />
                    <span>{activity.instructor}</span>
                </div>
                {activity.dueDate && (
                    <div className="flex items-center space-x-1.5">
                        <Icon name="Calendar" className="w-4 h-4" />
                        <span>Due: {formattedDate}</span>
                    </div>
                )}
                {activity.durationMinutes && (
                    <div className="flex items-center space-x-1.5">
                        <Icon name="Clock" className="w-4 h-4" />
                        <span>{activity.durationMinutes} min</span>
                    </div>
                )}
            </div>
        </div>
        <div className="w-full md:w-auto flex-shrink-0 pt-2 md:pt-0">
            {/* TODO: Wire this button up to an actual onClick handler that navigates the user or opens a modal. */}
            <button
            className={`w-full md:w-auto px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-800 ${
                isPrimaryAction
                ? 'bg-primary text-white hover:bg-primary-dark shadow-sm'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
            >
            {actionText}
            </button>
        </div>
    </div>
  );
};

export default ActivityCard;