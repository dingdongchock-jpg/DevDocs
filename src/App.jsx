
import { useState } from "react";
import "./index.css";

const courses = [
  {
    title: "HTML Fundamentals",
    description: "Learn how to structure websites.",
    level: "Beginner",
    lessons: 12,
    icon: "🌐",
  },
  {
    title: "CSS Fundamentals",
    description: "Learn how to style beautiful websites.",
    level: "Beginner",
    lessons: 15,
    icon: "🎨",
  },
  {
    title: "JavaScript Basics",
    description: "Learn programming and interactivity.",
    level: "Beginner",
    lessons: 20,
    icon: "⚡",
  },
  {
    title: "Python Fundamentals",
    description: "Start learning Python programming.",
    level: "Beginner",
    lessons: 18,
    icon: "🐍",
  },
];

function App() {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <nav className="navbar">
        <h2>DevDocs<span>.</span></h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#tutorials">Tutorials</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <main id="home">
        <section className="hero">
          <span className="tag">FREE OPEN-SOURCE LEARNING</span>
          <h1>Learn to code.<br />
            <span>Build your future.</span>
          </h1>
          <p>
            Simple programming tutorials, practical examples,
            and resources to help you become a developer.
          </p>
          <a className="hero-button" href="#tutorials">
            Explore Tutorials →
          </a>
        </section>

        <section id="tutorials" className="tutorials">
          <div className="section-heading">
            <div>
              <h2>Explore Tutorials</h2>
              <p>Choose a language and start learning.</p>
            </div>
          </div>

          <input
            className="search"
            placeholder="Search programming languages..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="course-grid">
            {filteredCourses.map(course => (
              <article className="course-card" key={course.title}>
                <div className="course-icon">{course.icon}</div>
                <span className="level">{course.level}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-footer">
                  <span>{course.lessons} lessons</span>
                  <a href="#about">Explore →</a>
                </div>
              </article>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <p>No tutorials found.</p>
          )}
        </section>

        <section id="about" className="about">
          <h2>Programming made simple.</h2>
          <p>
            DevDocs is an open-source learning project
            created to make programming education accessible
            to everyone.
          </p>
        </section>
      </main>

      <footer>
        <p>© 2026 DevDocs. Built for learners, by learners.</p>
      </footer>
    </div>
  );
}

export default App;
