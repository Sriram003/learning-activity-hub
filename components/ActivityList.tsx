
import React from 'react';
import ActivityCard from './ActivityCard';
import { Activity } from '../types';
import { Icon } from './Icon';

interface ActivityListProps {
  activities: Activity[];
}

/**
 * Renders a list of activities.
 * If the list is empty, it displays a "No Activities Found" message.
 * Otherwise, it maps over the activities and renders an ActivityCard for each one.
 */
const ActivityList: React.FC<ActivityListProps> = ({ activities }) => {
  // If there are no activities to display, show a helpful message.
  if (activities.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-block bg-slate-200 dark:bg-slate-700 p-4 rounded-full">
            <Icon name="Search" className="h-12 w-12 text-slate-500 dark:text-slate-400" />
        </div>
        <h3 className="mt-4 text-xl font-semibold text-slate-800 dark:text-slate-100">No Activities Found</h3>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Try adjusting your filters to find what you're looking for.</p>
      </div>
    );
  }

  // Render the list of activity cards.
  return (
    <div className="space-y-4 md:space-y-6">
      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </div>
  );
};

export default ActivityList;
