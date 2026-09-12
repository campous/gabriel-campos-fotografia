const svg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='340' height='220' viewBox='0 0 340 220'>" +
  "<text x='50%' y='50%' fill='rgba(255,255,255,0.85)' fill-opacity='0.9' " +
  "font-family='Georgia, serif' font-size='17' letter-spacing='9' text-anchor='middle' " +
  "transform='rotate(-16 170 110)'>" +
  "GABRIEL CAMPOS" +
  "</text></svg>";

export const watermarkStyle = {
  backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`,
  backgroundSize: "340px 220px",
} as const;