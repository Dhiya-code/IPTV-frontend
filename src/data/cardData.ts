// data/cardData.ts
import type { cardData } from "../types/cardTypes";

const cardData: { id: string; label: string; content: cardData }[] = [
  {
    id: "weather1",
    label: "Weather 1",
    content: {
      type: "weather",
      city: "London",
      temperature: 18,
      condition: "Cloudy",
    },
  },
  {
    id: "weather2",
    label: "Weather 2",
    content: {
      type: "weather",
      city: "Cairo",
      temperature: 35,
      condition: "Sunny",
    },
  },
  {
    id: "product1",
    label: "Product 1",
    content: {
      type: "product",
      title: "Wireless Headphones",
      description: "High-quality sound with noise cancellation.",
      image: "https://picsum.photos/300/200?random=1",
    },
  },
  {
    id: "product2",
    label: "Product 2",
    content: {
      type: "product",
      title: "Bluetooth Speaker",
      description: "Compact design, rich bass, and long battery life.",
    },
  },
   {
    id: "weatherIPTV",
    label: "Weather IPTV",
    content: {
      type: "weatherIPTV",
      city: "Toronto",
      date: "21.02.2021",
      currentTemp: -4,
      currentTime: "10:00",
      currentDay: "Sunday",
      currentCondition: "Cloudy",
      weeklyForecast: [
        { day: "Sun", temp: -4 },
        { day: "Mon", temp: -4 },
        { day: "Tue", temp: -4 },
        { day: "Wed", temp: -4 },
        { day: "Thu", temp: -4 },
        { day: "Fri", temp: -4 },
        { day: "Sat", temp: -4 },
      ],
      hourlyForecast: [
        { time: "11:00", temp: -4 },
        { time: "12:00", temp: -4 },
        { time: "13:00", temp: -5 },
        { time: "14:00", temp: -7 },
        { time: "15:00", temp: -6 },
        { time: "16:00", temp: -4 },
        { time: "17:00", temp: -3 },
      ],
    },
  },
];

export default cardData;
