import { List, Grid, Columns, Minimize, Maximize } from 'lucide-react';

function ViewControls({ viewMode, setViewMode, density, setDensity, darkMode }) {
  const viewModes = [
    { id: 'list', icon: List, label: 'List' },
    { id: 'grid', icon: Grid, label: 'Grid' },
    { id: 'kanban', icon: Columns, label: 'Kanban' }
  ];

  const densityOptions = [
    { id: 'compact', icon: Minimize, label: 'Compact' },
    { id: 'comfortable', icon: List, label: 'Comfortable' },
    { id: 'spacious', icon: Maximize, label: 'Spacious' }
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 items-stretch sm:items-center">
      {/* View Mode Selector */}
      <div className="flex gap-2 flex-1">
        {viewModes.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setViewMode(id)}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 touch-manipulation active:scale-95 ${
              viewMode === id
                ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
                : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 active:bg-gray-500'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
            }`}
            title={label}
            aria-label={label}
          >
            <Icon size={18} className="sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm">{label}</span>
          </button>
        ))}
      </div>

      {/* Density Selector */}
      <div className="flex gap-2 justify-center sm:justify-end">
        <span className={`text-xs font-medium self-center mr-1 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Density:
        </span>
        {densityOptions.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setDensity(id)}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 touch-manipulation active:scale-95 ${
              density === id
                ? darkMode
                  ? 'bg-gray-600 text-white ring-2 ring-gray-500'
                  : 'bg-gray-300 text-gray-800 ring-2 ring-gray-400'
                : darkMode
                ? 'bg-gray-700 text-gray-400 hover:bg-gray-600 active:bg-gray-500'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:bg-gray-300'
            }`}
            title={label}
            aria-label={label}
          >
            <Icon size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ViewControls;
