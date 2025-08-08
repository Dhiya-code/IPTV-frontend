// src/components/Footer/CardFooter.tsx
import React from "react";
import "../../styles/footer.css";

interface CardFooterProps {
  buttons: { id: string; label: string }[];
  onSelect: (id: string) => void;
}

const CardFooter: React.FC<CardFooterProps> = ({ buttons, onSelect }) => {
  return (
    <div className="footer-scroll">
      {buttons.map((btn) => (
        <button
          key={btn.id}
          onClick={() => onSelect(btn.id)}
          className="footer-btn"
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
};

export default CardFooter;
