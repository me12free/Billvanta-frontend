import React from 'react';

const Footer: React.FC = () => (
  <footer className="w-full bg-white/80 backdrop-blur-lg shadow-inner py-4 px-6 text-center text-gray-700 mt-auto">
    &copy; {new Date().getFullYear()} Billvanta. All rights reserved.
  </footer>
);

export default Footer;
