// outputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseComponent } from './baseComponent';
export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };
  const data2 = {
    id: "customInput-1",
    title: "Output",
    showNameorText: true,
    showType: true,
    nameorTextProps: {
      title: "Name",
      value: currName,
      onChange: handleNameChange,
    },
    typeProps: {
      title: "Type1",
      value: outputType,
      onChange: handleTypeChange,
    },
    handles: [
      {
        type:"target",
        position:Position.Left,
        id:`${id}-value`,
      }
    ],
  };

  return (
    <div className="w-[250px] min-h-[120px] bg-white border border-gray-300 rounded-lg p-4 shadow-md flex flex-col gap-2">
      <BaseComponent data={data2} />
    </div>
  );
}
