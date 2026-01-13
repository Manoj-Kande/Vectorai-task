import { useRef } from "react";
import { Handle } from "reactflow";

export const BaseComponent = ({ data }) => {
  const { title, context, nameorTextProps, typeProps, handles } = data;
  const textAreaRef = useRef(null);

  const handleAutoResize = (e) => {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;

    nameorTextProps?.onChange(e);
  };

  return (
    <div className="w-[200px]  p-4 border border-solid border-black flex flex-col gap-2">
      {handles?.map((h) => <Handle key={h.id} {...h} />)}

      {title && <div className="text-lg font-semibold">{title}</div>}
      {context && <div className="text-sm text-gray-600">{context}</div>}
      {nameorTextProps && <div className="text-sm text-gray-600">{nameorTextProps.title}</div>}

      {nameorTextProps && (
        <textarea
          ref={textAreaRef}
          value={nameorTextProps.value}
          onChange={handleAutoResize}
          rows={1}
          placeholder="Enter text..."
          className="
            resize-none overflow-hidden
            border border-gray-300 rounded-md p-2
            focus:outline-none focus:ring-2 focus:ring-violet-500
            text-sm
          "
        />
      )}

      {typeProps && (
        <select
          value={typeProps.value}
          onChange={typeProps.onChange}
          className="border border-gray-300 rounded-md p-1"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      )}
    </div>
  );
};
