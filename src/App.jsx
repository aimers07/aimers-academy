
import React, { useState } from "react";

const courses = [
  { id: 1, title: "Mathematics", category: "School", level: "Class 9–12", price: "Free", icon: "📐" },
  { id: 2, title: "Science", category: "School", level: "Class 9–12", price: "Free", icon: "🔬" },
  { id: 3, title: "Physics Masterclass", category: "Competitive", level: "JEE Preparation", price: "Paid", icon: "⚛️" },
  { id: 4, title: "Chemistry Complete", category: "Competitive", level: "JEE / NEET", price: "Paid", icon: "🧪" },
  { id: 5, title: "Biology", category: "School", level: "Class 11–12", price: "Free", icon: "🧬" },
  { id: 6, title: "Reasoning & Aptitude", category: "Competitive", level: "Exam Preparation", price: "Paid", icon: "🧠" }
];

const questions = [
  { q: "What is 12 × 8?", options: ["86", "96", "108", "88"], answer: "96" },
  { q: "What is the chemical symbol of Oxygen?", options: ["Ox", "O", "Og", "On"], answer: "O" },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: "Mars" }
];

export default function App() {
  const [page, setPage] = useState("Home");
  const [theme, setTheme] = useState("dark");
  const [category, setCategory] = useState("All");
  const [modal, setModal] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [question, setQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [finished, setFinished] = useState(false);

  const dark = theme === "dark";

  const bg = dark ? "#080d18" : "#f4f7fb";
  const panel = dark ? "#111a29" : "#ffffff";
  const color = dark ? "#f4f7fb" : "#172033";
  const muted = dark ? "#9aa7b9" : "#64748b";
  const green = "#a3e635";
  const border = dark ? "#263449" : "#dce4ed";

  const filtered = courses.filter(c =>
    category === "All" || c.category === category
  );

  const buttonStyle = {
    background: green,
    color: "#101820",
    border: "none",
    borderRadius: 9,
    padding: "12px 20px",
    fontWeight: 800,
    cursor: "pointer"
  };

  function startQuiz() {
    setQuestion(0);
    setScore(0);
    setSelected("");
    setFinished(false);
    setPage("Practice");
  }

  function nextQuestion() {
    if (!selected) return;
    const newScore = score + (selected === questions[question].answer ? 1 : 0);
    setScore(newScore);
    if (question === questions.length - 1) {
      setFinished(true);
    } else {
      setQuestion(question + 1);
      setSelected("");
    }
  }

  function login() {
    if (!name.trim() || !email.trim()) return;
    setLoggedIn(true);
    setModal("");
    setPage("Dashboard");
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      color,
      fontFamily: "Arial, sans-serif",
      transition: "0.2s"
    }}>
      <style>{`
        * { box-sizing: border-box; }
        button { font-family: inherit; }
        .navlink {
          background: transparent; border: none; color: inherit;
          padding: 10px; cursor: pointer; font-size: 14px;
        }
        .navlink:hover { color: #a3e635; }
        .card {
          background: ${panel}; border: 1px solid ${border};
          border-radius: 16px; padding: 22px;
        }
        .course-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(230px,1fr));
          gap: 16px;
        }
        .action {
          background: transparent; color: ${color};
          border: 1px solid ${border}; padding: 10px 15px;
          border-radius: 9px; cursor: pointer;
        }
        input {
          width: 100%; padding: 13px; border-radius: 9px;
          border: 1px solid ${border}; background: ${bg};
          color: ${color}; margin: 8px 0 16px;
        }
        @media(max-width:650px) {
          .navlinks { justify-content: center !important; }
          .hero-title { font-size: 42px !important; }
          .main { padding: 22px 16px !important; }
        }
      `}</style>

      <header style={{
        borderBottom: `1px solid ${border}`,
        padding: "15px 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12
      }}>
        <div onClick={() => setPage("Home")} style={{
          display: "flex", alignItems: "center", gap: 12,
          fontSize: 24, fontWeight: 900, cursor: "pointer"
        }}>
          <span style={{
            background: green, color: "#101820", padding: "9px 15px",
            borderRadius: 10
          }}>A</span>
          AIMERS
        </div>

        <nav className="navlinks" style={{
          display: "flex", alignItems: "center", flexWrap: "wrap", gap: 5
        }}>
          {["Home", "Courses", "Practice", "Dashboard"].map(item => (
            <button className="navlink" key={item}
              onClick={() => setPage(item)}>{item}</button>
          ))}
          <button className="action"
            onClick={() => setTheme(dark ? "light" : "dark")}>
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button style={buttonStyle}
            onClick={() => loggedIn ? setPage("Dashboard") : setModal("login")}>
            {loggedIn ? "My Account" : "Login / Sign Up"}
          </button>
        </nav>
      </header>

      <main className="main" style={{
        maxWidth: 1200, margin: "auto", padding: "65px 28px"
      }}>

        {page === "Home" && <>
          <section style={{ padding: "45px 0 65px" }}>
            <p style={{ color: green, letterSpacing: 3, fontWeight: 700 }}>
              YOUR LEARNING JOURNEY STARTS HERE
            </p>
            <h1 className="hero-title" style={{
              fontSize: 76, lineHeight: 1.08, margin: "25px 0"
            }}>
              Learn Better.<br />
              <span style={{ color: green }}>Achieve More.</span>
            </h1>
            <p style={{ color: muted, fontSize: 18, lineHeight: 1.8 }}>
              Welcome to AIMERS. Learn, practise and prepare for your
              future with one powerful learning platform.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <button style={buttonStyle} onClick={() => setPage("Courses")}>
                Explore Courses →
              </button>
              <button className="action" onClick={startQuiz}>
                Try Practice Quiz
              </button>
            </div>
          </section>

          <div className="course-grid">
            {[
              ["📚", "School Learning", "Class 6 to 12"],
              ["🎯", "Competitive Exams", "JEE, NEET and more"],
              ["⚡", "Practice Tests", "Test your knowledge"],
              ["📈", "Track Progress", "Improve every day"]
            ].map(item => (
              <div className="card" key={item[1]}>
                <div style={{ fontSize: 35 }}>{item[0]}</div>
                <h3>{item[1]}</h3>
                <p style={{ color: muted }}>{item[2]}</p>
              </div>
            ))}
          </div>
        </>}

        {page === "Courses" && <>
          <h1>Explore Courses <span style={{ color: green }}>.</span></h1>
          <p style={{ color: muted }}>Choose your learning path.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "25px 0" }}>
            {["All", "School", "Competitive"].map(c => (
              <button key={c} className="action"
                style={category === c ? { background: green, color: "#111" } : {}}
                onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <div className="course-grid">
            {filtered.map(c => (
              <div className="card" key={c.id}>
                <div style={{ fontSize: 40 }}>{c.icon}</div>
                <p style={{ color: green }}>{c.category}</p>
                <h2>{c.title}</h2>
                <p style={{ color: muted }}>{c.level}</p>
                <h3>{c.price === "Free" ? "Free" : "Premium Course"}</h3>
                <button style={buttonStyle}
                  onClick={() => setModal(c.price === "Free" ? "course" : "premium")}>
                  {c.price === "Free" ? "Start Learning" : "View Premium"}
                </button>
              </div>
            ))}
          </div>
        </>}

        {page === "Practice" && <>
          <h1>Practice Zone <span style={{ color: green }}>.</span></h1>
          <p style={{ color: muted }}>Test your knowledge with a quick quiz.</p>
          <div className="card" style={{ maxWidth: 650, marginTop: 25 }}>
            {!finished ? <>
              <p style={{ color: green }}>QUESTION {question + 1} / {questions.length}</p>
              <h2>{questions[question].q}</h2>
              {questions[question].options.map(option => (
                <button key={option} onClick={() => setSelected(option)}
                  className="action" style={{
                    display: "block", width: "100%", textAlign: "left",
                    margin: "12px 0",
                    background: selected === option ? green : "transparent",
                    color: selected === option ? "#111" : color
                  }}>{option}</button>
              ))}
              <button style={buttonStyle} onClick={nextQuestion}
                disabled={!selected}>Next →</button>
            </> : <>
              <h2>Quiz Completed! 🎉</h2>
              <h1 style={{ color: green }}>{score} / {questions.length}</h1>
              <p>Your practice session is complete.</p>
              <button style={buttonStyle} onClick={startQuiz}>Try Again</button>
            </>}
          </div>
        </>}

        {page === "Dashboard" && <>
          <h1>Student Dashboard <span style={{ color: green }}>.</span></h1>
          <p style={{ color: muted }}>
            Welcome, {loggedIn ? name : "Student"}!
          </p>
          {!loggedIn && <div className="card" style={{ marginTop: 25 }}>
            <h3>Welcome to AIMERS</h3>
            <p>Sign in to access your student dashboard.</p>
            <button style={buttonStyle} onClick={() => setModal("login")}>
              Login / Sign Up
            </button>
          </div>}
          <div className="course-grid" style={{ marginTop: 25 }}>
            <div className="card"><h2>📚</h2><h3>My Courses</h3><p>Explore your learning subjects.</p></div>
            <div className="card"><h2>📝</h2><h3>Practice</h3><p>Improve your knowledge.</p><button className="action" onClick={startQuiz}>Start Quiz</button></div>
            <div className="card"><h2>🏆</h2><h3>Achievements</h3><p>Your learning journey starts here.</p></div>
          </div>
        </>}

      </main>

      <footer style={{
        borderTop: `1px solid ${border}`, padding: 28,
        textAlign: "center", color: muted
      }}>
        © 2026 AIMERS. ALL RIGHTS RESERVED.
        <p>Learn • Practice • Succeed</p>
      </footer>

      {modal && <div onClick={() => setModal("")} style={{
        position: "fixed", inset: 0, background: "#000b",
        display: "grid", placeItems: "center", padding: 20, zIndex: 10
      }}>
        <div className="card" onClick={e => e.stopPropagation()}
          style={{ width: "100%", maxWidth: 420 }}>
          <button onClick={() => setModal("")}
            style={{ float: "right", background: "none", color, border: 0, fontSize: 22 }}>
            ×
          </button>
          {modal === "login" ? <>
            <h2>Welcome to AIMERS</h2>
            <p style={{ color: muted }}>Create your student profile.</p>
            <label>Your Name</label>
            <input value={name} onChange={e => setName(e.target.value)}
              placeholder="Enter your name" />
            <label>Email Address</label>
            <input type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email" />
            <button style={buttonStyle} onClick={login}>Continue →</button>
            <p style={{ color: muted, fontSize: 12 }}>
              Demo interface only. No real account is created yet.
            </p>
          </> : modal === "premium" ? <>
            <h2>Premium Learning ⭐</h2>
            <p>Premium course details and secure payment will be added in the next development stage.</p>
            <button style={buttonStyle} onClick={() => setModal("")}>Got it</button>
          </> : <>
            <h2>Course Selected 🎉</h2>
            <p>Course preview is ready. Full lessons will be added next.</p>
            <button style={buttonStyle} onClick={() => {setModal(""); setPage("Practice");}}>
              Start Practising
            </button>
          </>}
        </div>
      </div>}
    </div>
  );
}
