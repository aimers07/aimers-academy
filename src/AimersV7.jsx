// AIMERS 7 • video library • AIMERS 6 plus Access.sql
import React, { useEffect, useState, useRef } from "react";

const preview =
  /(^|\.)github\.io$/i.test(location.hostname) ||
  (location.protocol !== "https:" &&
    !["localhost", "127.0.0.1"].includes(location.hostname));

import {
  Play,
  Pause,
  VolumeX,
  Volume2,
  Maximize,
  Minimize,
  ArrowLeft,
  RotateCcw,
  ChevronRight,
  LoaderCircle,
  ExternalLink,
  Inbox,
  BookOpen,
  KeyRound,
  GraduationCap,
  History,
  Send,
  ShieldCheck,
  LayoutGrid,
  RefreshCw,
  Search,
  Plus,
  Check,
  Download,
  UserPlus,
  X,
} from "lucide-react";
const quiz = [
  [
    "What is 12 × 8?",
    ["86", "96", "108", "88"],
    1,
    "10 × 8 is 80. Add 2 × 8 to get 96.",
  ],
  [
    "What is the chemical symbol for oxygen?",
    ["Ox", "O", "Og", "On"],
    1,
    "O is the element. O₂ is a molecule with two oxygen atoms.",
  ],
  [
    "Which planet is called the Red Planet?",
    ["Venus", "Jupiter", "Mars", "Saturn"],
    2,
    "Iron oxides give the surface of Mars its red colour.",
  ],
];

function Wordmark() {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 42 38" width="38" height="36" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 36 18 2h8l-5 10-12 24Zm13 0 4-8h11l-6-12 5-9 15 29h-9l-1-2H19l-1 2Z"
        />
      </svg>
      AIMERS
    </span>
  );
}
function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 485 150" fill="none" aria-hidden="true">
      <defs>
        <pattern
          id="amgrid"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r=".95" fill="currentColor" opacity=".26" />
        </pattern>
      </defs>
      <rect width="485" height="150" fill="url(#amgrid)" />
      <g stroke="currentColor" strokeWidth="1.2" opacity=".55">
        <path
          d="M0 122H477M57 17V144M170 44V136M289 129V58M417 15V137"
          strokeDasharray="3 5"
        />
        <path d="m52 117 10 10m0-10-10 10m232-10 10 10m0-10-10 10" />
        <circle cx="417" cy="49" r="38" />
        <circle cx="417" cy="49" r="25" />
      </g>
      <path
        d="M2 131C79 124 75 38 168 47S290 143 417 49L478 6"
        stroke="var(--hi)"
        strokeWidth="2.5"
      />
      <circle cx="168" cy="47" r="5" fill="var(--hi)" />
      <circle cx="417" cy="49" r="6" fill="var(--hi)" />
      <path d="m458 8 20-2-8 18" strokeWidth="2.5" stroke="var(--hi)" />
    </svg>
  );
}
function Note({ children, error = false }) {
  if (!children) return null;
  return (
    <p
      className={error ? "message bad" : "message"}
      role={error ? "alert" : "status"}
    >
      {children}
    </p>
  );
}
const googleEnabled = import.meta.env.VITE_AIMERS_GOOGLE === "true";
function Login({ client, status, error, user, go, retry, signOut }) {
  const [register, toggle] = useState(false),
    [busy, setBusy] = useState(false),
    [message, say] = useState(""),
    [fail, warn] = useState("");
  async function submit(e, google = false) {
    e.preventDefault();
    if (!client || busy || preview) return;
    const form = google ? null : new FormData(e.currentTarget);
    setBusy(true);
    say("");
    warn("");
    try {
      const returnTo = location.origin + location.pathname;
      if (google) {
        const { error: err } = await client.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: returnTo },
        });
        if (err) throw err;
        return;
      }
      const account = {
        email: form.get("email").trim(),
        password: form.get("password"),
      };
      const name = String(form.get("name") || "").trim();
      if (register && !name) return warn("Enter your full name.");
      const { error: err, data } = register
        ? await client.auth.signUp({
            ...account,
            options: { data: { full_name: name }, emailRedirectTo: returnTo },
          })
        : await client.auth.signInWithPassword(account);
      if (err) throw err;
      if (register && !data.session) {
        toggle(false);
        say(
          "Check your email to confirm registration. If you already have an account, sign in.",
        );
      }
    } catch (err) {
      warn(
        err.status === 429
          ? "Too many attempts. Please try again later."
          : err.code === "email_not_confirmed"
            ? "Confirm your email first."
            : err.code === "weak_password"
              ? "Use a stronger password."
              : err.code === "signup_disabled"
                ? "Registration is paused by the academy."
                : err.code === "email_address_not_authorized"
                  ? "The academy needs to configure email delivery."
                  : register
                    ? "Could not register. Check the email, password and confirmation service."
                    : "Could not sign in. Check your details and connection.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (preview)
    return (
      <div className="box">
        <h2>Preview</h2>
        <p>Sign in on the official AIMERS site.</p>
      </div>
    );
  if (error)
    return (
      <div className="box">
        <h2>Sign-in paused</h2>
        <Note error>{error}</Note>
        <button className="quiet" onClick={retry}>
          Retry
        </button>{" "}
        {user && (
          <button className="link" onClick={signOut}>
            Sign out
          </button>
        )}
      </div>
    );
  if (status !== "guest")
    return (
      <div className="box" role="status">
        Checking your account…
      </div>
    );
  return (
    <form className="box login" onSubmit={submit}>
      <small>
        <span className="mark" /> AIMERS account
      </small>
      <h2>{register ? "Create account" : "Sign in to AIMERS"}</h2>
      <p>
        {register
          ? "Register once, then request the courses you want."
          : "Signing in ends your previous AIMERS login."}
      </p>
      {register && (
        <label>
          Full name
          <input name="name" maxLength={80} autoComplete="name" required />
        </label>
      )}
      <label>
        Email
        <input
          name="email"
          type="email"
          autoCapitalize="none"
          spellCheck="false"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
      </label>
      <label>
        Password
        <input
          key={String(register)}
          type="password"
          name="password"
          minLength={register ? 10 : 1}
          autoComplete={register ? "new-password" : "current-password"}
          placeholder={register ? "At least 10 characters" : "Your password"}
          required
        />
      </label>
      <Note error>{fail}</Note>
      <Note>{message}</Note>
      <button className="primary wide" disabled={busy}>
        {busy ? "Please wait…" : register ? "Register" : "Sign in →"}
      </button>
      {googleEnabled && (
        <button
          type="button"
          className="quiet wide"
          onClick={(e) => submit(e, true)}
          disabled={busy}
        >
          Continue with Google
        </button>
      )}
      <button
        type="button"
        className="link"
        disabled={busy}
        onClick={() => {
          toggle(!register);
          say("");
          warn("");
        }}
      >
        {register ? "Already registered? Sign in" : "New to AIMERS? Register"}
      </button>
    </form>
  );
}

function Catalogue({ client, signedIn, showLogin, go }) {
  const [list, set] = useState(null),
    [error, tell] = useState(false);
  useEffect(() => {
    if (!client || signedIn) return;
    let live = true;
    client.rpc("aimers_catalogue5").then(({ data, error }) => {
      if (live) {
        tell(!!error);
        set(data || []);
      }
    });
    return () => {
      live = false;
    };
  }, [client, signedIn]);
  if (signedIn)
    return (
      <div className="box">
        <h2>Course library</h2>
        <button className="primary" onClick={() => go("Dashboard")}>
          Open dashboard
        </button>
      </div>
    );
  return (
    <section className="v5">
      <div className="spread">
        <h1>Courses</h1>
        <button className="primary" onClick={showLogin}>
          Sign in or register
        </button>
      </div>
      {error || preview ? (
        <Note>Course catalogue unavailable.</Note>
      ) : !list ? (
        <Note>Loading courses…</Note>
      ) : !list.length ? (
        <Note>No published courses yet.</Note>
      ) : (
        <div className="vgrid">
          {list.map((c) => (
            <article className="box" key={c.id}>
              <BookOpen />
              <h3>{c.title}</h3>
              <p className="desc">{c.description}</p>
              <button className="quiet" onClick={showLogin}>
                Sign in to enroll
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function Practice() {
  const [answers, setAnswers] = useState([]);
  const [choice, setChoice] = useState(null);
  const index = answers.length;
  const score = answers.reduce((n, a, i) => n + Number(a === quiz[i][2]), 0);
  if (index === quiz.length)
    return (
      <section className="narrow box">
        <small>Practice results</small>
        <h2>
          {score} / {quiz.length} correct
        </h2>
        {quiz.map(([q, choices, answer, explanation], i) => (
          <div className="line" key={q}>
            <h3>
              {answers[i] === answer ? "✓ " : ""}
              {q}
            </h3>
            <p>
              Your answer · {choices[answers[i]]} &nbsp; Correct ·{" "}
              {choices[answer]}
            </p>
            <p>{explanation}</p>
          </div>
        ))}
        <button
          className="primary"
          onClick={() => {
            setAnswers([]);
            setChoice(null);
          }}
        >
          Try again
        </button>
      </section>
    );
  const [question, choices] = quiz[index];
  return (
    <section className="narrow box">
      <small>
        Quick practice · {index + 1} / {quiz.length}
      </small>
      <h2>{question}</h2>
      <div className="options">
        {choices.map((opt, i) => (
          <button
            className="quiet"
            key={opt}
            aria-pressed={choice === i}
            onClick={() => setChoice(i)}
          >
            {String.fromCharCode(65 + i)} &nbsp; {opt}
          </button>
        ))}
      </div>
      <button
        className="primary"
        disabled={choice === null}
        onClick={() => {
          setAnswers([...answers, choice]);
          setChoice(null);
        }}
      >
        {index === quiz.length - 1 ? "Check results" : "Next question →"}
      </button>
    </section>
  );
}

async function rows(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}
function problem(err) {
  return err?.code === "42501"
    ? "The database denied access. Check table grants and RLS policies."
    : ["42703", "42P01", "PGRST204", "PGRST205"].includes(err?.code)
      ? "The database columns or tables differ from the original AIMERS setup."
      : "The request failed. Refresh and check your connection or database permissions.";
}
// AIMERS course content. Store object paths only, never signed URLs, in Postgres.
const bucket = "aimers-materials";
const maxBytes = 50000000;
const kinds = {
  chapter: { table: "chapters", title: "Chapter" },
  lecture: {
    table: "lectures",
    title: "Lecture",
    field: "video_reference",
    ext: "mp4",
    type: "video/mp4",
  },
  note: {
    table: "notes",
    title: "PDF",
    field: "file_reference",
    ext: "pdf",
    type: "application/pdf",
  },
};

function friendly(message) {
  return Object.assign(new Error(message), { aimers: true });
}
function materialError(e) {
  if (e?.aimers) return e.message;
  if (e?.code === "23505")
    return "This entry already exists. Reload the course before trying again.";
  if (String(e?.statusCode) === "413")
    return "The file exceeds your project’s upload limit. Try a smaller file.";
  if (e?.statusCode)
    return (
      "Storage request failed (" +
      e.statusCode +
      "). Check access, the private bucket and the file size."
    );
  return problem(e);
}
async function readPages(build) {
  const result = [];
  const size = 250;
  for (let offset = 0; ; offset += size) {
    const page = await rows(build().range(offset, offset + size - 1));
    result.push(...page);
    if (page.length < size) return result;
  }
}
async function loadCourse(db, course, user, admin) {
  const query = (table, fields) =>
    readPages(() =>
      db
        .from(table)
        .select(fields)
        .eq("course_id", course.id)
        .order("position")
        .order("id"),
    );
  const [chapters, notes, progress] = await Promise.all([
    query("chapters", "id,title,position,aimers_flat"),
    query("notes", "id,title,position,file_reference,aimers_chapter_id"),
    admin
      ? []
      : readPages(() =>
          db
            .from("progress")
            .select("lecture_id,completed")
            .eq("student_id", user.id)
            .order("lecture_id"),
        ),
  ]);
  const lectures = [];
  for (let start = 0; start < chapters.length; start += 35) {
    const ids = chapters.slice(start, start + 35).map((c) => c.id);
    const lessons = await readPages(() =>
      db
        .from("lectures")
        .select("id,title,position,chapter_id,video_reference")
        .in("chapter_id", ids)
        .order("position")
        .order("id"),
    );
    lectures.push(...lessons);
  }
  return {
    chapters,
    notes,
    lectures,
    done: Object.fromEntries(progress.map((p) => [p.lecture_id, p.completed])),
  };
}

function localPath(course, kind, path) {
  const spec = kinds[kind];
  if (!spec?.field || typeof path !== "string") return false;
  const base = course.id + "/" + spec.table + "/";
  if (!path.startsWith(base)) return false;
  const file = path.slice(base.length);
  return (
    /^[a-f0-9-]{36}[.](pdf|mp4)$/.test(file) && file.endsWith("." + spec.ext)
  );
}
async function checkFile(file, spec) {
  if (!file || !file.size) throw friendly("Choose a non-empty file in Files.");
  if (file.size > maxBytes)
    throw friendly(
      "This file is over 50 MB. Choose a small sample. Full-size lectures need separate video hosting.",
    );
  if (file.name && !file.name.toLowerCase().endsWith("." + spec.ext))
    throw friendly("Choose a ." + spec.ext + " file.");
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const header = String.fromCharCode(...bytes);
  if (
    spec.ext === "pdf"
      ? !header.startsWith("%PDF-")
      : header.slice(4, 8) !== "ftyp"
  )
    throw friendly(
      "This file does not look like a standard " +
        spec.ext.toUpperCase() +
        ". Please choose another file.",
    );
}
async function putItem(db, course, kind, item, values, file) {
  const spec = kinds[kind];
  const store = spec.field ? db.storage.from(bucket) : null;
  let path = "";
  if (file) {
    await checkFile(file, spec);
    path =
      course.id + "/" + spec.table + "/" + crypto.randomUUID() + "." + spec.ext;
    const { error } = await store.upload(path, file, {
      contentType: spec.type,
      upsert: false,
      cacheControl: "0",
    });
    if (error) throw error;
    values[spec.field] = path;
  }
  try {
    const q = item
      ? db.from(spec.table).update(values).eq("id", item.id)
      : db.from(spec.table).insert(values);
    const result = await q.select("id").single();
    if (result.error || !result.data?.id)
      throw (
        result.error ||
        friendly("Could not confirm this change. Refresh the course.")
      );
    return result.data.id;
  } catch (e) {
    // A lost network response can hide a successful commit. Check first.
    if (path) {
      try {
        const check = await db
          .from(spec.table)
          .select("id")
          .eq(spec.field, path)
          .maybeSingle();
        if (!check.error && check.data?.id) return check.data.id;
        if (!check.error && !check.data) {
          const cleanup = await store.remove([path]);
          if (cleanup.error) throw cleanup.error;
        } else if (check.error) throw check.error;
      } catch {
        throw friendly(
          "Could not confirm the file link. Reload the course before retrying. A private upload may remain in Storage.",
        );
      }
    }
    throw e;
  }
}

// Display only a URL rebuilt from a known origin and a single clip ID.
// Never render pasted HTML or persist query strings, account or deletion URLs.
function clip6(raw) {
  const match =
    /^https:\/\/(?:www\.)?(anonmp4\.(?:to|art))\/(?:v|embed)\/([a-zA-Z0-9_-]{4,96})\/?$/.exec(
      String(raw || "").trim(),
    );
  return (
    match && {
      host: match[1],
      clip: match[2],
      url: "https://" + match[1] + "/embed/" + match[2],
    }
  );
}
const hosted6 = (x) => /^(am6|hide6):[a-f0-9-]{36}$/.test(x || "");
// AIMERS-owned video controls. These are UI controls, not copy protection.
// Keep an interactive layer above the video rather than handing gestures
// to the iOS native media element. Keep page scrolling and zoom available.
function mediaClock(seconds) {
  const whole = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const pad = (n) => String(n).padStart(2, "0");
  const h = Math.floor(whole / 3600);
  return (
    (h ? h + ":" : "") +
    (h ? pad(Math.floor(whole / 60) % 60) : Math.floor(whole / 60)) +
    ":" +
    pad(whole % 60)
  );
}
function TenSeconds({ ahead }) {
  return (
    <svg
      aria-hidden="true"
      width="31"
      height="31"
      viewBox="0 0 32 32"
      fill="none"
    >
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.85"
        transform={ahead ? "translate(32 0) scale(-1 1)" : undefined}
      >
        <path d="M9.2 6.7A12 12 0 1 1 4.1 16.5" />
        <path d="M9.4 1.8v5.7h5.8" />
      </g>
      <path
        d="M10.9 14.4l2-1.5v7.4M17 15.1c0-3.3 5-3.3 5 0v2.8c0 3.5-5 3.5-5 0Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function VideoPage({ view, children }) {
  const { course, chapter, title, close, next, position, total } = view;
  return (
    <section className="amViewer a62screen">
      <div className="a62route">
        <button
          className="a62back"
          type="button"
          aria-label="Back to classroom"
          onClick={close}
        >
          <ArrowLeft size={20} />
          <span>{course}</span>
        </button>
        <span className="a62count">
          {String(position).padStart(2, "0")} <b>/</b>{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="a62head">
        {chapter && <small>{chapter}</small>}
        <h2>{title}</h2>
      </div>
      {children}
      {next && (
        <div className="a62after">
          <button
            type="button"
            onClick={next.go}
            aria-label={"Next lecture: " + next.title}
          >
            <span>
              <small>Up next</small>
              <strong>{next.title}</strong>
            </span>
            <i>
              <ChevronRight size={24} />
            </i>
          </button>
        </div>
      )}
    </section>
  );
}
function MediaDeck({
  src,
  title,
  initial = 0,
  resume = false,
  onPosition,
  onRun,
  onFailure,
}) {
  const outer = useRef(null),
    video = useRef(null),
    idle = useRef(null),
    toast = useRef(null);
  const finger = useRef(null),
    lastTap = useRef(null),
    single = useRef(null),
    hintNo = useRef(0);
  const [at, showTime] = useState(0),
    [duration, setDuration] = useState(0),
    [buffer, setBuffer] = useState(0);
  const [playing, running] = useState(false),
    [mute, silence] = useState(false),
    [speed, pace] = useState(1);
  const [show, controls] = useState(true),
    [hint, tell] = useState(null),
    [waiting, wait] = useState(false);
  const [expanded, expand] = useState(false),
    [theatre, wide] = useState(false),
    [problem, problemText] = useState("");
  const [ended, finish] = useState(false);
  const full = expanded || theatre;
  function wake() {
    controls(true);
    clearTimeout(idle.current);
    if (video.current && !video.current.paused)
      idle.current = setTimeout(() => controls(false), 3000);
  }
  function feedback(side) {
    clearTimeout(toast.current);
    tell({ side, key: ++hintNo.current });
    toast.current = setTimeout(() => tell(null), 640);
  }
  function move(next) {
    const el = video.current;
    if (!el || !Number.isFinite(el.duration) || !el.duration) return;
    const time = Math.max(0, Math.min(next, el.duration));
    try {
      el.currentTime = time;
      showTime(time);
      onPosition?.(time);
      if (time < el.duration) finish(false);
    } catch {
      problemText("Wait for this video to load, then seek again.");
    }
    wake();
  }
  function jump(direction) {
    const el = video.current;
    if (!el || !Number.isFinite(el.duration) || !el.duration) return;
    move(el.currentTime + direction * 10);
    feedback(direction);
  }
  function togglePlay() {
    const el = video.current;
    if (!el) return;
    wake();
    if (!el.paused) {
      el.pause();
      return;
    }
    if (el.ended) move(0);
    problemText("");
    el.play().catch((e) => {
      if (video.current !== el || e?.name === "AbortError") return;
      wait(false);
      if (!el.error)
        problemText("Tap play to start, or check your connection.");
    });
  }
  function down(e) {
    if (e.button !== 0 || !e.isPrimary) {
      finger.current = null;
      lastTap.current = null;
      return;
    }
    finger.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      ts: performance.now(),
    };
  }
  function up(e) {
    const start = finger.current;
    finger.current = null;
    const now = performance.now();
    if (
      !start ||
      start.id !== e.pointerId ||
      now - start.ts > 400 ||
      Math.hypot(e.clientX - start.x, e.clientY - start.y) > 18
    )
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width,
      side = x < 0.4 ? -1 : x > 0.6 ? 1 : 0;
    const prev = lastTap.current;
    clearTimeout(single.current);
    if (side && prev && prev.side === side && now - prev.ts < 340) {
      lastTap.current = null;
      jump(side);
      return;
    }
    lastTap.current = { side, ts: now };
    if (!side) {
      togglePlay();
      return;
    }
    single.current = setTimeout(() => {
      if (!video.current) return;
      if (e.pointerType === "mouse") togglePlay();
      else if (!video.current.paused && show) controls(false);
      else wake();
    }, 340);
  }
  async function fullscreen() {
    const target = outer.current;
    if (!target) return;
    wake();
    if (theatre) {
      wide(false);
      return;
    }
    if (
      document.fullscreenElement === target ||
      document.webkitFullscreenElement === target
    ) {
      try {
        await (document.exitFullscreen || document.webkitExitFullscreen).call(
          document,
        );
      } catch {}
      return;
    }
    const req = target.requestFullscreen || target.webkitRequestFullscreen;
    try {
      if (!req) wide(true);
      else await req.call(target);
    } catch {
      wide(true);
    }
  }
  useEffect(() => {
    const check = () =>
      expand(
        (document.fullscreenElement || document.webkitFullscreenElement) ===
          outer.current,
      );
    document.addEventListener("fullscreenchange", check);
    document.addEventListener("webkitfullscreenchange", check);
    return () => {
      document.removeEventListener("fullscreenchange", check);
      document.removeEventListener("webkitfullscreenchange", check);
      [idle, single, toast].forEach((t) => clearTimeout(t.current));
    };
  }, []);
  useEffect(() => {
    if (!theatre) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e) => {
      if (e.key === "Escape") wide(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", esc);
    };
  }, [theatre]);
  function keys(e) {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      /INPUT|SELECT/.test(e.target.tagName)
    )
      return;
    if (e.target.tagName === "BUTTON" && (e.key === " " || e.key === "Enter"))
      return;
    const key = e.key.toLowerCase();
    if (key === "arrowright" || key === "l") jump(1);
    else if (key === "arrowleft" || key === "j") jump(-1);
    else if (key === " " || key === "k") togglePlay();
    else if (key === "m") video.current.muted = !video.current.muted;
    else if (key === "f") fullscreen();
    else return;
    e.preventDefault();
    wake();
  }
  function metadata(e) {
    const el = e.currentTarget;
    if (Number.isFinite(el.duration)) setDuration(el.duration);
    if (initial > 0 && initial < el.duration) move(initial);
    el.playbackRate = speed;
    if (resume)
      el.play().catch(() => {
        wait(false);
        wake();
      });
  }
  function progress(e) {
    const el = e.currentTarget,
      t = el.currentTime;
    let ahead = t;
    for (let i = 0; i < el.buffered.length; i++) {
      if (el.buffered.start(i) <= t + 0.25 && el.buffered.end(i) >= t) {
        ahead = el.buffered.end(i);
        break;
      }
    }
    setBuffer(ahead);
    showTime(t);
    onPosition?.(t);
  }
  const visible = show || !playing || !!problem || waiting;
  const progressPct = (t) =>
    Math.min(100, duration ? (100 * t) / duration : 0) + "%";
  return (
    <>
      <div
        className={
          "a62deck" +
          (theatre ? " a62theatre" : "") +
          (visible ? "" : " a62idle")
        }
        ref={outer}
        role="region"
        tabIndex={0}
        aria-label={"Video player for " + title}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={keys}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") wake();
        }}
        onFocus={wake}
      >
        <video
          ref={video}
          src={src}
          playsInline
          preload="metadata"
          controls={false}
          controlsList="nodownload noremoteplayback"
          disableRemotePlayback
          disablePictureInPicture
          draggable={false}
          tabIndex={-1}
          aria-label={title}
          onLoadedMetadata={metadata}
          onDurationChange={(e) => {
            if (Number.isFinite(e.currentTarget.duration))
              setDuration(e.currentTarget.duration);
          }}
          onTimeUpdate={progress}
          onProgress={progress}
          onPlay={() => {
            running(true);
            finish(false);
            onRun?.(true);
            wake();
          }}
          onPlaying={() => {
            running(true);
            wait(false);
            problemText("");
            wake();
          }}
          onCanPlay={() => wait(false)}
          onWaiting={() => wait(true)}
          onPause={(e) => {
            running(false);
            wait(false);
            controls(true);
            if (!e.currentTarget.error) onRun?.(false);
          }}
          onEnded={() => {
            finish(true);
            onRun?.(false);
            controls(true);
          }}
          onVolumeChange={(e) => silence(e.currentTarget.muted)}
          onError={(e) => {
            wait(false);
            running(false);
            controls(true);
            if (!onFailure?.(e.currentTarget.error))
              problemText(
                "Video unavailable. Retry or ask for a compatible MP4.",
              );
          }}
        />
        <div
          className="a62gesture"
          aria-hidden="true"
          onPointerDown={down}
          onPointerUp={up}
          onPointerCancel={() => {
            finger.current = null;
            lastTap.current = null;
          }}
        />
        <div className="a62chrome">
          <div className="a62middle">
            <button
              aria-label="Back 10 seconds"
              type="button"
              onClick={() => jump(-1)}
              disabled={!duration}
            >
              <TenSeconds />
            </button>
            <button
              aria-label={
                ended ? "Replay video" : playing ? "Pause video" : "Play video"
              }
              className="a62play"
              type="button"
              onClick={togglePlay}
            >
              {waiting && !playing ? (
                <LoaderCircle className="a62spin" size={27} />
              ) : ended ? (
                <RotateCcw size={26} />
              ) : playing ? (
                <Pause fill="currentColor" size={25} />
              ) : (
                <Play fill="currentColor" size={26} style={{ marginLeft: 3 }} />
              )}
            </button>
            <button
              aria-label="Forward 10 seconds"
              type="button"
              onClick={() => jump(1)}
              disabled={!duration}
            >
              <TenSeconds ahead />
            </button>
          </div>
          <div className="a62base">
            <div
              className="a62line"
              style={{
                "--played": progressPct(at),
                "--ahead": progressPct(buffer),
              }}
            >
              <input
                type="range"
                aria-label="Seek"
                aria-valuetext={mediaClock(at) + " of " + mediaClock(duration)}
                min={0}
                max={duration || 1}
                step={0.1}
                disabled={!duration}
                value={Math.min(at, duration)}
                onPointerDown={wake}
                onChange={(e) => move(Number(e.target.value))}
              />
            </div>
            <div className="a62tools">
              <button
                type="button"
                aria-label={mute ? "Unmute" : "Mute"}
                onClick={() => {
                  video.current.muted = !mute;
                  wake();
                }}
              >
                {mute ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <span className="a62clock">
                {mediaClock(at)}
                <em>/</em>
                <span>{mediaClock(duration)}</span>
              </span>
              <span className="a62space" />
              <div className="a62speed">
                <span aria-hidden="true">{speed}×</span>
                <select
                  aria-label="Playback speed"
                  value={speed}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    video.current.playbackRate = v;
                    pace(v);
                    wake();
                  }}
                >
                  {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((v) => (
                    <option key={v} value={v}>
                      {v}×
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                aria-label={full ? "Exit fullscreen" : "Fullscreen"}
                onClick={fullscreen}
              >
                {full ? <Minimize size={19} /> : <Maximize size={19} />}
              </button>
            </div>
          </div>
        </div>
        {hint && (
          <span
            key={hint.key}
            role="status"
            className={"a62skip " + (hint.side < 0 ? "a62left" : "a62right")}
          >
            {hint.side < 0 ? "−10 s" : "+10 s"}
          </span>
        )}
        {waiting && playing && (
          <div className="a62wait" role="status">
            <LoaderCircle className="a62spin" size={16} />
            Buffering
          </div>
        )}
        {problem && (
          <div className="a62notice" role="alert">
            {problem}
            <button
              type="button"
              onClick={() => {
                problemText("");
                video.current.load();
                wake();
              }}
            >
              Retry
            </button>
          </div>
        )}
      </div>
      <div className="a62under">
        <span>Double-tap left or right to skip 10 seconds.</span>
      </div>
    </>
  );
}
// Keep student playback on the academy site. Optional first-party testing
// is available to admins. An external session cannot enforce course expiry.
const offerStudentTab62 = false;
const isApplePad62 = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
function ClipFrame({ url, title, compat = false }) {
  const link = clip6(url);
  if (!link) return null;
  return (
    <iframe
      title={"AIMERS · " + title}
      src={url}
      className="amClipFrame"
      sandbox={
        compat
          ? "allow-scripts allow-same-origin allow-storage-access-by-user-activation"
          : "allow-scripts allow-same-origin"
      }
      allow={
        compat
          ? "fullscreen; picture-in-picture; storage-access"
          : "fullscreen; picture-in-picture"
      }
      referrerPolicy="strict-origin"
      allowFullScreen
    />
  );
}
// On iPad use the provider's current embed URL if offered, retaining any
// official www prefix. Do not accept third party or mismatched clip URLs.
async function lookup62(link, signal) {
  const result = await fetch("https://anonmp4api.xyz/info/" + link.clip, {
    signal,
    credentials: "omit",
    cache: "no-store",
    redirect: "error",
    referrerPolicy: "no-referrer",
  });
  if (!result.ok) throw new Error();
  const reply = await result.json();
  const value = reply?.embed;
  if (
    reply?.success !== true ||
    reply?.video_id !== link.clip ||
    typeof value !== "string" ||
    clip6(value)?.clip !== link.clip ||
    !/^https:\/\/(?:www\.)?anonmp4\.(?:to|art)\/embed\/[A-Za-z0-9_-]{4,96}\/?$/.test(
      value,
    )
  )
    throw new Error();
  return value;
}
function LecturePlayer({ db, course, row, view, admin }) {
  const [url, setURL] = useState(""),
    [error, fail] = useState(""),
    [revision, reload] = useState(0);
  const [compatible, switchMode] = useState(isApplePad62);
  const [start, begin] = useState(!compatible);
  const [note, status] = useState("");
  useEffect(() => {
    let live = true,
      checking = false,
      previous = "",
      controller;
    async function check() {
      if (!live || checking || document.hidden) return;
      checking = true;
      let timeout, lookupTimeout;
      try {
        const result = await Promise.race([
          portal(db, "play6", { course: course.id, lecture: row.id }),
          new Promise((_, reject) => {
            timeout = setTimeout(() => reject(new Error()), 15000);
          }),
        ]);
        if (!live) return;
        const ref = clip6(result);
        if (!ref) throw new Error();
        if (ref.url !== previous) {
          setURL("");
          let target = ref.url;
          if (compatible) {
            controller = new AbortController();
            lookupTimeout = setTimeout(() => controller.abort(), 4200);
            try {
              target = await lookup62(ref, controller.signal);
            } catch {
              /* A host CORS failure should not block the saved embed. */
            }
          }
          if (!live) return;
          previous = ref.url;
          setURL(target);
          status("");
        }
        fail("");
      } catch (e) {
        if (live) {
          previous = "";
          setURL("");
          fail(
            String(e?.message || "").startsWith("AIMERS: ")
              ? explain(e)
              : "Could not verify access. Check your connection and retry.",
          );
        }
      } finally {
        clearTimeout(timeout);
        clearTimeout(lookupTimeout);
        checking = false;
      }
    }
    check();
    const timer = setInterval(check, 30000);
    document.addEventListener("visibilitychange", check);
    return () => {
      live = false;
      controller?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [db, course.id, row.id, revision, compatible]);
  function retry(mode) {
    switchMode(mode);
    begin(!mode);
    setURL("");
    fail("");
    status("");
    reload((r) => r + 1);
  }
  return (
    <VideoPage view={view}>
      {url ? (
        <div className="a62host">
          {start ? (
            <ClipFrame
              key={revision}
              url={url}
              title={row.title}
              compat={compatible}
            />
          ) : (
            <button
              type="button"
              className="a62hostStart"
              onClick={() => begin(true)}
            >
              <i>
                <Play size={26} fill="currentColor" style={{ marginLeft: 3 }} />
              </i>
              Load video
            </button>
          )}
        </div>
      ) : error ? (
        <Note error>{error}</Note>
      ) : (
        <p role="status">Checking course access…</p>
      )}
      <div className="a62under">
        <div className="a62options">
          {url && start && (
            <button type="button" onClick={() => retry(!compatible)}>
              {compatible ? "Standard player" : "iPad player"}
            </button>
          )}
          {(error || (url && start)) && (
            <button type="button" onClick={() => retry(compatible)}>
              <RefreshCw size={14} />
              Retry
            </button>
          )}
          {url && start && compatible && (admin || offerStudentTab62) && (
            <button type="button" onClick={() => status("external")}>
              Video not playing?
            </button>
          )}
        </div>
      </div>
      {url && note === "external" && (admin || offerStudentTab62) && (
        <div className="a62under">
          <span>
            {admin && !offerStudentTab62 ? "Admin test only. " : ""}A separate
            tab shows the shareable video link and may contain ads.
          </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
          >
            Open in new tab <ExternalLink size={15} />
          </a>
        </div>
      )}
    </VideoPage>
  );
}
function MaterialForm({
  db,
  course,
  data,
  kind,
  item,
  chapterId,
  saved,
  close,
  busy,
  setBusy,
}) {
  const spec = kinds[kind];
  const [err, setErr] = useState("");
  const [parent, setParent] = useState(
    item?.chapter_id || chapterId || data.chapters[0]?.id || "",
  );
  const [filename, setFilename] = useState("");
  const group =
    kind === "lecture"
      ? data.lectures.filter((l) => l.chapter_id === parent)
      : data[spec.table];
  const next =
    item?.position ??
    group.reduce((n, r) => Math.max(n, r.position || 0), 0) + 1;
  const old = spec.field && item?.[spec.field];
  const [hostLink, setHostLink] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [source, setSource] = useState(
    kind === "lecture" && (!old || hosted6(old)) ? "anon" : "file",
  );
  const currentClip = clip6(hostLink);
  const managed = remote(old) || String(old).startsWith("pending5:");
  const saving = useRef(false);
  async function submit(e) {
    e.preventDefault();
    if (busy || saving.current) return;
    const f = new FormData(e.currentTarget);
    const title = String(f.get("title") || "").trim();
    const position = Number(f.get("position"));
    const file = f.get("file");
    const picked = file?.name ? file : null;
    if (!title) return setErr("Enter a title.");
    if (!Number.isInteger(position) || position < 0 || position > 999999)
      return setErr("Use an order number between 0 and 999999.");
    if (!item && kind === "lecture" && !parent)
      return setErr("Create a chapter first.");
    if (kind === "note" && !picked && !old)
      return setErr("Choose a PDF from Files.");
    const values = { title, position };
    if (!item) {
      if (kind === "lecture") values.chapter_id = parent;
      else values.course_id = course.id;
    }
    if (
      kind === "lecture" &&
      source === "anon" &&
      (!hosted6(old) || hostLink.trim())
    ) {
      if (!currentClip)
        return setErr(
          "Paste the HTTPS watch or embed link from AnonMP4. Do not paste HTML or a delete link.",
        );
      if (
        old &&
        !window.confirm(
          "Replace the video for this lecture? The previous file will remain on its host.",
        )
      )
        return;
      saving.current = true;
      setBusy(true);
      setErr("");
      try {
        const result = await portal(db, "video6", {
          course: course.id,
          chapter: parent,
          lecture: item?.id || null,
          previous: old || null,
          title,
          position,
          host: currentClip.host,
          clip: currentClip.clip,
        });
        await saved(
          kind,
          result.lecture,
          parent,
          item ? "Lecture updated." : "Lecture added.",
        );
      } catch (e) {
        setErr(explain(e));
      } finally {
        saving.current = false;
        setBusy(false);
      }
      return;
    }
    if (picked && String(old).startsWith("pending5:"))
      return setErr(
        "This file is queued for Telegram import. Add a separate manual item instead.",
      );
    if (
      picked &&
      old &&
      !window.confirm(
        "Replace this attachment? The previous file will stay in private storage but will no longer be linked to this item.",
      )
    )
      return;
    saving.current = true;
    setBusy(true);
    setErr("");
    try {
      const id = await putItem(db, course, kind, item, values, picked);
      await saved(
        kind,
        id,
        parent,
        spec.title +
          (item ? " updated." : " added.") +
          (picked && old ? " Your old file still uses storage." : ""),
      );
    } catch (e) {
      setErr(materialError(e));
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }
  return (
    <form className="box amEditor" onSubmit={submit}>
      <div className="spread">
        <small>
          {course.is_published ? "Published course" : "Draft course"}
        </small>
        <button className="link" type="button" disabled={busy} onClick={close}>
          Cancel
        </button>
      </div>
      <h2>
        {item
          ? "Edit " + spec.title.toLowerCase()
          : kind === "note"
            ? "Upload PDF"
            : "Add " + spec.title.toLowerCase()}
      </h2>
      {kind === "lecture" && !item && (
        <label>
          Chapter
          <select
            value={parent}
            onChange={(e) => setParent(e.target.value)}
            disabled={busy}
            required
          >
            {data.chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="amFields">
        <label>
          {spec.title} title
          <input
            name="title"
            defaultValue={item?.title || ""}
            disabled={busy}
            placeholder={
              kind === "chapter"
                ? "e.g. Algebra"
                : kind === "lecture"
                  ? "e.g. Linear equations"
                  : "e.g. Algebra revision"
            }
            required
            maxLength={160}
          />
        </label>
        <label>
          Order
          <input
            type="number"
            name="position"
            key={parent}
            min="0"
            max="999999"
            step="1"
            defaultValue={next}
            required
            disabled={busy}
          />
        </label>
      </div>
      {kind === "lecture" && !managed && !hosted6(old) && (
        <label>
          Video source
          <select
            value={source}
            onChange={(e) => {
              setSource(e.target.value);
              setErr("");
              setShowPreview(false);
            }}
            disabled={busy}
          >
            <option value="anon">AnonMP4 link</option>
            <option value="file">Private MP4 or title only</option>
          </select>
        </label>
      )}
      {kind === "lecture" && source === "anon" && (
        <>
          <label>
            AnonMP4 link
            <input
              value={hostLink}
              onChange={(e) => {
                setHostLink(e.target.value);
                setShowPreview(false);
                setErr("");
              }}
              placeholder={
                hosted6(old)
                  ? "Leave blank to keep the current video"
                  : "https://anonmp4.art/v/…"
              }
              autoComplete="off"
              spellCheck={false}
              autoCapitalize="none"
              inputMode="url"
              maxLength={180}
              disabled={busy}
            />
          </label>
          <p className="fine">
            Use a watch or embed link. Anyone with the original link can play it
            outside AIMERS. Keep your delete token private.
          </p>
          <button
            type="button"
            className="quiet"
            disabled={!currentClip || busy}
            onClick={() => setShowPreview((x) => !x)}
          >
            {showPreview ? "Close preview" : "Preview video"}
          </button>
          {showPreview && currentClip && (
            <ClipFrame url={currentClip.url} title="Admin preview" />
          )}
        </>
      )}
      {managed && (
        <p className="fine">
          The importer manages this attachment. You can edit its title and
          order.
        </p>
      )}
      {spec.field && source === "file" && !managed && (
        <>
          <label>
            {old
              ? "Replace attachment (optional)"
              : kind === "note"
                ? "Choose PDF"
                : "Choose MP4 (optional)"}
            <input
              className="amPick"
              type="file"
              name="file"
              accept={spec.type + ",." + spec.ext}
              disabled={busy}
              required={kind === "note" && !old}
              onChange={(e) => {
                const f = e.target.files?.[0];
                setFilename(f ? (f.size / 1000000).toFixed(2) + " MB" : "");
                setErr("");
              }}
            />
          </label>
          <p className="fine">
            {filename && filename + " · "}
            {kind === "lecture"
              ? "Add a title now and attach a small MP4 later. H.264 video with AAC audio works well on iPad."
              : "PDF notes appear in this course’s Notes tab."}{" "}
            Max 50 MB per file. Try a file under 6 MB first.
          </p>
        </>
      )}
      {course.is_published && (
        <p className="fine">
          Enrolled students can see saved changes immediately.
        </p>
      )}
      <Note error>{err}</Note>
      <button className="primary wide" disabled={busy}>
        {busy
          ? "Saving…"
          : item
            ? "Save changes"
            : kind === "note"
              ? "Save PDF"
              : kind === "lecture"
                ? "Save lecture"
                : "Save chapter"}
      </button>
    </form>
  );
}

function remote(path) {
  return /^am5:[0-9a-f-]{36}$/.test(path || "");
}
function ManagedFile({ db, course, media, close, view }) {
  const [url, set] = useState(""),
    [msg, say] = useState("Checking access…"),
    [reload, inc] = useState(0);
  const last = useRef(0),
    playing = useRef(false),
    issued = useRef(0);
  const pdf = media.kind === "note";
  const id = media.row[kinds[media.kind].field].slice(4);
  useEffect(() => {
    let alive = true;
    set("");
    say("Checking access…");
    (async () => {
      const { data, error } = await db.functions.invoke("aimers-file5", {
        body: { asset: id },
      });
      if (!alive) return;
      if (error) throw error;
      const target = new URL(data.url);
      if (
        target.protocol !== "https:" ||
        !target.hostname.endsWith(".r2.cloudflarestorage.com") ||
        !target.pathname.endsWith(
          "/aimers5/" + course.id + "/" + id + (pdf ? ".pdf" : ".mp4"),
        )
      )
        throw Error();
      issued.current = Date.now();
      set(target.href);
      say("");
    })().catch(() => {
      if (alive) say("File unavailable. Check your access or retry.");
    });
    return () => {
      alive = false;
    };
  }, [db, id, course.id, reload, pdf]);
  if (!pdf)
    return (
      <VideoPage view={view}>
        <Note>{msg}</Note>
        {url && (
          <MediaDeck
            key={url}
            src={url}
            title={media.row.title}
            initial={last.current}
            resume={playing.current}
            onRun={(value) => {
              playing.current = value;
            }}
            onPosition={(t) => {
              if (t > 0) last.current = t;
            }}
            onFailure={() => {
              if (Date.now() - issued.current > 90000) {
                inc((n) => n + 1);
                return true;
              }
              return false;
            }}
          />
        )}
        <div className="a62under">
          <button type="button" onClick={() => inc((n) => n + 1)}>
            <RefreshCw size={15} />
            Refresh stream
          </button>
        </div>
      </VideoPage>
    );
  return (
    <section className="box amViewer">
      <div className="spread">
        <small>{course.title}</small>
        <button className="quiet" onClick={close}>
          Close viewer
        </button>
      </div>
      <h2>{media.row.title}</h2>
      <Note>{msg}</Note>
      {url && (
        <>
          <a
            className="amPDF"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read full PDF ↗
          </a>
          <iframe
            title={media.row.title}
            src={url}
            referrerPolicy="no-referrer"
          />
        </>
      )}
      <button className="link" onClick={() => inc((n) => n + 1)}>
        Refresh PDF
      </button>
    </section>
  );
}

function Viewer({ db, course, media, close, view }) {
  const [url, setURL] = useState("");
  const [error, setError] = useState("");
  const spec = kinds[media.kind];
  useEffect(() => {
    let active = true,
      temp = "";
    const path = media.row[spec.field];
    async function open() {
      if (!localPath(course, media.kind, path))
        throw friendly("This attachment needs a new upload.");
      const { data: file, error: err } = await db.storage
        .from(bucket)
        .download(path, {}, { cache: "no-store" });
      if (err || !file)
        throw friendly(
          "This file could not be opened. Refresh the course or ask your teacher to check your access.",
        );
      await checkFile(file, spec);
      if (!active) return;
      temp = URL.createObjectURL(file.slice(0, file.size, spec.type));
      setURL(temp);
    }
    open().catch((e) => {
      if (active) setError(materialError(e));
    });
    return () => {
      active = false;
      if (temp) URL.revokeObjectURL(temp);
    };
  }, [db, course.id, media, spec]);
  if (media.kind === "lecture")
    return (
      <VideoPage view={view}>
        {!url && !error && <p role="status">Opening your video…</p>}
        <Note error>{error}</Note>
        {url && <MediaDeck src={url} title={media.row.title} />}
      </VideoPage>
    );
  return (
    <section className="box amViewer">
      <div className="spread">
        <small>
          {spec.title} · {course.title}
        </small>
        <button className="quiet" onClick={close}>
          Close viewer
        </button>
      </div>
      <h2>{media.row.title}</h2>
      {!url && !error && <p role="status">Opening your file…</p>}
      <Note error>{error}</Note>
      {url && (
        <>
          <a
            href={url}
            className="amPDF"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open full PDF in a new tab ↗
          </a>
          <p className="fine">On iPad, use the link above to read all pages.</p>
          <iframe
            title={media.row.title}
            src={url}
            referrerPolicy="no-referrer"
          />
        </>
      )}
    </section>
  );
}

// Only short course permissions go to the video host. No account token is sent.
const streamHost7 = "https://aimers-test.wisp.uno";
async function libraryCall7(db, course, op, item = "", extra = {}) {
  const { data, error } = await db.rpc("aimers7_pass", {
    p_course: course.id,
    p_action: op,
    p_item: item,
  });
  if (error || !data)
    throw new Error(
      error?.code === "PGRST202"
        ? "Install Access.sql on the AIMERS project first."
        : "Check your course access and sign in again.",
    );
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 50000);
  try {
    const res = await fetch(streamHost7 + "/api/v7", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ op, item, pass: data, ...extra }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal: controller.signal,
    });
    const out = await res.json();
    if (!res.ok) throw new Error(out.error || "Unable to load video library.");
    return out;
  } catch (e) {
    if (["TypeError", "SyntaxError", "AbortError"].includes(e.name))
      throw new Error(
        "Video server unavailable. Check the Wispbyte console and the latest AIMERS preview.",
      );
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

function Stream7({ db, course, row, view }) {
  const [key, setKey] = useState(""),
    [issue, setIssue] = useState(""),
    [restart, setRestart] = useState(0);
  const pos = useRef(0);
  useEffect(() => {
    let live = true,
      timer,
      refreshing = false;
    function stop(e) {
      if (!live) return;
      clearTimeout(timer);
      setIssue(e.message || "Playback session ended.");
      setKey("");
    }
    async function start() {
      try {
        const { key } = await libraryCall7(db, course, "play", row.id);
        if (!live) return;
        setKey(key);
        async function renew() {
          if (!live || refreshing) return;
          refreshing = true;
          try {
            await libraryCall7(db, course, "renew", key);
            if (live) timer = setTimeout(renew, 40000);
          } catch (e) {
            stop(e);
          } finally {
            refreshing = false;
          }
        }
        timer = setTimeout(renew, 40000);
      } catch (e) {
        stop(e);
      }
    }
    const delay = setTimeout(start, 50);
    return () => {
      live = false;
      clearTimeout(delay);
      clearTimeout(timer);
    };
  }, [db, course.id, row.id, restart]);
  return (
    <VideoPage view={view}>
      {key ? (
        <MediaDeck
          key={key}
          src={streamHost7 + "/lecture/" + key}
          title={row.title}
          initial={pos.current}
          onPosition={(t) => {
            pos.current = t;
          }}
        />
      ) : (
        !issue && <p role="status">Opening lecture…</p>
      )}
      <Note error>{issue}</Note>
      {(key || issue) && (
        <div className="row">
          <button
            className="quiet"
            onClick={() => {
              setIssue("");
              setKey("");
              setRestart((n) => n + 1);
            }}
          >
            Reconnect player
          </button>
        </div>
      )}
    </VideoPage>
  );
}
function Library7({ db, course, admin, exit, start7 }) {
  const [info, setInfo] = useState(null),
    [err, setErr] = useState(""),
    [busy, setBusy] = useState(false);
  const [link, setLink] = useState(start7 || ""),
    [topic, setTopic] = useState(""),
    [q, query] = useState("");
  const [playing, play] = useState(""),
    [limit, more] = useState(40),
    [copied, copy] = useState(false);
  const revision = useRef(0);
  const load = async (op = "list", id = "", extra = {}) => {
    const n = ++revision.current;
    setBusy(true);
    setErr("");
    try {
      let result = await libraryCall7(db, course, op, id, extra);
      if (n !== revision.current) return;
      if (op !== "list" && result.linked)
        result = await libraryCall7(db, course, "list");
      if (n === revision.current) setInfo(result);
    } catch (e) {
      if (n === revision.current) setErr(e.message);
    } finally {
      if (n === revision.current) setBusy(false);
    }
  };
  useEffect(() => {
    const launch = setTimeout(() => {
      load();
    }, 10);
    return () => {
      clearTimeout(launch);
      revision.current++;
    };
  }, [course.id, db]);
  useEffect(() => {
    if (!info || playing || busy || err) return;
    let alive = true;
    const t = setTimeout(
      async () => {
        if (document.hidden) {
          if (alive) setInfo({ ...info });
          return;
        }
        try {
          const next = await libraryCall7(db, course, "status");
          if (!alive) return;
          if (
            next.linked &&
            (!info.linked ||
              next.rev !== info.rev ||
              next.ready !== info.ready ||
              next.syncing !== info.syncing ||
              next.problem !== info.problem)
          )
            await load();
          else if (alive)
            setInfo({ ...next, topics: next.linked ? info.topics : [] });
        } catch (e) {
          if (alive) setErr(e.message);
        }
      },
      info.syncing || info.command ? 4500 : 45000,
    );
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [info, playing, busy, err, course.id, db]);
  const topics = info?.topics || [];
  const selected = topics.find((t) => t.id === topic) || topics[0];
  const videos = selected?.videos || [];
  const matches = videos.filter((v) =>
    v.title.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const at = videos.findIndex((v) => v.id === playing);
  const open = (id) => {
    play(id);
    window.scrollTo(0, 0);
  };
  if (at !== -1) {
    const row = videos[at],
      next = videos[at + 1];
    return (
      <Stream7
        key={row.id}
        {...{ db, course, row }}
        view={{
          course: course.title,
          title: row.title,
          chapter: info.forum ? selected.name : "Lecture",
          position: at + 1,
          total: videos.length,
          close: () => open(""),
          next: next && { title: next.title, go: () => open(next.id) },
        }}
      />
    );
  }
  const owner = admin && info?.owner;
  const count = topics.reduce((n, t) => n + t.videos.length, 0);
  return (
    <section className="amCourse lib7">
      <div className="spread">
        <button className="link" onClick={exit}>
          ← Course content
        </button>
        <button className="quiet" disabled={busy} onClick={() => load()}>
          Refresh library
        </button>
      </div>
      <div className="amTop">
        <small>{course.title}</small>
        <h1>Video library</h1>
      </div>
      <Note error>{err}</Note>
      {!info && !err && <p role="status">Loading video library…</p>}
      {info && !info.online && (
        <Note error>The video server is reconnecting to Telegram.</Note>
      )}
      {info && !info.linked && !owner && (
        <p>No library has been shared with this course yet.</p>
      )}
      {owner && !info.linked && (
        <article className="box">
          <small>Step 1 · Private or public supergroup</small>
          <h2>Connect your lecture group</h2>
          <p>
            Use a dedicated course group where only trusted admins post. Add @
            {info.bot || "your bot"} and give it access to lecture posts. Copy
            the link of an old MP4 you own or have permission to share.
          </p>
          <label>
            Old lecture post link
            <input
              type="url"
              autoCapitalize="none"
              placeholder="https://t.me/c/…/…"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </label>
          <button
            className="primary"
            disabled={!info.online || !link.trim() || busy}
            onClick={() => {
              copy(false);
              load("bind", "", { link: link.trim() });
            }}
          >
            {info.command ? "Get a fresh code" : "Get connection code"}
          </button>
          {info.command && (
            <div className="libAction">
              <small>Step 2 · Confirm in the same group</small>
              <p>
                Send the command below as a named group admin within 10 minutes.
                This starts an import of all readable MP4s in the group.
                Students cannot see this draft.
              </p>
              <code>{info.command}</code>
              <button
                className="quiet"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(info.command);
                    copy(true);
                  } catch {
                    copy(false);
                  }
                }}
              >
                {copied ? "Copied" : "Copy command"}
              </button>
              <p role="status">Waiting for Telegram confirmation…</p>
            </div>
          )}
          <Note error>{info.notice}</Note>
        </article>
      )}
      {info?.linked && (
        <>
          {admin && (
            <article className="box libAction">
              <div className="spread">
                <small>
                  {info.live
                    ? "Visible to enrolled students"
                    : "Draft · Staff only"}
                </small>
                <strong>{count} MP4s</strong>
              </div>
              <p role="status">
                {info.ready ? "Scan complete" : "Reviewing posts"} ·{" "}
                {info.cursor} / {info.last} message IDs · {info.missing}{" "}
                unavailable or empty · {info.skipped} other files
              </p>
              {!info.ready && <progress value={info.cursor} max={info.last} />}
              <Note error>{info.problem}</Note>
              {owner && (
                <>
                  <p>
                    Check your topic names and count. After sharing, new
                    readable MP4s from this group will also appear
                    automatically.
                  </p>
                  <div className="row">
                    {info.live ? (
                      <button
                        disabled={busy}
                        className="quiet"
                        onClick={() => load("hide")}
                      >
                        Hide library
                      </button>
                    ) : (
                      <button
                        className="primary"
                        disabled={
                          busy || !info.ready || !count || !!info.problem
                        }
                        onClick={() => {
                          if (
                            confirm(
                              "Share every listed MP4 and future group MP4s with enrolled students?",
                            )
                          )
                            load("show");
                        }}
                      >
                        Share with enrolled students
                      </button>
                    )}
                    {!info.syncing && (info.problem || !info.live) && (
                      <button
                        className="quiet"
                        disabled={busy}
                        onClick={() => load("retry")}
                      >
                        {info.problem ? "Resume import" : "Rescan group"}
                      </button>
                    )}
                    {!info.live && (
                      <button
                        className="link"
                        disabled={busy}
                        onClick={() => {
                          if (
                            confirm(
                              "Disconnect and clear this course index? Original Telegram videos stay in the group.",
                            )
                          ) {
                            setTopic("");
                            setLink("");
                            load("unlink");
                          }
                        }}
                      >
                        Disconnect
                      </button>
                    )}
                  </div>
                  <p className="fine">
                    Missed a post while offline? Send /sync@{info.bot} in the
                    linked group, then refresh.
                  </p>
                </>
              )}
            </article>
          )}
          {count > 0 && (
            <>
              <div className="spread amFilters">
                <strong>
                  {count} lectures
                  {info.forum ? " · " + topics.length + " topics" : ""}
                </strong>
                <input
                  value={q}
                  type="search"
                  aria-label="Search selected topic"
                  placeholder={
                    info.forum ? "Search this topic" : "Search lectures"
                  }
                  onChange={(e) => {
                    query(e.target.value);
                    more(40);
                  }}
                />
              </div>
              <div className={"amContents" + (info.forum ? "" : " flat")}>
                {info.forum && (
                  <aside className="box">
                    <small>Subjects</small>
                    <div className="amChapters">
                      {topics.map((t) => (
                        <button
                          className="amChapter"
                          key={t.id}
                          aria-pressed={selected?.id === t.id}
                          onClick={() => {
                            setTopic(t.id);
                            more(40);
                            query("");
                          }}
                        >
                          {t.name}
                          <span>{t.videos.length}</span>
                        </button>
                      ))}
                    </div>
                  </aside>
                )}
                <article className="box">
                  <div className="spread">
                    <h3>{selected.name}</h3>
                    {owner && info.forum && (
                      <button
                        className="link"
                        disabled={busy}
                        onClick={() => {
                          const name = prompt(
                            "Display name in AIMERS",
                            selected.name,
                          )?.trim();
                          if (name) load("rename", selected.id, { name });
                        }}
                      >
                        Rename topic
                      </button>
                    )}
                  </div>
                  {matches.slice(0, limit).map((v) => (
                    <div className="amItem" key={v.id}>
                      <div>
                        <h4>{v.title}</h4>
                        <p className="fine">
                          {(v.size / 1048576).toFixed(1)} MB
                        </p>
                      </div>
                      <button
                        className="primary"
                        aria-label={"Play " + v.title}
                        onClick={() => open(v.id)}
                      >
                        Play
                      </button>
                    </div>
                  ))}
                  {!matches.length && <p>No matching lectures here.</p>}
                  {matches.length > limit && (
                    <button
                      className="quiet"
                      onClick={() => more((n) => n + 40)}
                    >
                      Show more · {matches.length - limit} left
                    </button>
                  )}
                </article>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}

function Classroom({ db, user, course, back, admin = false, start7 }) {
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOK] = useState("");
  const [section, setSection] = useState("Lessons");
  const [chapter, setChapter] = useState("");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [media, setMedia] = useState(null);
  const seq = useRef(0);
  const top = () => window.scrollTo(0, 0);
  async function refresh(target) {
    const n = ++seq.current;
    setErr("");
    setOK("");
    setData(null);
    try {
      const result = await loadCourse(db, course, user, admin);
      if (n !== seq.current) return;
      setData(result);
      setChapter(
        result.chapters.some((c) => c.id === target)
          ? target
          : result.chapters[0]?.id || "",
      );
    } catch (e) {
      if (n === seq.current) setErr(materialError(e));
    }
  }
  useEffect(() => {
    top();
    refresh();
    return () => {
      seq.current++;
    };
  }, [db, user.id, course.id, admin]);
  useEffect(() => {
    if (admin) return;
    let live = true;
    async function checkAccess() {
      if (!live || document.hidden) return;
      try {
        const { data: c, error: e } = await db
          .from("courses")
          .select("id")
          .eq("id", course.id)
          .eq("is_published", true)
          .maybeSingle();
        if (live && !e && !c) {
          setMedia(null);
          back();
        }
      } catch {
        /* New file requests still require storage authorisation. */
      }
    }
    const timer = setInterval(checkAccess, 20000);
    document.addEventListener("visibilitychange", checkAccess);
    return () => {
      live = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", checkAccess);
    };
  }, [db, course.id, admin]);
  const [libraryOpen, setLibraryOpen] = useState(!!start7);
  if (libraryOpen)
    return (
      <Library7
        {...{ db, course, admin, start7 }}
        exit={() => {
          setLibraryOpen(false);
          top();
        }}
      />
    );
  function edit(kind, item = null) {
    setEditing({ kind, item });
    setOK("");
    setErr("");
    setQuery("");
    top();
  }
  async function saved(kind, id, parent, message) {
    setEditing(null);
    setSection(kind === "note" ? "Notes" : "Lessons");
    await refresh(
      kind === "chapter" ? id : kind === "lecture" ? parent : chapter,
    );
    setOK(message);
    top();
  }
  function read(kind, row) {
    setOK("");
    setErr("");
    setMedia({ kind, row });
    top();
  }
  async function mark(id) {
    if (busy || admin) return;
    setErr("");
    setBusy(true);
    const completed = !data.done[id];
    try {
      const q = Object.prototype.hasOwnProperty.call(data.done, id)
        ? db
            .from("progress")
            .update({ completed, updated_at: new Date().toISOString() })
            .eq("student_id", user.id)
            .eq("lecture_id", id)
        : db
            .from("progress")
            .insert({ student_id: user.id, lecture_id: id, completed });
      const { error: e, data: record } = await q.select("lecture_id").single();
      if (e || !record) throw e;
      setData((d) => d && { ...d, done: { ...d.done, [id]: completed } });
    } catch (e) {
      setErr(materialError(e));
    } finally {
      setBusy(false);
    }
  }
  async function visibility6(row) {
    const hidden = row.video_reference.startsWith("hide6:");
    if (
      busy ||
      !window.confirm(
        hidden
          ? "Show this lecture to enrolled students?"
          : "Hide this lecture in AIMERS? Existing AnonMP4 links will still work.",
      )
    )
      return;
    setBusy(true);
    setErr("");
    try {
      await portal(db, hidden ? "show6" : "hide6", {
        course: course.id,
        lecture: row.id,
      });
      await refresh(chapter);
    } catch (e) {
      setErr(explain(e));
    } finally {
      setBusy(false);
    }
  }
  if (media) {
    const { kind, row } = media;
    const close = () => {
      setMedia(null);
      top();
    };
    let view;
    if (kind === "lecture") {
      const playable = data.lectures.filter(
        (l) =>
          l.chapter_id === row.chapter_id &&
          (hosted6(l.video_reference) ||
            remote(l.video_reference) ||
            localPath(course, "lecture", l.video_reference)),
      );
      const index = playable.findIndex((l) => l.id === row.id);
      const next = playable[index + 1];
      const parent = data.chapters.find((c) => c.id === row.chapter_id);
      view = {
        course: course.title,
        title: row.title,
        chapter: parent?.aimers_flat ? "Lecture" : parent?.title,
        close,
        position: index + 1,
        total: playable.length,
        next: next && { title: next.title, go: () => read("lecture", next) },
      };
      if (hosted6(row.video_reference))
        return (
          <LecturePlayer key={row.id} {...{ db, course, row, admin, view }} />
        );
    }
    const Surface = remote(row[kinds[kind].field]) ? ManagedFile : Viewer;
    return <Surface key={row.id} {...{ db, course, media, close, view }} />;
  }
  const chapterRow = data?.chapters.find((c) => c.id === chapter);
  const filter = query.trim().toLowerCase();
  const lessons =
    data?.lectures.filter(
      (l) => l.chapter_id === chapter && l.title.toLowerCase().includes(filter),
    ) || [];
  const notes =
    data?.notes.filter(
      (n) =>
        (!n.aimers_chapter_id || n.aimers_chapter_id === chapter) &&
        n.title.toLowerCase().includes(filter),
    ) || [];
  const count = data?.lectures.filter((l) => data.done[l.id]).length || 0;
  const lessonTab = section === "Lessons";
  function switchSection(to) {
    setSection(to);
    setQuery("");
    setOK("");
  }
  return (
    <section className="amCourse">
      <div className="spread">
        <button
          className="link"
          disabled={busy}
          onClick={() => {
            if (editing) setEditing(null);
            else back();
          }}
        >
          {editing
            ? "← Course content"
            : admin
              ? "← Admin dashboard"
              : "← My courses"}
        </button>
        {!editing && (
          <button
            className="quiet"
            disabled={busy}
            onClick={() => refresh(chapter)}
          >
            Refresh course
          </button>
        )}
      </div>
      <div className="amTop">
        <small>
          {admin ? "Manage content" : "My classroom"} ·{" "}
          {course.is_published ? "Published" : "Draft"}
        </small>
        <h1>{course.title}</h1>
        {course.description && <p>{course.description}</p>}
      </div>
      {!editing && (
        <div className="spread libEntry">
          <div>
            <small>Course videos</small>
            <h3>Video library</h3>
          </div>
          <button
            className="primary"
            onClick={() => {
              setLibraryOpen(true);
              top();
            }}
          >
            Open video library
          </button>
        </div>
      )}
      {data && !editing && admin && (
        <div className="row amTools">
          <button
            className="primary"
            disabled={busy}
            onClick={() => edit("chapter")}
          >
            Add chapter
          </button>
          <button
            className="quiet"
            disabled={busy || !data.chapters.length}
            onClick={() => edit("lecture")}
          >
            Add lecture
          </button>
          <button
            className="quiet"
            disabled={busy}
            onClick={() => edit("note")}
          >
            Upload PDF
          </button>
        </div>
      )}
      <Note>{ok}</Note>
      <Note error>{err}</Note>
      {!data && !err && <p role="status">Loading course…</p>}
      {data && editing && admin && (
        <MaterialForm
          key={editing.item?.id || editing.kind}
          {...{ db, course, data, busy, setBusy, saved, ...editing }}
          chapterId={chapter}
          close={() => setEditing(null)}
        />
      )}
      {data && !editing && (
        <>
          {!admin && (
            <div className="amProgress">
              <span>
                {count} / {data.lectures.length} complete
              </span>
              <progress
                value={count}
                max={data.lectures.length || 1}
                aria-label="Lectures completed"
              />
            </div>
          )}
          <div className="spread amFilters">
            <div className="row">
              {["Lessons", "Notes"].map((t) => (
                <button
                  key={t}
                  className="quiet"
                  aria-pressed={section === t}
                  onClick={() => switchSection(t)}
                >
                  {t} · {t === "Lessons" ? lessons.length : notes.length}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              aria-label="Search course content"
              placeholder={lessonTab ? "Search this topic" : "Search notes"}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {lessonTab && !data.chapters.length && (
            <div className="box">
              <h3>No chapters yet</h3>
              <p>
                {admin
                  ? "Choose Add chapter first. You can also upload course notes now."
                  : "Your teacher hasn’t added chapters yet. Check Notes for PDFs."}
              </p>
            </div>
          )}
          {lessonTab && !!data.chapters.length && (
            <div
              className={
                "amContents" +
                (data.chapters.length === 1 && chapterRow?.aimers_flat
                  ? " flat"
                  : "")
              }
            >
              <aside className="box">
                <small>Topics · {data.chapters.length}</small>
                <div className="amChapters">
                  {data.chapters.map((c, i) => (
                    <button
                      key={c.id}
                      className="amChapter"
                      aria-pressed={c.id === chapter}
                      onClick={() => {
                        setChapter(c.id);
                        setQuery("");
                        setOK("");
                      }}
                    >
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {c.title}
                    </button>
                  ))}
                </div>
              </aside>
              <article className="box">
                <div className="spread">
                  <h3>{filter ? "Search results" : chapterRow?.title}</h3>
                  {admin && !filter && chapterRow && (
                    <button
                      className="link"
                      onClick={() => edit("chapter", chapterRow)}
                    >
                      Edit chapter
                    </button>
                  )}
                </div>
                {!lessons.length && (
                  <p>
                    {filter
                      ? "No matching lectures."
                      : admin
                        ? "Select Add lecture to start this chapter."
                        : "No lectures in this chapter yet."}
                  </p>
                )}
                {lessons.map((l, i) => (
                  <div className="amItem" key={l.id}>
                    <div>
                      {filter && (
                        <p className="fine">
                          {
                            data.chapters.find((c) => c.id === l.chapter_id)
                              ?.title
                          }
                        </p>
                      )}
                      {admin ? (
                        <h4>
                          {i + 1}. {l.title}
                        </h4>
                      ) : (
                        <label className="lesson">
                          <input
                            type="checkbox"
                            checked={!!data.done[l.id]}
                            disabled={busy}
                            onChange={() => mark(l.id)}
                          />
                          {l.title}
                        </label>
                      )}
                      {!(
                        hosted6(l.video_reference) ||
                        remote(l.video_reference) ||
                        localPath(course, "lecture", l.video_reference)
                      ) && (
                        <p className="fine">
                          {l.video_reference?.startsWith("pending5:")
                            ? "Telegram indexed · copy pending"
                            : "Video not attached"}
                        </p>
                      )}
                    </div>
                    <div className="row">
                      {admin && hosted6(l.video_reference) && (
                        <button
                          className="link"
                          disabled={busy}
                          onClick={() => visibility6(l)}
                        >
                          {l.video_reference.startsWith("hide6:")
                            ? "Show lecture"
                            : "Hide lecture"}
                        </button>
                      )}
                      {(hosted6(l.video_reference) ||
                        remote(l.video_reference) ||
                        localPath(course, "lecture", l.video_reference)) && (
                        <button
                          className="quiet"
                          onClick={() => read("lecture", l)}
                        >
                          Play
                        </button>
                      )}
                      {admin && (
                        <button
                          className="link"
                          aria-label={"Edit lecture " + l.title}
                          onClick={() => edit("lecture", l)}
                        >
                          Edit
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </article>
            </div>
          )}
          {!lessonTab && (
            <article className="box">
              {data.chapters.length > 1 && (
                <label>
                  Topic
                  <select
                    value={chapter}
                    onChange={(e) => {
                      setChapter(e.target.value);
                      setQuery("");
                    }}
                  >
                    {data.chapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <small>
                {chapterRow && !chapterRow.aimers_flat
                  ? chapterRow.title + " · "
                  : ""}
                Notes
              </small>
              {!notes.length && (
                <p>
                  {filter
                    ? "No matching notes."
                    : admin
                      ? "Choose Upload PDF to share your first note."
                      : "No PDFs in this topic yet."}
                </p>
              )}
              {notes.map((n) => (
                <div key={n.id} className="amItem">
                  <div>
                    <h4>{n.title}</h4>
                    {!(
                      remote(n.file_reference) ||
                      localPath(course, "note", n.file_reference)
                    ) && (
                      <p className="fine">
                        {n.file_reference?.startsWith("pending5:")
                          ? "Telegram indexed · copy pending"
                          : "PDF not attached"}
                      </p>
                    )}
                  </div>
                  <div className="row">
                    {(remote(n.file_reference) ||
                      localPath(course, "note", n.file_reference)) && (
                      <button className="quiet" onClick={() => read("note", n)}>
                        Open PDF
                      </button>
                    )}
                    {admin && (
                      <button
                        className="link"
                        aria-label={"Edit note " + n.title}
                        onClick={() => edit("note", n)}
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </article>
          )}
        </>
      )}
    </section>
  );
}

const fmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
const stamp = (t) => (t ? fmt.format(new Date(t)) + " IST" : "Lifetime");
const istField = (t) => new Date(t + 19800000).toISOString().slice(0, 16);
const active = (e, now) =>
  !!e?.enabled && (!e.expires || Date.parse(e.expires) > now);
const stateOf = (e, now) =>
  !e.enabled
    ? "Revoked"
    : !active(e, now)
      ? "Expired"
      : e.expires
        ? "Active"
        : "Lifetime";
const norm = (v) =>
  String(v ?? "")
    .toLowerCase()
    .trim();
const labels = {
  approve: "Approved",
  reject: "Rejected",
  grant: "Access saved",
  revoke: "Access revoked",
  promote: "Admin added",
  demote: "Admin removed",
  pause: "Account paused",
  resume: "Account restored",
  save: "Course saved",
  publish: "Published",
  unpublish: "Unpublished",
  sync: "Import queued",
  pair: "Importer paired",
  unpair: "Importer disconnected",
  request: "Request sent",
  cancel: "Request cancelled",
  "import finish": "Import finished",
  "import error": "Import interrupted",
};
async function portal(db, op, args = {}) {
  const { data, error } = await db.rpc("aimers_portal5", { op, args });
  if (error) throw error;
  return data;
}
function explain(e) {
  const msg = String(e?.message || "");
  return msg.startsWith("AIMERS: ")
    ? msg.slice(8)
    : e?.code === "PGRST202"
      ? "Install the combined AIMERS 6 SQL update first."
      : e?.code === "23505"
        ? "This entry already exists. Refresh and try again."
        : problem(e);
}
function exportCSV(lines) {
  const cell = (x) => {
    let v = String(x ?? "");
    if (/^\s*[=+@-]|^[\t\r\n]/.test(v)) v = "'" + v;
    return '"' + v.replaceAll('"', '""') + '"';
  };
  const url = URL.createObjectURL(
    new Blob(
      ["\ufeff" + lines.map((row) => row.map(cell).join(",")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "AIMERS-access.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function Badge({ children, tone = "" }) {
  return <span className={"vbadge " + tone}>{children}</span>;
}
function Empty({ children }) {
  return (
    <div className="vempty">
      <Inbox size={25} />
      <p>{children}</p>
    </div>
  );
}
function UserLabel({ person, mail }) {
  const email = mail || person?.email || "Unknown";
  return (
    <div className="vperson">
      <span aria-hidden="true">
        {(person?.full_name?.trim() || email).slice(0, 1).toUpperCase()}
      </span>
      <div>
        <b>{person?.full_name || "Student"}</b>
        <div className="vsub">{email}</div>
      </div>
    </div>
  );
}
function Dialog({ title, children, close, busy }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      className="vdialog"
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) close();
      }}
    >
      <div className="spread">
        <h2>{title}</h2>
        <button
          className="quiet"
          disabled={busy}
          aria-label="Close"
          onClick={close}
        >
          <X size={17} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function CourseForm({ c, owner, busy, run }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        run("save", {
          course: c?.id,
          title: f.get("title"),
          description: f.get("description"),
          post7: f.get("telegram")?.trim() || "",
        });
      }}
    >
      <label>
        Course title
        <input
          name="title"
          maxLength={160}
          defaultValue={c?.title}
          placeholder="e.g. Nursing foundations"
          required
        />
      </label>
      <label>
        Description
        <textarea
          aria-label="Description"
          rows={4}
          name="description"
          maxLength={4000}
          defaultValue={c?.description || ""}
          placeholder="What will students learn?"
        />
      </label>
      {owner && !c && (
        <>
          <label>
            Old Telegram MP4 post link (optional)
            <input
              type="url"
              name="telegram"
              autoCapitalize="none"
              autoComplete="off"
              placeholder="https://t.me/c/…/…"
            />
          </label>
          <p className="vsub">
            Copy a post from your dedicated lecture group. After saving, confirm
            once in Telegram to start indexing.
          </p>
        </>
      )}
      {c?.is_published && (
        <p className="vsub">
          This course stays published. Students see edits immediately.
        </p>
      )}
      <button className="primary wide" disabled={busy}>
        {c ? "Save changes" : "Create draft"}
      </button>
    </form>
  );
}
function AccessForm({
  model,
  students,
  courses,
  busy,
  run,
  now,
  people,
  access,
}) {
  const { request: r, entry: e, person: p } = model;
  const [who, setWho] = useState(r?.student || e?.student || p?.id || ""),
    [cid, setCourse] = useState(r?.course || e?.course || "");
  const [mode, set] = useState(e && !e.expires ? "lifetime" : "until");
  const [until, change] = useState(
    istField(
      e?.expires && Date.parse(e.expires) > now
        ? Date.parse(e.expires)
        : now + 30 * 86400000,
    ),
  );
  const old = access.find((x) => x.student === who && x.course === cid);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const args = { period: mode, student: who, course: cid };
        if (mode === "until") args.expires = until + ":00+05:30";
        if (r) args.id = r.id;
        run(r ? "approve" : "grant", args);
      }}
    >
      {who ? (
        <div style={{ marginTop: 18 }}>
          <UserLabel person={people[who]} mail={r?.email} />
        </div>
      ) : null}
      {!r && !e && !p && (
        <label>
          Student
          <select value={who} onChange={(e) => setWho(e.target.value)} required>
            <option value="">Choose account</option>
            {students
              .filter((p) => p.is_active && p.verified)
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.email}
                </option>
              ))}
          </select>
        </label>
      )}
      {r || e ? (
        <p>
          <strong>{courses.find((c) => c.id === cid)?.title}</strong>
        </p>
      ) : (
        <label>
          Course
          <select
            value={cid}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Choose course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
      )}
      {old && (
        <p className="vsub">
          Existing access · {stateOf(old, now)}{" "}
          {old.expires && stamp(old.expires)}
        </p>
      )}
      <label>
        Access period
        <select
          aria-label="Access period"
          value={mode}
          onChange={(e) => set(e.target.value)}
        >
          <option value="until">Custom expiry</option>
          <option value="lifetime">Lifetime</option>
        </select>
      </label>
      {mode === "until" ? (
        <>
          <label>
            Access ends at (India time)
            <input
              type="datetime-local"
              value={until}
              onChange={(e) => change(e.target.value)}
              min={istField(now + 60000)}
              required
            />
          </label>
          <div className="row shortcuts">
            {[30, 90, 180, 365].map((d) => (
              <button
                key={d}
                className="quiet"
                type="button"
                onClick={() => change(istField(now + d * 86400000))}
              >
                {d} days
              </button>
            ))}
          </div>
        </>
      ) : (
        <p>Access stays active until revoked.</p>
      )}
      <button className="primary wide" disabled={busy}>
        {r ? "Approve enrollment" : "Save access"}
      </button>
    </form>
  );
}
function Dashboard({ db, user, profile, signOut, go, browse = false }) {
  const [d, put] = useState(null),
    [loading, loadingSet] = useState(true),
    [failure, fail] = useState(""),
    [success, say] = useState("");
  const [tab, select] = useState(
    profile.role === "admin"
      ? browse
        ? "Courses"
        : "Requests"
      : browse
        ? "Browse"
        : "My courses",
  );
  const [query, search] = useState(""),
    [filter, filterBy] = useState("All"),
    [limit, show] = useState(25);
  const [start7, setStart7] = useState(null);
  const [modal, dialog] = useState(null),
    [courseId, open] = useState(null),
    [busy, wait] = useState(false);
  const [time, tick] = useState(Date.now()),
    [secret, showKey] = useState("");
  const seq = useRef(0),
    lock = useRef(false);
  const admin = profile.role === "admin";
  const now = time + (d?.delta || 0);
  function switchTo(t) {
    select(t);
    search("");
    filterBy("All");
    show(25);
    say("");
    fail("");
    showKey("");
  }
  async function reload(quiet = false) {
    const n = ++seq.current;
    if (!quiet) loadingSet(true);
    try {
      const data = await portal(db, "dashboard");
      if (n !== seq.current) return;
      if (data.admin !== admin) {
        location.reload();
        return;
      }
      put({ ...data, delta: Date.parse(data.now) - Date.now() });
      tick(Date.now());
      if (!quiet) fail("");
    } catch (e) {
      if (n === seq.current) {
        fail(explain(e));
        if (String(e.message).startsWith("AIMERS:")) put(null);
      }
    } finally {
      if (n === seq.current) loadingSet(false);
    }
  }
  useEffect(() => {
    reload();
    const focus = () => {
      if (!document.hidden && !lock.current) reload(true);
    };
    const timer = setInterval(focus, 45000);
    window.addEventListener("focus", focus);
    document.addEventListener("visibilitychange", focus);
    return () => {
      seq.current++;
      clearInterval(timer);
      window.removeEventListener("focus", focus);
      document.removeEventListener("visibilitychange", focus);
    };
  }, [db, user.id, admin]);
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 1000 * 10);
    return () => clearInterval(id);
  }, []);
  function choose(x) {
    dialog(x);
    fail("");
    say("");
  }
  async function run(op, args = {}, confirmText = "") {
    if (lock.current || (confirmText && !window.confirm(confirmText))) return;
    lock.current = true;
    wait(true);
    fail("");
    say("");
    try {
      const { post7, ...toDb } = args;
      const result = await portal(db, op, toDb);
      dialog(null);
      if (op === "save") switchTo("Courses");
      if (op === "promote") switchTo("Admins");
      if (op === "pair" || op === "unpair") showKey(result?.token || "");
      say(labels[op] || "Saved");
      await reload(true);
      if (op === "save" && result?.course && post7) {
        setStart7({ id: result.course, post: post7 });
        open(result.course);
      }
    } catch (e) {
      fail(explain(e));
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  if (!d)
    return (
      <div className="box">
        <h2>{loading ? "Opening your dashboard…" : "Dashboard unavailable"}</h2>
        <Note error>{failure}</Note>
        <div className="row">
          <button className="quiet" onClick={() => reload()}>
            Retry
          </button>
          <button className="link" onClick={signOut}>
            Sign out
          </button>
        </div>
      </div>
    );
  const { courses, access, requests, owner } = d;
  const people = Object.fromEntries(d.people.map((p) => [p.id, p])),
    titles = Object.fromEntries(courses.map((c) => [c.id, c.title]));
  const students = d.people.filter((p) => p.role === "student"),
    admins = d.people.filter((p) => p.role === "admin");
  const pending = requests.filter((r) => r.state === "pending"),
    assigned = access.filter((e) => active(e, now));
  const current = courses.find((c) => c.id === courseId);
  const enrolled = (id) =>
    assigned.find((e) => e.course === id && e.student === user.id);
  if (current && (admin || enrolled(courseId)))
    return (
      <Classroom
        key={current.id}
        start7={start7?.id === current.id ? start7.post : undefined}
        db={db}
        user={user}
        course={current}
        admin={admin}
        back={() => {
          setStart7(null);
          open(null);
          reload(true);
          window.scrollTo(0, 0);
        }}
      />
    );
  const match = (...vals) =>
    !norm(query) || vals.some((v) => norm(v).includes(norm(query)));
  const fits = (v) => filter === "All" || filter === v;
  const selectedAccess = access.filter(
    (e) =>
      match(
        people[e.student]?.email,
        people[e.student]?.full_name,
        titles[e.course],
      ) &&
      (filter === "Expiring soon"
        ? active(e, now) &&
          e.expires &&
          Date.parse(e.expires) < now + 7 * 86400000
        : fits(stateOf(e, now))),
  );
  const reqs = requests.filter(
    (r) =>
      match(r.email, people[r.student]?.full_name, titles[r.course]) &&
      (filter === "All" ? r.state === "pending" : r.state === filter),
  );
  const grid = admin
    ? courses.filter(
        (c) =>
          match(c.title, c.description) &&
          fits(c.is_published ? "Published" : "Draft"),
      )
    : courses.filter(
        (c) =>
          match(c.title, c.description) && (tab === "Browse" || enrolled(c.id)),
      );
  const peopleList = (tab === "Admins" ? admins : students).filter(
    (p) =>
      match(p.email, p.full_name, p.id) &&
      fits(p.is_active ? "Active" : "Paused"),
  );
  const menus = admin
    ? [
        ["Requests", Inbox],
        ["Courses", BookOpen],
        ["Students", GraduationCap],
        ["Access", KeyRound],
        ["Admins", ShieldCheck],
        ["Activity", History],
        ...(owner ? [["Telegram", Send]] : []),
      ]
    : [
        ["My courses", BookOpen],
        ["Browse", LayoutGrid],
      ];
  const options = {
    Requests: ["approved", "rejected", "cancelled"],
    Courses: ["Published", "Draft"],
    Students: ["Active", "Paused"],
    Access: ["Active", "Lifetime", "Expired", "Expiring soon", "Revoked"],
  }[tab];
  const count =
    {
      Requests: reqs.length,
      Access: selectedAccess.length,
      Students: peopleList.length,
      Admins: peopleList.length,
      Courses: grid.length,
      "My courses": grid.length,
      Browse: grid.length,
    }[tab] || 0;
  const courseBlock = (c) => {
    const entry = access.find(
      (e) => e.course === c.id && e.student === user.id,
    );
    const request = requests.find(
      (r) => r.course === c.id && r.student === user.id,
    );
    const ok = enrolled(c.id);
    return (
      <article className="box vcourse" key={c.id}>
        <div className="spread">
          <span className="tilemark">
            <BookOpen size={20} />
          </span>
          <Badge
            tone={admin ? (c.is_published ? "good" : "") : ok ? "good" : "wait"}
          >
            {admin
              ? c.is_published
                ? "Published"
                : "Draft"
              : ok
                ? "Enrolled"
                : request?.state === "pending"
                  ? "Pending"
                  : entry
                    ? stateOf(entry, now)
                    : request?.state === "rejected"
                      ? "Declined"
                      : "Available"}
          </Badge>
        </div>
        <h3>{c.title}</h3>
        <p className="desc">{c.description || "No description yet."}</p>
        {admin ? (
          <>
            <p className="vsub">
              {assigned.filter((e) => e.course === c.id).length} active
              enrollments
            </p>
            {c.source && (
              <div className="vsub">
                <b>Previous upload queue · {c.source.state}</b>
                <br />
                {c.source.ready} of {c.source.files} files ready ·{" "}
                {c.source.skipped} skipped
                <br />
                {c.source.info}
                {owner && (
                  <div style={{ overflowWrap: "anywhere", userSelect: "text" }}>
                    Course ID · {c.id}
                  </div>
                )}
              </div>
            )}
            <div className="row vbtns">
              <button className="primary" onClick={() => open(c.id)}>
                Manage content
              </button>
              <button
                className="quiet"
                onClick={() => choose({ kind: "edit", c })}
              >
                Edit details
              </button>
              <button
                className="link"
                disabled={busy}
                onClick={() =>
                  run(
                    c.is_published ? "unpublish" : "publish",
                    { course: c.id },
                    (c.is_published ? "Hide " : "Publish ") + c.title + "?",
                  )
                }
              >
                {c.is_published ? "Unpublish" : "Publish"}
              </button>
              {owner && c.source && (
                <button
                  className="link"
                  disabled={busy}
                  onClick={() => run("sync", { course: c.id })}
                >
                  Sync legacy uploads
                </button>
              )}
            </div>
          </>
        ) : ok ? (
          <>
            <p className="vsub">
              {ok.expires ? "Ends " + stamp(ok.expires) : "Lifetime access"}
            </p>
            <button className="primary" onClick={() => open(c.id)}>
              Open course →
            </button>
          </>
        ) : request?.state === "pending" ? (
          <>
            <p className="vsub">Waiting for academy approval.</p>
            <button
              className="quiet"
              disabled={busy}
              onClick={() =>
                run(
                  "cancel",
                  { id: request.id },
                  "Cancel this enrollment request?",
                )
              }
            >
              Cancel request
            </button>
          </>
        ) : (
          <button
            className="primary"
            disabled={busy}
            onClick={() => run("request", { course: c.id })}
          >
            {entry ? "Request access again" : "Enroll in course"}
          </button>
        )}
      </article>
    );
  };
  const role = (op, p) =>
    run(
      op,
      { student: p.id, email: p.email },
      {
        promote: "Give full course and student management access to ",
        demote: "Remove administrator access for ",
        pause: "Pause access for ",
        resume: "Restore access for ",
      }[op] +
        p.email +
        "?",
    );
  return (
    <section className="v5">
      <div className="spread vtop">
        <div>
          <small>
            <span className="mark" />{" "}
            {owner ? "Owner" : admin ? "Administrator" : "Student"} ·{" "}
            {user.email}
          </small>
          <h1>{admin ? "Admin panel" : "Course library"}</h1>
        </div>
        <div className="row">
          <button
            className="quiet"
            title="Refresh"
            aria-label="Refresh dashboard"
            disabled={loading || busy}
            onClick={() => reload()}
          >
            <RefreshCw size={17} />
          </button>
          <button className="quiet" onClick={signOut}>
            Sign out
          </button>
          {admin && (
            <button className="primary" onClick={() => choose({ kind: "new" })}>
              <Plus size={18} />
              New course
            </button>
          )}
        </div>
      </div>
      {admin && (
        <div className="vmetrics">
          {[
            ["Pending requests", pending.length, Inbox, "Requests"],
            [
              "Published courses",
              courses.filter((c) => c.is_published).length,
              BookOpen,
              "Courses",
            ],
            ["Students", students.length, GraduationCap, "Students"],
            ["Active enrollments", assigned.length, KeyRound, "Access"],
          ].map(([name, n, Icon, view]) => (
            <button key={name} onClick={() => switchTo(view)}>
              <span>
                {name}
                <Icon size={18} />
              </span>
              <strong>{n}</strong>
            </button>
          ))}
        </div>
      )}
      <div className="vtabs">
        {menus.map(([name, Icon]) => (
          <button
            key={name}
            aria-pressed={tab === name}
            onClick={() => switchTo(name)}
          >
            <Icon size={16} />
            {name}
            {name === "Requests" && pending.length > 0 && (
              <span>{pending.length}</span>
            )}
          </button>
        ))}
      </div>
      <Note>{success}</Note>
      {!modal && <Note error>{failure}</Note>}
      <div className="spread vbar">
        <h2>
          {tab === "Requests"
            ? "Enrollment requests"
            : tab === "Access"
              ? "Course access"
              : tab === "Admins"
                ? "Administrators"
                : tab}
        </h2>
        <div className="row">
          {tab !== "Telegram" && tab !== "Activity" && (
            <div className="vsearch">
              <Search size={17} />
              <input
                type="search"
                aria-label="Search"
                placeholder={
                  tab === "Courses" || !admin
                    ? "Search courses"
                    : "Search name or email"
                }
                value={query}
                onChange={(e) => {
                  search(e.target.value);
                  show(25);
                }}
              />
            </div>
          )}
          {options && (
            <select
              aria-label="Filter"
              value={filter}
              onChange={(e) => {
                filterBy(e.target.value);
                show(25);
              }}
            >
              <option value="All">
                {tab === "Requests" ? "Pending" : "All"}
              </option>
              {options.map((f) => (
                <option key={f} value={f}>
                  {f[0].toUpperCase() + f.slice(1)}
                </option>
              ))}
            </select>
          )}
          {tab === "Access" && (
            <>
              <button
                className="quiet"
                onClick={() =>
                  exportCSV([
                    ["Email", "Course", "Status", "Expiry (UTC)"],
                    ...selectedAccess.map((e) => [
                      people[e.student]?.email,
                      titles[e.course],
                      stateOf(e, now),
                      e.expires || "Lifetime",
                    ]),
                  ])
                }
              >
                <Download size={16} />
                CSV
              </button>
              <button
                className="primary"
                onClick={() => choose({ kind: "grant" })}
              >
                Grant access
              </button>
            </>
          )}
          {tab === "Admins" && owner && (
            <button
              className="primary"
              onClick={() => choose({ kind: "promote" })}
            >
              <UserPlus size={17} />
              Add admin
            </button>
          )}
        </div>
      </div>
      {tab === "Requests" && (
        <div className="vlist">
          {!reqs.length && (
            <Empty>
              {query
                ? "No matching requests."
                : filter === "All"
                  ? "No pending requests. New enrollments will appear here."
                  : "No requests with this status."}
            </Empty>
          )}
          {reqs.slice(0, limit).map((r) => (
            <section key={r.id} className="vline">
              <UserLabel person={people[r.student]} mail={r.email} />
              <div>
                <b>{titles[r.course]}</b>
                <div className="vsub">{stamp(r.requested)}</div>
              </div>
              {r.state === "pending" ? (
                <div className="row">
                  <button
                    className="quiet"
                    disabled={busy}
                    onClick={() =>
                      run(
                        "reject",
                        { id: r.id },
                        "Decline this request from " + r.email + "?",
                      )
                    }
                  >
                    Reject
                  </button>
                  <button
                    className="primary"
                    disabled={busy}
                    onClick={() => choose({ kind: "approve", request: r })}
                  >
                    <Check size={16} />
                    Approve
                  </button>
                </div>
              ) : (
                <Badge>{r.state}</Badge>
              )}
            </section>
          ))}
        </div>
      )}
      {(tab === "Courses" || !admin) &&
        (!grid.length ? (
          <Empty>
            {query
              ? "No matching courses."
              : tab === "My courses"
                ? "Your courses will appear here after approval."
                : "No courses to show."}
            {tab === "My courses" && (
              <button className="link" onClick={() => switchTo("Browse")}>
                Browse courses →
              </button>
            )}
          </Empty>
        ) : (
          <div className="vgrid">{grid.slice(0, limit).map(courseBlock)}</div>
        ))}
      {(tab === "Students" || tab === "Admins") && (
        <div className="vlist">
          {!peopleList.length && <Empty>No matching accounts.</Empty>}
          {peopleList.slice(0, limit).map((p) => (
            <section className="vline" key={p.id}>
              <UserLabel person={p} />
              <div>
                <Badge tone={p.is_active ? "good" : "wait"}>
                  {p.is_active
                    ? p.owner
                      ? "Owner"
                      : p.verified
                        ? "Verified"
                        : "Unverified"
                    : "Paused"}
                </Badge>
                {p.role === "student" && (
                  <div className="vsub">
                    {assigned.filter((e) => e.student === p.id).length}{" "}
                    enrollments
                  </div>
                )}
              </div>
              <div className="row">
                {p.role === "student" && (
                  <button
                    className="quiet"
                    disabled={busy || !p.is_active || !p.verified}
                    onClick={() => choose({ kind: "grant", person: p })}
                  >
                    Give access
                  </button>
                )}
                {owner && !p.owner && (
                  <>
                    {p.role === "admin" && (
                      <button
                        className="quiet"
                        disabled={busy}
                        onClick={() => role("demote", p)}
                      >
                        Remove admin
                      </button>
                    )}
                    <button
                      className="link"
                      disabled={busy}
                      onClick={() => role(p.is_active ? "pause" : "resume", p)}
                    >
                      {p.is_active ? "Pause" : "Restore"}
                    </button>
                  </>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
      {tab === "Access" && (
        <div className="vlist">
          {!selectedAccess.length && <Empty>No matching enrollments.</Empty>}
          {selectedAccess.slice(0, limit).map((e) => (
            <section className="vline" key={e.course + e.student}>
              <UserLabel person={people[e.student]} />
              <div>
                <b>{titles[e.course]}</b>
                <div className="vsub">
                  {stateOf(e, now)} {e.expires && "· " + stamp(e.expires)}
                </div>
              </div>
              <div className="row">
                <button
                  className="quiet"
                  onClick={() => choose({ kind: "grant", entry: e })}
                >
                  {active(e, now) ? "Edit expiry" : "Renew"}
                </button>
                {e.enabled && (
                  <button
                    className="link"
                    disabled={busy}
                    onClick={() =>
                      run(
                        "revoke",
                        { course: e.course, student: e.student },
                        "Revoke access to " + titles[e.course] + "?",
                      )
                    }
                  >
                    Revoke
                  </button>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
      {tab === "Activity" && (
        <div className="vlist">
          {!d.events.length && (
            <Empty>Recent administrative actions appear here.</Empty>
          )}
          {d.events.map((ev) => (
            <section key={ev.id} className="vline">
              <div>
                <b>{labels[ev.action] || ev.action}</b>
                <div className="vsub">
                  {people[ev.actor]?.email || "Telegram importer"}
                </div>
              </div>
              <div>
                {titles[ev.course] || ""}
                <div className="vsub">
                  {people[ev.target]?.email || ev.details}
                </div>
              </div>
              <div className="vsub">{stamp(ev.happened)}</div>
            </section>
          ))}
        </div>
      )}
      {tab === "Telegram" && owner && (
        <article className="box">
          <small>Direct streaming</small>
          <h3>Connect a lecture group</h3>
          <p>
            Open Courses → Manage content → Open video library. Paste an old MP4
            post link and send the confirmation command in that supergroup.
            Check the draft before sharing it with enrolled students.
          </p>
          <button className="primary" onClick={() => switchTo("Courses")}>
            Go to courses
          </button>
          {d.paired && (
            <p className="vsub">
              An older upload importer is still paired.{" "}
              <button
                className="link"
                disabled={busy}
                onClick={() =>
                  run("unpair", {}, "Disconnect the legacy upload importer?")
                }
              >
                Disconnect old importer
              </button>
            </p>
          )}
        </article>
      )}
      {count > limit && (
        <button className="quiet wide" onClick={() => show((n) => n + 25)}>
          Show more · {count - limit} remaining
        </button>
      )}
      {modal && (
        <Dialog
          busy={busy}
          close={() => choose(null)}
          title={
            {
              approve: "Approve enrollment",
              grant: "Course access",
              edit: "Edit course",
              new: "New course",
              promote: "Add admin",
            }[modal.kind]
          }
        >
          {["edit", "new"].includes(modal.kind) && (
            <CourseForm {...{ c: modal.c, owner, busy, run }} />
          )}
          {["approve", "grant"].includes(modal.kind) && (
            <AccessForm
              {...{
                model: modal,
                students,
                courses,
                busy,
                run,
                now,
                people,
                access,
              }}
            />
          )}
          {modal.kind === "promote" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = new FormData(e.currentTarget).get("email");
                const p = students.find(
                  (x) =>
                    norm(x.email) === norm(email) && x.verified && x.is_active,
                );
                if (!p)
                  return fail(
                    "Ask them to register, verify their email and sign in first. Check the address and account status.",
                  );
                role("promote", p);
              }}
            >
              <p>
                They can manage courses, view student emails and approve
                requests. Only you can change admin roles.
              </p>
              <label>
                Registered email
                <input
                  name="email"
                  type="email"
                  required
                  autoCapitalize="none"
                  placeholder="teacher@example.com"
                />
              </label>
              <button disabled={busy} className="primary wide">
                Add admin
              </button>
            </form>
          )}
          <Note error>{failure}</Note>
        </Dialog>
      )}
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("aimers-mode") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [page, setPage] = useState("Home");
  const [client, setClient] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState(preview ? "guest" : "loading");
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [retry, setRetry] = useState(0);
  const current = useRef(null);
  const authRevision = useRef(0);
  const signedIn = !!(
    client &&
    user &&
    profile?.is_active &&
    profile.id === user.id &&
    status === "ready"
  );
  const loginArea = useRef(null);
  function go(target) {
    setPage(target);
    window.scrollTo(0, 0);
  }
  function showLogin() {
    go("Home");
    requestAnimationFrame(() => {
      loginArea.current?.scrollIntoView({ block: "center" });
      loginArea.current
        ?.querySelector('input[type="email"]')
        ?.focus({ preventScroll: true });
    });
  }
  useEffect(() => {
    try {
      localStorage.setItem("aimers-mode", theme);
    } catch {}
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  useEffect(() => {
    if (preview) return;
    let alive = true,
      subscription;
    const timeout = setTimeout(() => {
      if (alive && !current.current) {
        setError("Login is taking too long. Check your connection and retry.");
        setStatus("error");
      }
    }, 16000);
    import("./supabase.js")
      .then(({ supabase: db }) => {
        if (!alive) return;
        if (!db?.auth) throw new Error("Missing client");
        setClient(db);
        subscription = db.auth.onAuthStateChange((event, session) => {
          if (!alive) return;
          clearTimeout(timeout);
          authRevision.current++;
          const u = session?.user;
          if (!u) {
            if (event === "SIGNED_OUT" && current.current)
              setWarning("This login has ended. Sign in again to continue.");
            current.current = null;
            setUser(null);
            setProfile(null);
            setError("");
            setStatus("guest");
            if (event === "SIGNED_OUT") setPage("Home");
          } else if (current.current !== u.id) {
            current.current = u.id;
            setUser(u);
            setProfile(null);
            setError("");
            setWarning("");
            setStatus("loading");
            setPage("Home");
          }
        }).data.subscription;
      })
      .catch(() => {
        if (alive) {
          clearTimeout(timeout);
          setStatus("error");
          setError(
            "Check the project URL and publishable key in src/supabase.js. Then reload.",
          );
        }
      });
    return () => {
      alive = false;
      clearTimeout(timeout);
      subscription?.unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (!client || !user) return;
    let live = true,
      busy = false,
      first = true,
      lastProfileCheck = 0;
    let timeout,
      pending = false;
    const active = () => live && current.current === user.id;
    function stop() {
      live = false;
      clearTimeout(timeout);
      setProfile(null);
      setPage("Home");
      window.scrollTo(0, 0);
    }
    function pause(message) {
      if (!active()) return;
      stop();
      setStatus("error");
      setError(message);
    }
    async function endLogin() {
      if (!active()) return;
      stop();
      current.current = null;
      setUser(null);
      setError("");
      setStatus("leaving");
      setWarning(
        "This login has ended. If you signed in on another browser or device, continue there. You can also sign in again here.",
      );
      // Only clear this browser's login. A global sign-out would end the new one.
      try {
        await client.auth.signOut({ scope: "local" });
      } catch {
        /* Access stays closed. */
      } finally {
        if (!current.current) setStatus("guest");
      }
    }
    async function verify(force = false) {
      if (!active() || (document.hidden && !first)) return;
      if (busy) {
        if (force) pending = true;
        return;
      }
      busy = true;
      const revision = authRevision.current;
      const relevant = () => active() && revision === authRevision.current;
      timeout = setTimeout(
        () => pause("Login check timed out. Reconnect and tap Retry."),
        12000,
      );
      try {
        const { data: allowed, error: failure } = await client.rpc(
          "aimers_login_current_v3",
        );
        if (!relevant()) return;
        if (failure) {
          if (failure.code === "PGRST202" || failure.code === "42883")
            return pause(
              "The AIMERS login update is missing. Ask the admin to run the single-login SQL setup, then tap Retry.",
            );
          if (failure.code === "PGRST301" || failure.code === "PGRST303")
            return await endLogin();
          throw failure;
        }
        if (allowed === false) return await endLogin();
        if (allowed !== true)
          return pause(
            "Could not verify this login. Check your connection and tap Retry.",
          );
        if (first) {
          const { data, error: e } = await client.auth.getUser();
          if (!relevant()) return;
          if (e || data?.user?.id !== user.id) {
            if (
              e?.status === 401 ||
              e?.status === 403 ||
              e?.code === "session_not_found"
            )
              return await endLogin();
            throw e || new Error("Check session");
          }
        }
        if (!first && !force && Date.now() - lastProfileCheck < 60000) return;
        const { data: p, error: e } = await client
          .from("profiles")
          .select("id,full_name,role,is_active")
          .eq("id", user.id)
          .maybeSingle();
        if (!relevant()) return;
        if (e) throw e;
        if (!p) {
          // A second browser might have signed in between the two requests.
          const recheck = await client.rpc("aimers_login_current_v3");
          if (!relevant()) return;
          if (recheck.error) throw recheck.error;
          if (recheck.data === false) return await endLogin();
        }
        if (!p || !p.is_active || !["admin", "student"].includes(p.role)) {
          stop();
          setStatus("blocked");
          setError(
            !p
              ? "Profile missing or inaccessible. Ask your administrator to check the profile trigger and permissions."
              : "Account inactive. Contact AIMERS.",
          );
          return;
        }
        lastProfileCheck = Date.now();
        setError("");
        setProfile(p);
        setStatus("ready");
        if (first) {
          setPage("Dashboard");
          window.scrollTo(0, 0);
          first = false;
        }
      } catch (e) {
        if (relevant())
          pause(
            e?.code === "42501"
              ? "Login permission check failed. Ask your administrator to check the AIMERS setup."
              : "We couldn't verify this login. Check your internet and tap Retry.",
          );
      } finally {
        clearTimeout(timeout);
        busy = false;
        if (active() && (pending || revision !== authRevision.current)) {
          pending = false;
          setTimeout(() => verify(true), 0);
        }
      }
    }
    function onFocus() {
      if (!document.hidden) verify(true);
    }
    function offline() {
      pause("You are offline. Reconnect and tap Retry to continue.");
    }
    verify();
    const timer = setInterval(() => verify(), 10000);
    window.addEventListener("focus", onFocus);
    window.addEventListener("pageshow", onFocus);
    window.addEventListener("offline", offline);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      live = false;
      clearTimeout(timeout);
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pageshow", onFocus);
      window.removeEventListener("offline", offline);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [client, user, retry]);

  async function signOut() {
    if (!client) return;
    current.current = null;
    setUser(null);
    setProfile(null);
    setStatus("leaving");
    setError("");
    go("Home");
    try {
      const { error: e } = await client.auth.signOut({ scope: "local" });
      if (e) throw e;
      setStatus("guest");
    } catch {
      setStatus("guest");
      setWarning(
        "Sign-out could not be confirmed. Check your connection, then reload to confirm you are signed out.",
      );
    }
  }
  function tryAgain() {
    if (!user) {
      window.location.reload();
      return;
    }
    setStatus("loading");
    setError("");
    setRetry((n) => n + 1);
  }
  return (
    <div className="am" data-mode={theme}>
      <style>{css}</style>
      <header className="amnav">
        <div className="wrap bar">
          <button
            className="logo"
            onClick={() => go("Home")}
            aria-label="AIMERS home"
          >
            <Wordmark />
          </button>
          <nav>
            {[
              "Home",
              "Courses",
              "Practice",
              ...(signedIn ? ["Dashboard"] : []),
            ].map((n) => (
              <button
                key={n}
                aria-current={page === n ? "page" : undefined}
                onClick={() => go(n)}
              >
                {n}
              </button>
            ))}
          </nav>
          <div className="row actions">
            <button
              className="quiet mode"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? "☾ Dark" : "☼ Light"}
            </button>
            {signedIn ? (
              <button className="primary" onClick={() => go("Dashboard")}>
                {profile.role === "admin" ? "Admin" : "My courses"}
              </button>
            ) : (
              !preview && (
                <button className="primary" onClick={showLogin}>
                  Sign in / Register
                </button>
              )
            )}
          </div>
        </div>
      </header>
      <main className="wrap content">
        <Note error>{warning}</Note>
        {page === "Home" && (
          <div className="welcome">
            <section>
              <small>School &nbsp; / &nbsp; Competitive exams</small>
              <h1>
                Learn better.
                <br />
                <em>Achieve more.</em>
              </h1>
              <p>
                Find your course, work through each chapter and keep track of
                the lessons you finish.
              </p>
              <div className="row">
                <button className="primary" onClick={() => go("Courses")}>
                  Explore courses →
                </button>
                <button className="quiet" onClick={() => go("Practice")}>
                  Try a quiz
                </button>
              </div>
              <Orbit />
            </section>
            <div ref={loginArea}>
              {signedIn ? (
                <div className="box login">
                  <small>Signed in</small>
                  <h2>
                    {profile.role === "admin" ? "Academy admin" : "My learning"}
                  </h2>
                  <p>{user.email}</p>
                  <button className="primary" onClick={() => go("Dashboard")}>
                    Open dashboard →
                  </button>
                  <button className="link" onClick={signOut}>
                    Sign out
                  </button>
                </div>
              ) : (
                <Login
                  client={client}
                  status={status}
                  error={error}
                  user={user}
                  retry={tryAgain}
                  go={go}
                  signOut={signOut}
                />
              )}
            </div>
          </div>
        )}
        {page === "Practice" && <Practice />}
        {page === "Courses" && !signedIn && (
          <Catalogue {...{ go, signedIn, client, showLogin }} />
        )}
        {(page === "Dashboard" || page === "Courses") && signedIn && (
          <Dashboard
            key={page + user.id + profile.role}
            browse={page === "Courses"}
            db={client}
            user={user}
            profile={profile}
            go={go}
            signOut={signOut}
          />
        )}
      </main>
      <footer className="wrap spread">
        <span>© {new Date().getFullYear()} AIMERS</span>
        <span>Learn · Practice · Achieve</span>
      </footer>
    </div>
  );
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
.am .libEntry{margin:16px 0 22px;border:1px solid var(--edge);border-radius:18px;padding:18px 22px;background:var(--card);gap:12px;flex-wrap:wrap}
.am .libEntry h3,.am .lib7 h3{margin:5px 0}
.am .lib7 .libAction{margin-top:18px}
.am .lib7 .amChapter{justify-content:space-between}
.am .lib7 code{display:block;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all;margin:16px 0;padding:14px;border:1px solid var(--edge);border-radius:10px}
.am .lib7 progress{width:100%;accent-color:var(--hi)}
.am .lib7 .row,.am .lib7 .spread{gap:12px;flex-wrap:wrap}
.am .lib7 .amItem h4{overflow-wrap:anywhere}
.am .lib7 input{margin-bottom:14px}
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
.am .v5 {padding:3px 0 25px}
.am .v5 h1{font-size:clamp(31px,4.6vw,50px);margin:8px 0 0;letter-spacing:-.05em;line-height:1.1}
.am .v5 h2{font-size:23px;letter-spacing:-.035em;margin:0}
.am .v5 .vtop small{letter-spacing:.12em;font-size:11px}
.am .v5 button,.am .v5 .link,.am .v5 .quiet{display:inline-flex;align-items:center;justify-content:center;gap:8px}
.am .vmetrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:32px 0 20px}
.am .vmetrics button{background:var(--card);text-align:left;border:1px solid var(--edge);padding:20px 21px;display:block;border-radius:16px}
.am .vmetrics button:hover{border-color:var(--hi)}
.am .vmetrics span{color:var(--dim);display:flex;justify-content:space-between;font-weight:500;align-items:center;gap:5px;font-size:14px}
.am .vmetrics svg{flex-shrink:0;color:var(--hi)}
.am .vmetrics strong{display:block;font-size:34px;font-weight:750;letter-spacing:-.04em;margin:10px 0 0}
.am .vmetrics button:first-child{color:var(--accentText);background:var(--accent);border-color:var(--accent)}
.am .vmetrics button:first-child :is(span,svg){color:var(--accentText)}
.am .vtabs{display:flex;flex-wrap:wrap;gap:2px 24px;margin:24px 0;border-bottom:1px solid var(--edge)}
.am .vtabs button{border-radius:0;border-bottom:2px solid transparent;color:var(--dim);padding:6px 0 12px;white-space:nowrap}
.am .vtabs button[aria-pressed=true]{color:var(--hi);border-color:currentColor}
.am .vtabs button span{font-size:11px;border-radius:5px;background:var(--accent);color:var(--accentText);padding:3px 6px}
.am .vbar{margin:29px 0 18px;gap:13px}
.am .vbar :is(input,select){border-radius:10px;min-height:44px;height:44px;font-size:14px;background:var(--card);margin:0;width:auto;padding:10px 13px}
.am .vsearch{position:relative;flex:1;min-width:142px}
.am .vsearch svg{position:absolute;top:13px;left:13px;color:var(--dim)}
.am .vsearch input{padding-left:39px;width:100%}
.am .vsub,.am .v5 p.vsub{color:var(--dim);font-size:13px;margin:4px 0 0;line-height:1.5}
.am .vlist{border:1px solid var(--edge);border-radius:17px;background:var(--card);overflow:hidden}
.am .vline{padding:21px 24px;display:grid;grid-template-columns:1.25fr 1fr auto;align-items:center;font-size:15px;gap:22px}
.am .vline+.vline{border-top:1px solid var(--edge)}
.am .vline .row{justify-content:flex-end;gap:10px}
.am .vline button{padding:10px 14px}
.am .vperson{display:flex;gap:14px;align-items:center;min-width:0}
.am .vperson>span,.am .tilemark{width:42px;height:42px;font-size:17px;font-weight:650;flex-shrink:0;display:grid;place-items:center;color:var(--hi);background:color-mix(in srgb,var(--hi) 10%,var(--card));border-radius:50%}
.am .tilemark{border-radius:12px}
.am .vline:nth-child(3n+2) .vperson>span{background:#d3e6fa;color:#254264}
.am .vline:nth-child(3n) .vperson>span{background:#efe0ff;color:#60388e}
.am .vgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(315px,100%),1fr));gap:17px;margin-top:19px}
.am .vgrid article{display:flex;flex-direction:column;align-items:flex-start;gap:15px}
.am .vgrid .spread{width:100%}
.am .v5 .desc{font-size:15px;white-space:pre-wrap;max-height:210px;overflow:auto;margin:0;flex:1}
.am .vgrid h3{font-size:22px;letter-spacing:-.025em;line-height:1.25}
.am .vbtns{gap:7px 11px}
.am .vbadge{display:inline-flex;align-items:center;width:fit-content;border:1px solid var(--edge);background:var(--bg);font-size:12px;line-height:1.5;font-weight:600;padding:4px 11px;border-radius:26px;color:var(--dim);text-transform:capitalize}
.am .vbadge.good{color:var(--hi)}.am .vbadge.wait{color:#855200;background:#ffefbc}
.am .v5 .vempty{text-align:center;padding:58px 15px;color:var(--dim);margin:auto}
.am .v5 .vempty p{font-size:15px;margin:10px auto}
.am .vdialog{box-sizing:border-box;color:var(--ink);background:var(--card);border:1px solid var(--edge);border-radius:22px;width:min(480px,94vw);max-height:90dvh;margin:auto;padding:26px}
.am .vdialog::backdrop{background:#040910a8;backdrop-filter:blur(4px)}
.am .vdialog label{margin-top:15px}
.am .vdialog p{font-size:15px;margin:14px 0 0}
.am .v5 .wide{margin-top:21px;width:100%}
.am .shortcuts{margin-top:12px;gap:6px}
.am .shortcuts button{padding:9px 11px;min-height:36px;font-size:12px}
.am .amContents.flat{grid-template-columns:minmax(0,1fr)}
.am .amContents.flat aside{display:none}
.am .amItem h4{margin:0}
.am .amViewer video{width:100%;max-height:68vh;background:#000}
.am .amEditor iframe.amClipFrame,.am .amViewer iframe.amClipFrame{display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:12px;border:0;background:#070a0d;margin:16px 0}
.am .amClipFoot{margin-top:16px}
.am .amItem .row{flex-wrap:wrap;max-width:100%}
.am .vtop>div:first-child{min-width:0}
@media(max-width:960px){
.am .vmetrics{gap:9px}
.am .vmetrics button{padding:16px}
.am .vtabs{gap:2px 16px}
.am .vline{padding:18px;gap:14px}
.am .vline button{padding:10px}
}
@media(max-width:760px){
.am .vmetrics{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:19px}
.am .vmetrics strong{font-size:27px}
.am .vmetrics span{font-size:12px}
.am .vline{grid-template-columns:1fr;gap:14px;padding:20px}
.am .vline .row{justify-content:flex-start}
.am .vbar>.row{width:100%;gap:8px}
.am .vbar select{max-width:45%}
.am .vbar{margin-top:18px}
.am .v5 .vtabs button{font-size:13px}
.am .v5 .vtabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 8px}
.am .v5 .vtabs button{justify-content:flex-start;gap:5px}
.am .vtabs button span{display:none}
.am .vtop .row{gap:8px}
.am .vtop .row button{padding:11px}
.am .v5 .vdialog{padding:19px}
.am .v5 button{font-size:14px}
.am .v5 .vsearch input,.am .vbar select{font-size:16px}
}
@media(max-width:420px){.am .v5 .vtabs svg{display:none}.am .vmetrics button{padding:12px}.am .vmetrics span svg{width:14px}}


.am .a62screen{max-width:980px;margin:0 auto;min-width:0}
.am .content:has(.a62screen){padding-top:clamp(16px,3vw,34px)}
.am .a62route,.am .a62back,.am .a62under,.am .a62options,.am .a62tools,.am .a62after button,.am .a62after i{display:flex;align-items:center}
.am .a62route{justify-content:space-between;gap:16px;color:var(--dim)}
.am .a62back{min-width:0;gap:12px;text-align:left;font-size:14px;font-weight:550}
.am .a62back span,.am .a62after strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.am .a62back svg,.am .a62after i{flex-shrink:0}
.am .a62count{font:600 13px/1 ui-monospace,monospace;white-space:nowrap;letter-spacing:.02em}
.am .a62count b{opacity:.52;margin:0 4px}
.am .a62head{padding:16px 0 21px}
.am .a62head h2{font-size:clamp(25px,3.1vw,36px);line-height:1.14;letter-spacing:-.04em;margin:6px 0 0;font-weight:710}
.am .a62head small{font-size:11px;letter-spacing:.16em}
.am .a62after{margin-top:24px;border-top:1px solid var(--edge);padding-top:16px}
.am .a62after button{width:100%;justify-content:space-between;text-align:left;gap:12px;padding:3px 0}
.am .a62after span{min-width:0}
.am .a62after small{font-size:10px;letter-spacing:.14em;color:var(--dim)}
.am .a62after strong{display:block;font-size:17px;font-weight:620;margin-top:5px;line-height:1.34}
.am .a62after i{height:42px;width:42px;justify-content:center;transition:transform .2s;color:var(--hi);background:color-mix(in srgb,var(--hi) 11%,transparent);border-radius:50%}
.am .a62after button:hover i{transform:translateX(3px)}
.am .a62under{gap:10px 20px;margin-top:11px;color:var(--dim);font-size:13px;justify-content:space-between;flex-wrap:wrap}
.am .a62options{gap:4px 16px;flex-wrap:wrap;justify-content:flex-end;margin-left:auto}
.am .a62under :is(button,a){display:inline-flex;align-items:center;gap:7px;font-size:13px;color:var(--dim);font-weight:570;padding:0 2px;text-decoration:none;min-height:42px}
.am .a62under :is(button,a):hover{color:var(--hi)}
.am .a62deck,.am .a62host{isolation:isolate;position:relative;overflow:hidden;width:100%;aspect-ratio:16/9;background:#050709;color:#fff;border-radius:clamp(12px,2vw,20px);box-shadow:0 13px 36px -24px #0009}
.am .a62deck,.am .a62deck *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.am .a62deck{color-scheme:dark;--hi:#d1f879;--a62green:#ccf86d;--a62gap:clamp(12px,2.4vw,26px);font-variant-numeric:tabular-nums}
.am .a62deck video,.am .a62host iframe.amClipFrame{position:absolute;inset:0;width:100%;height:100%;display:block;max-height:none;border-radius:0;border:0;margin:0;background:#050709}
.am .a62deck video{object-fit:contain;pointer-events:none;-webkit-user-drag:none}
.am .a62gesture,.am .a62chrome{position:absolute;inset:0;touch-action:manipulation}
.am .a62gesture{cursor:pointer}
.am .a62chrome{background:linear-gradient(0deg,rgba(1,5,10,.89),rgba(2,7,12,.48) 16%,transparent 40%),linear-gradient(#0002,#0002);pointer-events:none;transition:opacity .2s ease}
.am .a62chrome :is(button,input,select){pointer-events:auto;touch-action:manipulation}
.am .a62idle .a62chrome{opacity:0}
.am .a62idle .a62chrome :is(button,input,select){pointer-events:none}
.am .a62deck button{display:grid;place-items:center;width:44px;height:44px;min-height:0;padding:0;flex-shrink:0;border-radius:50%;color:#fff;outline-offset:0}
.am .a62deck button svg{display:block}
.am .a62middle{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:clamp(17px,4vw,48px)}
.am .a62middle button{width:48px;height:48px;background:#07101882;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.am .a62middle button.a62play{width:clamp(56px,7.4vw,78px);height:auto;aspect-ratio:1;background:var(--a62green);color:#112008;box-shadow:0 4px 25px #090e1366}
.am .a62middle button.a62play:hover{color:#142506;background:#dbff98}
.am .a62base{position:absolute;bottom:max(5px,env(safe-area-inset-bottom));left:var(--a62gap);right:var(--a62gap)}
.am .a62line{display:grid;position:relative;width:100%;height:28px;align-items:center}
.am .a62line:before{content:"";position:absolute;width:100%;border-radius:5px;height:4px;background:linear-gradient(to right,var(--a62green) 0 var(--played),#ffffff91 var(--played) var(--ahead),#ffffff40 var(--ahead) 100%)}
.am .a62line input[type=range]{height:28px;width:100%;display:block;margin:0;min-height:0;border:none;cursor:pointer;border-radius:2px;padding:0;position:relative;-webkit-appearance:none;appearance:none;background:transparent;accent-color:var(--a62green);touch-action:pan-y;outline-offset:0}
.am .a62line input::-webkit-slider-thumb{width:13px;height:13px;border-radius:50%;background:var(--a62green);-webkit-appearance:none;box-shadow:0 0 0 4px #caff771e}
.am .a62line input::-moz-range-thumb{width:13px;height:13px;border-radius:50%;background:var(--a62green);border:0}
.am .a62tools{gap:4px;margin:-5px -10px 1px}
.am .a62clock{display:flex;gap:9px;align-items:center;white-space:nowrap;font-size:14px;font-weight:570;text-shadow:0 1px 3px #05080b}
.am .a62clock span,.am .a62clock em{color:#e2e9ef;font-weight:450;font-style:normal}
.am .a62clock em{opacity:.65}
.am .a62space{flex:1}
.am .a62speed{position:relative;display:grid;place-items:center;min-width:54px;height:42px;font-size:14px;font-weight:680}
.am .a62speed span{background:#ffffff20;border-radius:99px;padding:3px 10px;min-width:43px;text-align:center}
.am .a62speed select{position:absolute;inset:0;width:100%;height:100%;min-height:0;padding:0;margin:0;opacity:0;cursor:pointer}
.am .a62speed:focus-within{outline:2px solid var(--hi);border-radius:24px}
.am .a62skip,.am .a62wait,.am .a62notice{position:absolute;pointer-events:none;background:#050b11da;color:white;display:flex;align-items:center;justify-content:center;gap:7px;padding:7px 14px;font-size:14px;font-weight:650;border-radius:40px}
.am .a62skip{top:24%;animation:a62pulse .65s ease both;white-space:nowrap;color:var(--a62green)}
.am .a62left{left:12%}.am .a62right{right:12%}
.am .a62wait{top:12px;right:12px;font-size:12px}
.am .a62notice{top:8px;left:50%;transform:translateX(-50%);width:max-content;max-width:96%;font-size:12px;line-height:1.3;padding:5px 14px}
.am .a62notice button{pointer-events:auto;color:var(--hi);height:34px}
.am .a62spin{animation:a62spin 1s linear infinite}
.am .a62deck:fullscreen,.am .a62deck.a62theatre{height:100%;width:100%;max-width:none;aspect-ratio:auto;border-radius:0}
.am .a62deck:-webkit-full-screen{height:100%;width:100%;max-width:none;aspect-ratio:auto;border-radius:0}
.am .a62deck.a62theatre{position:fixed;inset:0;z-index:9999;height:100vh;height:100dvh}
.am .a62hostStart{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:12px;background:radial-gradient(ellipse at 50% 110%,#253930 2%,#101a22 54%,#081017);width:100%;color:#fff}
.am .a62hostStart i{display:grid;place-items:center;height:68px;width:68px;border-radius:50%;color:#171f0f;background:#ccf86d}
@keyframes a62pulse{0%{opacity:0;transform:translateY(5px)}17%,67%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-8px)}}
@keyframes a62spin{to{transform:rotate(1turn)}}
@media(max-width:650px){
.am .a62head{padding:10px 0 16px}
.am .a62after{margin-top:15px;padding-top:11px}
.am .a62deck{--a62gap:13px}
.am .a62middle{top:43%;gap:15px}
.am .a62middle button{height:42px;width:42px}
.am .a62middle button:not(.a62play) svg{width:26px}
.am .a62base{bottom:0}
.am .a62tools{margin-top:-9px;gap:0}
.am .a62line{height:25px}
.am .a62clock{gap:5px;font-size:12px}
.am .a62speed{min-width:46px;font-size:12px}
.am .a62speed span{padding:3px 7px;min-width:37px}
.am .a62skip{top:8%;font-size:13px;padding:4px 11px}
.am .a62under{font-size:12px;margin-top:6px;gap:0}
.am .a62chrome{background:linear-gradient(0deg,#050709ee,transparent 42%),linear-gradient(#0002,#0002)}
.am .a62notice{font-size:11px;top:0}
}
@media(max-width:380px){
.am .a62deck:not(.a62theatre){min-height:186px}
.am .a62clock{font-size:11px;gap:3px}
}
@media(prefers-reduced-motion:reduce){.am .a62chrome{transition:none}.am .a62skip,.am .a62spin{animation:none}}

`;
