import { Sparkles, X, AlertCircle, Info, CheckCircle, Lightbulb } from 'lucide-react';

function AISuggestions({ suggestions, darkMode, onDismiss }) {
  if (!suggestions || suggestions.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'alert':
        return <AlertCircle size={18} />;
      case 'warning':
        return <AlertCircle size={18} />;
      case 'success':
        return <CheckCircle size={18} />;
      case 'tip':
        return <Lightbulb size={18} />;
      default:
        return <Info size={18} />;
    }
  };

  const getColors = (type) => {
    switch (type) {
      case 'alert':
        return darkMode 
          ? 'bg-red-900/50 border-red-700 text-red-200' 
          : 'bg-red-50 border-red-300 text-red-800';
      case 'warning':
        return darkMode 
          ? 'bg-yellow-900/50 border-yellow-700 text-yellow-200' 
          : 'bg-yellow-50 border-yellow-300 text-yellow-800';
      case 'success':
        return darkMode 
          ? 'bg-green-900/50 border-green-700 text-green-200' 
          : 'bg-green-50 border-green-300 text-green-800';
      case 'tip':
        return darkMode 
          ? 'bg-blue-900/50 border-blue-700 text-blue-200' 
          : 'bg-blue-50 border-blue-300 text-blue-800';
      default:
        return darkMode 
          ? 'bg-indigo-900/50 border-indigo-700 text-indigo-200' 
          : 'bg-indigo-50 border-indigo-300 text-indigo-800';
    }
  };

  return (
    <div className="mb-4 space-y-2">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={16} className="text-indigo-500" />
        <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          AI Insights
        </span>
      </div>
      
      {suggestions.map((suggestion, index) => (
        <div
          key={index}
          className={`flex items-start gap-3 p-3 rounded-lg border ${getColors(suggestion.type)}`}
        >
          <div className="flex-shrink-0 mt-0.5">
            {getIcon(suggestion.type)}
          </div>
          <p className="flex-1 text-sm">
            {suggestion.message}
          </p>
          <button
            onClick={() => onDismiss(index)}
            className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default AISuggestions;
