
"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Something went wrong!</h2>
      <p>Please try again.</p>

      <button onClick={() => reset()}>
        Try Again
      </button>
    </div>
  );
}
