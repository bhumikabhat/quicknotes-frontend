export default function Home() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <h1>Welcome to QuickNotes</h1>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => (window.location.href = "/login")}
        >
          Login
        </button>

        <button
          onClick={() => (window.location.href = "/signup")}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}