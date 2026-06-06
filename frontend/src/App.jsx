import { useState } from "react";
import FileUpload from "./components/FileUpload";
import RulesForm from "./components/RulesForm";
import ResultsDisplay from "./components/ResultsDisplay";
import "./index.css";

function App() {
  const [rules, setRules] = useState({});
  const [result, setResult] = useState(null);

  return (
    <div className="container">
      <h1 className="title">🧠 ExtractMind</h1>
      <p>AI-powered document extraction</p>

      <div className="grid">
        <div className="card">
          <RulesForm setRules={setRules} />
        </div>

        <div className="card">
          <ResultsDisplay result={result} />
        </div>
      </div>

      <div className="card">
        <FileUpload rules={rules} setResult={setResult} />
      </div>
    </div>
  );
}

export default App;