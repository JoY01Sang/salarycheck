import { useState } from "react";
import InputForm from "./components/InputForm";
import Results from "./components/Results";
import "./App.css";

export default function App() {
  const [result, setResult] = useState(null);
  const [inputs, setInputs] = useState(null);

  return (
    <div className="app">
      {!result ? (
        <InputForm onCalculate={(r, i) => { setResult(r); setInputs(i); }} />
      ) : (
        <Results result={result} inputs={inputs} onReset={() => setResult(null)} />
      )}
    </div>
  );
}