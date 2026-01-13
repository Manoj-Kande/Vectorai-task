// textNode.js

import { useState, useEffect } from "react";
import { Handle, Position, useReactFlow } from "reactflow";
import { BaseComponent } from "./baseComponent";
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const { setNodes } = useReactFlow();
  console.log(data);
  const handleTextChange = (e) => {
    setCurrText(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  useEffect(() => {
    const matches = [...currText.matchAll(VARIABLE_REGEX)];
    const variables = [...new Set(matches.map((m) => m[1]))];

    const variableHandles = variables.map((variable, index) => ({
      id: `${id}-${variable}`,
      type: "source",
      position: Position.Left,
      style: { top: `${30 + index * 20}%` },
    }));

    const outputHandle = {
      id: `${id}-output`,
      type: "source",
      position: Position.Right,
    };

    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id
          ? {
              ...node,
              data: {
                ...node.data,
                handles: [...variableHandles, outputHandle],
              },
            }
          : node
      )
    );
  }, [currText, id, setNodes]);

  return (
    <div className="w-[250px] min-h-[120px] bg-white border border-gray-300 rounded-lg p-4 shadow-md flex flex-col gap-2">
      <BaseComponent
        data={{
          title: "Text",
          context: "Supports {{variables}}",
          nameorTextProps: {
            value: currText,
            onChange: handleTextChange,
            rows: 1,
          },
          handles: data.handles,
        }}
      />
    </div>
  );
};
