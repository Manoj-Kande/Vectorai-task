// inputNode.js

import { useState } from "react";
import { Handle, Position } from "reactflow";
import { BaseComponent } from "./baseComponent";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const data2 = {
    id: "customInput-1",
    title: "Input",
    showNameorText: true,
    showType: true,
    nameorTextProps: {
      title: "Name",
      value: currName,
      onChange: handleNameChange,
    },
    typeProps: {
      title: "Type1",
      value: inputType,
      onChange: handleTypeChange,
    },
    handles: [
      {
        type: "target",
        position: Position.Right,
        id: `${id}-value`,
      },
    ],
  };

  return (
    <div className="w-[250px] min-h-[120px] bg-white border border-gray-300 rounded-lg p-4 shadow-md flex flex-col gap-2">
      <div>
        <BaseComponent data={data2} />
      </div>
    </div>
  );
};
