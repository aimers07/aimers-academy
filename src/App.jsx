// AIMERS • Single login v3 • Replace the contents of src/App.jsx with this entire file.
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
    <p>Use the account issued by your academy. Signing in here ends your previous AIMERS login.</p>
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
// AIMERS course content. Store object paths only, never signed URLs, in Postgres.
const bucket = "aimers-materials";
const maxBytes = 50000000;
const kinds = {
  chapter: { table: "chapters", title: "Chapter" },
  lecture: { table: "lectures", title: "Lecture", field: "video_reference", ext: "mp4", type: "video/mp4" },
  note: { table: "notes", title: "PDF", field: "file_reference", ext: "pdf", type: "application/pdf" }
};

function friendly(message) { return Object.assign(new Error(message), {aimers:true}); }
function materialError(e) {
  if(e?.aimers) return e.message;
  if(e?.code === "23505") return "This entry already exists. Reload the course before trying again.";
  if(String(e?.statusCode)==="413") return "The file exceeds your project’s upload limit. Try a smaller file.";
  if(e?.statusCode) return "Storage request failed (" + e.statusCode + "). Check access, the private bucket and the file size.";
  return problem(e);
}
async function readPages(build) {
  const result = [];
  const size = 250;
  for(let offset=0;;offset+=size){
    const page = await rows(build().range(offset,offset+size-1));
    result.push(...page);
    if(page.length<size) return result;
  }
}
async function loadCourse(db, course, user, admin) {
  const query = (table,fields) => readPages(() =>
    db.from(table).select(fields).eq("course_id",course.id).order("position").order("id"));
  const [chapters,notes,progress] = await Promise.all([
    query("chapters","id,title,position"),
    query("notes","id,title,position,file_reference"),
    admin ? [] : readPages(() => db.from("progress").select("lecture_id,completed")
      .eq("student_id",user.id).order("lecture_id"))
  ]);
  const lectures = [];
  for (let start=0;start<chapters.length;start+=35) {
    const ids=chapters.slice(start,start+35).map(c=>c.id);
    const lessons=await readPages(()=>db.from("lectures")
      .select("id,title,position,chapter_id,video_reference")
      .in("chapter_id",ids).order("position").order("id"));
    lectures.push(...lessons);
  }
  return {chapters,notes,lectures,done:Object.fromEntries(progress.map(p=>[p.lecture_id,p.completed]))};
}

function localPath(course, kind, path) {
  const spec=kinds[kind];
  if(!spec?.field || typeof path!=="string") return false;
  const base=course.id+"/"+spec.table+"/";
  if(!path.startsWith(base)) return false;
  const file=path.slice(base.length);
  return /^[a-f0-9-]{36}[.](pdf|mp4)$/.test(file) && file.endsWith("."+spec.ext);
}
async function checkFile(file, spec) {
  if(!file || !file.size) throw friendly("Choose a non-empty file in Files.");
  if(file.size>maxBytes) throw friendly("This file is over 50 MB. Choose a small sample. Full-size lectures need separate video hosting.");
  if(file.name && !file.name.toLowerCase().endsWith("."+spec.ext)) throw friendly("Choose a ."+spec.ext+" file.");
  const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
  const header=String.fromCharCode(...bytes);
  if(spec.ext==="pdf" ? !header.startsWith("%PDF-") : header.slice(4,8)!=="ftyp")
    throw friendly("This file does not look like a standard "+spec.ext.toUpperCase()+". Please choose another file.");
}
async function putItem(db, course, kind, item, values, file) {
  const spec=kinds[kind];
  const store=spec.field ? db.storage.from(bucket) : null;
  let path="";
  if(file){
    await checkFile(file,spec);
    path=course.id+"/"+spec.table+"/"+crypto.randomUUID()+"."+spec.ext;
    const {error}=await store.upload(path,file,{contentType:spec.type,upsert:false,cacheControl:"0"});
    if(error) throw error;
    values[spec.field]=path;
  }
  try {
    const q=item ? db.from(spec.table).update(values).eq("id",item.id) : db.from(spec.table).insert(values);
    const result=await q.select("id").single();
    if(result.error || !result.data?.id) throw result.error || friendly("Could not confirm this change. Refresh the course.");
    return result.data.id;
  } catch(e) {
    // A lost network response can hide a successful commit. Check first.
    if(path){
      try {
        const check=await db.from(spec.table).select("id").eq(spec.field,path).maybeSingle();
        if(!check.error && check.data?.id) return check.data.id;
        if(!check.error && !check.data){
          const cleanup=await store.remove([path]);
          if(cleanup.error) throw cleanup.error;
        } else if(check.error) throw check.error;
      } catch {
        throw friendly("Could not confirm the file link. Reload the course before retrying. A private upload may remain in Storage.");
      }
    }
    throw e;
  }
}

function MaterialForm({db, course, data, kind, item, chapterId, saved, close, busy, setBusy}) {
  const spec=kinds[kind];
  const [err,setErr]=useState("");
  const [parent,setParent]=useState(item?.chapter_id || chapterId || data.chapters[0]?.id || "");
  const [filename,setFilename]=useState("");
  const group=kind==="lecture" ? data.lectures.filter(l=>l.chapter_id===parent) : data[spec.table];
  const next=item?.position ?? (group.reduce((n,r)=>Math.max(n,r.position||0),0)+1);
  const old=spec.field && item?.[spec.field];
  const saving=useRef(false);
  async function submit(e){
    e.preventDefault();
    if(busy || saving.current) return;
    const f=new FormData(e.currentTarget);
    const title=String(f.get("title")||"").trim();
    const position=Number(f.get("position"));
    const file=f.get("file");
    const picked=file?.name ? file : null;
    if(!title) return setErr("Enter a title.");
    if(!Number.isInteger(position) || position<0 || position>999999) return setErr("Use an order number between 0 and 999999.");
    if(!item && kind==="lecture" && !parent) return setErr("Create a chapter first.");
    if(kind==="note" && !picked && !old) return setErr("Choose a PDF from Files.");
    const values={title,position};
    if(!item) {
      if(kind==="lecture") values.chapter_id=parent;
      else values.course_id=course.id;
    }
    if(picked && old && !window.confirm("Replace this attachment? The previous file will stay in private storage but will no longer be linked to this item.")) return;
    saving.current=true;setBusy(true);setErr("");
    try{
      const id=await putItem(db,course,kind,item,values,picked);
      await saved(kind,id,parent,spec.title+(item?" updated.":" added.")+
        (picked && old?" Your old file still uses storage.":""));
    }catch(e){setErr(materialError(e));}
    finally{saving.current=false;setBusy(false);}
  }
  return <form className="box amEditor" onSubmit={submit}>
    <div className="spread"><small>{course.is_published?"Published course":"Draft course"}</small>
      <button className="link" type="button" disabled={busy} onClick={close}>Cancel</button></div>
    <h2>{item?"Edit "+spec.title.toLowerCase():kind==="note"?"Upload PDF":"Add "+spec.title.toLowerCase()}</h2>
    {kind==="lecture" && !item && <label>Chapter
      <select value={parent} onChange={e=>setParent(e.target.value)} disabled={busy} required>
        {data.chapters.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}
      </select></label>}
    <div className="amFields">
      <label>{spec.title} title<input name="title" defaultValue={item?.title || ""} disabled={busy}
        placeholder={kind==="chapter"?"e.g. Algebra":kind==="lecture"?"e.g. Linear equations":"e.g. Algebra revision"} required maxLength={160}/></label>
      <label>Order<input type="number" name="position" key={parent} min="0" max="999999" step="1" defaultValue={next} required disabled={busy}/></label>
    </div>
    {spec.field && <>
      <label>{old?"Replace attachment (optional)":kind==="note"?"Choose PDF":"Choose MP4 (optional)"}
        <input className="amPick" type="file" name="file" accept={spec.type+",."+spec.ext}
          disabled={busy} required={kind==="note" && !old}
          onChange={e=>{const f=e.target.files?.[0];setFilename(f ? (f.size/1000000).toFixed(2)+" MB" : "");setErr("");}}/>
      </label>
      <p className="fine">{filename && filename+" · "}{kind==="lecture"?
        "Add a title now and attach a small MP4 later. H.264 video with AAC audio works well on iPad.":
        "PDF notes appear in this course’s Notes tab."} Max 50 MB per file. Try a file under 6 MB first.</p>
    </>}
    {course.is_published && <p className="fine">Enrolled students can see saved changes immediately.</p>}
    <Note error>{err}</Note>
    <button className="primary wide" disabled={busy}>{busy?"Saving…":item?"Save changes":kind==="note"?"Save PDF":kind==="lecture"?"Save lecture":"Save chapter"}</button>
  </form>;
}

function Viewer({db, course, media, close}) {
  const [url,setURL]=useState("");
  const [error,setError]=useState("");
  const spec=kinds[media.kind];
  useEffect(()=>{
    let active=true, temp="";
    const path=media.row[spec.field];
    async function open(){
      if(!localPath(course,media.kind,path)) throw friendly("This attachment needs a new upload.");
      const {data:file,error:err}=await db.storage.from(bucket).download(path,{}, {cache:"no-store"});
      if(err || !file) throw friendly("This file could not be opened. Refresh the course or ask your teacher to check your access.");
      await checkFile(file,spec);
      if(!active) return;
      temp=URL.createObjectURL(file.slice(0,file.size,spec.type));
      setURL(temp);
    }
    open().catch(e=>{if(active)setError(materialError(e));});
    return ()=>{active=false;if(temp)URL.revokeObjectURL(temp);};
  },[db,course.id,media,spec]);
  return <section className="box amViewer">
    <div className="spread"><small>{spec.title} · {course.title}</small>
      <button className="quiet" onClick={close}>Close viewer</button></div>
    <h2>{media.row.title}</h2>
    {!url && !error && <p role="status">Opening your file…</p>}
    <Note error>{error}</Note>
    {url && (media.kind==="note" ? <>
      <a href={url} className="amPDF" target="_blank" rel="noopener noreferrer">Open full PDF in a new tab ↗</a>
      <p className="fine">On iPad, use the link above to read all pages.</p>
      <iframe title={media.row.title} src={url} referrerPolicy="no-referrer"/>
    </> : <video src={url} controls playsInline controlsList="nodownload" preload="metadata"
       onError={()=>setError("This browser cannot play the sample. Try an H.264 / AAC MP4.")}/>)}
  </section>;
}

function Classroom({db,user,course,back,admin=false}) {
  const [data,setData]=useState(null);
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  const [ok,setOK]=useState("");
  const [section,setSection]=useState("Lessons");
  const [chapter,setChapter]=useState("");
  const [query,setQuery]=useState("");
  const [editing,setEditing]=useState(null);
  const [media,setMedia]=useState(null);
  const seq=useRef(0);
  const top=()=>window.scrollTo(0,0);
  async function refresh(target){
    const n=++seq.current;
    setErr("");setOK("");setData(null);
    try{
      const result=await loadCourse(db,course,user,admin);
      if(n!==seq.current) return;
      setData(result);
      setChapter(result.chapters.some(c=>c.id===target) ? target : result.chapters[0]?.id || "");
    }catch(e){if(n===seq.current) setErr(materialError(e));}
  }
  useEffect(()=>{
    top();refresh();
    return ()=>{seq.current++;};
  },[db,user.id,course.id,admin]);
  useEffect(()=>{
    if(admin) return;
    let live=true;
    async function checkAccess(){
      if(!live || document.hidden) return;
      try{
        const {data:c,error:e}=await db.from("courses").select("id").eq("id",course.id).eq("is_published",true).maybeSingle();
        if(live && !e && !c){setMedia(null);back();}
      }catch{ /* New file requests still require storage authorisation. */ }
    }
    const timer=setInterval(checkAccess,60000);
    document.addEventListener("visibilitychange",checkAccess);
    return ()=>{live=false;clearInterval(timer);document.removeEventListener("visibilitychange",checkAccess);};
  },[db,course.id,admin,back]);
  function edit(kind,item=null){
    setEditing({kind,item});setOK("");setErr("");setQuery("");top();
  }
  async function saved(kind,id,parent,message){
    setEditing(null);setSection(kind==="note"?"Notes":"Lessons");
    await refresh(kind==="chapter"?id:kind==="lecture"?parent:chapter);
    setOK(message);top();
  }
  function read(kind,row){
    setOK("");setErr("");setMedia({kind,row});top();
  }
  async function mark(id) {
    if(busy || admin) return;
    setErr("");setBusy(true);
    const completed=!data.done[id];
    try {
      const q=Object.prototype.hasOwnProperty.call(data.done,id)
        ? db.from("progress").update({completed,updated_at:new Date().toISOString()}).eq("student_id",user.id).eq("lecture_id",id)
        : db.from("progress").insert({student_id:user.id,lecture_id:id,completed});
      const {error:e,data:record}=await q.select("lecture_id").single();
      if(e || !record) throw e;
      setData(d=>d && ({...d,done:{...d.done,[id]:completed}}));
    } catch(e){setErr(materialError(e));}
    finally{setBusy(false);}
  }
  if(media) return <Viewer {...{db,course,media}} close={()=>{setMedia(null);top();}}/>;
  const chapterRow=data?.chapters.find(c=>c.id===chapter);
  const filter=query.trim().toLowerCase();
  const lessons=data?.lectures.filter(l=>filter ? l.title.toLowerCase().includes(filter) : l.chapter_id===chapter) || [];
  const notes=data?.notes.filter(n=>n.title.toLowerCase().includes(filter)) || [];
  const count=data?.lectures.filter(l=>data.done[l.id]).length || 0;
  const lessonTab=section==="Lessons";
  function switchSection(to){
    setSection(to);setQuery("");setOK("");
  }
  return <section className="amCourse">
    <div className="spread">
      <button className="link" disabled={busy} onClick={()=>{if(editing)setEditing(null);else back();}}>
        {editing?"← Course content":admin?"← Admin dashboard":"← My courses"}</button>
      {!editing && <button className="quiet" disabled={busy} onClick={()=>refresh(chapter)}>Refresh course</button>}
    </div>
    <div className="amTop">
      <small>{admin?"Manage content":"My classroom"} · {course.is_published?"Published":"Draft"}</small>
      <h1>{course.title}</h1>
      {course.description && <p>{course.description}</p>}
    </div>
    {data && !editing && admin && <div className="row amTools">
      <button className="primary" disabled={busy} onClick={()=>edit("chapter")}>Add chapter</button>
      <button className="quiet" disabled={busy || !data.chapters.length} onClick={()=>edit("lecture")}>Add lecture</button>
      <button className="quiet" disabled={busy} onClick={()=>edit("note")}>Upload PDF</button>
    </div>}
    <Note>{ok}</Note><Note error>{err}</Note>
    {!data && !err && <p role="status">Loading course…</p>}
    {data && editing && admin && <MaterialForm key={editing.item?.id || editing.kind}
      {...{db,course,data,busy,setBusy,saved,...editing}} chapterId={chapter} close={()=>setEditing(null)}/>}
    {data && !editing && <>
      {!admin && <div className="amProgress">
        <span>{count} / {data.lectures.length} complete</span>
        <progress value={count} max={data.lectures.length || 1} aria-label="Lectures completed"/>
      </div>}
      <div className="spread amFilters">
        <div className="row">{["Lessons","Notes"].map(t=><button key={t} className="quiet" aria-pressed={section===t}
          onClick={()=>switchSection(t)}>{t} · {t==="Lessons"?data.lectures.length:data.notes.length}</button>)}</div>
        <input type="search" value={query} aria-label="Search course content" placeholder={lessonTab?"Search all lectures":"Search notes"}
          onChange={e=>setQuery(e.target.value)}/>
      </div>
      {lessonTab && !data.chapters.length && <div className="box">
        <h3>No chapters yet</h3><p>{admin?"Choose Add chapter first. You can also upload course notes now.":"Your teacher hasn’t added chapters yet. Check Notes for PDFs."}</p>
      </div>}
      {lessonTab && !!data.chapters.length && <div className="amContents">
        <aside className="box">
          <small>Chapters · {data.chapters.length}</small>
          <div className="amChapters">
            {data.chapters.map((c,i)=><button key={c.id} className="amChapter" aria-pressed={!filter && c.id===chapter}
              onClick={()=>{setChapter(c.id);setQuery("");setOK("");}}>
              <span>{String(i+1).padStart(2,"0")}</span>{c.title}</button>)}
          </div>
        </aside>
        <article className="box">
          <div className="spread"><h3>{filter?"Search results":chapterRow?.title}</h3>
            {admin && !filter && chapterRow && <button className="link" onClick={()=>edit("chapter",chapterRow)}>Edit chapter</button>}</div>
          {!lessons.length && <p>{filter?"No matching lectures.":admin?"Select Add lecture to start this chapter.":"No lectures in this chapter yet."}</p>}
          {lessons.map((l,i)=><div className="amItem" key={l.id}>
            <div>
              {filter && <p className="fine">{data.chapters.find(c=>c.id===l.chapter_id)?.title}</p>}
              {admin ? <h4>{i+1}. {l.title}</h4> :
                <label className="lesson"><input type="checkbox" checked={!!data.done[l.id]} disabled={busy} onChange={()=>mark(l.id)}/>{l.title}</label>}
              {!localPath(course,"lecture",l.video_reference) && <p className="fine">Video not attached</p>}
            </div>
            <div className="row">
              {localPath(course,"lecture",l.video_reference) && <button className="quiet" onClick={()=>read("lecture",l)}>Play</button>}
              {admin && <button className="link" aria-label={"Edit lecture "+l.title} onClick={()=>edit("lecture",l)}>Edit</button>}
            </div>
          </div>)}
        </article>
      </div>}
      {!lessonTab && <article className="box">
        <small>Course notes</small>
        {!notes.length && <p>{filter?"No matching notes.":admin?"Choose Upload PDF to share your first note.":"No PDFs have been added yet."}</p>}
        {notes.map(n=><div key={n.id} className="amItem">
          <div><h4>{n.title}</h4>{!localPath(course,"note",n.file_reference) && <p className="fine">PDF not attached</p>}</div>
          <div className="row">{localPath(course,"note",n.file_reference) && <button className="quiet" onClick={()=>read("note",n)}>Open PDF</button>}
            {admin && <button className="link" aria-label={"Edit note "+n.title} onClick={()=>edit("note",n)}>Edit</button>}</div>
        </div>)}
      </article>}
    </>}
  </section>;
}

function Admin({db, data, refresh, openCourse}) {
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
        <div className="row">
        <button disabled={busy} className="primary" onClick={()=>openCourse(c)}>Manage content</button>
        <button disabled={busy} className="quiet" onClick={()=>{
          if(c.is_published && !window.confirm("Hide this course from enrolled students?")) return;
          change(db.from("courses").update({is_published:!c.is_published}).eq("id",c.id), c.is_published ? "Course unpublished." : "Course published.");
        }}>{c.is_published ? "Unpublish" : "Publish"}</button></div>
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
  const courseBack=React.useCallback(()=>{setCourse(null);window.scrollTo(0,0);load();},[db,user.id,admin]);
  if (course) return <Classroom key={course.id} db={db} user={user} course={course} admin={admin} back={courseBack}/>;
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
    {data && (admin ? <Admin db={db} data={data} refresh={load} openCourse={setCourse}/> : <>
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
  const authRevision=useRef(0);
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
        authRevision.current++;
        const u=session?.user;
        if (!u) {
          if(event==="SIGNED_OUT" && current.current) setWarning("This login has ended. Sign in again to continue.");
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
    let live=true, busy=false, first=true, lastProfileCheck=0;
    let timeout, pending=false;
    const active=()=>live && current.current===user.id;
    function stop(){
      live=false;
      clearTimeout(timeout);
      setProfile(null);
      setPage("Home");
      window.scrollTo(0,0);
    }
    function pause(message){
      if(!active()) return;
      stop();
      setStatus("error");
      setError(message);
    }
    async function endLogin(){
      if(!active()) return;
      stop();
      current.current=null;
      setUser(null);setError("");setStatus("leaving");
      setWarning("This login has ended. If you signed in on another browser or device, continue there. You can also sign in again here.");
      // Only clear this browser's login. A global sign-out would end the new one.
      try { await client.auth.signOut({scope:"local"}); } catch { /* Access stays closed. */ }
      finally { if(!current.current) setStatus("guest"); }
    }
    async function verify(force=false){
      if(!active() || (document.hidden && !first)) return;
      if(busy){if(force)pending=true;return;}
      busy=true;
      const revision=authRevision.current;
      const relevant=()=>active() && revision===authRevision.current;
      timeout=setTimeout(()=>pause("Login check timed out. Reconnect and tap Retry."),12000);
      try{
        const {data:allowed,error:failure}=await client.rpc("aimers_login_current_v3");
        if(!relevant()) return;
        if(failure) {
          if(failure.code==="PGRST202" || failure.code==="42883")
            return pause("The AIMERS login update is missing. Ask the admin to run the single-login SQL setup, then tap Retry.");
          if(failure.code==="PGRST301" || failure.code==="PGRST303") return await endLogin();
          throw failure;
        }
        if(allowed===false) return await endLogin();
        if(allowed!==true) return pause("Could not verify this login. Check your connection and tap Retry.");
        if(first){
          const {data, error:e}=await client.auth.getUser();
          if(!relevant()) return;
          if(e || data?.user?.id!==user.id) {
            if(e?.status===401 || e?.status===403 || e?.code==="session_not_found") return await endLogin();
            throw e || new Error("Check session");
          }
        }
        if(!first && !force && Date.now()-lastProfileCheck<60000) return;
        const {data:p,error:e}=await client.from("profiles").select("id,full_name,role,is_active").eq("id",user.id).maybeSingle();
        if(!relevant()) return;
        if(e) throw e;
        if(!p){
          // A second browser might have signed in between the two requests.
          const recheck=await client.rpc("aimers_login_current_v3");
          if(!relevant()) return;
          if(recheck.error) throw recheck.error;
          if(recheck.data===false) return await endLogin();
        }
        if(!p || !p.is_active || !["admin","student"].includes(p.role)){
          stop();setStatus("blocked");
          setError(!p ? "Profile missing or inaccessible. Ask your administrator to check the profile trigger and permissions." : "Account inactive. Contact AIMERS.");
          return;
        }
        lastProfileCheck=Date.now();
        setError("");setProfile(p);setStatus("ready");
        if(first){setPage("Dashboard");window.scrollTo(0,0);first=false;}
      }catch(e){
        if(relevant()) pause(e?.code==="42501" ? "Login permission check failed. Ask your administrator to check the AIMERS setup." :
          "We couldn't verify this login. Check your internet and tap Retry.");
      }finally{
        clearTimeout(timeout);
        busy=false;
        if(active() && (pending || revision!==authRevision.current)){
          pending=false;
          setTimeout(()=>verify(true),0);
        }
      }
    }
    function onFocus(){if(!document.hidden)verify(true);}
    function offline(){pause("You are offline. Reconnect and tap Retry to continue.");}
    verify();
    const timer=setInterval(()=>verify(),10000);
    window.addEventListener("focus",onFocus);
    window.addEventListener("pageshow",onFocus);
    window.addEventListener("offline",offline);
    document.addEventListener("visibilitychange",onFocus);
    return ()=>{
      live=false;clearTimeout(timeout);clearInterval(timer);
      window.removeEventListener("focus",onFocus);
      window.removeEventListener("pageshow",onFocus);
      window.removeEventListener("offline",offline);
      document.removeEventListener("visibilitychange",onFocus);
    };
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
.am .amCourse{max-width:1030px;margin:auto}
.am .amTop{margin:22px 0 20px}
.am .amTop h1{font-size:clamp(32px,4vw,48px);margin:9px 0}
.am .amTools{padding:4px 0 20px;gap:10px;border-bottom:1px solid var(--edge)}
.am .amEditor{max-width:700px;margin:20px 0}
.am .amFields{display:grid;grid-template-columns:minmax(0,1fr) minmax(88px,21%);gap:16px}
.am .amFields label,.am .amContents>*{min-width:0}
.am .amPick{padding:8px;font-size:14px;min-height:48px}
.am .amPick::file-selector-button{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--edge);border-radius:7px;padding:9px 12px;margin-right:12px;cursor:pointer}
.am .amFilters{margin:24px 0 20px}
.am .amFilters input{margin:0;width:min(340px,100%);min-height:45px;padding:10px 14px}
.am .amContents{display:grid;grid-template-columns:minmax(205px,31%) minmax(0,1fr);gap:18px;align-items:start}
.am .amContents .box{padding:22px}
.am .amChapters{max-height:55vh;overflow-y:auto;display:grid;gap:6px;margin-top:15px}
.am .amChapter{display:flex;align-items:baseline;gap:12px;text-align:left;color:var(--dim);line-height:1.45;padding:11px 12px;overflow-wrap:anywhere}
.am .amChapter span{font-size:12px;letter-spacing:.05em;font-weight:600;opacity:.82}
.am .amChapter[aria-pressed=true]{background:var(--bg);color:var(--hi)}
.am .amItem{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border-top:1px solid var(--edge);margin:13px 0 0;padding:14px 0 0}
.am .amItem>div:first-child{flex:1 1 170px;min-width:0}
.am .amItem h4{font-size:16px;font-weight:600;margin:5px 0}
.am .amItem .fine{margin:3px 0}
.am .amItem .lesson{margin:2px 0}
.am .amProgress{display:flex;gap:16px;align-items:center;font-weight:650;flex-wrap:wrap;font-size:14px}
.am .amProgress progress{accent-color:var(--hi);height:12px;max-width:290px;flex:1 1 120px}
.am .amViewer{max-width:940px;margin:auto}
.am .amViewer :is(video,iframe){display:block;width:100%;margin-top:20px;background:#111a22;border-radius:12px;border:0}
.am .amViewer video{max-height:75vh}
.am .amViewer iframe{height:70vh;background:white}
.am .amPDF{display:inline-block;color:var(--hi);text-underline-offset:4px;font-weight:650;margin-top:8px}
@media(max-width:720px){
 .am .amContents{grid-template-columns:minmax(0,1fr)}
 .am .amChapters{max-height:185px}
 .am .amContents .box{padding:17px}
 .am .amFilters input{width:100%}
 .am .amTools button,.am .amFilters button{font-size:13px;padding:11px}
 .am .amFields{gap:10px}
 .am .amFilters .row{width:100%}
 .am .amFilters button{flex:1}
}
`;
