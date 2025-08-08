// // components/Card/SharedCardLayout.tsx
// import React from "react";
// import type { CardData } from "../../types/cardTypes"; // Adjust the import path as necessary

// const SharedCardLayout: React.FC<{ data: CardData }> = ({ data }) => {
//   return (
//     <div style={{ textAlign: "center" }}>
//       {/* Header */}
//       <h2>{data.type === "product" ? data.title : data.city}</h2>

//       {/* Optional Image */}
//       {"image" in data && data.image && (
//         <img
//           src={data.image}
//           alt={data.title}
//           style={{
//             maxWidth: "100%",
//             borderRadius: "8px",
//             marginBottom: "1rem",
//           }}
//         />
//       )}

//       {/* Body */}
//       <p>
//         {data.type === "product"
//           ? data.description
//           : `${data.temperature}°C | ${data.condition}`}
//       </p>
//     </div>
//   );
// };

// export default SharedCardLayout;
