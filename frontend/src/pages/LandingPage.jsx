function LandingPage({ setPage, setClassifier }) {
    const choose = (type) => {
      setClassifier(type);
      setPage("setup");
    };
  
    return (
      <div className="min-h-screen text-white flex flex-col items-center justify-center px-6">
  
        <div className="max-w-6xl text-center">
  
          <div className="inline-flex px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm mb-8">
            AI Cost Optimization Platform
          </div>
  
          <h1 className="text-7xl font-extrabold mb-6">
            InferOps
          </h1>
  
          <p className="text-3xl font-semibold text-slate-200 mb-4">
            Stop Paying For Irrelevant AI Requests
          </p>
  
          <p className="text-xl text-slate-400 max-w-4xl mx-auto mb-14">
            InferOps filters unrelated customer queries
            before they ever reach Gemini, OpenAI,
            Claude or Grok. Reduce token consumption,
            lower infrastructure costs and keep AI
            focused on business-critical conversations.
          </p>
  
          <div className="grid md:grid-cols-2 gap-8">
  
            <div
              onClick={() => choose("gemini")}
              className="
              cursor-pointer
              rounded-3xl
              border
              border-slate-700
              bg-slate-900/60
              backdrop-blur
              p-10
              hover:border-blue-500
              hover:-translate-y-1
              transition
              duration-300
              "
            >
              <h2 className="text-3xl font-bold mb-4">
                AI Classifier
              </h2>
  
              <p className="text-slate-400">
                Gemini-powered relevance classification
                for maximum accuracy and contextual
                understanding.
              </p>
            </div>
  
            <div
              onClick={() => choose("inferops")}
              className="
              cursor-pointer
              rounded-3xl
              border
              border-slate-700
              bg-slate-900/60
              backdrop-blur
              p-10
              hover:border-purple-500
              hover:-translate-y-1
              transition
              duration-300
              "
            >
              <h2 className="text-3xl font-bold mb-4">
                InferOps Engine
              </h2>
  
              <p className="text-slate-400">
                Local TF-IDF and NLP similarity engine
                that blocks irrelevant requests with
                near-zero classification cost.
              </p>
            </div>
  
          </div>
  
        </div>
  
      </div>
    );
  }
  
  export default LandingPage;