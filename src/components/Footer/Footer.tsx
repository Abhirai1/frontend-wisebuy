// src/components/Footer/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
      <footer className="text-center text-muted-foreground pt-12 border-t">
        <p>&copy; {new Date().getFullYear()} WiseBuy. Built with love 💙</p>
      </footer>
  );
};

export default Footer;
