// toolbar.js
import { useState } from "react";
import { DraggableNode } from "./draggableNode";
import { Position } from "reactflow";
export const PipelineToolbar = () => {
  const [nameorText, setNameorText] = useState("input1");
  const [text, setText] = useState("");
  
  return (
    <div style={{ padding: "10px" }}>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
      </div>
    </div>
  );
};
