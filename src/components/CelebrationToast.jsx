import { useEffect, useState } from 'react';
import { Trophy, Star, Sparkles } from 'lucide-react';

function CelebrationToast({ show, onClose, darkMode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 300); // Wait for fade out animation
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const messages = [
    "🎉 Amazing! All tasks completed!",
    "🏆 You're on fire! Everything done!",
    "⭐ Perfect score! All tasks crushed!",
    "🎊 Fantastic! You cleared the board!",
    "💪 Incredible! All tasks conquered!"
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  return (
    <div
      className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-[10000] transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
    >
      {/* <div
        className={`${
          darkMode
            ? 'bg-gradient-to-r from-purple-600 to-pink-600'
            : 'bg-gradient-to-r from-purple-500 to-pink-500'
        } text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce`}
      >
        <div className="flex items-center gap-2">
          <Trophy className="animate-pulse" size={24} />
          <Star className="animate-spin" size={20} />
          <Sparkles className="animate-pulse" size={20} />
        </div>
        <p className="font-bold text-lg">{randomMessage}</p>
        <div className="flex items-center gap-2">
          <Sparkles className="animate-pulse" size={20} />
          <Star className="animate-spin" size={20} />
          <Trophy className="animate-pulse" size={24} />
        </div>
      </div> */}
    </div>
  );
}

export default CelebrationToast;
