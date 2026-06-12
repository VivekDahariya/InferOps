import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import SetupPage from "./pages/SetupPage";
import ChatPage from "./pages/ChatPage";

function App() {
  const [page, setPage] = useState("landing");

  const [classifier, setClassifier] = useState("");

  const [companyData, setCompanyData] = useState({
    name: "",
    description: "",
    examples: [],
  });

  return (
    <>
      {page === "landing" && (
        <LandingPage
          setPage={setPage}
          setClassifier={setClassifier}
        />
      )}

      {page === "setup" && (
        <SetupPage
          classifier={classifier}
          companyData={companyData}
          setCompanyData={setCompanyData}
          setPage={setPage}
        />
      )}

      {page === "chat" && (
        <ChatPage
        classifier={classifier}
        companyData={companyData}
        setPage={setPage}
      />
      )}
    </>
  );
}

export default App;