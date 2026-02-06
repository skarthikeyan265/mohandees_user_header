import Header from "./components/Header";
import "./App.css";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        minWidth: "100vw",
        padding: "0px",
      }}
    >
      <Header />
      <div style={{ padding: 24, color: "#833734" }}>
        Page Content (Dynamic by Role Access API)
      </div>
    </div>
  );
}

export default App;
