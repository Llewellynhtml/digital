import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-200 py-8 border-t border-gray-300">
      <div className="text-center text-gray-600 font-sans text-sm">
        <p>Copyright {new Date().getFullYear()} - All rights reserved</p>
        <div className="mt-2 space-x-4">
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Disclaimer</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;