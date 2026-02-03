import { useState } from "react";

function ImageSearch({ setSearchTerm }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSearchTerm(text);
  }

  return (
    <div className="max-w-sm rounded overflow-hidden my-10 mx-auto">
      <form className="w-full max-w-sm" onSubmit={handleSubmit}>
        <div className="flex items-center  border-b-2 border-teal-500 py-2">
          <input
            type="text"
            className="appearence-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
            placeholder="search for the image"
            onChange={(e) => setText(e.target.value)}
            value={text}
          />
          <button
            className="shrink-0 bg-teal-500 hover:bg-teal-700 border-teal-500 hover:border-teal-700 text-sm border-4 text-white py-1 px-2 rounded"
            type="submit"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}

export default ImageSearch;
