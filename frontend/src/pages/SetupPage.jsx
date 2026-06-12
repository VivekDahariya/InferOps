import { useState } from "react";

function SetupPage({
  classifier,
  companyData,
  setCompanyData,
  setPage,
}) {
  const [example, setExample] = useState("");

  const addExample = () => {
    if (!example.trim()) return;

    setCompanyData({
      ...companyData,
      examples: [...companyData.examples, example],
    });

    setExample("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-8">
  
      <button
  onClick={() => setPage("landing")}
  className="mb-6 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700"
>
  ← Change Engine
</button>

<h1 className="text-4xl font-bold mb-2">
          {classifier === "gemini"
            ? "AI Classifier"
            : "InferOps Engine"}
        </h1>
  
        <p className="text-slate-400 mb-8">
          Configure your company context before opening the chat.
        </p>
  
        <input
          className="w-full p-4 rounded-xl bg-slate-950 border border-slate-700 mb-4"
          placeholder="Company Name"
          value={companyData.name}
          onChange={(e) =>
            setCompanyData({
              ...companyData,
              name: e.target.value,
            })
          }
        />
  
        <textarea
          className="w-full p-4 rounded-xl bg-slate-950 border border-slate-700 mb-4"
          rows={5}
          placeholder="Company Description"
          value={companyData.description}
          onChange={(e) =>
            setCompanyData({
              ...companyData,
              description: e.target.value,
            })
          }
        />
  
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 p-4 rounded-xl bg-slate-950 border border-slate-700"
            placeholder="Relevant Example"
            value={example}
            onChange={(e) =>
              setExample(e.target.value)
            }
          />
  
          <button
            onClick={addExample}
            className="px-6 rounded-xl bg-blue-600 hover:bg-blue-500"
          >
            Add
          </button>
        </div>
  
        <div className="space-y-2 mb-8">
          {companyData.examples.map((e, i) => (
            <div
              key={i}
              className="bg-slate-800 rounded-xl p-3"
            >
              ✓ {e}
            </div>
          ))}
        </div>
  
        <button
          onClick={() => setPage("chat")}
          className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold"
        >
          Open Chat
        </button>
      </div>
    </div>
  );
}

export default SetupPage;