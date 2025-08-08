// src/pages/Home.tsx
import React, { useState } from "react";
import Modal from "../components/Modal/Modal";
import WeatherCardIPTV from "../components/Card/WeatherCardIPTV";
import CardFooter from "../components/Footer/CardFooter";
import cardData from "../data/cardData";
import type { CardData } from "../types/types";

const Home: React.FC = () => {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const selectedCard = cardData.find((c) => c.id === activeCardId);

  const renderCard = () => {
    if (!selectedCard) return null;

    const content: CardData = selectedCard.content;

    switch (content.type) {
      case "weatherIPTV":
        return <WeatherCardIPTV data={content} />;
      // Add other cases for weather/product cards here if needed
      default:
        return <div>Card type not implemented</div>;
    }
  };

  return (
    <div>
      {selectedCard && (
        <Modal isOpen={!!selectedCard} onClose={() => setActiveCardId(null)}>
          {renderCard()}
        </Modal>
      )}

      <CardFooter
        buttons={cardData.map((item) => ({
          id: item.id,
          label: item.label,
        }))}
        onSelect={(id) => setActiveCardId(id)}
      />
    </div>
  );
};

export default Home;
