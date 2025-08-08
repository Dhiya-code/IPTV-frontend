// import React from "react";
// import "./WeatherCard.css";
// import type { WeatherCardProps } from "../../types/cardTypes";

// const WeatherCard: React.FC<WeatherCardProps> = ({
//   city,
//   date,
//   time,
//   temperature,
//   dayLabel,
//   condition,
//   label = "Rain map",
//   weeklyForecast,
//   hourlyForecast,
// }) => {
//   return (
//     <section className="vh-100" style={{ backgroundColor: "#cdc4f9" }}>
//       <div className="container py-5 h-100">
//         <div className="row d-flex justify-content-center align-items-center h-100">
//           <div className="col-md-12 col-xl-10">
//             <div
//               className="card shadow-0 border border-dark border-5 text-dark"
//               style={{ borderRadius: "10px" }}
//             >
//               <div className="card-body p-4">
//                 <div className="row text-center">
//                   <div
//                     className="col-md-9 text-center border-end border-5 border-dark py-4"
//                     style={{ marginTop: "-1.5rem", marginBottom: "-1.5rem" }}
//                   >
//                     <div className="d-flex justify-content-around mt-3">
//                       <p className="small">{city}</p>
//                       <p className="small">{date}</p>
//                       <p className="small">{label}</p>
//                     </div>

//                     <div className="d-flex justify-content-around align-items-center py-5 my-4">
//                       <p className="fw-bold mb-0" style={{ fontSize: "7rem" }}>
//                         {temperature}°C
//                       </p>
//                       <div className="text-start">
//                         <p className="small">{time}</p>
//                         <p className="h3 mb-3">{dayLabel}</p>
//                         <p className="small mb-0">{condition}</p>
//                       </div>
//                     </div>

//                     <div className="d-flex justify-content-around align-items-center mb-3">
//                       <div className="flex-column">
//                         <i className="fas fa-minus"></i>
//                       </div>
//                       {weeklyForecast.map((entry, index) => (
//                         <div
//                           key={index}
//                           className="flex-column border"
//                           style={{ borderRadius: "10px", padding: ".75rem" }}
//                         >
//                           <p className="small mb-1">{entry.day}</p>
//                           <p className="small mb-0">
//                             <strong>{entry.temp}°C</strong>
//                           </p>
//                         </div>
//                       ))}
//                       <div className="flex-column">
//                         <i className="fas fa-minus"></i>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="col-md-3 text-end">
//                     <p className="small mt-3 mb-5 pb-5">For a month</p>
//                     {hourlyForecast.map((entry, index) => (
//                       <p key={index} className="pb-1">
//                         <span className="pe-2">{entry.time}</span>{" "}
//                         <strong>{entry.temp}°</strong>
//                       </p>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WeatherCard;
