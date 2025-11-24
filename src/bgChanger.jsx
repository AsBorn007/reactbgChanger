import { useState } from "react";

function BgChnager() {
  const [color, setColor] = useState("Blue");
  return (
    <>
      <h1 class="text-3xl font-bold underline">Hello world!</h1>
      <h2 className="textcolor" style={{ color: color }}>
        Text Color changed in {color}
      </h2>
      <div className="div_bgChnager" style={{ backgroundColor: color }}></div>

      <button
        type="button"
        onClick={() => setColor("red")}
        style={{
          padding: "10px 18px",
          margin: "10px",
          border: "none",
          borderRadius: "6px",
          background: "red",
          color: "#fff",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Red
      </button>

      <button
        type="button"
        onClick={() => setColor("royalblue")}
        style={{
          padding: "10px 18px",
          margin: "10px",
          border: "none",
          borderRadius: "6px",
          background: "#4169E1",
          color: "#fff",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Royal Blue
      </button>

      <button
        type="button"
        onClick={() => setColor("orange")}
        style={{
          padding: "10px 18px",
          margin: "10px",
          border: "none",
          borderRadius: "6px",
          background: "#FFA500",
          color: "#fff",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Orange
      </button>
    </>
  );
}

export default BgChnager;
