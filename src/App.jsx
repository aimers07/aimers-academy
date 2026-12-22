// AIMERS • Replace the contents of src/App.jsx with this entire file.
// The existing src/supabase.js must export the named client "supabase".
import React, { useEffect, useState, useRef } from "react";

const preview = /(^|\.)github\.io$/i.test(location.hostname) ||
  (location.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(location.hostname));

const samples = [
  ["Mathematics", "School", "Class 9–12", "Free", "∑"],
  ["Science", "School", "Class 9–12", "Free", "λ"],
  ["Biology", "School", "Class 11–12", "Free", "β"],
  ["Physics Masterclass", "Competitive", "JEE preparation", "Paid", "φ"],
  ["Chemistry Complete", "Competitive", "JEE / NEET", "Paid", "H₂"],
  ["Reasoning & Aptitude", "Competitive", "Exam preparation", "Paid", "∞"]
];

const quiz = [
  ["What is 12 × 8?", ["86", "96", "108", "88"], 1, "10 × 8 is 80. Add 2 × 8 to get 96."],
  ["What is the chemical symbol for oxygen?", ["Ox", "O", "Og", "On"], 1, "O is the element. O₂ is a molecule with two oxygen atoms."],
  ["Which planet is called the Red Planet?", ["Venus", "Jupiter", "Mars", "Saturn"], 2, "Iron oxides give the surface of Mars its red colour."]
];

function Wordmark() {
  return <span className="wordmark">
    <svg viewBox="0 0 42 38" width="38" height="36" aria-hidden="true">
      <path fill="currentColor" d="M0 36 18 2h8l-5 10-12 24Zm13 0 4-8h11l-6-12 5-9 15 29h-9l-1-2H19l-1 2Z"/>
    </svg>AIMERS</span>;
}
function Orbit() {
  return <svg className="orbit" viewBox="0 0 485 150" fill="none" aria-hidden="true">
    <defs><pattern id="amgrid" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r=".95" fill="currentColor" opacity=".26"/>
    </pattern></defs>
    <rect width="485" height="150" fill="url(#amgrid)" />
    <g stroke="currentColor" strokeWidth="1.2" opacity=".55">
      <path d="M0 122H477M57 17V144M170 44V136M289 129V58M417 15V137" strokeDasharray="3 5"/>
      <path d="m52 117 10 10m0-10-10 10m232-10 10 10m0-10-10 10"/>
      <circle cx="417" cy="49" r="38"/><circle cx="417" cy="49" r="25"/>
    </g>
    <path d="M2 131C79 124 75 38 168 47S290 143 417 49L478 6" stroke="var(--hi)" strokeWidth="2.5"/>
    <circle cx="168" cy="47" r="5" fill="var(--hi)"/><circle cx="417" cy="49" r="6" fill="var(--hi)"/>
    <path d="m458 8 20-2-8 18" strokeWidth="2.5" stroke="var(--hi)"/>
  </svg>;
}
function Note({ children, error = false }) {
  if (!children) return null;
  return <p className={error ? "message bad" : "message"} role={error ? "alert" : "status"}>{children}</p>;
}
function Login({ client, status, error, user, go, retry, signOut }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (!client || preview || busy) return;
    const form = new FormData(e.currentTarget);
    setBusy(true); setMessage("");
    try {
      const result = await client.auth.signInWithPassword({
        email: String(form.get("email")).trim(), password: String(form.get("password"))
      });
      if (result.error) {
        setMessage(result.error.code === "email_not_confirmed" ? "Confirm your email before signing in."
          : result.error.status === 429 ? "Too many attempts. Please wait and try again."
          : result.error.status === 400 ? "Check your email and password, or contact AIMERS."
          : "Sign-in failed. Check your connection and Supabase settings.");
      }
    } catch { setMessage("Could not reach the login service. Try again."); }
    finally { setBusy(false); }
  }
  if (preview) return <div className="box login">
    <small>Preview</small><h2>Explore AIMERS</h2>
    <p>Sign-in is off on this preview. Use the academy’s secure portal for your account.</p>
    <button className="primary" onClick={() => go("Courses")}>Explore courses →</button>
  </div>;
  if (error) return <div className="box login">
    <small>Account access</small><h2>Sign-in paused</h2><Note error>{error}</Note>
    <div className="row"><button className="primary" onClick={retry}>Retry</button>
      {user && <button className="quiet" onClick={signOut}>Sign out</button>}</div>
  </div>;
  if (status !== "guest") return <div className="box login" role="status">
    <small>AIMERS account</small><h2>{status === "leaving" ? "Signing out…" : "Checking access…"}</h2>
    <p>Connecting to the academy.</p>
  </div>;
  return <form className="box login" onSubmit={submit}>
    <small><span className="mark"/> Member access</small>
    <h2>Sign in to AIMERS</h2>
    <p>Use the account issued by your academy.</p>
    <label>Email ID<input autoCapitalize="none" autoCorrect="off" spellCheck="false" type="email" placeholder="you@example.com" autoComplete="username" name="email" required/></label>
    <label>Password<input type="password" name="password" placeholder="Your password" autoComplete="current-password" required/></label>
    <Note error>{message}</Note>
    <button className="primary wide" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in →"}</button>
    <p className="fine">Need access or a password reset? Contact your teacher.</p>
  </form>;
}

function Practice() {
  const [answers, setAnswers] = useState([]);
  const [choice, setChoice] = useState(null);
  const index = answers.length;
  const score = answers.reduce((n, a, i) => n + Number(a === quiz[i][2]), 0);
  if (index === quiz.length) return <section className="narrow box">
    <small>Practice results</small><h2>{score} / {quiz.length} correct</h2>
    {quiz.map(([q, choices, answer, explanation], i) => <div className="line" key={q}>
      <h3>{answers[i] === answer ? "✓ " : ""}{q}</h3>
      <p>Your answer · {choices[answers[i]]} &nbsp; Correct · {choices[answer]}</p>
      <p>{explanation}</p>
    </div>)}
    <button className="primary" onClick={() => {setAnswers([]); setChoice(null);}}>Try again</button>
  </section>;
  const [question, choices] = quiz[index];
  return <section className="narrow box">
    <small>Quick practice · {index + 1} / {quiz.length}</small>
    <h2>{question}</h2>
    <div className="options">{choices.map((opt, i) =>
      <button className="quiet" key={opt} aria-pressed={choice === i} onClick={() => setChoice(i)}>
        {String.fromCharCode(65+i)} &nbsp; {opt}</button>)}</div>
    <button className="primary" disabled={choice === null} onClick={() => {
      setAnswers([...answers, choice]); setChoice(null);
    }}>{index === quiz.length - 1 ? "Check results" : "Next question →"}</button>
  </section>;
}
function Catalogue({ go, signedIn }) {
  const [track, setTrack] = useState("All");
  return <section>
    <small>School & competitive exams</small><h1>Explore courses</h1>
    <p>Sample catalogue. Find your assigned courses in the dashboard.</p>
    <div className="row filters">{["All", "School", "Competitive", "Free", "Paid"].map(x =>
      <button key={x} className="quiet" aria-pressed={track === x} onClick={() => setTrack(x)}>{x}</button>)}</div>
    <div className="tiles">
      {samples.filter(a => track === "All" || a[1] === track || a[3] === track)
        .map(([title, group, level, price, symbol]) => <article className="box sample" key={title}>
          <div className="spread"><small>{group}</small><span className="tag">{price}</span></div>
          <div className="symbol">{symbol}</div><h3>{title}</h3><p>{level}</p>
          {price === "Free" ? <button className="link" onClick={() => go("Practice")}>Try the sample quiz ↗</button>
            : signedIn ? <button className="link" onClick={() => go("Dashboard")}>Check my access →</button>
            : <button className="link" onClick={() => go("Home")}>Member sign-in →</button>}
        </article>)}
    </div>
  </section>;
}

// Read only the attributes needed for each view. RLS determines which rows are visible.
async function rows(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}
function problem(err) {
  return err?.code === "42501" ? "The database denied access. Check table grants and RLS policies."
    : ["42703","42P01","PGRST204","PGRST205"].includes(err?.code) ? "The database columns or tables differ from the original AIMERS setup."
    : "The request failed. Refresh and check your connection or database permissions.";
}
function Classroom({ db, user, course, back }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState("");
  const [reload, setReload] = useState(0);
  useEffect(() => {
    let live = true;
    async function load() {
      const [chapters, notes] = await Promise.all([
        rows(db.from("chapters").select("id,title").eq("course_id", course.id).order("position")),
        rows(db.from("notes").select("id,title").eq("course_id", course.id).order("position"))
      ]);
      const lectures = chapters.length ? await rows(db.from("lectures").select("id,title,chapter_id")
        .in("chapter_id", chapters.map(c => c.id)).order("position")) : [];
      const progress = await rows(db.from("progress").select("lecture_id,completed").eq("student_id",user.id));
      if (live) setData({chapters, notes, lectures, done: Object.fromEntries(progress.map(p => [p.lecture_id, p.completed]))});
    }
    setError(""); setData(null);
    load().catch(e => {if (live) setError(problem(e));});
    return () => { live = false; };
  }, [db, user.id, course.id, reload]);
  async function mark(id) {
    if (saving) return;
    setError(""); setSaving(id);
    const completed = !data.done[id];
    try {
      // Only update the columns granted by the original progress policy.
      const q = Object.prototype.hasOwnProperty.call(data.done,id)
        ? db.from("progress").update({completed,updated_at:new Date().toISOString()}).eq("student_id",user.id).eq("lecture_id",id)
        : db.from("progress").insert({student_id:user.id,lecture_id:id,completed});
      const {error: e, data: record} = await q.select("lecture_id").single();
      if (e || !record) throw e;
      setData(d => ({...d,done:{...d.done,[id]:completed}}));
    } catch (e) { setError(problem(e)); }
    finally { setSaving(""); }
  }
  return <section>
    <button className="link" onClick={back}>← My courses</button>
    <h1>{course.title}</h1><p>{course.description}</p>
    <Note error>{error}</Note>
    {error && <button className="quiet" onClick={() => setReload(n=>n+1)}>Reload course</button>}
    {!data && !error && <p role="status">Loading lessons…</p>}
    {data && <div className="split">
      <div className="box"><small>Study checklist</small>
        <h2>{data.lectures.filter(l=>data.done[l.id]).length} / {data.lectures.length} complete</h2>
        {!data.chapters.length && <p>Your teacher hasn’t added chapters yet.</p>}
        {data.chapters.map(c => <div className="line" key={c.id}>
          <h3>{c.title}</h3>
          {data.lectures.filter(l => l.chapter_id === c.id).map(l =>
            <label className="lesson" key={l.id}>
              <input type="checkbox" checked={!!data.done[l.id]} disabled={!!saving} onChange={() => mark(l.id)}/>{l.title}
            </label>)}
        </div>)}
      </div>
      <aside className="box"><small>Notes index</small>
        {data.notes.map(n => <p key={n.id}>{n.title}</p>)}
        {!data.notes.length && <p>No notes listed yet.</p>}
        <p className="fine">This view lists lesson and note titles. Videos and PDF files are not connected yet.</p>
      </aside>
    </div>}
  </section>;
}

function Admin({db, data, refresh}) {
  const {students, courses, enrollments} = data;
  const [studentId, setStudent] = useState("");
  const [courseId, setCourse] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const student = students.find(s=>s.id===studentId);
  const course = courses.find(c=>c.id===courseId);
  const existing = enrollments.find(e=>e.student_id===studentId && e.course_id===courseId);
  const active = !!existing?.is_active;
  async function change(q, success, form) {
    if (busy) return;
    setBusy(true); setMessage(""); setError("");
    try {
      const {data: record, error: err} = await q.select("id").single();
      if (err || !record) throw err;
      form?.reset();
      await refresh();
      setMessage(success);
    } catch(e) { setError(problem(e)); }
    finally { setBusy(false); }
  }
  function newCourse(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const title = String(f.get("title")).trim();
    if (!title) {setError("Enter a course title."); return;}
    change(db.from("courses").insert({title,description:String(f.get("description")).trim(),is_published:false}),
      "Draft created. Publish it when you’re ready.", e.currentTarget);
  }
  function setAccess() {
    if (!student?.is_active || !course || busy) return;
    if (active && !window.confirm("Revoke this student’s access to " + course.title + "?")) return;
    const q = existing
      ? db.from("enrollments").update({is_active: !active}).eq("id", existing.id)
      : db.from("enrollments").insert({student_id:studentId,course_id:courseId,is_active:true});
    change(q, active ? "Course access revoked." : "Course access granted.");
  }
  return <>
    <div className="stats">
      <div><strong>{students.length}</strong>Student accounts</div>
      <div><strong>{courses.filter(c=>c.is_published).length}</strong>Published courses</div>
      <div><strong>{enrollments.filter(e=>e.is_active).length}</strong>Active enrolments</div>
    </div>
    <Note error>{error}</Note><Note>{message}</Note>
    <div className="split">
      <section className="box"><small>Enrolments</small><h2>Course access</h2>
        <p>Create accounts in Supabase → Authentication → Users. Match the student’s User UID before granting access.</p>
        <label>Student<select value={studentId} disabled={busy} onChange={e=>{setStudent(e.target.value);setMessage("");}}>
          <option value="">Select student</option>
          {students.map(s=><option key={s.id} value={s.id}>{s.full_name?.trim() || "Student"} · {s.id.slice(0,8)}{s.is_active ? "" : " (inactive)"}</option>)}
        </select></label>
        {student && <p className="uid">UID · {student.id}</p>}
        <label>Course<select value={courseId} disabled={busy} onChange={e=>{setCourse(e.target.value);setMessage("");}}>
          <option value="">Select course</option>
          {courses.map(c=><option key={c.id} value={c.id}>{c.title}{c.is_published ? "" : " (draft)"}</option>)}
        </select></label>
        {student && course && <p>{!student.is_active ? "Student is inactive." : !course.is_published ? "Students can only open published courses." : active ? "This student has access." : "For paid courses, verify payment before granting access."}</p>}
        <button className={active ? "quiet wide" : "primary wide"} disabled={busy || !student?.is_active || !course || (!active && !course.is_published)} onClick={setAccess}>
          {active ? "Revoke access" : "Grant access"}</button>
      </section>
      <form className="box" onSubmit={newCourse}><small>New course</small><h2>Create a draft</h2>
        <label>Course title<input name="title" placeholder="e.g. Mathematics basics" required maxLength={100}/></label>
        <label>Description<textarea rows="3" name="description" placeholder="What will students learn?" maxLength={800}/></label>
        <button disabled={busy} className="primary wide">Save draft</button>
      </form>
    </div>
    <section className="box list"><small>Course library · {courses.length}</small>
      {!courses.length && <p>No courses yet. Start with one test draft.</p>}
      {courses.map(c => <div key={c.id} className="spread line">
        <div><h3>{c.title}</h3><p>{c.is_published ? "Published" : "Draft"}</p></div>
        <button disabled={busy} className="quiet" onClick={()=>{
          if(c.is_published && !window.confirm("Hide this course from enrolled students?")) return;
          change(db.from("courses").update({is_published:!c.is_published}).eq("id",c.id), c.is_published ? "Course unpublished." : "Course published.");
        }}>{c.is_published ? "Unpublish" : "Publish"}</button>
      </div>)}
    </section>
  </>;
}

function Dashboard({db, user, profile, signOut, go}) {
  const admin = profile.role === "admin";
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [course, setCourse] = useState(null);
  const [pending, setPending] = useState(false);
  const seq = useRef(0);
  async function load() {
    const request = ++seq.current;
    setPending(true); setError("");
    try {
      const courseList = db.from("courses").select("id,title,description,is_published").order("title");
      const access = db.from("enrollments").select("id,course_id,student_id,is_active");
      const [courses, enrollments, students] = await Promise.all([
        rows(admin ? courseList : courseList.eq("is_published",true)),
        rows(admin ? access : access.eq("student_id",user.id).eq("is_active",true)),
        admin ? rows(db.from("profiles").select("id,full_name,is_active").eq("role","student").order("full_name")) : []
      ]);
      const ids = new Set(enrollments.map(e=>e.course_id));
      if (request === seq.current) setData({courses:admin ? courses : courses.filter(c=>ids.has(c.id)), students, enrollments});
    } catch (e) { if (request === seq.current) {setData(null);setError(problem(e));} }
    finally { if (request === seq.current) setPending(false); }
  }
  useEffect(()=>{load();return ()=>{seq.current++;};},[user.id, admin, db]);
  if (!admin && course) return <Classroom db={db} user={user} course={course} back={()=>{setCourse(null);load();}}/>;
  return <section>
    <div className="spread">
      <div><small><span className="mark"/> {admin ? "Academy management" : "My learning"}</small>
        <h1>{admin ? "Admin dashboard" : "Student dashboard"}</h1>
        <p>{profile.full_name?.trim() ? profile.full_name+" · " : ""}{user.email}</p>
      </div>
      <div className="row"><button className="quiet" disabled={pending} onClick={load}>Refresh</button>
      <button className="quiet" onClick={signOut}>Sign out</button></div>
    </div>
    <Note error>{error}</Note>
    {!data && pending && <p role="status">Loading courses…</p>}
    {data && (admin ? <Admin db={db} data={data} refresh={load}/> : <>
      <div className="spread sectiontop"><h2>My courses</h2><button className="link" onClick={()=>go("Practice")}>Quick practice →</button></div>
      {!data.courses.length && <div className="box"><h3>No courses assigned yet</h3><p>Your teacher can assign a published course to your account. Tap Refresh once access is granted.</p></div>}
      <div className="tiles">{data.courses.map(c=><article className="box" key={c.id}>
        <small>Enrolled</small><h2>{c.title}</h2><p>{c.description}</p>
        <button className="primary" onClick={()=>setCourse(c)}>Open course →</button>
      </article>)}</div>
    </>)}
  </section>;
}

export default function App() {
  const [theme,setTheme] = useState(()=>{try{return localStorage.getItem("aimers-mode")==="light"?"light":"dark";}catch{return "dark";}});
  const [page,setPage] = useState("Home");
  const [client,setClient] = useState(null);
  const [user,setUser] = useState(null);
  const [profile,setProfile] = useState(null);
  const [status,setStatus] = useState(preview?"guest":"loading");
  const [error,setError] = useState("");
  const [warning,setWarning] = useState("");
  const [retry,setRetry] = useState(0);
  const current = useRef(null);
  const signedIn = !!(client && user && profile?.is_active && profile.id === user.id && status === "ready");
  const loginArea = useRef(null);
  function go(target) {
    setPage(target); window.scrollTo(0,0);
  }
  function showLogin() {
    go("Home");
    requestAnimationFrame(()=>{
      loginArea.current?.scrollIntoView({block:"center"});
      loginArea.current?.querySelector('input[type="email"]')?.focus({preventScroll:true});
    });
  }
  useEffect(()=>{
    try{localStorage.setItem("aimers-mode",theme);}catch{}
    document.documentElement.style.colorScheme=theme;
  },[theme]);
  useEffect(()=>{
    if(preview) return;
    let alive = true, subscription;
    const timeout = setTimeout(()=>{
      if (alive && !current.current) {setError("Login is taking too long. Check your connection and retry."); setStatus("error");}
    },16000);
    import("./supabase.js").then(({supabase: db})=>{
      if(!alive) return;
      if(!db?.auth) throw new Error("Missing client");
      setClient(db);
      subscription=db.auth.onAuthStateChange((event,session)=>{
        if(!alive) return;
        clearTimeout(timeout);
        const u=session?.user;
        if (!u) {
          current.current=null;setUser(null);setProfile(null);setError("");setStatus("guest");
          if(event==="SIGNED_OUT") setPage("Home");
        } else if (current.current!==u.id) {
          current.current=u.id;setUser(u);setProfile(null);setError("");setWarning("");setStatus("loading");setPage("Home");
        }
      }).data.subscription;
    }).catch(()=>{
      if(alive){clearTimeout(timeout);setStatus("error");setError("Check the project URL and publishable key in src/supabase.js. Then reload.");}
    });
    return ()=>{alive=false;clearTimeout(timeout);subscription?.unsubscribe();};
  },[]);
  useEffect(()=>{
    if(!client || !user) return;
    let live=true, busy=false, first=true;
    async function verify(){
      if(!live || busy || current.current!==user.id) return;
      busy=true;
      const delay = setTimeout(()=>{
        if(live && current.current===user.id && first) {
          setError("Profile check timed out. Retry your connection.");setStatus("error");setPage("Home");
        }
      },15000);
      try{
        if(first){
          const {data, error:e}=await client.auth.getUser();
          if(e || data?.user?.id!==user.id) throw new Error("Check session");
        }
        const {data:p,error:e}=await client.from("profiles").select("id,full_name,role,is_active").eq("id",user.id).maybeSingle();
        if(!live || current.current!==user.id) return;
        if(e) throw e;
        if(!p || !p.is_active || !["admin","student"].includes(p.role)){
          setProfile(null);setStatus("blocked");setPage("Home");
          setError(!p ? "Profile missing or inaccessible. Ask your administrator to check the profile trigger and permissions." : "Account inactive. Contact AIMERS.");
          return;
        }
        setError("");setProfile(p);setStatus("ready");
        if(first) {setPage("Dashboard");window.scrollTo(0,0);first=false;}
      } catch(e){
        if(live && current.current===user.id){setProfile(null);setError(problem(e));setStatus("error");setPage("Home");}
      } finally{clearTimeout(delay);busy=false;}
    }
    verify();
    function onFocus(){if(!document.hidden) verify();}
    window.addEventListener("focus",onFocus);
    document.addEventListener("visibilitychange",onFocus);
    const id=setInterval(onFocus,60000);
    return ()=>{live=false;clearInterval(id);window.removeEventListener("focus",onFocus);document.removeEventListener("visibilitychange",onFocus);};
  },[client,user,retry]);

  async function signOut() {
    if (!client) return;
    current.current=null;setUser(null);setProfile(null);setStatus("leaving");setError("");go("Home");
    try {
      const {error:e}=await client.auth.signOut({scope:"local"});
      if(e) throw e;
      setStatus("guest");
    } catch {setStatus("guest");setWarning("Sign-out could not be confirmed. Check your connection, then reload to confirm you are signed out.");}
  }
  function tryAgain(){
    if(!user){window.location.reload();return;}
    setStatus("loading");setError("");setRetry(n=>n+1);
  }
  return <div className="am" data-mode={theme}>
    <style>{css}</style>
    <header className="amnav"><div className="wrap bar">
      <button className="logo" onClick={()=>go("Home")} aria-label="AIMERS home"><Wordmark/></button>
      <nav>{["Home","Courses","Practice",...(signedIn?["Dashboard"]:[])].map(n=>
        <button key={n} aria-current={page===n?"page":undefined} onClick={()=>go(n)}>{n}</button>)}
      </nav>
      <div className="row actions">
        <button className="quiet mode" onClick={()=>setTheme(theme==="light"?"dark":"light")}>{theme==="light"?"☾ Dark":"☼ Light"}</button>
        {signedIn ? <button className="primary" onClick={()=>go("Dashboard")}>{profile.role==="admin"?"Admin":"My courses"}</button>
        : !preview && <button className="primary" onClick={showLogin}>Sign in</button>}
      </div>
    </div></header>
    <main className="wrap content">
      <Note error>{warning}</Note>
      {page==="Home" && <div className="welcome">
        <section><small>School &nbsp; / &nbsp; Competitive exams</small>
          <h1>Learn better.<br/><em>Achieve more.</em></h1>
          <p>Find your course, work through each chapter and keep track of the lessons you finish.</p>
          <div className="row">
            <button className="primary" onClick={()=>go("Courses")}>Explore courses →</button>
            <button className="quiet" onClick={()=>go("Practice")}>Try a quiz</button>
          </div>
          <Orbit/>
        </section>
        <div ref={loginArea}>{signedIn ? <div className="box login">
          <small>Signed in</small><h2>{profile.role==="admin"?"Academy admin":"My learning"}</h2>
          <p>{user.email}</p><button className="primary" onClick={()=>go("Dashboard")}>Open dashboard →</button>
          <button className="link" onClick={signOut}>Sign out</button>
        </div> : <Login client={client} status={status} error={error} user={user} retry={tryAgain} go={go} signOut={signOut}/>}</div>
      </div>}
      {page==="Practice" && <Practice/>}
      {page==="Courses" && <Catalogue go={go} signedIn={signedIn}/>}
      {page==="Dashboard" && signedIn && <Dashboard key={user.id+profile.role} db={client} user={user} profile={profile} go={go} signOut={signOut}/>}
    </main>
    <footer className="wrap spread"><span>© {new Date().getFullYear()} AIMERS</span><span>Learn · Practice · Achieve</span></footer>
  </div>;
}

const css = `
body{margin:0}
.am{--bg:#0c1219;--card:#151e28;--ink:#f5f7f9;--dim:#adbac8;--edge:#303e4b;--accent:#c2f464;--hi:#c2f464;--danger:#ffada3;--accentText:#172609;color-scheme:dark}
.am[data-mode="light"]{--bg:#f6f8f3;--card:#fff;--ink:#14231e;--dim:#50605e;--edge:#d6e0d8;--accent:#c1ee67;--hi:#37640a;--danger:#aa2222;color-scheme:light}
.am,.am *{box-sizing:border-box}
.am{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-wrap:anywhere}
.am :is(p,h1,h2,h3,form){margin:0;padding:0}
.am .wrap{width:min(1110px,90%);margin:0 auto}
.am .amnav{border-bottom:1px solid var(--edge)}
.am :is(.bar,.row,.spread,.wordmark,.amnav nav){display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.am .bar,.am .spread{justify-content:space-between}
.am .bar{min-height:85px;gap:18px}
.am button{min-height:44px;font:inherit;line-height:1.2;font-size:14px;font-weight:650;cursor:pointer;background:none;border:0;color:inherit;padding:0;border-radius:10px;transition:background .18s,color .18s,transform .18s}
.am button:hover:not(:disabled){color:var(--hi)}
.am button:active:not(:disabled){transform:translateY(1px)}
.am button:disabled{cursor:default;opacity:.6}
.am :focus-visible{outline:3px solid var(--hi);outline-offset:4px}
.am .wordmark{font-size:23px;letter-spacing:.09em;font-weight:900;gap:9px;line-height:1}
.am .wordmark svg{color:var(--hi)}
.am .amnav nav{gap:20px}
.am nav button{color:var(--dim);border-radius:0;padding:0 3px;border-bottom:2px solid transparent}
.am nav button[aria-current]{color:var(--ink);border-color:var(--hi)}
.am .primary,.am .quiet{padding:12px 19px}
.am .primary,.am .quiet[aria-pressed=true]{color:var(--accentText);background:var(--accent);border:1px solid var(--accent)}
.am .primary:hover:not(:disabled),.am .quiet[aria-pressed=true]:hover:not(:disabled){color:#172401;background:#d3fa88}
.am .quiet{border:1px solid var(--edge);color:var(--ink)}
.am .quiet:hover:not(:disabled){border-color:var(--hi)}
.am .mode{padding:10px 14px}
.am .link{color:var(--hi);display:block;text-align:left}
.am .wide{width:100%;margin-top:22px;min-height:50px}
.am .content{padding:clamp(32px,5vw,74px) 0;flex:1}
.am .content:has(.welcome){display:flex;flex-direction:column;justify-content:center}
.am .welcome{display:grid;align-items:center;grid-template-columns:minmax(0,1.2fr) minmax(350px,.9fr);gap:7%}
.am h1{font-size:clamp(36px,4.4vw,58px);line-height:1.08;letter-spacing:-.046em;margin:14px 0 12px;font-weight:780}
.am .welcome h1{font-size:clamp(48px,6.15vw,82px);margin:23px 0;line-height:1.04}
.am h1 em{font-family:Georgia,"Times New Roman",serif;letter-spacing:-.05em;font-weight:500;color:var(--hi)}
.am h2{font-size:clamp(24px,2.5vw,33px);letter-spacing:-.034em;line-height:1.16;margin:12px 0 10px}
.am h3{font-size:21px;line-height:1.3;letter-spacing:-.025em}
.am small{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--hi);letter-spacing:.15em}
.am .mark{display:inline-block;background:var(--hi);width:7px;height:7px;border-radius:50%;vertical-align:1px;margin-right:5px}
.am p{font-size:15px;line-height:1.6;color:var(--dim);margin:7px 0 10px}
.am .welcome section>p{max-width:450px;font-size:18px;margin-bottom:25px}
.am .orbit{width:85%;max-width:440px;height:auto;color:var(--dim);margin-top:25px;display:block}
.am .box{background:var(--card);border:1px solid var(--edge);border-radius:20px;padding:clamp(22px,2.4vw,32px);min-width:0}
.am .login{padding:clamp(25px,3.1vw,42px);box-shadow:0 16px 60px #0000000b}
.am .login h2{margin-top:19px}
.am .login .fine,.am .fine{font-size:13px;margin:18px 0 0;line-height:1.6}
.am label{display:block;margin-top:20px;font-size:14px;font-weight:650}
.am :is(input,select,textarea){display:block;font:inherit;font-weight:400;font-size:16px;min-width:0;width:100%;margin:7px 0 0;border-radius:9px;background:var(--bg);border:1px solid var(--edge);color:var(--ink);padding:12px 14px;min-height:49px;resize:vertical}
.am input::placeholder,.am textarea::placeholder{color:var(--dim);opacity:.82}
.am label.lesson{display:flex;align-items:center;gap:12px;min-height:44px;margin:10px 0;font-size:16px;cursor:pointer}
.am .lesson input{width:21px;height:21px;flex-shrink:0;min-height:0;margin:0;accent-color:var(--hi)}
.am .message{color:var(--hi);font-size:15px;margin:15px 0;padding:4px 0 4px 12px;border-left:3px solid currentColor}
.am .bad{color:var(--danger)}
.am .uid{font-size:13px;font-family:monospace}
.am .split,.am .tiles,.am .stats,.am .options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:24px}
.am .tiles,.am .stats{grid-template-columns:repeat(3,minmax(0,1fr))}
.am .stats{padding:24px 0 28px;border-top:1px solid var(--edge);border-bottom:1px solid var(--edge);color:var(--dim);font-size:14px}
.am .stats strong{display:block;color:var(--hi);font-size:36px;line-height:1.2;margin-bottom:3px}
.am .list,.am .sectiontop,.am .filters{margin-top:28px}
.am .line{border-top:1px solid var(--edge);margin-top:20px;padding-top:18px}
.am .line p{margin:4px 0 0}
.am .tag{padding:4px 12px;background:var(--bg);border:1px solid var(--edge);font-size:13px;border-radius:18px}
.am .symbol{font:italic 52px/1.25 Georgia,serif;color:var(--hi);margin:16px 0}
.am .sample{display:flex;flex-direction:column}
.am .sample .link{margin-top:auto}
.am .narrow{max-width:680px;margin:0 auto}
.am .narrow .primary{margin-top:25px}
.am .options{gap:12px}
.am .options button{text-align:left;min-height:56px}
.am footer.wrap{color:var(--dim);border-top:1px solid var(--edge);padding:22px 0;letter-spacing:.05em;font-size:12px}
@media(max-width:920px){
.am .amnav nav{gap:12px}
.am .welcome{gap:4%;grid-template-columns:minmax(0,1fr) minmax(330px,1fr)}
.am .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.am .actions{gap:7px}
.am .actions button{padding:10px 13px}
.am .wordmark{font-size:20px}
}
@media(max-width:850px){
.am .bar{padding:12px 0 0;gap:6px}
.am .amnav nav{order:3;width:100%;gap:18px}
}
@media(max-width:740px){
.am .welcome,.am .split{grid-template-columns:minmax(0,1fr);gap:30px}
.am .welcome{max-width:515px;width:100%;margin:auto}
.am .welcome h1{margin:16px 0;font-size:clamp(40px,10vw,60px)}
.am .welcome section>p{font-size:16px;margin-bottom:18px}
.am .orbit{display:none}
.am .bar{padding-top:10px}
.am .stats{gap:8px;font-size:12px}
.am .stats strong{font-size:30px}
.am .login{padding:22px}
.am .filters{gap:7px}
.am .filters button{padding:10px 12px}
.am .amnav nav{justify-content:space-between;gap:4px}
.am .amnav nav button{padding:0 2px;font-size:13px}
}
@media(max-width:540px){
.am .wrap{width:91%}
.am .tiles,.am .options{grid-template-columns:minmax(0,1fr)}
.am .wordmark{font-size:17px;gap:5px}
.am .wordmark svg{width:29px}
.am .actions button{padding:9px;font-size:13px}
.am .welcome section button{padding:11px 14px}
.am .box{padding:20px}
.am .stats{padding:17px 0}
.am footer.wrap{font-size:10px}
}
@media(max-width:355px){
.am .wordmark{font-size:15px;letter-spacing:.04em}
.am .actions button{padding:7px;font-size:12px}
.am .welcome section button{padding:11px 10px}
}
`;
