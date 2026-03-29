import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [first, setfirst] = useState("");
  const [details, setdetails] = useState("");
  const [task, settask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!first.trim() && !details.trim()) return;

    settask([...task, { first, details }]);
    setfirst("");
    setdetails("");
  };

  // 🔥 DELETE FUNCTION
  const deleteNote = (indexToDelete) => {
    const updatedTasks = task.filter((_, index) => index !== indexToDelete);
    settask(updatedTasks);
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-black via-zinc-900 to-black text-white">
      <form
        onSubmit={submitHandler}
        className="flex h-full items-center justify-between px-20"
      >
        {/* LEFT FORM */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl w-[380px]">
          <h1 className="text-2xl font-semibold text-lime-400 mb-6">
            Create a Note
          </h1>

          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="w-full mb-4 p-4 rounded-xl bg-yellow-200 text-black focus:outline-none"
            value={first}
            onChange={(e) => setfirst(e.target.value)}
          />

          <textarea
            placeholder="Enter Details"
            rows="5"
            className="w-full mb-6 p-4 rounded-xl bg-blue-200 text-black resize-none focus:outline-none"
            value={details}
            onChange={(e) => setdetails(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-lime-500 hover:bg-lime-600 text-black font-semibold py-3 rounded-xl transition"
          >
            add a note
          </button>
        </div>

        {/* RIGHT NOTES AREA */}
        <div className="flex flex-wrap gap-6 flex-1 h-[70%] ml-20 border-2 border-dashed border-white/20 rounded-3xl p-6 overflow-y-auto">
          {task.length === 0 ? (
            <div className="text-white/40 text-xl h-full w-full flex items-center justify-center">
              Your notes will appear here
            </div>
          ) : (
            task.map((elem, index) => (
              <div key={index} className="relative w-64">
                {/* IMAGE */}
                <img
                  src="https://imgs.search.brave.com/WMqYFcu2SRfiInzK8DOep_SOqR7bAdmNs1SruYRdPWk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDMv/Mjc0LzY3MS9zbWFs/bC92aW50YWdlLWxp/bmVkLXJpcHBlZC1w/YXBlci1zdHJpcC1z/Y3JhcC1wYXBlci13/aXRoLXRvcm4tZWRn/ZS1zY3JhcGJvb2st/c3RpY2t5LW5vdGVz/LW5vdGVib29rLXBh/Z2UtZnJlZS1wbmcu/cG5n"
                  alt="note"
                  className="w-full block"
                />

                {/* ❌ DELETE BUTTON */}
                <button
                  type="button"
                  onClick={() => deleteNote(index)}
                  className="absolute top-2 right-2 bg-red-400 p-1 rounded-full z-20 hover:bg-red-500"
                >
                  <X size={14} />
                </button>

                {/* TEXT */}
                <div className="absolute top-0 left-0 w-full h-full px-6 pt-6 pr-8 text-black overflow-hidden">
                  <h2 className="font-bold text-lg break-words leading-tight">
                    {elem.first}
                  </h2>

                  <p className="text-sm mt-1 whitespace-pre-line break-words leading-snug">
                    {elem.details}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </form>
    </div>
  );
};

export default App;
