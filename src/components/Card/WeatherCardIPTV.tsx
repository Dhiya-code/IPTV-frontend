// WeatherCardIPTV.tsx
import React from "react";
import type { WeatherIPTVCardData } from "../../types/weatherIPTVTypes";
import "../../styles/weatherCard.css";

interface WeatherCardIPTVProps {
  data: WeatherIPTVCardData;
}

const WeatherCardIPTV: React.FC<WeatherCardIPTVProps> = ({ data }) => {
  return (
    <section
      className="weather-iptv-container"
      style={{ backgroundColor: "#cdc4f9" }}
    >
      <div className="weather-card">
        <div className="weather-main-info">
          <div className="weather-header">
            <p>{data.city}</p>
            <p>{data.date}</p>
            <p>Rain map</p>
          </div>
          <div className="weather-current">
            <p className="temp-large">{data.currentTemp}°C</p>
            <div>
              <p>{data.currentTime}</p>
              <p className="day">{data.currentDay}</p>
              <p>{data.currentCondition}</p>
            </div>
          </div>
          <div className="weather-weekly">
            <div className="weather-weekly-item empty">-</div>
            {data.weeklyForecast.map((day, idx) => (
              <div key={idx} className="weather-weekly-item">
                <p>{day.day}</p>
                <p>
                  <strong>{day.temp}°C</strong>
                </p>
              </div>
            ))}
            <div className="weather-weekly-item empty">-</div>
          </div>
        </div>
        <div className="weather-hourly">
          <p>For a month</p>
          {data.hourlyForecast.map((hour, idx) => (
            <p key={idx}>
              <span>{hour.time}</span> <strong>{hour.temp}°</strong>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeatherCardIPTV;
