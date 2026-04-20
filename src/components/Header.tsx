import React from "react";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      <p>Retro-style student tracker for grades, status, and quick search.</p>
    </header>
  );
};

export default Header;