import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

const NAMES = ['Sarah J.', 'Mike T.', 'David C.', 'Jessica L.', 'Amanda R.', 'James K.', 'Emily W.'];
const LOCATIONS = ['New York, USA', 'London, UK', 'Toronto, Canada', 'Sydney, Australia', 'Austin, USA', 'Berlin, Germany'];

const SalesNotification: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState({ name: '', location: '', time: '' });

  useEffect(() => {
    // Initial delay
    const initialTimeout = setTimeout(() => {
      triggerNotification();
    }, 5000);

    const interval = setInterval(() => {
      triggerNotification();
    }, 15000 + Math.random() * 10000); // Random interval between 15-25s

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  const triggerNotification = () => {
    const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
    const randomLoc = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
    const timeAgo = Math.floor(Math.random() * 10) + 2; // 2 to 12 minutes ago

    setData({ name: randomName, location: randomLoc, time: `${timeAgo} minutes ago` });
    setIsVisible(true);

    // Hide after 4 seconds
    setTimeout(() => {
      setIsVisible(false);
    }, 4000);
  };

  return (
    <div 
      className={`
        fixed bottom-24 md:bottom-6 left-4 z-50 
        transform transition-all duration-500 ease-in-out
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}
      `}
    >
      <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-4 flex items-center gap-4 max-w-xs">
        <div className="bg-green-100 p-2 rounded-full flex-shrink-0">
          <CheckCircle className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800">
            {data.name} <span className="text-gray-500 font-normal">from {data.location}</span>
          </p>
          <p className="text-xs text-gray-500">
            Purchased <strong>Digital Product Masterclass</strong>
          </p>
          <p className="text-xs text-gray-400 mt-1">{data.time}</p>
        </div>
      </div>
    </div>
  );
};

export default SalesNotification;