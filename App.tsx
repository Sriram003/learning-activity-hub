import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ActivityList from './components/ActivityList';
import { mockActivities } from './constants';
import { Activity, ActivityType, ActivityStatus } from './types';

/**
 * Filters an activity by its type.
 * @param activity The activity to check.
 * @param selectedType The currently selected type filter.
 * @returns True if the activity matches the filter, false otherwise.
 */
const filterByType = (activity: Activity, selectedType: string): boolean => {
  if (selectedType === 'All') return true;
  // 'Assessments' is a special filter that groups multiple types.
  if (selectedType === 'Assessments') {
    return [ActivityType.ASSIGNMENT, ActivityType.QUIZ, ActivityType.DISCUSSION].includes(activity.type);
  }
  return activity.type === selectedType;
};

/**
 * Filters an activity by its status.
 * @param activity The activity to check.
 * @param selectedStatus The currently selected status filter.
 * @returns True if the activity matches the filter, false otherwise.
 */
const filterByStatus = (activity: Activity, selectedStatus: string): boolean => {
  if (selectedStatus === 'All') return true;
  return activity.status === selectedStatus;
};


/**
 * The main application component.
 * Manages the state for activities, filters, and theme.
 */
const App: React.FC = () => {
  // State for the list of all activities.
  // In a real app, this would likely come from an API call.
  const [activities] = useState<Activity[]>(mockActivities);
  
  // State for the currently selected type filter (e.g., 'All', 'Class').
  const [selectedType, setSelectedType] = useState<string>('All');

  // State for the currently selected status filter (e.g., 'All', 'Upcoming').
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  
  // Theme state is managed here and persisted to localStorage.
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  // This effect runs when the theme changes to update the DOM and localStorage.
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Toggles the theme between 'light' and 'dark'.
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  // useMemo is used to prevent re-calculating the filtered list on every render.
  // It only re-runs if the source activities or filter selections change.
  const filteredActivities = useMemo(() => {
    return activities
      .filter(activity => filterByType(activity, selectedType))
      .filter(activity => filterByStatus(activity, selectedStatus));
  }, [activities, selectedType, selectedStatus]);

  // Defines the available filter options.
  const typeFilters = ['All', 'Class', 'Assessments'];
  const statusFilters = ['All', 'Upcoming', 'In Progress', 'Completed', 'Graded'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Header currentTheme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <FilterBar
          typeFilters={typeFilters}
          statusFilters={statusFilters}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
        <ActivityList activities={filteredActivities} />
      </main>
    </div>
  );
};

export default App;
