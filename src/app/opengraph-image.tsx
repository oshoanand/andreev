import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = "Harvest & Hearth | Натуральные фермерские продукты";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Image generation
export default async function Image() {
  return new ImageResponse(
    // ImageResponse JSX element
    <div
      style={{
        background: "#FFF9F5",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background Blobs */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "500px",
          height: "500px",
          background: "rgba(254, 202, 202, 0.4)", // red-200 with opacity
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "600px",
          height: "600px",
          background: "rgba(253, 186, 116, 0.4)", // orange-200 with opacity
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />

      {/* Content Container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          border: "2px solid rgba(220, 38, 38, 0.1)", // subtle red border
          borderRadius: "30px",
          padding: "40px 80px",
          background: "rgba(255, 255, 255, 0.5)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Brand Name */}
        <div
          style={{
            fontSize: 80,
            fontFamily: "serif", // Uses system serif, usually Times or similar in Edge
            fontWeight: 800,
            color: "#1c1917", // stone-900
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
          }}
        >
          Harvest <span style={{ color: "#dc2626", margin: "0 10px" }}>&</span>{" "}
          Hearth
        </div>

        {/* Subtitle / Description */}
        <div
          style={{
            fontSize: 32,
            fontFamily: "sans-serif",
            color: "#57534e", // stone-600
            textAlign: "center",
            maxWidth: "800px",
            lineHeight: 1.4,
          }}
        >
          Натуральные соусы и джемы ручной работы
        </div>

        {/* Badges Row */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            marginTop: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "white",
              padding: "10px 24px",
              borderRadius: "50px",
              border: "1px solid #bbf7d0", // green-200
              color: "#166534", // green-800
              fontSize: 20,
            }}
          >
            🌿 100% Органика
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "white",
              padding: "10px 24px",
              borderRadius: "50px",
              border: "1px solid #fed7aa", // orange-200
              color: "#9a3412", // orange-800
              fontSize: 20,
            }}
          >
            ☀️ Созрело на солнце
          </div>
        </div>
      </div>
    </div>,
    // ImageResponse options
    {
      ...size,
    },
  );
}
