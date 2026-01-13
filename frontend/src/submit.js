import { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

export const SubmitButton = () => {
  const [modalData, setModalData] = useState(null); // store backend response
  const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
  });

  const { nodes, edges } = useStore(selector, shallow);

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();
      setModalData(data); // show modal
    } catch (error) {
      console.error(error);
      alert("Failed to submit pipeline");
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} className="flex justify-center mt-4">
        <button
          type="submit"
          className="
            px-6 py-2
            rounded-lg
            bg-green-500
            text-white
            font-semibold
            shadow-md
            hover:bg-green-600
            active:scale-95
            transition-all
            focus:outline-none
            focus:ring-2 focus:ring-green-400 focus:ring-offset-2
          "
        >
          Submit
        </button>
      </form>

      {/* Modal */}
      {modalData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 ">
          <div className=" bg-white rounded-xl p-6 w-80 shadow-lg relative">
            <h2 className="text-xl font-bold mb-4">Pipeline Analysis</h2>
            <p>
              <strong>Nodes:</strong> {modalData.num_nodes}
            </p>
            <p>
              <strong>Edges:</strong> {modalData.num_edges}
            </p>
            <p>
              <strong>Is DAG:</strong> {modalData.is_dag ? "Yes ✅" : "No ❌"}
            </p>

            <button
              onClick={() => setModalData(null)}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
