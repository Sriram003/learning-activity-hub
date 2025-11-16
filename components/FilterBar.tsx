import React from 'react';

interface FilterBarProps {
  typeFilters: string[];
  statusFilters: string[];
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
}

/**
 * A reusable button component for the filter bar.
 */
const FilterButton: React.FC<{ label: string; isSelected: boolean; onClick: () => void; }> = ({ label, isSelected, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap ${
                isSelected
                ? 'bg-primary text-white shadow'
                : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'
            }`}
        >
            {label}
        </button>
    );
};

/**
 * A component that displays filter options for activity type and status.
 * It allows the user to narrow down the list of activities.
 */
const FilterBar: React.FC<FilterBarProps> = ({
  typeFilters,
  statusFilters,
  selectedType,
  setSelectedType,
  selectedStatus,
  setSelectedStatus,
}) => {
  return (
    <div className="mb-6 md:mb-8 p-4 bg-slate-100 dark:bg-slate-800 rounded-xl space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">TYPE</h3>
        {/* The container below uses `overflow-x-auto` to allow horizontal scrolling on small screens. */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {typeFilters.map(type => (
            <FilterButton key={type} label={type} isSelected={selectedType === type} onClick={() => setSelectedType(type)} />
          ))}
        </div>
      </div>
       <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">STATUS</h3>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {statusFilters.map(status => (
            <FilterButton key={status} label={status} isSelected={selectedStatus === status} onClick={() => setSelectedStatus(status)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
