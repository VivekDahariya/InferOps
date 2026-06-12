import { useState } from "react";

function ChatPage({
  companyData,
  classifier,
  setPage,
}) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [blockedCount, setBlockedCount] = useState(0);
  const [savedCost, setSavedCost] = useState(0);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    try {
      const res = await fetch(
        "https://inferops-5kni.onrender.com/classify",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            companyName:
              companyData.name,

            description:
              companyData.description,

            examples:
              companyData.examples,

            userMessage,

            classifier,
          }),
        }
      );

      const data = await res.json();

      if (!data.relevant) {
        setBlockedCount((prev) => prev + 1);

        setSavedCost((prev) =>
          Number((prev + 0.002).toFixed(3))
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.response,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong.",
        },
      ]);
    }
  };

  return (
    <div className="h-screen bg-slate-950 text-white flex flex-col">

      {/* Header */}

      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-4">
          <button
            onClick={() => setPage("setup")}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
          >
            ← Back
          </button>

          <div>
            <h1 className="font-bold text-xl">
              {companyData.name}
            </h1>

            <p className="text-slate-400 text-sm">
              {classifier === "gemini"
                ? "AI Classifier"
                : "InferOps Engine"}
            </p>
          </div>
        </div>

        <div className="text-right">

  <div className="text-green-400 font-semibold">
    AI Calls Saved: {blockedCount}
  </div>

  <div className="text-slate-400 text-sm">
    Estimated Cost Reduction: {
      blockedCount === 0
        ? 0
        : Math.min(
            50 + blockedCount * 2,
            95
          )
    }%
  </div>

</div>

      </div>

      {/* Chat Area */}

      <div className="flex-1 overflow-y-auto p-6">

        <div className="max-w-4xl mx-auto">

          {messages.length === 0 && (
            <div className="text-center mt-20">

              <h2 className="text-3xl font-bold mb-3">
                Start a conversation
              </h2>

              <div className="text-slate-400">
                Messages will be filtered before reaching the AI.
              </div>

              {companyData.examples.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 justify-center">

                  {companyData.examples.map(
                    (example, i) => (
                      <button
                        key={i}
                        onClick={() =>
                          setMessage(example)
                        }
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl"
                      >
                        {example}
                      </button>
                    )
                  )}

                </div>
              )}

            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex mb-4 ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] px-5 py-4 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-blue-600"
                    : "bg-slate-800"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

        </div>

      </div>

      {/* Input Bar */}

      <div className="border-t border-slate-800 p-4">

        <div className="max-w-4xl mx-auto flex gap-3">

          <input
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            placeholder="Type your message..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-500 px-6 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default ChatPage;