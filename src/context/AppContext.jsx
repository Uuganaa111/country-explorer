import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {

  const [savedCountries, setSavedCountries] = useState(() => {
    try { return JSON.parse(localStorage.getItem("savedCountries")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("savedCountries", JSON.stringify(savedCountries));
  }, [savedCountries]);

  function saveCountry(country) {
    setSavedCountries(prev =>
      prev.some(c => c.name === country.name) ? prev : [...prev, country]
    );
  }
  function removeCountry(name) {
    setSavedCountries(prev => prev.filter(c => c.name !== name));
  }
  function isSaved(name) {
    return savedCountries.some(c => c.name === name);
  }

  // ---- Quiz results (for leaderboard) ----
  const [quizResults, setQuizResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem("quizResults")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("quizResults", JSON.stringify(quizResults));
  }, [quizResults]);

  function addQuizResult(result) {
    
    setQuizResults(prev => [...prev, result]);
  }

  return (
    <AppContext.Provider value={{
      savedCountries, saveCountry, removeCountry, isSaved,
      quizResults, addQuizResult
    }}>
      {children}
    </AppContext.Provider>
  );
}