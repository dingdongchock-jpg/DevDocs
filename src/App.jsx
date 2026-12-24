import Dashboard from "./components/Dashboard.jsx";
import Leaderboard from "./components/Leaderboard.jsx";
import Quiz from "./components/Quiz.jsx";
import CodePlayground from "./components/CodePlayground.jsx";
import { useState, useEffect } from "react";
import "./index.css";

const courses = [
  { title: "HTML Fundamentals", icon: "🌐", lessons: 4 },
  { title: "CSS Fundamentals", icon: "🎨", lessons: 15 },
  { title: "JavaScript Basics", icon: "⚡", lessons: 20 },
  { title: "Python Fundamentals", icon: "🐍", lessons: 18 },
];

const htmlLessons = [
  {
    title: "Introduction to HTML",
    description: "HTML stands for HyperText Markup Language. It provides the structure of web pages.",
    code: `<h1>Hello, World!</h1>
<p>Welcome to my first website.</p>`,
    explanation: "The h1 tag creates a main heading. The p tag creates a paragraph."
  },
  {
    title: "HTML Headings",
    description: "HTML has six heading levels, from h1 to h6. They help organize page content.",
    code: `<h1>Main Heading</h1>
<h2>Second Heading</h2>
<h3>Third Heading</h3>`,
    explanation: "Use headings to organize your content. h1 is the highest-level heading and h6 is the lowest."
  },
  {
    title: "HTML Paragraphs",
    description: "The paragraph element is used to display blocks of text.",
    code: `<p>This is my first paragraph.</p>
<p>This is my second paragraph.</p>`,
    explanation: "Each p element represents a paragraph. Browsers normally display paragraphs on separate lines."
  },
  {
    title: "HTML Links",
    description: "Links allow visitors to navigate to other web pages.",
    code: `<a href="https://example.com">
  Visit Example
</a>`,
    explanation: "The a tag creates a link. The href attribute specifies its destination."
  }
];

function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("devdocs-theme") === "dark"
);
  const [completed, setCompleted] = useState(() => {
  return JSON.parse(localStorage.getItem("devdocs-completed") || "[]");
});
useEffect(() => {
  localStorage.setItem("devdocs-completed", JSON.stringify(completed));
}, [completed]);
  const currentLesson = htmlLessons[lessonIndex];
  const filteredCourses = courses.filter((course) =>
  course.title.toLowerCase().includes(searchTerm.toLowerCase())
);
useEffect(() => {
  document.body.classList.toggle("dark-mode", darkMode);

  localStorage.setItem(
    "devdocs-theme",
    darkMode ? "dark" : "light"
  );
}, [darkMode]);

  function finishLesson() {
    if (!completed.includes(lessonIndex)) {
      setCompleted([...completed, lessonIndex]);
    }

    if (lessonIndex < htmlLessons.length - 1) {
      setLessonIndex(lessonIndex + 1);
    }
  }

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
    <button
  className="theme-toggle"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>
  

      {!selectedCourse ? (
        <>
          <section className="hero">
            <span className="tag">FREE OPEN-SOURCE LEARNING</span>
            <h1>Learn to code.<br />
              <span>Build your future.</span>
            </h1>
            <p>
              Simple programming tutorials and practical
              examples to help you become a developer.
            </p>
            <a className="hero-button" href="#tutorials">
              Explore Tutorials →
            </a>
          </section>

          <section id="tutorials" className="tutorials">
            <h2>Explore Tutorials</h2>
            <p>Choose a programming language.</p>
            <input
  type="text"
  placeholder="Search courses..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="course-search"
/>

            <div className="course-grid">
             {filteredCourses.map(course => (
                <article className="course-card" key={course.title}>
                  <div className="course-icon">{course.icon}</div>
                  <span className="level">Beginner</span>
                  <h3>{course.title}</h3>
                  <p>{course.lessons} planned lessons</p>
                  <button onClick={() => {
                    setSelectedCourse(course.title);
                    setLessonIndex(0);
                  }}>
                    Explore →
                  </button>
                </article>
              ))}{filteredCourses.length === 0 && (
  <p className="no-results">
    No courses found. Try another search.
  </p>
)}
            </div>
          </section>
        </>
      ) : selectedCourse === "HTML Fundamentals" ? (
        <main className="lesson-page">
          <button onClick={() => setSelectedCourse(null)}>
            ← Back to courses
          </button>

          <h1>HTML Fundamentals</h1>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${completed.length / htmlLessons.length * 100}%`
              }}
            />
          </div>

          <p>
            {completed.length} of {htmlLessons.length} lessons completed
          </p>

          <div className="lesson-layout">
            <aside className="lesson-sidebar">
              <h3>Course Lessons</h3>

              {htmlLessons.map((lesson, index) => (
                <button
                  key={lesson.title}
                  className={lessonIndex === index ? "selected-lesson" : ""}
                  onClick={() => setLessonIndex(index)}
                >
                  {completed.includes(index) ? "✓ " : ""}
                  {index + 1}. {lesson.title}
                </button>
              ))}
            </aside>

            <section className="lesson-content">
              <span className="tag">
                LESSON {lessonIndex + 1} OF {htmlLessons.length}
              </span>

              <h2>{currentLesson.title}</h2>
              <p>{currentLesson.description}</p>

              <h3>Code Example</h3>
              <pre><code>{currentLesson.code}</code></pre>

              <h3>Explanation</h3>
              <div className="lesson-tip">
                {currentLesson.explanation}
              </div>

              <div className="lesson-navigation">
                <button
                  disabled={lessonIndex === 0}
                  onClick={() => setLessonIndex(lessonIndex - 1)}
                >
                  ← Previous
                </button>

                <button onClick={finishLesson}>
                  {lessonIndex === htmlLessons.length - 1
                    ? "Complete Course ✓"
                    : "Complete & Next →"}
                </button>
              </div>

              {completed.length === htmlLessons.length && (
                <div className="lesson-tip">
                  🎉 Congratulations! You completed the HTML Fundamentals course!
                </div>
              )}
            </section>
          </div>
        </main>
      ) : (
        <main className="lesson-page">
          <button onClick={() => setSelectedCourse(null)}>
            ← Back to courses
          </button>
          <h1>{selectedCourse}</h1>
          <div className="lesson-tip">
            This course is coming soon. HTML is our first course!
          </div>
        </main>
      )}
<CodePlayground />

<Dashboard />

<Quiz />

<Leaderboard />

      <section id="about" className="about">
        <h2>Programming made simple.</h2>
        <p>
          DevDocs is an open-source project created
          to make programming education accessible to everyone.
        </p>
      </section>

      <footer>
        © 2026 DevDocs. Built for learners, by learners.
      </footer>
    </div>
  );
}

export default App;
