
import { useState } from "react";
import "./index.css";

const courses = [
  {
    title: "HTML Fundamentals",
    description: "Learn how to structure websites.",
    icon: "🌐",
    lessons: 12,
  },
  {
    title: "CSS Fundamentals",
    description: "Learn how to style websites.",
    icon: "🎨",
    lessons: 15,
  },
  {
    title: "JavaScript Basics",
    description: "Learn programming and interactivity.",
    icon: "⚡",
    lessons: 20,
  },
  {
    title: "Python Fundamentals",
    description: "Start learning Python.",
    icon: "🐍",
    lessons: 18,
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <nav className="navbar">
        <h2>DevDocs<span>.</span></h2>
        <div className="nav-links">
          <a href="#" onClick={() => setSelectedCourse(null)}>Home</a>
          <a href="#tutorials">Tutorials</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {selectedCourse === null ? (
        <>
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
            <h2>Explore Tutorials</h2>
            <p>Choose a language and start learning.</p>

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
                  <span className="level">Beginner</span>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="course-footer">
                    <span>{course.lessons} lessons</span>
                    <button onClick={() => setSelectedCourse(course.title)}>
                      Explore →
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <p>No tutorials found.</p>
            )}
          </section>
        </>
      ) : (
        <main className="lesson-page">
          <button onClick={() => setSelectedCourse(null)}>
            ← Back to courses
          </button>

          <p className="tag">BEGINNER COURSE</p>
          <h1>{selectedCourse}</h1>

          {selectedCourse === "HTML Fundamentals" ? (
            <>
              <h2>Lesson 1: Introduction to HTML</h2>
              <p>
                HTML stands for HyperText Markup Language.
                It is used to create the structure of web pages.
              </p>

              <h2>What is HTML?</h2>
              <p>
                HTML uses elements called tags to organize
                text, images, links, and other website content.
              </p>

              <h2>Your first HTML code</h2>

              <pre><code>{`<!DOCTYPE html>
<html>
<head>
  <title>My First Website</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Welcome to my first website.</p>
</body>
</html>`}</code></pre>

              <h2>Understanding the code</h2>
              <ul>
                <li><b>html:</b> The main HTML element.</li>
                <li><b>head:</b> Contains page information.</li>
                <li><b>title:</b> Sets the browser tab title.</li>
                <li><b>body:</b> Contains visible page content.</li>
                <li><b>h1:</b> Creates a main heading.</li>
                <li><b>p:</b> Creates a paragraph.</li>
              </ul>

              <div className="lesson-tip">
                <b>Remember:</b>
                HTML provides the structure of a website.
              </div>

              <button onClick={() => alert("Congratulations! You finished your first lesson.")}>
                Complete Lesson ✓
              </button>
            </>
          ) : (
            <div className="lesson-tip">
              This course is coming soon. We're currently
              developing the HTML lessons first!
            </div>
          )}
        </main>
      )}

      <section id="about" className="about">
        <h2>Programming made simple.</h2>
        <p>
          DevDocs is an open-source learning project
          created to make programming education accessible
          to everyone.
        </p>
      </section>

      <footer>
        <p>© 2026 DevDocs. Built for learners, by learners.</p>
      </footer>
    </div>
  );
}

export default App;
