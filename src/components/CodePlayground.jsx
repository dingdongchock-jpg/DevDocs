
import { useState } from "react";

const starterCode = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial;
      text-align: center;
      padding: 40px;
      background: #edf3ff;
    }

    h1 {
      color: #4169e1;
    }

    button {
      padding: 12px 20px;
      background: #4169e1;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Welcome to DevDocs Playground.</p>
  <button onclick="alert('Great job!')">
    Click Me
  </button>
</body>
</html>`;

export default function CodePlayground() {
  const [code, setCode] = useState(starterCode);
  const [preview, setPreview] = useState(starterCode);

  function runCode() {
    setPreview(code);
  }

  function resetCode() {
    setCode(starterCode);
    setPreview(starterCode);
  }

  return (
    <section className="playground">
      <div className="playground-heading">
        <div>
          <h2>Interactive Code Playground</h2>
          <p>Write HTML and see what you create.</p>
        </div>

        <div className="playground-actions">
          <button onClick={resetCode} className="reset-button">
            Reset
          </button>
          <button onClick={runCode}>
            ▶ Run Code
          </button>
        </div>
      </div>

      <div className="playground-grid">
        <div className="editor-panel">
          <div className="panel-heading">
            <span>●</span> index.html
          </div>

          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            spellCheck="false"
            aria-label="HTML code editor"
          />
        </div>

        <div className="preview-panel">
          <div className="panel-heading">
            Live Preview
          </div>

          <iframe
            title="HTML preview"
            sandbox="allow-scripts"
            srcDoc={preview}
          />
        </div>
      </div>
    </section>
  );
}
