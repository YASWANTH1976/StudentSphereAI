import PDFUploader from "../components/PDFUploader";
function Home() {
  return (
    <div className="home">

      <h1>🎓 StudentSphere AI</h1>

      <p>
        Learn from your own study materials using AI.
      </p>

      <div className="feature-grid">

        <PDFUploader />

        <button>💬 Chat with Notes</button>

        <button>📝 Generate Quiz</button>

        <button>🎯 Placement Mentor</button>

      </div>

    </div>
  );
}

export default Home;