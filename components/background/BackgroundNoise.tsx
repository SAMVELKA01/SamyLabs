export function BackgroundNoise() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-soft-light"
      style={{
        backgroundImage:
          "radial-gradient(circle at center, white 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    />
  );
}