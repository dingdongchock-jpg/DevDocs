
import { useState, useEffect } from "react";

export default function Leaderboard() {
  const [scores, setScores] = useState(() => {
    return JSON.parse(
      localStorage.getItem("devdocs-leaderboard") || "[]"
    );
  });

  useEffect(() => {
    function updateScores() {
      setScores(
        JSON.parse(
          localStorage.getItem("devdocs-leaderboard") || "[]"
        )
      );
    }

    window.addEventListener("storage", updateScores);

    const interval = setInterval(updateScores, 1000);

    return () => {
      window.removeEventListener("storage", updateScores);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="leaderboard-section" id="leaderboard">
      <h2>DevDocs Leaderboard</h2>
      <p>Quiz results are automatically recorded here!</p>

      <div className="leaderboard-list">
        <h3>Top Scores</h3>

        {scores.length === 0 ? (
          <p>No scores recorded yet.</p>
        ) : (
          [...scores]
            .sort((a, b) => b.score - a.score)
            .map((entry, index) => (
              <div className="leaderboard-entry" key={entry.id}>
                <strong>#{index + 1} {entry.name}</strong>
                <span>{entry.subject}</span>
                <strong>{entry.score}/3</strong>
              </div>
            ))
        )}
      </div>
    </section>
  );
}
