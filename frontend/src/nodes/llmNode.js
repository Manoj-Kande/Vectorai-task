// llmNode.js

import { Handle, Position } from "reactflow";
import { BaseComponent } from "./baseComponent";
export const LLMNode = ({ id, data }) => {
  console.log(id);

  const data2 = {
    id: "customInput-1",
    title: "LLM",
    context:"This is a LLM.Test",
    handles: [

      {
        type:"target",
        position:Position.Left,
        id:`${id}-system`,
        style:{top: `${100/3}%`},
      },
      {
        type:"source",
        position:Position.Right,
        id:`${id}-response`
      }
      
    ],
  };

  return (
    <div className="w-[250px] min-h-[120px] bg-white border border-gray-300 rounded-lg p-4 shadow-md flex flex-col gap-2">
      <BaseComponent data={data2} />
    </div>
  );
};
