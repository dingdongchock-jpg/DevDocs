
import { useState } from "react";

const quizzes = {
  HTML: [
    {
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language"],
      answer: 0,
    },
    {
      question: "Which tag creates a paragraph?",
      options: ["<h1>", "<p>", "<div>"],
      answer: 1,
    },
    {
      question: "Which tag creates a link?",
      options: ["<link>", "<a>", "<url>"],
      answer: 1,
    },
  ],
  CSS: [
    {
      question: "What does CSS stand for?",
      options: ["Creative Style System", "Cascading Style Sheets", "Computer Style Sheets"],
      answer: 1,
    },
    {
      question: "Which property changes text color?",
      options: ["font", "background", "color"],
      answer: 2,
    },
    {
      question: "Which symbol selects a class?",
      options: [".", "#", "*"],
      answer: 0,
    },
  ],
  JavaScript: [
    {
      question: "Which keyword declares a variable?",
      options: ["var", "style", "html"],
      answer: 0,
    },
    {
      question: "Which method displays a message in the console?",
      options: ["console.log()", "printPage()", "showHTML()"],
      answer: 0,
    },
    {
      question: "Which value represents true?",
      options: ["false", "true", "null"],
      answer: 1,
    },
  ],
  Python: [
    {
      question: "Which function displays output?",
      options: ["echo()", "print()", "display()"],
      answer: 1,
    },
    {
      question: "How do you create a comment?",
      options: ["//", "#", "<!-- -->"],
      answer: 1,
    },
    {
      question: "Which data type stores whole numbers?",
      options: ["str", "int", "bool"],
      answer: 1,
    },
  ],
};

export default function Quiz() {
  const [subject, setSubject] = useState("HTML");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [studentName, setStudentName] = useState("");

  const questions = quizzes[subject];

  const score = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  function changeSubject(newSubject) {
    setSubject(newSubject);
    setAnswers({});
    setSubmitted(false);
  }

  function submitQuiz() {
    const previousScores = JSON.parse(
      localStorage.getItem("devdocs-leaderboard") || "[]"
    );

    const newEntry = {
      id: Date.now(),
      name: studentName.trim(),
      subject,
      score,
    };

    const updatedScores = [...previousScores, newEntry].sort(
      (a, b) => b.score - a.score
    );

    localStorage.setItem(
      "devdocs-leaderboard",
      JSON.stringify(updatedScores)
    );

    setSubmitted(true);
  }

  return (
    <section className="quiz-section" id="quiz">
      <h2>Course Quizzes</h2>
      <p>Choose a subject and test your knowledge!</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        className="course-search"
        disabled={submitted}
      />

      <div className="quiz-subjects">
        {Object.keys(quizzes).map((name) => (
          <button
            key={name}
            onClick={() => changeSubject(name)}
            className={subject === name ? "active-subject" : ""}
          >
            {name}
          </button>
        ))}
      </div>

      <h3>{subject} Fundamentals</h3>

      {questions.map((question, index) => (
        <div className="quiz-question" key={index}>
          <h3>{index + 1}. {question.question}</h3>

          {question.options.map((option, optionIndex) => (
            <label className="quiz-option" key={optionIndex}>
              <input
                type="radio"
                name={`question-${index}`}
                disabled={submitted}
                checked={answers[index] === optionIndex}
                onChange={() =>
                  setAnswers({
                    ...answers,
                    [index]: optionIndex,
                  })
                }
              />
              {option}
            </label>
          ))}
        </div>
      ))}

      {!submitted ? (
        <button
          disabled={
            Object.keys(answers).length !== questions.length ||
            !studentName.trim()
          }
          onClick={submitQuiz}
        >
          Submit Quiz
        </button>
      ) : (
        <div className="quiz-result">
          <h3>Your Score: {score}/{questions.length}</h3>
          <p>Your result has been saved to the leaderboard!</p>
          <button onClick={() => {
            setAnswers({});
            setSubmitted(false);
          }}>
            Try Again
          </button>
        </div>
      )}
    </section>
  );
}
