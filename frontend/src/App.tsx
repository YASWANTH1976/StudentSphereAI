import { useState } from "react";
import api from "./services/api";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [quiz, setQuiz] = useState("");
  const [mentor, setMentor] = useState("");
  const [loading, setLoading] = useState(false);

  async function uploadPDF() {
    if (!file) {
      setStatus("Please select a PDF first.");
      return;
    }

    try {
      setLoading(true);
      setStatus("Uploading PDF...");

      const formData = new FormData();
      formData.append("file", file);

      const uploadResponse = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (!uploadResponse.data) {
        throw new Error("Upload failed");
      }

      setStatus("PDF uploaded. Indexing document...");

      const indexResponse = await api.post("/index");

      if (!indexResponse.data) {
        throw new Error("Indexing failed");
      }

      const chunks = indexResponse.data.chunks;

      if (typeof chunks === "number") {
        setStatus(`PDF ready ✓ ${chunks} chunks indexed`);
      } else {
        setStatus("PDF ready ✓ Document indexed");
      }
    } catch (error: any) {
      console.error("PDF processing error:", error);

      if (error.response) {
        const detail = error.response.data?.detail;

        if (typeof detail === "string") {
          setStatus(`Error: ${detail}`);
        } else {
          setStatus("Something went wrong while processing the PDF.");
        }
      } else {
        setStatus(
          `Error: ${error.message || "Something went wrong while processing the PDF."}`
        );
      }
    } finally {
      setLoading(false);
    }
  }

  async function askQuestion() {
    if (!question.trim()) {
      return;
    }

    try {
      setLoading(true);
      setAnswer("");

      const response = await api.get("/chat", {
        params: {
          question: question,
        },
      });

      console.log("Chat response:", response.data);

      const data = response.data;

      /*
        Possible backend response:

        {
          "answer": "actual answer",
          "sources": [...]
        }

        Or:

        {
          "answer": {
            "answer": "actual answer",
            "sources": [...]
          }
        }
      */

      if (typeof data === "string") {
        setAnswer(data);
      } else if (typeof data?.answer === "string") {
        setAnswer(data.answer);
      } else if (
        data?.answer &&
        typeof data.answer === "object" &&
        typeof data.answer.answer === "string"
      ) {
        setAnswer(data.answer.answer);
      } else {
        setAnswer(JSON.stringify(data, null, 2));
      }
    } catch (error: any) {
      console.error("Chat error:", error);

      if (error.response) {
        const detail = error.response.data?.detail;

        if (typeof detail === "string") {
          setAnswer(`Error: ${detail}`);
        } else {
          setAnswer("Chat request failed.");
        }
      } else {
        setAnswer(`Error: ${error.message || "Something went wrong."}`);
      }
    } finally {
      setLoading(false);
    }
  }

  async function generateQuiz() {
  try {
    setLoading(true);
    setQuiz("Generating quiz...");

    const response = await api.get("/quiz", {
      params: {
        query: "Generate quiz questions from the uploaded study material",
        topic: "Uploaded study material",
      },
    });

    console.log("Quiz response:", response.data);

    const data = response.data;

    if (typeof data === "string") {
      setQuiz(data);
    } else if (typeof data?.quiz === "string") {
      setQuiz(data.quiz);
    } else if (typeof data?.answer === "string") {
      setQuiz(data.answer);
    } else {
      setQuiz(JSON.stringify(data, null, 2));
    }
  } catch (error: any) {
    console.error("Quiz error:", error);

    if (error.response) {
      const detail = error.response.data?.detail;

      if (typeof detail === "string") {
        setQuiz(`Error: ${detail}`);
      } else {
        setQuiz(
          `Error: ${JSON.stringify(
            error.response.data,
            null,
            2
          )}`
        );
      }
    } else {
      setQuiz(`Error: ${error.message || "Quiz generation failed."}`);
    }
  } finally {
    setLoading(false);
  }
}
  async function getMentorAdvice() {
    try {
      setLoading(true);
      setMentor("Preparing placement guidance...");

      const response = await api.get("/mentor");

      console.log("Mentor response:", response.data);

      const data = response.data;

      if (typeof data === "string") {
        setMentor(data);
      } else if (typeof data?.answer === "string") {
        setMentor(data.answer);
      } else if (typeof data?.message === "string") {
        setMentor(data.message);
      } else if (typeof data?.mentor === "string") {
        setMentor(data.mentor);
      } else {
        setMentor(JSON.stringify(data, null, 2));
      }
    } catch (error: any) {
      console.error("Mentor error:", error);

      if (error.response) {
        const detail = error.response.data?.detail;

        if (typeof detail === "string") {
          setMentor(`Error: ${detail}`);
        } else {
          setMentor("Unable to get placement guidance.");
        }
      } else {
        setMentor(
          `Error: ${error.message || "Unable to get placement guidance."}`
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "50px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "45px",
          }}
        >
          <h1
            style={{
              fontSize: "56px",
              marginBottom: "10px",
              color: "#111827",
            }}
          >
            🎓 StudentSphere AI
          </h1>

          <p
            style={{
              fontSize: "22px",
              color: "#4b5563",
            }}
          >
            Learn from your own study materials using AI.
          </p>
        </div>

        {/* PDF UPLOAD */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "16px",
            marginBottom: "25px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>📄 Upload Study Material</h2>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                setFile(e.target.files[0]);
                setStatus("");
                setAnswer("");
                setQuiz("");
                setMentor("");
              }
            }}
          />

          <button
            onClick={uploadPDF}
            disabled={loading}
            style={buttonStyle}
          >
            {loading ? "Processing..." : "Upload & Process PDF"}
          </button>

          {file && (
            <p>
              Selected: <strong>{file.name}</strong>
            </p>
          )}

          {status && (
            <p
              style={{
                marginTop: "15px",
                fontWeight: "bold",
              }}
            >
              {status}
            </p>
          )}
        </div>

        {/* CHAT */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "16px",
            marginBottom: "25px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>💬 Chat with Notes</h2>

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askQuestion();
              }
            }}
            placeholder="Ask something about your PDF..."
            style={inputStyle}
          />

          <button
            onClick={askQuestion}
            disabled={loading}
            style={buttonStyle}
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

          {answer && (
            <div style={resultStyle}>
              <h3>AI Answer</h3>

              <p
                style={{
                  whiteSpace: "pre-wrap",
                  margin: 0,
                }}
              >
                {answer}
              </p>
            </div>
          )}
        </div>

        {/* QUIZ + MENTOR */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "25px",
          }}
        >
          {/* QUIZ */}

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h2>📝 Generate Quiz</h2>

            <p>
              Generate questions from your uploaded study material.
            </p>

            <button
              onClick={generateQuiz}
              disabled={loading}
              style={buttonStyle}
            >
              Generate Quiz
            </button>

            {quiz && (
              <div style={resultStyle}>
                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    fontFamily: "Arial, sans-serif",
                    margin: 0,
                  }}
                >
                  {quiz}
                </pre>
              </div>
            )}
          </div>

          {/* MENTOR */}

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h2>🎯 Placement Mentor</h2>

            <p>
              Get AI-powered guidance for your placement preparation.
            </p>

            <button
              onClick={getMentorAdvice}
              disabled={loading}
              style={buttonStyle}
            >
              Get Guidance
            </button>

            {mentor && (
              <div style={resultStyle}>
                <p
                  style={{
                    whiteSpace: "pre-wrap",
                    margin: 0,
                  }}
                >
                  {mentor}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}

        <p
          style={{
            textAlign: "center",
            marginTop: "40px",
            color: "#6b7280",
          }}
        >
          StudentSphere AI • RAG-powered learning assistant
        </p>
      </div>
    </div>
  );
}

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "14px 24px",
  borderRadius: "10px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "15px",
  marginRight: "10px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "15px",
  fontSize: "16px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  marginTop: "10px",
};

const resultStyle = {
  marginTop: "20px",
  padding: "20px",
  background: "#f3f4f6",
  borderRadius: "10px",
  lineHeight: "1.6",
};

export default App;