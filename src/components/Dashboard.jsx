
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [name, setName] = useState(
    localStorage.getItem("devdocs-student") || ""
  );

  const [scores, setScores] = useState(() =>
    JSON.parse(localStorage.getItem("devdocs-leaderboard") || "[]")
  );

  const completed = JSON.parse(
    localStorage.getItem("devdocs-completed") || "[]"
  );

  useEffect(() => {
    localStorage.setItem("devdocs-student", name);
  }, [name]);

  useEffect(() => {
    const updateScores = () => {
      setScores(
        JSON.parse(localStorage.getItem("devdocs-leaderboard") || "[]")
      );
    };

    const interval = setInterval(updateScores, 1000);

    return () => clearInterval(interval);
  }, []);

  const myScores = scores.filter(
    (entry) => entry.name.toLowerCase() === name.trim().toLowerCase()
  );

  const totalQuizzes = myScores.length;

  const averageScore = totalQuizzes
    ? (
        myScores.reduce((total, entry) => total + entry.score, 0) /
        totalQuizzes
      ).toFixed(1)
    : 0;

  const bestScore = totalQuizzes
    ? Math.max(...myScores.map((entry) => entry.score))
    : 0;

  return (
    <section className="dashboard-section" id="dashboard">
      <h2>Student Dashboard</h2>
      <p>Track your learning progress with DevDocs.</p>

      <input
        type="text"
        placeholder="Enter your student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {name.trim() && (
        <>
          <h3>Welcome, {name}!</h3>

          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>{totalQuizzes}</h3>
              <p>Quizzes Completed</p>
            </div>

            <div className="dashboard-card">
              <h3>{averageScore}/3</h3>
              <p>Average Score</p>
            </div>

            <div className="dashboard-card">
              <h3>{bestScore}/3</h3>
              <p>Best Score</p>
            </div>

            <div className="dashboard-card">
              <h3>{completed.length}</h3>
              <p>Lessons Completed</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
