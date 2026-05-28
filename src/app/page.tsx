"use client";

import React, { useState } from "react";
import styles from "./page.module.css";

interface StepResult {
  step: string;
  status: string;
  details: unknown;
}

interface TestResponse {
  success: boolean;
  error?: string;
  results: StepResult[];
}

export default function TesterPanel() {
  const [url, setUrl] = useState<string>("http://localhost:3000/");
  const [steps, setSteps] = useState<string[]>([""]); 
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [results, setResults] = useState<TestResponse | null>(null);

  const handleAddStep = () => setSteps([...steps, ""]);

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };

  const runTest = async () => {
    const filteredSteps = steps.filter((s: string) => s.trim() !== "");

    if (filteredSteps.length === 0) {
      alert("Wpisz przynajmniej jeden krok przed uruchomieniem testu!");
      return;
    }

    setIsRunning(true);
    setResults(null);

    try {
      const response = await fetch("http://localhost:3001/api/run-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          steps: filteredSteps,
        }),
      });

      const data = (await response.json()) as TestResponse;
      setResults(data);
    } catch (error) {
      console.error(error);
      alert("Wystąpił błąd podczas łączenia z API");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Panel Testera AI </h1>

      <div className={styles.formGroup}>
        <label className={styles.label}>URL aplikacji do testowania:</label>
        <input
          type="text"
          className={styles.input}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="np. http://localhost:3000/"
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Kroki testowe (Prompty):</label>
        {steps.map((step, index) => (
          <div key={index} className={styles.stepRow}>
            <span className={styles.stepNumber}>{index + 1}.</span>
            <input
              type="text"
              className={styles.input}
              value={step}
              onChange={(e) => handleStepChange(index, e.target.value)}
              placeholder="Np. Wpisz 'Kraków' w pole wyszukiwania..."
            />
          </div>
        ))}
        <button className={styles.addButton} onClick={handleAddStep}>
          + Dodaj kolejny krok
        </button>
      </div>

      <button
        className={styles.runButton}
        onClick={runTest}
        disabled={isRunning}
      >
        {isRunning ? " Trwa testowanie..." : " Uruchom test"}
      </button>

      {results && (
        <div className={styles.resultsArea}>
          <h3 className={styles.resultsTitle}>Wynik testu:</h3>
          <pre className={styles.jsonOutput}>
            {JSON.stringify(results, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}