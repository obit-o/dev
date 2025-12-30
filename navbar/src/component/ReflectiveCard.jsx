import React from "react";

export default function ReflectiveCard({
  image = "https://via.placeholder.com/400",
  title = "Reflective Glass Card",
  text = "Animated reflection + hover motion",
  color = "#ffffff",
  overlayColor = "rgba(255,255,255,0.25)",
  blurStrength = 12,
}) {
  return (
    <div
      style={{
        height: "380px",
        width: "100%",
        maxWidth: "450px",
        margin: "50px auto",
        position: "relative",
        borderRadius: "22px",
        background: `linear-gradient(145deg, ${overlayColor}, transparent)`,
        backdropFilter: `blur(${blurStrength}px) saturate(1.3)`,
        WebkitBackdropFilter: `blur(${blurStrength}px) saturate(1.3)`,
        border: "1px solid rgba(255,255,255,0.35)",
        borderRadius: "20px 20px 12px 12px",
        boxShadow:
          "0 25px 45px rgba(0,0,0,0.35), inset 0 1px 12px rgba(255,255,255,0.4)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color,
        overflow: "hidden",
        transition: "transform .4s ease, box-shadow .4s ease",
      }}
      className="glass-card"
    >
      {/* Light Sweep */}
      <div
        style={{
          position: "absolute",
          top: "-50%",
          left: "-30%",
          width: "200%",
          height: "200%",
          background:
            "linear-gradient(120deg, transparent 30%, rgba(255,255,255,.4), transparent 70%)",
          transform: "rotate(15deg)",
          animation: "shine 4s linear infinite",
        }}
      />

      {/* IMAGE */}
      <img
        src={image}
        alt="card visual"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "16px",
          marginTop: "18px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
          border: "1px solid rgba(255,255,255,0.35)",
        }}
      />

      {/* TEXT CONTENT */}
      <h2 style={{ margin: "14px 0 4px 0" }}>{title}</h2>
      <p style={{ opacity: 0.85 }}>{text}</p>

      {/* Glow Border */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "22px",
          border: "2px solid rgba(255,255,255,0.25)",
          pointerEvents: "none",
          animation: "pulse 3s ease-in-out infinite",
        }}
      />

      <style>{`
        .glass-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 35px 70px rgba(0,0,0,0.45);
        }

        @keyframes shine {
          0% { transform: translateX(-60%) rotate(15deg); }
          100% { transform: translateX(60%) rotate(15deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: .6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
