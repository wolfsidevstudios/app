import React from 'react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-green-600 text-white p-4 shadow-md fixed top-0 left-0 right-0 z-10">
      <h1 className="text-2xl font-bold text-center">{title}</h1>
    </header>
  );
};

export default Header;
