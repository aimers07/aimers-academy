// AIMERS 9 • requires Upgrade9.sql on V8 or V8.1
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
  FileText,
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
function Art8() {
  return (
    <svg className="art8" viewBox="0 0 340 195" aria-hidden="true" fill="none">
      <circle cx="181" cy="101" r="89" fill="#d9d0ff" opacity=".5" />
      <ellipse
        cx="161"
        cy="172"
        rx="130"
        ry="13"
        fill="#191759"
        opacity=".15"
      />
      <g
        stroke="#252055"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g transform="rotate(-8 170 98)">
          <rect x="76" y="25" width="172" height="126" fill="#9681ed" rx="13" />
          <rect x="70" y="20" width="172" height="125" fill="#fcfbff" rx="12" />
          <rect x="83" y="34" width="145" height="85" rx="6" fill="#433597" />
          <circle cx="156" cy="76" r="24" fill="#ffd66a" />
          <path d="m150 64 18 12-18 12Z" fill="#292155" />
          <path d="M90 130h110" />
          <circle cx="125" cy="130" r="5" fill="#ff9773" />
        </g>
        <path d="M51 160 141 137l48 23-89 22z" fill="#9385ff" />
        <path d="M51 149v11l49 22v-12Z" fill="#5143bb" />
        <path d="M100 170v12l89-22v-12Z" fill="#fff" />
        <path d="M51 149l89-23 49 22-89 22z" fill="#f3a673" />
        <path d="M63 123v12l43 21v-13ZM106 143v13l81-18v-13Z" fill="#fff" />
        <path d="m63 123 81-18 43 20-81 18Z" fill="#86dcd0" />
        <path d="m126 139 1 24 9-9 8 4-1-23" fill="#ffe071" />
        <g transform="rotate(26 234 119)">
          <path d="M224 68h20v93l-10 21-10-21z" fill="#ffd76a" />
          <path d="M224 83h20V69a10 10 0 0 0-20 0z" fill="#ff906d" />
          <path d="M234 87v72M224 161h20l-10 21Z" fill="#fff2df" />
        </g>
        <path
          d="M44 49v20M34 59h20M296 114v16m-8-8h16m-38-97 6 10 11 5-11 6-6 12-5-12-12-6 12-5Z"
          fill="#ffce62"
          stroke="#ffcc62"
        />
      </g>
    </svg>
  );
}
function Cover8({ course }) {
  const index =
    Array.from(course.title).reduce((s, c) => s + c.charCodeAt(0), 0) % 4;
  const Icon = [Layers3, GraduationCap, BookOpenCheck, PenTool][index];
  return (
    <div className={"cover8 c8" + index}>
      <span>
        AIMERS <b>ACADEMY</b>
      </span>
      <Icon strokeWidth={1.45} />
    </div>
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
import {
  CircleUserRound,
  MessageCircle,
  Sun,
  Moon,
  NotebookPen,
  ChevronLeft,
  ClipboardList,
  ZoomIn,
  ZoomOut,
  Timer,
  House,
  BookOpenCheck,
  LifeBuoy,
  ArrowRight,
  Headphones,
  MonitorPlay,
  Bookmark,
  Layers3,
  PenTool,
  LibraryBig,
} from "lucide-react";
import workerURL8 from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import moduleURL8 from "pdfjs-dist/legacy/build/pdf.min.mjs?url";
const home8 = "https://aimers-academy-emh.pages.dev/";
const return8 =
  location.hostname === "aimers-admin-v6.aimers-academy-emh.pages.dev"
    ? location.origin + "/"
    : home8;
let callback8 = new URLSearchParams(location.hash.slice(1));
const mailError8 = !!(
  callback8.get("error") || new URLSearchParams(location.search).get("error")
);
const reset8 =
  callback8.get("type") === "recovery" && !!callback8.get("access_token");
const confirm8 =
  callback8.get("type") === "signup" && !!callback8.get("access_token");
async function study8(db, action8, args8 = {}) {
  const { data, error } = await db.rpc("aimers_study8", { action8, args8 });
  if (error)
    throw new Error(
      error.message?.startsWith("AIMERS:")
        ? error.message.slice(7)
        : "Could not save or load this section. Check the upgrade and your connection.",
    );
  return data;
}
async function email8(client, email, signup = false) {
  const { error } = signup
    ? await client.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: return8 },
      })
    : await client.auth.resetPasswordForEmail(email, { redirectTo: return8 });
  if (error)
    throw new Error(
      error.status === 429
        ? "Too many requests. Wait before trying again."
        : "Could not request email. Check the address and the academy’s email settings.",
    );
}
function MailForm8({ client, back }) {
  const [sent, set] = useState(""),
    [error, fail] = useState(""),
    [saving, busy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    if (saving) return;
    const email = new FormData(e.currentTarget).get("email").trim(),
      signup = e.nativeEvent.submitter?.value === "confirm";
    busy(true);
    fail("");
    set("");
    try {
      await email8(client, email, signup);
      set(
        signup
          ? "If confirmation is needed, check your email for the newest link."
          : "If an account matches, look for a reset link in your email. Check the spam folder too.",
      );
    } catch (e) {
      fail(e.message);
    } finally {
      busy(false);
    }
  }
  return (
    <form className="box login" onSubmit={submit}>
      <small>Email help</small>
      <h2>Reset your password</h2>
      <p>Enter the address you used for AIMERS.</p>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <Note error>{error}</Note>
      <Note>{sent}</Note>
      <button disabled={saving} className="primary wide">
        Send reset link
      </button>
      <button disabled={saving} className="link" value="confirm">
        Resend confirmation email
      </button>
      <button type="button" className="link" onClick={back}>
        Back to sign in
      </button>
    </form>
  );
}
function Password8({ db, user, done }) {
  const [msg, fail] = useState(""),
    [waiting, busy] = useState(false);
  async function save(e) {
    e.preventDefault();
    if (waiting) return;
    const f = new FormData(e.currentTarget),
      password = f.get("pwd");
    if (password !== f.get("repeat")) return fail("Both passwords must match.");
    busy(true);
    fail("");
    try {
      const { data, error } = await db.auth.getUser();
      if (error || data.user?.id !== user.id) throw Error();
      const result = await db.auth.updateUser({ password });
      if (result.error)
        return fail(
          result.error.code === "weak_password" ||
            result.error.code === "same_password"
            ? "Choose a new, stronger password."
            : "Reset failed. Check the password requirements or request a fresh link.",
        );
      await done(true);
    } catch {
      fail("This session has expired. Request a fresh reset link.");
    } finally {
      busy(false);
    }
  }
  return (
    <form className="box login reset8" onSubmit={save}>
      <small>Account recovery</small>
      <h2>Choose a new password</h2>
      <p>{user.email}</p>
      <label>
        New password
        <input
          type="password"
          name="pwd"
          required
          minLength={10}
          placeholder="10 characters or more"
          autoComplete="new-password"
        />
      </label>
      <label>
        Confirm password
        <input
          type="password"
          name="repeat"
          required
          minLength={10}
          autoComplete="new-password"
        />
      </label>
      <Note error>{msg}</Note>
      <button className="primary wide" disabled={waiting}>
        Save new password
      </button>
      <button className="link" type="button" onClick={() => done(false)}>
        Cancel and sign out
      </button>
    </form>
  );
}
function Student8({ person, db, access, titles, now }) {
  const [msg, say] = useState(""),
    [err, fail] = useState(""),
    [waiting, busy] = useState(false);
  async function request() {
    if (!confirm("Send a password reset link to " + person.email + "?")) return;
    busy(true);
    fail("");
    try {
      const { email } = await study8(db, "reset_address", {
        student: person.id,
      });
      if (email !== person.email)
        throw Error("Address changed. Refresh the list.");
      await email8(db, email);
      say(
        "Reset requested. Only the student can complete it from their inbox.",
      );
    } catch (e) {
      fail(e.message);
    } finally {
      busy(false);
    }
  }
  return (
    <>
      <UserLabel person={person} />
      {access
        .filter((a) => a.student === person.id)
        .map((a) => (
          <p className="line8" key={a.course}>
            {titles[a.course]} · {stateOf(a, now)}{" "}
            {a.expires && stamp(a.expires)}
          </p>
        ))}
      <p>
        Passwords are private. You can send a reset link to a verified student.
      </p>
      <button
        className="primary wide"
        disabled={waiting || !!msg || !person.is_active || !person.verified}
        onClick={request}
      >
        Email reset link
      </button>
      <Note>{msg}</Note>
      <Note error>{err}</Note>
    </>
  );
}
function Contact8({ db, edit = false }) {
  const [data, put] = useState(null),
    [msg, say] = useState(""),
    [err, fail] = useState(""),
    [saving, busy] = useState(false);
  useEffect(() => {
    if (!db) return;
    let active = true;
    study8(db, "contact")
      .then((d) => active && put(d))
      .catch((e) => active && fail(e.message));
    return () => {
      active = false;
    };
  }, [db]);
  async function save(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    busy(true);
    say("");
    fail("");
    try {
      const v = await study8(db, "save_contact", {
        bot: String(f.get("bot"))
          .trim()
          .replace(/^(@|https:\/\/t\.me\/)/i, "")
          .replace(/\/$/, ""),
        email: f.get("email").trim(),
      });
      put(v);
      say("Contact details updated.");
    } catch (e) {
      fail(e.message);
    } finally {
      busy(false);
    }
  }
  return (
    <div className="box panel8">
      <LifeBuoy size={34} />
      <h2>{edit ? "Student support" : "Contact us"}</h2>
      {edit && data ? (
        <form onSubmit={save}>
          <p>
            These contact details are public. Add your bot username whenever
            it’s ready. Leave a field empty to hide it.
          </p>
          <label>
            Telegram bot username
            <input
              name="bot"
              maxLength={55}
              placeholder="@your_support_bot"
              defaultValue={data.bot}
            />
          </label>
          <label>
            Support email
            <input type="email" name="email" defaultValue={data.email} />
          </label>
          <button disabled={saving} className="primary wide">
            Save contact
          </button>
        </form>
      ) : (
        data && (
          <>
            <p>
              {data.bot || data.email
                ? "For course access or a missing lecture, include the course and topic name. Never share passwords or codes."
                : "Your academy hasn’t added a support channel yet."}
            </p>
            {data.bot && (
              <a
                className="help8"
                href={"https://t.me/" + data.bot}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send /> Message @{data.bot} <ArrowRight />
              </a>
            )}
            {data.email && (
              <a className="help8" href={"mailto:" + data.email}>
                <MessageCircle />
                {data.email}
              </a>
            )}
          </>
        )
      )}
      <Note>{msg}</Note>
      <Note error>{err}</Note>
    </div>
  );
}
function Profile8({ db, profile, user, update, signOut, go }) {
  const [msg, say] = useState(""),
    [err, fail] = useState(""),
    [saving, busy] = useState(false);
  async function action(e, reset = false) {
    e.preventDefault();
    busy(true);
    fail("");
    say("");
    try {
      if (reset) {
        await email8(db, user.email);
        say("Check your email for a password reset link.");
      } else {
        const { name } = await study8(db, "profile", {
          name: new FormData(e.currentTarget).get("name"),
        });
        update((old) =>
          old?.id === user.id ? { ...old, full_name: name } : old,
        );
        say("Profile updated.");
      }
    } catch (e) {
      fail(e.message);
    } finally {
      busy(false);
    }
  }
  return (
    <div className={profile.role === "student" ? "profile9" : ""}>
      <div className="box panel8">
        <span className="avatar8">
          {(profile.full_name || user.email)[0].toUpperCase()}
        </span>
        <h2>My profile</h2>
        <p>
          {user.email} · {profile.role}
        </p>
        <form onSubmit={action}>
          <label>
            Display name
            <input
              maxLength={80}
              name="name"
              defaultValue={profile.full_name || ""}
              required
            />
          </label>
          <button className="primary wide" disabled={saving}>
            Save name
          </button>
        </form>
        <Note>{msg}</Note>
        <Note error>{err}</Note>
        <button
          className="link"
          disabled={saving}
          onClick={(e) => action(e, true)}
        >
          Email me a password reset
        </button>
        <button className="link" onClick={() => go("Contact")}>
          Contact us
        </button>
        <button className="quiet wide" onClick={signOut}>
          Sign out
        </button>
        {profile.role === "student" && (
          <Class9 {...{ db, profile, update, go }} />
        )}
      </div>
      {profile.role === "student" && (
        <div className="box panel8">
          <Stats9 db={db} />
        </div>
      )}
    </div>
  );
}

const levels9 = Array.from({ length: 13 }, (_, i) => i + 1);
const levelName9 = (n) =>
  !n ? "Class not set" : Number(n) === 13 ? "Passed out" : "Class " + n;
function Class9({ db, profile, update, go, signOut }) {
  const [value, pick] = useState(profile.aimers_level9),
    [busy, set] = useState(false),
    [error, fail] = useState("");
  async function save() {
    if (!value || busy) return;
    set(true);
    fail("");
    try {
      const result = await portal(db, "set_level", { level: value });
      update((old) =>
        old?.id === profile.id ? { ...old, aimers_level9: result.level } : old,
      );
      go("Courses");
    } catch (e) {
      fail(explain(e));
    } finally {
      set(false);
    }
  }
  return (
    <section className="choose9">
      {signOut && <Wordmark />}
      <h2>{signOut ? "Which class are you in?" : "My class"}</h2>
      <p>
        Browse batches for your class. Change it anytime in Profile. Enrolled
        batches stay in My courses.
      </p>
      <div className="levels9">
        {levels9.map((n) => (
          <button
            key={n}
            aria-pressed={value === n}
            type="button"
            className={value === n ? "primary" : "quiet"}
            disabled={busy}
            onClick={() => pick(n)}
          >
            {levelName9(n)}
          </button>
        ))}
      </div>
      <Note error>{error}</Note>
      <button className="primary wide" disabled={!value || busy} onClick={save}>
        {busy ? "Saving…" : "Save & browse"}
      </button>
      {signOut && (
        <button className="link" onClick={signOut}>
          Sign out
        </button>
      )}
    </section>
  );
}
function Stats9({ db }) {
  const [rows, set] = useState(null),
    [error, fail] = useState(""),
    [revision, reload] = useState(0);
  useEffect(() => {
    let alive = true;
    (async () => {
      fail("");
      const stats = await portal(db, "my_stats");
      if (!alive) return;
      set(stats);
      const todo = [...stats];
      const work = async () => {
        while (alive && todo.length) {
          const r = todo.shift();
          let part;
          try {
            const { videos } = await libraryCall7(db, { id: r.id }, "stats");
            const done = new Set(r.watched);
            part = {
              count: videos.length,
              finished: videos.filter((k) => done.has(k)).length,
            };
          } catch {
            part = { offline: true };
          }
          if (alive)
            set((prev) =>
              prev.map((x) => (x.id === r.id ? { ...x, ...part } : x)),
            );
        }
      };
      await Promise.all([work(), work()]);
    })().catch((e) => {
      if (alive) fail(explain(e));
    });
    return () => {
      alive = false;
    };
  }, [db, revision]);
  return (
    <section className="stats9">
      <div className="spread">
        <h2>Learning progress</h2>
        <button className="link" onClick={() => reload((n) => n + 1)}>
          Refresh
        </button>
      </div>
      <Note error>{error}</Note>
      {rows ? (
        <>
          <div className="metrics9">
            <div>
              <h2>{rows.length}</h2>Active batches
            </div>
            <div>
              <h2>{rows.reduce((v, r) => v + r.tests, 0)}</h2>Test attempts
            </div>
          </div>
          {rows.length === 0 && <p>No active enrollments yet.</p>}
          {rows.map((r) => {
            const total = r.manual + (r.count || 0),
              done = r.done + (r.finished || 0),
              p = total ? Math.round((100 * done) / total) : 0;
            return (
              <section className="stat9" key={r.id}>
                <h3>{r.name}</h3>
                {r.count == null && !r.offline ? (
                  <p>Counting lectures…</p>
                ) : (
                  <>
                    {r.offline && (
                      <p>Telegram unavailable. Showing manual lectures only.</p>
                    )}
                    {total > 0 ? (
                      <>
                        <div className="spread">
                          <span>
                            {done} of {total} complete
                          </span>
                          <b>{p}%</b>
                        </div>
                        <progress value={done} max={total} />
                      </>
                    ) : (
                      <p>No lectures to count yet</p>
                    )}
                  </>
                )}
                <p>
                  {r.tests} attempts{" "}
                  {r.best != null && "· Best score " + r.best + "%"}
                  <br />
                  {r.expires
                    ? "Access until " + stamp(r.expires)
                    : "Lifetime access"}
                </p>
              </section>
            );
          })}
          <p>
            Progress uses lectures you mark Completed. Attempt totals start with
            V9.
          </p>
        </>
      ) : (
        !error && <p>Loading progress…</p>
      )}
    </section>
  );
}
function capture9(file, video = false) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file),
      el = document.createElement(video ? "video" : "img");
    let closed = false;
    const finish = (value) => {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      el.onerror = el.onloadedmetadata = el.onloadeddata = el.onseeked = null;
      el.removeAttribute("src");
      if (video) el.load();
      URL.revokeObjectURL(url);
      value
        ? resolve(value)
        : reject(new Error("Choose a smaller JPG or PNG."));
    };
    const timer = setTimeout(() => finish(), 9000);
    const draw = () => {
      try {
        const w = el.videoWidth || el.naturalWidth,
          h = el.videoHeight || el.naturalHeight;
        if (!w || !h) return finish();
        const c = document.createElement("canvas");
        c.width = 320;
        c.height = 180;
        const ctx = c.getContext("2d"),
          scale = Math.min(320 / w, 180 / h);
        ctx.fillStyle = "#15142d";
        ctx.fillRect(0, 0, 320, 180);
        ctx.drawImage(
          el,
          (320 - w * scale) / 2,
          (180 - h * scale) / 2,
          w * scale,
          h * scale,
        );
        const image = c.toDataURL("image/jpeg", 0.76);
        finish({
          image: image.length <= 65000 ? image : null,
          duration:
            video && Number.isFinite(el.duration)
              ? Math.max(1, Math.round(el.duration))
              : null,
        });
      } catch {
        finish();
      }
    };
    el.onerror = () => finish();
    if (video) {
      el.muted = true;
      el.playsInline = true;
      el.preload = "auto";
      el.onloadeddata = () => {
        if (el.duration > 0.2) {
          el.onseeked = draw;
          el.currentTime = Math.min(2, el.duration * 0.1);
        } else draw();
      };
    } else el.onload = draw;
    el.src = url;
  });
}
// Each classroom owns its request queue. Skip rows that scrolled away before dispatch.
function queue9(db, course) {
  const work = new Set();
  let running = false;
  async function send() {
    if (running) return;
    running = true;
    try {
      while (work.size) {
        const group = [...work].slice(0, 10);
        group.forEach((rec) => work.delete(rec));
        const ids = group.map((x) => x.row.id);
        const custom = await portal(db, "posters", {
          course: course.id,
          ids,
        }).catch(() => ({}));
        const telegram = group
          .filter(
            (x) =>
              x.row.tg &&
              (!custom[x.row.id]?.image || !custom[x.row.id]?.duration),
          )
          .map((x) => x.row.id);
        const auto = telegram.length
          ? await libraryCall7(db, course, "previews", "", {
              ids: telegram,
            }).catch(() => ({}))
          : {};
        for (const rec of group) {
          const id = rec.row.id,
            a = custom[id] || {},
            b = auto[id] || {};
          if (!rec.dead)
            rec.set({
              image: a.image || b.image,
              duration: a.duration || b.duration,
            });
        }
      }
    } finally {
      running = false;
    }
  }
  return (row, set) => {
    const rec = { row, set };
    work.add(rec);
    const timer = setTimeout(send, 80);
    return () => {
      clearTimeout(timer);
      rec.dead = true;
      work.delete(rec);
    };
  };
}
function Tile9({ row, enqueue, play, disabled }) {
  const ref = useRef(null),
    [poster, set] = useState({});
  useEffect(() => {
    let stop;
    const load = () => {
      if (!stop) stop = enqueue(row, set);
    };
    if (!window.IntersectionObserver) {
      load();
      return () => stop?.();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, [row.id, enqueue]);
  return (
    <button
      ref={ref}
      className="tile9"
      aria-label={"Watch " + row.title}
      disabled={disabled}
      onClick={play}
    >
      {poster.image ? (
        <img alt="" src={poster.image} />
      ) : (
        <>
          <small>AIMERS</small>
          <Play size={19} fill="currentColor" />
        </>
      )}
      {poster.duration > 0 && <b>{mediaClock(poster.duration)}</b>}
    </button>
  );
}
function Poster9({ db, row, course, changed }) {
  const [busy, set] = useState(false),
    [note, say] = useState("");
  async function save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form),
      file = f.get("image");
    set(true);
    say("");
    try {
      const image = file?.size ? (await capture9(file)).image : null;
      const duration = Number(f.get("seconds")) || null;
      if (!image && !duration)
        throw new Error("Choose a cover or enter a duration.");
      await portal(db, "set_poster", {
        course: course.id,
        item: row.id,
        image,
        duration,
      });
      changed();
      form.reset();
      say("Preview saved.");
    } catch (e) {
      say(e instanceof Error ? e.message : explain(e));
    } finally {
      set(false);
    }
  }
  return (
    <details className="poster9">
      <summary>Change preview</summary>
      <form onSubmit={save}>
        <label>
          Custom cover
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            name="image"
          />
        </label>
        <label>
          Duration in seconds
          <input type="number" name="seconds" min="1" max="864000" />
        </label>
        <button className="quiet" disabled={busy}>
          Save preview
        </button>
        <Note>{note}</Note>
      </form>
    </details>
  );
}
const modes9 = {
  single: "Single correct",
  multi: "Multiple correct",
  mixed: "Mixed",
};
function Rules9({ test }) {
  return (
    <div className="rules9">
      <label>
        Test mode
        <select defaultValue={test?.mode || "mixed"} name="mode">
          {Object.entries(modes9).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Correct (+)
        <input
          required
          type="number"
          step=".01"
          min=".01"
          max="100"
          name="plus"
          defaultValue={test?.plus ?? 1}
        />
      </label>
      <label>
        Wrong (−)
        <input
          required
          type="number"
          step=".01"
          min="0"
          max="100"
          name="minus"
          defaultValue={test?.minus ?? 0}
        />
      </label>
    </div>
  );
}
const rules9 = ({ plus, minus, mode }) => ({ plus, minus, mode });
const scheme9 = (t) =>
  modes9[t.mode] +
  " · +" +
  t.plus +
  " correct · " +
  (t.minus ? "−" + t.minus : "0") +
  " wrong · 0 skipped";
function Review9({ result: r }) {
  const [filter, change] = useState("All");
  const tried = r.good + r.wrong;
  const groups = r.questions.map((q, i) =>
    !r.answers[i].length
      ? "Skipped"
      : q.correct.length === r.answers[i].length &&
          q.correct.every((k) => r.answers[i].includes(k))
        ? "Correct"
        : "Wrong",
  );
  const counts = {
    All: groups.length,
    Wrong: r.wrong,
    Skipped: r.skipped,
    Correct: r.good,
  };
  return (
    <>
      <div className="box summary9">
        <small>Attempt analysis</small>
        <div className="metrics9">
          {[
            [r.score + " / " + r.total, "Score"],
            [
              tried ? +((100 * r.good) / tried).toFixed(1) + "%" : "—",
              "Accuracy",
            ],
            [tried + " of " + groups.length, "Attempted"],
            [mediaClock(r.elapsed), "Time taken"],
          ].map(([value, label]) => (
            <div key={label}>
              <h2>{value}</h2>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div
          className="bar9"
          role="img"
          aria-label={
            r.good +
            " correct, " +
            r.wrong +
            " wrong, " +
            r.skipped +
            " skipped"
          }
        >
          <i style={{ width: (100 * r.good) / groups.length + "%" }} />
          <i style={{ width: (100 * r.wrong) / groups.length + "%" }} />
        </div>
        <p>
          +{+(r.good * r.plus).toFixed(2)} earned ·{" "}
          {+(r.wrong * r.minus).toFixed(2)} deducted. Accuracy counts attempted
          questions only.
        </p>
      </div>
      <h2>Review answers</h2>
      <div className="row">
        {Object.keys(counts).map((k) => (
          <button
            className={filter === k ? "primary" : "quiet"}
            aria-pressed={filter === k}
            key={k}
            onClick={() => change(k)}
          >
            {k} · {counts[k]}
          </button>
        ))}
      </div>
      {!counts[filter] && <p>No questions in this filter.</p>}
      {r.questions.map((q, i) => {
        const state = groups[i],
          picked = r.answers[i];
        if (filter !== "All" && state !== filter) return null;
        return (
          <article className="box reviewQ9" key={i}>
            <div className="spread">
              <small>Question {i + 1}</small>
              <strong className={state.toLowerCase() + "9"}>
                {state} ·{" "}
                {state === "Correct"
                  ? "+" + r.plus
                  : state === "Wrong" && r.minus
                    ? "−" + r.minus
                    : 0}
              </strong>
            </div>
            <h3>{q.text}</h3>
            {q.options.map((v, j) => {
              const k = "ABCD"[j],
                right = q.correct.includes(k),
                mine = picked.includes(k);
              return (
                <div
                  className={
                    "option9 " + (right ? "correct9" : mine ? "wrong9" : "")
                  }
                  key={j}
                >
                  <b>{k}</b>
                  <span>{v}</span>
                  <strong>
                    {[right && "✓ Key", mine && "Your choice"]
                      .filter(Boolean)
                      .join(" · ")}
                  </strong>
                </div>
              );
            })}
            <p>
              Your answer · {picked.slice().sort().join(", ") || "Skipped"}
              <br />
              Correct answer · {q.correct.join(", ")}
            </p>
            <div className="why9">
              <b>Explanation</b>
              <br />
              {q.explanation?.trim() || "No explanation has been added yet."}
            </div>
          </article>
        );
      })}
    </>
  );
}
function Tests8({ db, course, admin, close }) {
  const [list, setList] = useState(null),
    [view, set] = useState(null),
    [answers, answer] = useState([]),
    [error, fail] = useState(""),
    [busy, lock] = useState(false),
    [term, filter] = useState(""),
    [flag, mark] = useState([]);
  const call = (action, values = {}) =>
    study8(db, action, { ...values, course: course.id });
  const refresh = async () => setList(await call("tests"));
  const t = view?.t,
    mode = view?.mode;
  const change = (next = null) => {
    set(next);
    fail("");
    filter("");
    window.scrollTo(0, 0);
  };
  async function act(fn) {
    if (busy) return;
    fail("");
    lock(true);
    try {
      await fn();
    } catch (e) {
      fail(e.message);
      window.scrollTo(0, 0);
    } finally {
      lock(false);
    }
  }
  useEffect(() => {
    act(refresh);
  }, [course.id]);
  function start(test) {
    act(async () => {
      const q = await call("paper", { id: test.id });
      answer(q.map(() => []));
      mark([]);
      change({
        mode: "paper",
        t: test,
        q,
        nonce: crypto.randomUUID(),
        start: Date.now(),
      });
    });
  }
  function history(test) {
    act(async () =>
      change({
        mode: "history",
        t: test,
        rows: await call("history9", { id: test.id }),
      }),
    );
  }
  function score() {
    if (
      !confirm(
        "Submit this attempt? " +
          answers.filter((a) => !a.length).length +
          " unanswered. " +
          (admin ? "Preview scores are not saved." : "You can try again."),
      )
    )
      return;
    act(async () => {
      const result = await call("submit_test", {
        id: t.id,
        answers,
        nonce: view.nonce,
        elapsed: Math.max(0, Math.floor((Date.now() - view.start) / 1000)),
        rules: rules9(t),
      });
      change({ mode: "review", t, result });
      await refresh();
    });
  }
  function exit() {
    if (!view) return close();
    if (
      mode === "paper" &&
      answers.some((a) => a.length) &&
      !confirm(
        "Leave this attempt without submitting? Your choices will be lost.",
      )
    )
      return;
    change();
  }
  function save(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      node = e.currentTarget;
    const rules = {
      mode: f.get("mode"),
      plus: Number(f.get("plus")),
      minus: Number(f.get("minus")),
    };
    act(async () => {
      if (mode === "explain") {
        await call("explanations", {
          id: t.id,
          items: f.getAll("explanation"),
        });
      } else if (mode === "edit") {
        await call("settings9", { id: t.id, rules });
      } else {
        const file = f.get("paper");
        if (!file?.size || file.size > 1000000)
          throw new Error("Choose a JSON file under 1 MB.");
        let paper;
        try {
          paper = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
        } catch {
          throw new Error(
            "This file isn’t valid JSON. Check quotes and commas.",
          );
        }
        if (!Array.isArray(paper?.questions))
          throw new Error("Include a title and a questions array.");
        for (const q of paper.questions) {
          if (q && typeof q === "object" && !q.type)
            q.type = q.correct?.length === 1 ? "single" : "multi";
        }
        await call("import_test", { paper, rules });
        node.reset();
      }
      change();
      await refresh();
    });
  }
  return (
    <div className="testing8">
      <button className="link" onClick={exit} disabled={busy}>
        ← {view ? "Course tests" : "Back to topics"}
      </button>
      <small>{course.title}</small>
      <h1>{t?.title || "Course tests"}</h1>
      <Note error>{error}</Note>
      {busy && <p role="status">Working…</p>}
      {mode === "history" ? (
        <>
          <p>{view.rows.length} submissions · Most recent first</p>
          {admin && (
            <input
              type="search"
              value={term}
              aria-label="Search results"
              placeholder="Search by name or email"
              onChange={(e) => filter(e.target.value)}
            />
          )}
          {view.rows.map((r, i) =>
            !admin ||
            (r.name + " " + r.email)
              .toLowerCase()
              .includes(term.toLowerCase().trim()) ? (
              <section key={r.id || i} className="box">
                <div className="spread">
                  <b>
                    {admin
                      ? r.name || r.email
                      : "Attempt " + (view.rows.length - i)}
                  </b>
                  <strong>
                    {r.score} / {r.total}
                  </strong>
                </div>
                <p>
                  {admin && r.email + " · "}
                  {stamp(r.at)}
                </p>
                {r.legacy ? (
                  <p>V8 score only. No answer history was saved.</p>
                ) : (
                  <>
                    <p>
                      {r.good} correct · {r.wrong} wrong · {r.skipped} skipped ·{" "}
                      {mediaClock(r.elapsed)}
                    </p>
                    <button
                      className="quiet"
                      disabled={busy}
                      onClick={() =>
                        act(async () =>
                          change({
                            mode: "review",
                            t,
                            result: await call("review9", {
                              id: t.id,
                              attempt: r.id,
                            }),
                          }),
                        )
                      }
                    >
                      Review attempt
                    </button>
                  </>
                )}
              </section>
            ) : null,
          )}
        </>
      ) : mode === "review" ? (
        <>
          <div className="row">
            <button
              className="primary"
              disabled={busy}
              onClick={() => start(t)}
            >
              {admin ? "Preview test" : "Reattempt"}
            </button>
            <button
              className="quiet"
              disabled={busy}
              onClick={() => history(t)}
            >
              {admin ? "View results" : "Attempt history"}
            </button>
            <button className="link" onClick={close}>
              ← Back to topics
            </button>
          </div>
          <Review9 result={view.result} />
        </>
      ) : mode === "paper" ? (
        <>
          <p>{scheme9(t)}. For multiple correct, select the exact set.</p>
          <div className="row map9">
            {view.q.map((_, i) => (
              <button
                key={i}
                className={
                  flag.includes(i)
                    ? "flag9"
                    : answers[i]?.length
                      ? "primary"
                      : "quiet"
                }
                onClick={() =>
                  document
                    .getElementById("question9-" + i)
                    ?.scrollIntoView({ block: "center" })
                }
              >
                {i + 1}
              </button>
            ))}
          </div>
          {view.q.map((q, i) => (
            <fieldset key={i} className="box" id={"question9-" + i}>
              <legend>
                Q{i + 1} · {modes9[q.type]}
              </legend>
              <h3>{q.text}</h3>
              {q.options.map((o, j) => {
                const k = "ABCD"[j],
                  on = answers[i].includes(k);
                return (
                  <label
                    key={k}
                    className={"choice8" + (on ? " selected8" : "")}
                  >
                    <input
                      disabled={busy}
                      name={"q" + i}
                      type={q.type === "multi" ? "checkbox" : "radio"}
                      checked={on}
                      onChange={() =>
                        answer((prev) =>
                          prev.map((a, n) =>
                            i !== n
                              ? a
                              : q.type === "single"
                                ? [k]
                                : on
                                  ? a.filter((v) => v !== k)
                                  : [...a, k],
                          ),
                        )
                      }
                    />
                    <b>{k}</b>
                    {o}
                  </label>
                );
              })}
              <div className="spread">
                <button
                  className="link"
                  disabled={busy}
                  onClick={() =>
                    mark((old) =>
                      old.includes(i)
                        ? old.filter((v) => v !== i)
                        : [...old, i],
                    )
                  }
                >
                  {flag.includes(i)
                    ? "★ Marked for review"
                    : "☆ Mark for review"}
                </button>
                <button
                  className="link"
                  disabled={busy || !answers[i].length}
                  onClick={() =>
                    answer((prev) => prev.map((a, n) => (i !== n ? a : [])))
                  }
                >
                  Clear answer
                </button>
              </div>
            </fieldset>
          ))}
          <div className="spread box submit8">
            <b>
              {answers.filter((a) => a.length).length} / {answers.length}{" "}
              attempted
            </b>
            <button className="primary" disabled={busy} onClick={score}>
              Submit test
            </button>
          </div>
        </>
      ) : mode === "explain" ? (
        <form onSubmit={save}>
          {view.items.map((q, i) => (
            <section className="box" key={i}>
              <b>
                {i + 1}. {q.text}
              </b>
              <p>
                {q.correct
                  .map((k) => k + ". " + q.options["ABCD".indexOf(k)])
                  .join(" · ")}
              </p>
              <label>
                Explanation
                <textarea
                  defaultValue={q.explanation || ""}
                  name="explanation"
                  maxLength={3000}
                  rows={3}
                />
              </label>
            </section>
          ))}
          <button className="primary" disabled={busy}>
            Save explanations
          </button>
        </form>
      ) : mode === "edit" ? (
        <form className="box" onSubmit={save}>
          <Rules9 test={t} />
          <p>
            Saved attempts keep their original marks. Students with this paper
            open may need to restart.
          </p>
          <button className="primary" disabled={busy}>
            Save settings
          </button>
        </form>
      ) : (
        <>
          {admin && (
            <form className="box" onSubmit={save}>
              <h2>New test</h2>
              <label>
                Question paper · JSON
                <input
                  type="file"
                  name="paper"
                  accept=".json,application/json"
                  required
                />
              </label>
              <Rules9 />
              <p>
                Use a positive penalty or zero. Skipped answers score zero.
                Single and multiple modes require matching question types.
              </p>
              <button disabled={busy} className="primary">
                Import test
              </button>
            </form>
          )}
          {list?.length === 0 && <p>No tests available yet.</p>}
          {list?.map((x) => (
            <section key={x.id} className="box">
              <small>
                {x.total} questions{" "}
                {admin && (x.published ? "· Published" : "· Draft")}
              </small>
              <h2>{x.title}</h2>
              <p>{scheme9(x)}</p>
              <p>
                {x.attempts} {admin ? "submissions" : "attempts"}
                {!admin && x.best != null ? " · Best " + x.best + "%" : ""}
                {!admin && x.legacy != null
                  ? " · V8 score " + x.legacy + " / " + x.total
                  : ""}
              </p>
              <div className="row">
                <button
                  disabled={busy}
                  className="primary"
                  onClick={() => start(x)}
                >
                  {admin
                    ? "Preview test"
                    : x.attempts || x.legacy != null
                      ? "Reattempt"
                      : "Start test"}
                </button>
                {(admin || x.attempts > 0 || x.legacy != null) && (
                  <button
                    className="quiet"
                    disabled={busy}
                    onClick={() => history(x)}
                  >
                    {admin ? "View results" : "Attempt history"}
                  </button>
                )}
                {admin && (
                  <>
                    <button
                      disabled={busy}
                      className="quiet"
                      onClick={() => change({ mode: "edit", t: x })}
                    >
                      Marking scheme
                    </button>
                    <button
                      className="quiet"
                      disabled={busy}
                      onClick={() =>
                        act(async () =>
                          change({
                            mode: "explain",
                            t: x,
                            items: await call("explanations", { id: x.id }),
                          }),
                        )
                      }
                    >
                      Explanations
                    </button>
                    <button
                      disabled={busy}
                      className="quiet"
                      onClick={() =>
                        act(async () => {
                          await call("publish_test", {
                            id: x.id,
                            publish: !x.published,
                          });
                          await refresh();
                        })
                      }
                    >
                      {x.published ? "Hide test" : "Publish test"}
                    </button>
                  </>
                )}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
function Login({ client, status, error, user, go, retry, signOut }) {
  const [forgot, help] = useState(false);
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
      const returnTo = return8;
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
  if (forgot) return <MailForm8 client={client} back={() => help(false)} />;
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
      {!register && (
        <button
          type="button"
          className="link forgot8"
          onClick={() => help(true)}
        >
          Forgot password?
        </button>
      )}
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
        <Note>Sign in and choose your class to see matching courses.</Note>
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
    query(
      "notes",
      "id,title,position,file_reference,aimers_chapter_id,aimers_topic8",
    ),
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
// Only the Wispbyte reader uses this transport. Start with one aligned block.
// Avoid a full GET that a reverse proxy could buffer before sending any bytes.
const pdfBlock8 = 256 * 1024;
class NoteIssue8 extends Error {}
async function telegramPdf8(pdf, url, size, control, progress, failed) {
  const signal = control.signal;
  const chunkSize = size > 4 * 1024 * 1024 ? 65536 : pdfBlock8;
  const stop = (message) => {
    throw new NoteIssue8(message);
  };
  let received = 0;
  async function part(begin, end) {
    if (signal.aborted) throw new Error("Closed");
    const r = await fetch(url, {
      credentials: "omit",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      headers: { Range: "bytes=" + begin + "-" + (end - 1) },
      signal,
    });
    if (r.status === 401 || r.status === 403)
      stop("PDF access expired. Retry to check your access again.");
    if (r.status === 415) stop("This attachment is not a valid PDF.");
    if (r.status === 504)
      stop("Telegram took too long to send the PDF. Retry.");
    if (r.status === 429 || r.status === 503)
      stop("The file server is busy. Please retry shortly.");
    if (r.status !== 206 && !(begin === 0 && r.status === 200))
      stop("PDF request failed (HTTP " + r.status + "). Retry.");
    if (!/^application\/pdf\b/i.test(r.headers.get("Content-Type") || ""))
      stop("The server did not return a PDF. Check the Wispbyte update.");
    const span = r.headers
      .get("Content-Range")
      ?.match(/^bytes (\d+)-(\d+)\/(\d+)$/i);
    if (r.status === 206 && span) {
      if (
        +span[1] !== begin ||
        (size && size !== +span[3]) ||
        +span[2] + 1 !== Math.min(end, +span[3])
      )
        stop("This PDF changed. Reopen it from the course.");
      size = +span[3];
    }
    const bytes = new Uint8Array(await r.arrayBuffer());
    if (r.status === 200) size = size || bytes.length;
    if (r.status === 206 && !size && bytes.length < end - begin && !begin)
      size = bytes.length;
    if (!Number.isSafeInteger(size) || size < 5)
      stop("Missing PDF size. Check the Wispbyte update.");
    if (
      bytes.length !== (r.status === 200 ? size : Math.min(end, size) - begin)
    )
      stop("The PDF transfer was incomplete. Retry.");
    if (begin === 0 && String.fromCharCode(...bytes.subarray(0, 5)) !== "%PDF-")
      stop("The server did not return a valid PDF.");
    received += bytes.length;
    progress(received, size);
    return bytes;
  }
  const first = await part(0, chunkSize);
  if (first.length === size) return { data: first };
  const range = new pdf.PDFDataRangeTransport(size, first, true);
  // A single sequential pipeline per reader keeps concurrent request counts low.
  let queue = Promise.resolve();
  range.requestDataRange = (start, end) => {
    queue = queue
      .then(async () => {
        if (signal.aborted) return;
        const bytes = new Uint8Array(end - start);
        for (let offset = start; offset < end; ) {
          const boundary = offset - (offset % pdfBlock8) + pdfBlock8;
          const chunk = await part(offset, Math.min(end, boundary));
          bytes.set(chunk, offset - start);
          offset += chunk.length;
        }
        if (!signal.aborted) range.onDataRange(start, bytes);
      })
      .catch(failed);
  };
  range.abort = () => control.abort();
  return {
    range,
    rangeChunkSize: chunkSize,
    disableStream: true,
    disableAutoFetch: true,
  };
}

function Reader8({
  url,
  title,
  close,
  msg,
  refresh,
  telegram = false,
  size = 0,
  preparing,
}) {
  const outer = useRef(),
    stage = useRef(),
    surface = useRef(),
    runtime = useRef(null);
  const [doc, open] = useState(null),
    [p, page] = useState(1),
    [z, zoom] = useState(1),
    [w, width] = useState(0),
    [err, fail] = useState(""),
    [pending, wait] = useState(true),
    [status, report] = useState(""),
    [full, expand] = useState(false),
    [attempt, retry] = useState(0);
  const recover = () => {
    fail("");
    wait(true);
    retry((n) => n + 1);
    refresh?.();
  };
  useEffect(() => {
    const body = document.body,
      old = body.style.overflow;
    body.style.overflow = "hidden";
    const measure = () =>
      width(stage.current?.clientWidth || window.innerWidth || 1);
    measure();
    const watch =
      typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    watch?.observe(stage.current);
    window.addEventListener("resize", measure);
    function check() {
      expand(
        !!(document.fullscreenElement || document.webkitFullscreenElement),
      );
      measure();
    }
    function key(e) {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "ArrowRight")
        page((i) => Math.min(doc?.numPages || 1, i + 1));
      if (e.key === "ArrowLeft") page((i) => Math.max(1, i - 1));
      if (
        e.key === "Escape" &&
        !document.fullscreenElement &&
        !document.webkitFullscreenElement
      )
        close();
    }
    document.addEventListener("fullscreenchange", check);
    document.addEventListener("webkitfullscreenchange", check);
    window.addEventListener("keydown", key);
    return () => {
      body.style.overflow = old;
      watch?.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("fullscreenchange", check);
      document.removeEventListener("webkitfullscreenchange", check);
      window.removeEventListener("keydown", key);
    };
  }, [doc]);
  useEffect(() => {
    open(null);
    fail("");
    report("");
    wait(true);
    if (!url) {
      if (msg) return;
      const timer = setTimeout(() => {
        fail(
          "The file link is taking too long. Check your connection and retry.",
        );
        wait(false);
      }, 45000);
      return () => clearTimeout(timer);
    }
    const control = new AbortController();
    let live = true,
      task,
      clock,
      working = true,
      source = "viewer";
    const dispose = () => {
      if (!live) return;
      live = false;
      clearTimeout(clock);
      control.abort();
      task?.destroy().catch(() => {});
      runtime.current = null;
    };
    const problem = (e) => {
      if (!live) return;
      const hint =
        e instanceof NoteIssue8
          ? e.message
          : e?.name === "PasswordException"
            ? "These notes require a PDF password. Use Open PDF."
            : e?.name === "InvalidPDFException"
              ? "The file is damaged or is not a PDF."
              : source === "viewer"
                ? "PDF viewer could not start. Use Open PDF or reload the site."
                : source === "file"
                  ? "PDF transfer failed. Check your connection and retry."
                  : "PDF preview failed. Retry or use Open PDF.";
      dispose();
      open(null);
      wait(false);
      fail(hint);
    };
    const busy = (text) => {
      if (!live) return;
      working = true;
      report(text);
      clearTimeout(clock);
      clock = setTimeout(
        () =>
          problem(
            new NoteIssue8(
              source === "viewer"
                ? "Viewer startup timed out. Use Open PDF."
                : source === "file"
                  ? "PDF transfer stalled. Retry or use Open PDF."
                  : "Page rendering timed out. Retry or use Open PDF.",
            ),
          ),
        30000,
      );
    };
    const progress = (bytes, total) => {
      if (working && bytes > 0) {
        source = "file";
        busy(
          "Reading notes · " +
            Math.ceil(bytes / 1024).toLocaleString() +
            " KB" +
            (total > 0
              ? " of " + Math.ceil(total / 1024).toLocaleString() + " KB"
              : ""),
        );
      }
    };
    runtime.current = {
      busy(text) {
        source = "page";
        busy(text);
      },
      done() {
        working = false;
        clearTimeout(clock);
      },
      problem,
    };
    (async () => {
      busy("Starting PDF viewer…");
      const pdf = await import(/* @vite-ignore */ moduleURL8);
      if (!live) return;
      pdf.GlobalWorkerOptions.workerSrc = workerURL8;
      source = "file";
      busy(telegram ? "Fetching notes from Telegram…" : "Loading PDF…");
      const input = telegram
        ? await telegramPdf8(pdf, url, size, control, progress, problem)
        : { url, rangeChunkSize: pdfBlock8 };
      if (!live) return;
      source = "page";
      task = pdf.getDocument({
        ...input,
        isEvalSupported: false,
        enableXfa: false,
        useWasm: false,
        withCredentials: false,
        isOffscreenCanvasSupported: false,
      });
      if (!telegram)
        task.onProgress = ({ loaded, total }) => progress(loaded, total);
      const file = await task.promise;
      if (live) {
        page((n) => Math.min(file.numPages, n));
        open(file);
      }
    })().catch(problem);
    return dispose;
  }, [url, attempt, telegram, size, msg]);
  useEffect(() => {
    const host = runtime.current;
    if (!doc || !w || !host) return;
    let live = true,
      render;
    const canvas = surface.current;
    wait(true);
    fail("");
    host.busy("Rendering page " + p + "…");
    (async () => {
      const sheet = await doc.getPage(p);
      if (!live) return;
      const size = sheet.getViewport({ scale: 1 }),
        css = Math.max(1, Math.floor(w * z)),
        scale = css / size.width;
      const resolution = Math.min(
        scale * Math.min(window.devicePixelRatio || 1, 2),
        Math.sqrt(7200000 / (size.width * size.height)),
        4096 / Math.max(size.width, size.height),
      );
      const box = sheet.getViewport({ scale: resolution });
      canvas.width = Math.ceil(box.width);
      canvas.height = Math.ceil(box.height);
      canvas.style.width = css + "px";
      canvas.style.height = "auto";
      stage.current.scrollTop = stage.current.scrollLeft = 0;
      render = sheet.render({
        canvasContext: canvas.getContext("2d"),
        viewport: box,
      });
      await render.promise;
      if (live) {
        host.done();
        wait(false);
      }
    })().catch((e) => {
      if (live) host.problem(e);
    });
    return () => {
      live = false;
      render?.cancel();
    };
  }, [doc, w, z, p]);
  async function fullscreen8() {
    const el = outer.current;
    try {
      if (full)
        await (document.exitFullscreen || document.webkitExitFullscreen).call(
          document,
        );
      else await (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
    } catch {
      fail(
        "Using the full browser window. Use Open PDF if your browser blocks fullscreen.",
      );
    }
  }
  return (
    <section ref={outer} className="reader8" aria-label="PDF reader">
      <div className="pdfbar8">
        <button onClick={close} aria-label="Back to topic">
          <ArrowLeft />
        </button>
        <strong>{title}</strong>
        {url && (
          <a
            className="amPDF"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open PDF ↗
          </a>
        )}
        {(document.fullscreenEnabled || document.webkitFullscreenEnabled) && (
          <button onClick={fullscreen8} aria-label="Toggle fullscreen">
            {full ? <Minimize /> : <Maximize />}
          </button>
        )}
      </div>
      <div ref={stage} className="sheet8">
        {msg || err ? (
          <div className="pdfNotice8">
            <p role="alert">{msg || err}</p>
            <button type="button" onClick={recover}>
              Retry PDF
            </button>
          </div>
        ) : (
          pending && (
            <p role="status">
              {url
                ? status || "Loading PDF…"
                : preparing || "Checking file access…"}
            </p>
          )
        )}
        <canvas
          hidden={!doc || pending}
          ref={surface}
          aria-label={"Page " + p}
        />
      </div>
      <div className="pdfbar8 bottom8">
        <button
          aria-label="Previous page"
          disabled={p <= 1}
          onClick={() => page(p - 1)}
        >
          <ChevronLeft />
        </button>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = +e.target.elements.pg.value;
            if (Number.isInteger(n) && n > 0 && n <= doc?.numPages) page(n);
          }}
        >
          <input
            name="pg"
            key={p}
            aria-label="Page number"
            type="number"
            min={1}
            max={doc?.numPages || 1}
            defaultValue={p}
            onBlur={(e) => {
              if (e.target.value && e.target.validity.valid)
                page(+e.target.value);
              else e.target.value = p;
            }}
          />{" "}
          / {doc?.numPages || "–"}
        </form>
        <button
          aria-label="Next page"
          disabled={!doc || p >= doc.numPages}
          onClick={() => page(p + 1)}
        >
          <ChevronRight />
        </button>
        <button
          aria-label="Zoom out"
          disabled={z === 1}
          onClick={() => zoom(z - 0.25)}
        >
          <ZoomOut />
        </button>
        <button onClick={() => zoom(1)} aria-label="Fit width">
          {Math.round(z * 100)}%
        </button>
        <button
          aria-label="Zoom in"
          disabled={z >= 3}
          onClick={() => zoom(z + 0.25)}
        >
          <ZoomIn />
        </button>
        <button aria-label="Refresh PDF" onClick={recover}>
          <RefreshCw size={18} />
        </button>
      </div>
    </section>
  );
}
const saveLocal8 = (key, value) => {
  try {
    localStorage.setItem("aimers8:" + key, JSON.stringify(value));
  } catch {}
};
const local8 = (key) => {
  try {
    return JSON.parse(localStorage.getItem("aimers8:" + key));
  } catch {
    return null;
  }
};
function VideoPage({ view, children }) {
  const {
    course,
    chapter,
    title,
    close,
    next,
    position,
    total,
    queue = [],
    notes = [],
    memory,
  } = view;
  const [section, toggle] = useState("Lectures");
  const [star, setStar] = useState(() => !!local8(memory + ":saved"));
  const current = useRef();
  useEffect(() => {
    const c = current.current;
    if (c) c.parentNode.scrollTop = Math.max(0, c.offsetTop - 55);
  }, [position, section]);
  return (
    <section className="amViewer a62screen watch8">
      <div className="a62route">
        <button
          className="a62back"
          aria-label="Back to classroom"
          onClick={close}
        >
          <ArrowLeft size={19} />
          <span>{course}</span>
        </button>
        <span className="a62count">
          {position} / {total}
        </span>
      </div>
      <div className="theater8">
        <div className="film8">
          {children}
          <div className="spread title8">
            <div>
              <small>{chapter}</small>
              <h2>{title}</h2>
            </div>
            <button
              aria-pressed={star}
              className="quiet"
              onClick={() => {
                saveLocal8(memory + ":saved", !star);
                setStar(!star);
              }}
            >
              <Bookmark size={18} fill={star ? "currentColor" : "none"} />{" "}
              {star ? "Saved" : "Save"}
            </button>
          </div>
          {next && (
            <button className="go8" onClick={next.go}>
              <span>
                <small>Up next</small>
                <strong>{next.title}</strong>
              </span>
              <ArrowRight size={20} />
            </button>
          )}
        </div>
        <aside className="queue8">
          <div className="row">
            {["Lectures", "Notes"].map((t) => (
              <button
                aria-pressed={section === t}
                key={t}
                onClick={() => toggle(t)}
              >
                {t} · {t === "Notes" ? notes.length : queue.length}
              </button>
            ))}
          </div>
          <div>
            {(section === "Notes" ? notes : queue).map((x, i) => (
              <button
                className="q8"
                key={i}
                ref={x.active ? current : null}
                aria-current={x.active ? "true" : undefined}
                onClick={x.go}
              >
                {x.active ? (
                  <MonitorPlay size={19} />
                ) : section === "Notes" ? (
                  <FileText size={18} />
                ) : (
                  <span>{String(i + 1).padStart(2, "0")}</span>
                )}
                {x.title}
              </button>
            ))}
            {section === "Notes" && !notes.length && (
              <p>No notes for this topic yet.</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

function MediaDeck({
  memory,
  src,
  title,
  initial = 0,
  resume = false,
  onPosition,
  onRun,
  onFailure,
  onStall9,
}) {
  const lastWrite8 = useRef(-1);
  const stalled9 = useRef(0);
  useEffect(() => {
    if (!onStall9) return;
    const timer = setInterval(() => {
      const v = video.current;
      if (!v || v.paused || v.ended || document.hidden || v.readyState >= 3) {
        stalled9.current = 0;
        return;
      }
      if (!stalled9.current) stalled9.current = Date.now();
      else if (Date.now() - stalled9.current > 18000) {
        stalled9.current = 0;
        onStall9();
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [src, onStall9]);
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
    const begin = initial || Number(local8(memory + ":time")) || 0;
    if (begin > 0 && begin < el.duration - 4) move(begin);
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
    if (memory && t > 0 && Math.floor(t / 5) !== lastWrite8.current) {
      lastWrite8.current = Math.floor(t / 5);
      saveLocal8(memory + ":time", el.duration - t < 4 ? 0 : Math.floor(t));
    }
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
  noteTopics = [],
  noteTarget = "general",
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
    const noteSection = String(f.get("noteSection") || "general");
    if (kind === "note") {
      const chosen = noteTopics.find((t) => t.key === noteSection);
      if (noteSection !== "general" && !chosen)
        return setErr("Choose an available topic.");
      values.aimers_topic8 = chosen?.tg ? chosen.key : null;
      values.aimers_chapter_id = chosen?.chapter?.id || null;
    }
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
      if (kind === "lecture" && picked) {
        try {
          const cover = await capture9(picked, true);
          await portal(db, "set_poster", {
            course: course.id,
            item: id,
            ...cover,
          });
        } catch {
          window.alert(
            "Lecture saved. Use Change preview to add its cover and duration.",
          );
        }
      }
      await saved(
        kind,
        id,
        kind === "note" ? noteSection : parent,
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
      {kind === "note" && (
        <label>
          Save PDF to
          <select
            name="noteSection"
            aria-label="Save PDF to"
            disabled={busy}
            defaultValue={
              noteTopics.some((t) => t.key === noteTarget)
                ? noteTarget
                : "general"
            }
          >
            <option value="general">Course notes</option>
            {noteTopics.map((t) => (
              <option key={t.key} value={t.key}>
                {t.name}
                {t.tg ? " · Imported" : " · Manual"}
              </option>
            ))}
          </select>
        </label>
      )}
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
              : "Students will find this PDF in the selected topic."}{" "}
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
            memory={view.memory}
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
    <Reader8
      title={media.row.title}
      url={url}
      close={close}
      msg={msg === "Checking access…" ? "" : msg}
      refresh={() => {
        set("");
        say("Checking access…");
        inc((n) => n + 1);
      }}
    />
  );
}
function Viewer({ db, course, media, close, view }) {
  const [url, setURL] = useState("");
  const [error, setError] = useState("");
  const spec = kinds[media.kind];
  const [reload, reopen] = useState(0);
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
  }, [db, course.id, media, spec, reload]);
  if (media.kind === "lecture")
    return (
      <VideoPage view={view}>
        {!url && !error && <p role="status">Opening your video…</p>}
        <Note error>{error}</Note>
        {url && (
          <MediaDeck memory={view.memory} src={url} title={media.row.title} />
        )}
      </VideoPage>
    );
  return (
    <Reader8
      title={media.row.title}
      url={url}
      close={close}
      msg={error}
      preparing="Loading course file…"
      refresh={() => {
        setError("");
        setURL("");
        reopen((n) => n + 1);
      }}
    />
  );
}
// Only short course permissions go to the video host. No account token is sent.
const streamHost7 = "https://aimers-test.wisp.uno";
// Put only your own HTTPS Wispbyte origins in the optional Pages build variable.
const backups9 = [
  ...new Set(
    (import.meta.env.VITE_AIMERS_BACKUPS || "")
      .split(",")
      .map((u) => u.trim().replace(/\/$/, ""))
      .filter(
        (u) => /^https:\/\/[a-z0-9-]+\.wisp\.uno$/.test(u) && u !== streamHost7,
      ),
  ),
].slice(0, 2);
const down9 = new Map();
function fail9(message, status) {
  return Object.assign(new Error(message), { status });
}
async function libraryCall7(db, course, op, item = "", extra = {}, opts = {}) {
  const action = ["play", "list", "status", "previews", "stats"].includes(op);
  const primary = streamHost7;
  const pin = opts?.pin;
  const pool = pin ? [pin] : action ? [primary, ...backups9] : [primary];
  if (pool.length > 1 && op === "play") {
    const offset = Math.floor(Math.random() * pool.length);
    pool.push(...pool.splice(0, offset));
  }
  if (op === "play" || op === "previews")
    pool.sort(
      (a, b) =>
        Number((down9.get(a) || 0) > Date.now()) -
        Number((down9.get(b) || 0) > Date.now()),
    );
  let last;
  for (const host of pool) {
    if (opts?.signal?.aborted) throw fail9("Request cancelled.", 0);
    const controller = new AbortController();
    const cancel = () => controller.abort();
    opts?.signal?.addEventListener("abort", cancel, { once: true });
    let timer,
      authorized = false;
    try {
      const rpc = db.rpc("aimers7_pass", {
        p_course: course.id,
        p_action: op,
        p_item: item,
      });
      const { data, error } = await Promise.race([
        rpc.abortSignal ? rpc.abortSignal(controller.signal) : rpc,
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            cancel();
            reject(fail9("Course check timed out. Please retry.", 0));
          }, 12000);
        }),
      ]);
      clearTimeout(timer);
      if (error || !data) {
        if (error?.message?.startsWith("AIMERS:") || error?.code === "42501")
          throw fail9("Check your enrollment and sign in again.", 403);
        throw fail9("Could not reach the course service. Retry shortly.", 0);
      }
      if (controller.signal.aborted) throw fail9("Request cancelled.", 0);
      authorized = true;
      opts?.locating?.();
      timer = setTimeout(
        cancel,
        op === "renew"
          ? 9000
          : pool.length > 1
            ? 11500
            : opts?.pdf
              ? 27000
              : op === "play"
                ? 23000
                : 45000,
      );
      const res = await fetch(host + "/api/v7", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ op, item, pass: data, ...extra }),
        credentials: "omit",
        redirect: "error",
        referrerPolicy: "no-referrer",
        cache: "no-store",
        signal: controller.signal,
      });
      const out = await res.json();
      if (!res.ok)
        throw fail9(out.error || "Course service unavailable.", res.status);
      if (op === "play") {
        if (!/^[a-zA-Z0-9_-]{43}$/.test(out?.key || ""))
          throw fail9("Invalid file response.", 502);
        out.origin9 = host;
      }
      if (!pin && op === "play") down9.delete(host);
      return out;
    } catch (err) {
      const e =
        err.status != null
          ? err
          : fail9("Connection interrupted. Retry shortly.", 0);
      if (!authorized || !action || pin || opts?.signal?.aborted) throw e;
      if (
        e.status >= 400 &&
        e.status < 500 &&
        e.status !== 429 &&
        e.status !== 408 &&
        host === primary
      )
        throw e;
      if (e.status === 429) throw e;
      if (!e.status || e.status >= 500) down9.set(host, Date.now() + 60000);
      last = e;
    } finally {
      clearTimeout(timer);
      opts?.signal?.removeEventListener("abort", cancel);
    }
  }
  throw last || fail9("The file service is unavailable.", 503);
}
function Stream7({ db, course, row, view, pdf = false }) {
  const [active, set] = useState(null),
    [issue, fail] = useState(""),
    [step, status] = useState("Checking course access…");
  const [restart, reset] = useState(0);
  const pos = useRef(0),
    running = useRef(false),
    reconnect = useRef(null);
  const retry = () => {
    fail("");
    set(null);
    reset((n) => n + 1);
  };
  useEffect(() => {
    let alive = true,
      timer,
      busy = false,
      session,
      renewFailures = 0,
      attempts = [],
      renewed = 0;
    const controller = new AbortController();
    const options = { signal: controller.signal, pdf };
    function stop(error) {
      if (!alive) return;
      clearTimeout(timer);
      fail(error.message || "Could not load course materials.");
      set(null);
      session = null;
      status("");
    }
    const later = (fn, ms) => {
      clearTimeout(timer);
      if (alive) timer = setTimeout(fn, ms);
    };
    async function play() {
      if (!alive || busy) return;
      clearTimeout(timer);
      busy = true;
      try {
        const grant = await libraryCall7(
          db,
          course,
          "play",
          row.id,
          {},
          {
            ...options,
            locating: () => {
              if (alive)
                status(pdf ? "Finding notes on Telegram…" : "Opening lecture…");
            },
          },
        );
        if (!alive) return;
        session = grant;
        renewFailures = 0;
        renewed = Date.now();
        set(grant);
        status("");
        fail("");
        later(renew, 34000);
      } catch (e) {
        if (!alive) return;
        if ((!e.status || e.status >= 500) && attempts.length < 2) {
          attempts.push(Date.now());
          status("Reconnecting…");
          later(play, 3000);
        } else stop(e);
      } finally {
        busy = false;
      }
    }
    function reconnectNow() {
      if (!alive || busy || !session) return false;
      attempts = attempts.filter((t) => Date.now() - t < 90000);
      if (attempts.length >= 3) {
        stop(new Error("Playback interrupted. Tap Reconnect player."));
        return false;
      }
      attempts.push(Date.now());
      down9.set(session.origin9, Date.now() + 60000);
      session = null;
      set(null);
      status("Reconnecting at " + mediaClock(pos.current) + "…");
      later(play, 350);
      return true;
    }
    reconnect.current = reconnectNow;
    async function renew() {
      if (!alive || busy || !session) return;
      busy = true;
      clearTimeout(timer);
      try {
        await libraryCall7(
          db,
          course,
          "renew",
          session.key,
          {},
          { ...options, pin: session.origin9 },
        );
        if (alive) {
          renewFailures = 0;
          renewed = Date.now();
          status("");
          later(renew, 34000);
        }
      } catch (e) {
        if (!alive) return;
        if (
          e.status === 403 &&
          !e.message?.startsWith("Playback session ended")
        ) {
          stop(e);
          return;
        }
        if (e.status === 429) {
          stop(e);
          return;
        }
        if (
          ++renewFailures < 2 &&
          Date.now() - renewed < 55000 &&
          e.status !== 403
        ) {
          later(renew, 2500);
          return;
        }
        busy = false;
        reconnectNow();
      } finally {
        busy = false;
      }
    }
    function wake() {
      if (!alive || document.hidden || busy || !session) return;
      if (Date.now() - renewed > 72000) reconnectNow();
      else if (Date.now() - renewed > 24000) renew();
    }
    later(play, 50);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("online", wake);
    return () => {
      alive = false;
      clearTimeout(timer);
      controller.abort();
      reconnect.current = null;
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("online", wake);
    };
  }, [db, course.id, row.id, restart, pdf]);
  const url = active
    ? active.origin9 + (pdf ? "/pdf/" : "/lecture/") + active.key
    : "";
  if (pdf)
    return (
      <Reader8
        title={row.title}
        telegram
        size={active?.size || 0}
        preparing={step}
        url={url}
        close={view.close}
        msg={issue}
        refresh={retry}
      />
    );
  return (
    <VideoPage view={view}>
      {active ? (
        <MediaDeck
          key={active.key}
          memory={view.memory}
          title={row.title}
          src={url}
          initial={pos.current}
          resume={running.current}
          onRun={(v) => {
            running.current = v;
          }}
          onPosition={(t) => {
            if (t > 0) pos.current = t;
          }}
          onFailure={(err) => err?.code !== 3 && reconnect.current?.()}
          onStall9={() => reconnect.current?.()}
        />
      ) : (
        !issue && <p role="status">{step || "Opening lecture…"}</p>
      )}
      <Note error>{issue}</Note>
      {(active || issue) && (
        <div className="row">
          <button className="quiet" onClick={retry}>
            Reconnect player
          </button>
        </div>
      )}
    </VideoPage>
  );
}
// Keep the two data sources independent. A video-host outage must not hide manual materials.
function useCatalog8(db, course, paused) {
  const [info, update] = useState(null),
    [error, report] = useState(""),
    [pending, wait] = useState(false);
  const revision = useRef(0);
  async function send(op = "list", extra = {}) {
    const n = ++revision.current;
    wait(true);
    report("");
    try {
      let r = await libraryCall7(db, course, op, "", extra);
      if (n !== revision.current) return;
      if (r.linked && !r.topics) r = await libraryCall7(db, course, "list");
      if (n === revision.current) {
        update(r);
        return r;
      }
    } catch (e) {
      if (n === revision.current) report(e.message);
    } finally {
      if (n === revision.current) wait(false);
    }
  }
  useEffect(() => {
    const t = setTimeout(() => send(), 15);
    return () => {
      clearTimeout(t);
      revision.current++;
    };
  }, [course.id, db]);
  useEffect(() => {
    if (!info || error || paused || pending) return;
    let active = true;
    const poll = async () => {
      if (document.hidden) {
        if (active) update({ ...info });
        return;
      }
      try {
        const result = await libraryCall7(db, course, "status");
        if (!active) return;
        if (
          result.linked &&
          (!info.linked ||
            result.rev !== info.rev ||
            result.library !== info.library)
        )
          await send();
        else update({ ...result, topics: result.linked ? info.topics : [] });
      } catch (e) {
        if (active) report(e.message);
      }
    };
    const t = setTimeout(poll, info.syncing || info.command ? 4500 : 45000);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [paused, pending, info, error, db, course.id]);
  return { info, error, pending, send };
}
function TelegramTools8({ lib, start7 }) {
  const { info: t, pending, send } = lib;
  const [link, setLink] = useState(start7 || ""),
    [copied, copy] = useState(false);
  if (!t) return null;
  if (t.version !== 8)
    return (
      <Note error>
        Update the video server to AIMERS 8 to manage topics and PDF notes.
      </Note>
    );
  const scanning = t.pdfGoal > t.pdfDone;
  if (!t.linked)
    return t.owner ? (
      <div className="box connect8">
        <small>Telegram · one group per course</small>
        <h3>Connect your lecture group</h3>
        <p>
          Use a dedicated supergroup where trusted staff post material you can
          share. Add @{t.bot || "your bot"}, then paste an old MP4 or PDF post
          link.
        </p>
        <label>
          Old post link
          <input
            type="url"
            value={link}
            placeholder="https://t.me/c/…/…"
            autoCapitalize="none"
            onChange={(e) => setLink(e.target.value)}
          />
        </label>
        <button
          className="primary"
          disabled={!link.trim() || pending || !t.online}
          onClick={() => {
            copy(false);
            send("bind", { link: link.trim() });
          }}
        >
          Get connection code
        </button>
        {t.command && (
          <>
            <p>
              Send this as a named admin in the same group within 10 minutes.
            </p>
            <code>{t.command}</code>
            <button
              className="quiet"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(t.command);
                  copy(true);
                } catch {
                  copy(false);
                }
              }}
            >
              {copied ? "Copied" : "Copy command"}
            </button>
            <p role="status">Waiting for Telegram confirmation…</p>
          </>
        )}
        <Note error>{t.notice}</Note>
      </div>
    ) : (
      <p>The academy owner can link this course to a Telegram group.</p>
    );
  return (
    <div className="box connect8">
      <div className="spread">
        <small>
          {t.live ? "Shared with enrolled students" : "Staff preview"}
        </small>
        <b>
          {t.count} videos · {t.pdfCount} PDFs
        </b>
      </div>
      <p className="fine">
        {t.ready ? "Scan complete" : "Reading posts"} · {t.cursor} / {t.last}{" "}
        post IDs · {t.missing} empty or unavailable
      </p>
      {scanning && (
        <>
          <label>
            Finding older PDFs · {t.pdfDone} / {t.pdfGoal}
            <progress value={t.pdfDone} max={t.pdfGoal} />
          </label>
        </>
      )}
      <Note error>{t.problem || t.pdfError}</Note>
      <div className="row">
        {t.owner &&
          (t.live ? (
            <button
              className="quiet"
              disabled={pending}
              onClick={() => send("hide")}
            >
              Hide Telegram content
            </button>
          ) : (
            <button
              className="primary"
              disabled={
                !t.ready ||
                !!t.problem ||
                !!t.pdfError ||
                scanning ||
                pending ||
                !(t.count + t.pdfCount)
              }
              onClick={() => {
                if (
                  confirm(
                    "Share all current and future Telegram lectures and PDFs with enrolled students?",
                  )
                )
                  send("show", { withNotes: true });
              }}
            >
              Share with enrolled students
            </button>
          ))}
        {t.owner && t.live && (
          <button
            className={t.pdfPublic ? "quiet" : "primary"}
            disabled={pending || (!t.pdfPublic && (scanning || !!t.pdfError))}
            onClick={() => {
              if (
                t.pdfPublic ||
                confirm(
                  "Share all current and future Telegram PDFs with enrolled students?",
                )
              )
                send(t.pdfPublic ? "pdfhide" : "pdfshow");
            }}
          >
            {t.pdfPublic ? "Hide Telegram PDFs" : "Share PDFs"}
          </button>
        )}
        {!t.syncing && (
          <button
            className="quiet"
            disabled={pending}
            onClick={() => send("scanpdf")}
          >
            {t.pdfError ? "Resume PDF scan" : "Scan older PDFs"}
          </button>
        )}
        {t.owner && !t.syncing && (t.problem || !t.live) && (
          <button
            className="quiet"
            disabled={pending}
            onClick={() => send("retry")}
          >
            {t.problem ? "Resume import" : "Rescan group"}
          </button>
        )}
      </div>
      {t.live && !t.pdfPublic && (
        <p>
          Telegram PDFs are in staff preview. The owner can share them after
          checking the list.
        </p>
      )}
      {t.owner && (
        <p className="fine">
          Missed posts? Send /sync@{t.bot} in the linked group and refresh the
          course.
        </p>
      )}
      {t.owner && !t.live && (
        <details>
          <summary>Disconnect group</summary>
          <p>
            This clears the index and custom lesson assignments. Your Telegram
            files stay in place.
          </p>
          <button
            className="link"
            disabled={pending}
            onClick={() => {
              if (
                confirm(
                  "Clear this group's local index and lesson assignments?",
                )
              )
                send("unlink");
            }}
          >
            Disconnect
          </button>
        </details>
      )}
    </div>
  );
}

function combine8(data, info, admin) {
  const groups = new Map();
  for (const t of info?.topics || []) {
    const id = "t:" + info.library + ":" + t.id;
    groups.set(id, {
      ...t,
      key: id,
      tg: true,
      videos: t.videos.map((x) => ({ ...x, tg: true })),
      notes: (t.notes || []).map((x) => ({ ...x, tg: true })),
    });
  }
  const add = (key, name, chapter) => {
    if (!groups.has(key))
      groups.set(key, { key, name, chapter, notes: [], videos: [] });
    return groups.get(key);
  };
  for (const c of data?.chapters || [])
    add("m:" + c.id, c.aimers_flat ? "Course lectures" : c.title, c);
  for (const v of data?.lectures || [])
    groups.get("m:" + v.chapter_id)?.videos.push(v);
  for (const note of data?.notes || []) {
    const g = note.aimers_topic8
      ? groups.get(note.aimers_topic8)
      : groups.get("m:" + note.aimers_chapter_id);
    if (g) g.notes.push(note);
    else if (!note.aimers_topic8)
      add("general", "Course notes").notes.push(note);
    else if (admin) add("unplaced", "Notes to reassign").notes.push(note);
  }
  return [...groups.values()].filter(
    (t) =>
      t.notes.length || t.videos.length || (admin && (t.lesson || t.chapter)),
  );
}
const plural8 = (n, s) => n + " " + s + (n === 1 ? "" : "s");
function summary8(t) {
  return (
    [
      t.videos.length && plural8(t.videos.length, "lecture"),
      t.notes.length && plural8(t.notes.length, "PDF"),
    ]
      .filter(Boolean)
      .join(" · ") || "Empty"
  );
}
function Organizer8({ picked, setPicked, filtered, active, lib, finish }) {
  const [mode, change] = useState("new"),
    [target, setTarget] = useState(""),
    [name, setName] = useState("");
  const available = lib.info.topics.filter(
    (t) => t.lesson && t.id !== active.id,
  );
  const ids = filtered.filter((x) => x.tg).map((x) => x.id);
  const all = !!ids.length && ids.every((x) => picked.has(x));
  const valid =
    picked.size &&
    picked.size <= 2500 &&
    (mode === "new" ? name.trim() : mode === "move" ? target : true);
  async function save() {
    if (!valid || lib.pending) return;
    const result = await lib.send("organize", {
      mode,
      ids: [...picked],
      name: name.trim(),
      target,
      library: lib.info.library,
    });
    if (result) finish(result);
  }
  return (
    <div className="box editor8" id="organize8">
      <div className="spread">
        <strong>{picked.size} selected</strong>
        <button className="link" onClick={() => setPicked(null)}>
          Cancel
        </button>
      </div>
      <div className="row">
        <button
          className="link"
          disabled={!ids.length}
          onClick={() => {
            let next = new Set(picked);
            ids.forEach((id) => (all ? next.delete(id) : next.add(id)));
            setPicked(next);
          }}
        >
          {all ? "Deselect matching" : "Select matching"} ({ids.length})
        </button>
        {!!picked.size && (
          <button className="link" onClick={() => setPicked(new Set())}>
            Clear selection
          </button>
        )}
      </div>
      <div className="row">
        <label>
          Action
          <select value={mode} onChange={(e) => change(e.target.value)}>
            <option value="new">Create lesson</option>
            {!!available.length && (
              <option value="move">Move to existing lesson</option>
            )}
            {active.lesson && (
              <option value="restore">Restore original topic</option>
            )}
          </select>
        </label>
        {mode === "new" && (
          <label>
            Lesson name
            <input
              value={name}
              maxLength={75}
              placeholder="e.g. Respiratory system"
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        )}
        {mode === "move" && (
          <label>
            Destination
            <select value={target} onChange={(e) => setTarget(e.target.value)}>
              <option value="">Choose a lesson</option>
              {available.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <button
          className="primary"
          onClick={save}
          disabled={!valid || lib.pending}
        >
          {mode === "new"
            ? "Create lesson"
            : mode === "move"
              ? "Move selected"
              : "Restore selected"}
        </button>
      </div>
      <p className="fine">
        {picked.size > 2500
          ? "Select up to 2,500 files at once."
          : "Select imported lectures or PDFs below. These changes only affect AIMERS."}
      </p>
    </div>
  );
}

function Classroom({ db, user, course, back, admin = false, start7 }) {
  const [revisions, bump] = useState({});
  const enqueue = React.useMemo(
    () => queue9(db, course),
    [db, course.id, user.id],
  );
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOK] = useState("");
  const [section, setSection] = useState("Lectures");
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
    try {
      const [result, watched] = await Promise.all([
        loadCourse(db, course, user, admin),
        admin ? [] : portal(db, "watched", { course: course.id }),
      ]);
      for (const token of watched) result.done[token] = true;
      if (n !== seq.current) return;
      setData(result);
      setChapter(
        result.chapters.some((c) => c.id === target)
          ? target
          : result.chapters[0]?.id || "",
      );
    } catch (e) {
      if (n === seq.current)
        setErr(
          e?.code === "42703"
            ? "Run the AIMERS 8 Supabase upgrade first."
            : materialError(e),
        );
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
  const [tests8, testing] = useState(false),
    [savedOnly, only] = useState(false);
  const [topicKey, setTopicKey] = useState("");
  const [settings, toggleSettings] = useState(!!start7);
  const [picked, choose] = useState(null);
  const [renaming, rename] = useState(null);
  const lib = useCatalog8(
    db,
    course,
    !!(tests8 || media || editing || picked || renaming !== null),
  );
  const info = lib.info;
  const groups = combine8(data, info, admin);
  const active = groups.find((g) => g.key === topicKey);
  const ready = !!data && !!(info || lib.error);
  const waiting = !ready && !err;
  const openTopic = (g) => {
    only(false);
    setTopicKey(g?.key || "");
    setQuery("");
    setSection(g?.videos.length ? "Lectures" : "Notes");
    setOK("");
    setErr("");
    choose(null);
    rename(null);
    toggleSettings(false);
    top();
  };
  function edit(kind, item = null) {
    setEditing({ kind, item });
    setOK("");
    setErr("");
    setQuery("");
    top();
  }
  async function saved(kind, id, parent, message) {
    setEditing(null);
    if (kind === "note") {
      setTopicKey(parent === "general" ? "general" : parent);
      setSection("Notes");
    }
    if (kind === "chapter") {
      setTopicKey("m:" + id);
      setSection("Lectures");
    }
    if (kind === "lecture") {
      setTopicKey("m:" + parent);
      setSection("Lectures");
    }
    await refresh(
      kind === "chapter" ? id : kind === "lecture" ? parent : chapter,
    );
    setOK(message);
    top();
  }
  function read(kind, row) {
    setErr("");
    setOK("");
    setMedia({ kind, row });
    top();
  }
  function accessible(row, kind) {
    const ref = row[kinds[kind].field];
    return (
      row.tg ||
      (kind === "lecture" && hosted6(ref)) ||
      remote(ref) ||
      localPath(course, kind, ref)
    );
  }
  async function mark(id) {
    if (busy || admin) return;
    setErr("");
    setBusy(true);
    const completed = !data.done[id];
    try {
      if (id.length === 22) {
        await portal(db, "watch", {
          course: course.id,
          item: id,
          done: completed,
        });
        setData((d) => d && { ...d, done: { ...d.done, [id]: completed } });
        return;
      }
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
  const memory8 = (row) =>
    [user.id, course.id, row.tg ? "tg" : "manual", row.id].join(":");
  if (tests8)
    return <Tests8 {...{ db, course, admin }} close={() => testing(false)} />;
  if (media) {
    const { kind, row } = media;
    const close = () => {
      setMedia(null);
      top();
    };
    const playlist = (active?.videos || []).filter(
      (l) =>
        accessible(l, "lecture") &&
        !String(l.video_reference || "").startsWith("hide6:"),
    );
    const pos = playlist.findIndex(
      (l) => !!l.tg === !!row.tg && l.id === row.id,
    );
    const next = pos >= 0 ? playlist[pos + 1] : null;
    const view = {
      course: active?.name || course.title,
      title: row.title,
      chapter: course.title,
      close,
      memory: memory8(row),
      queue: playlist.map((v, i) => ({
        title: v.title,
        active: i === pos,
        go: () => {
          if (i !== pos) read("lecture", v);
        },
      })),
      notes: (active?.notes || [])
        .filter((v) => accessible(v, "note"))
        .map((v) => ({ title: v.title, go: () => read("note", v) })),
      position: pos + 1 || 1,
      total: Math.max(1, playlist.length),
      next: next && { title: next.title, go: () => read("lecture", next) },
    };
    if (row.tg)
      return (
        <Stream7
          key={row.id}
          {...{ db, course, row, view }}
          pdf={kind === "note"}
        />
      );
    if (kind === "lecture" && hosted6(row.video_reference))
      return (
        <LecturePlayer key={row.id} {...{ db, course, row, admin, view }} />
      );
    const Surface = remote(row[kinds[kind].field]) ? ManagedFile : Viewer;
    return (
      <Surface key={kind + row.id} {...{ db, course, media, close, view }} />
    );
  }
  const normalized = query.trim().toLocaleLowerCase();
  const matches = groups.filter((g) =>
    g.name.toLocaleLowerCase().includes(normalized),
  );
  const count = groups.reduce((c, t) => c + t.videos.length, 0);
  const papers = groups.reduce((c, t) => c + t.notes.length, 0);
  const noteMode =
    active &&
    active.notes.length > 0 &&
    (section === "Notes" || !active.videos.length);
  const listing = (
    active ? (noteMode ? active.notes : active.videos) : []
  ).filter(
    (x) =>
      (!savedOnly || noteMode || local8(memory8(x) + ":saved")) &&
      x.title.toLocaleLowerCase().includes(normalized),
  );
  const forNotes = groups.filter(
    (g) => g.key !== "general" && g.key !== "unplaced",
  );
  const canArrange = admin && active?.tg && info?.version === 8;
  const refreshAll = () => {
    refresh(chapter);
    lib.send();
  };
  const loadedData = data || {
    lectures: [],
    chapters: [],
    notes: [],
    done: {},
  };
  const hasImports =
    active?.videos.some((v) => v.tg) || active?.notes.some((v) => v.tg);
  async function saveName() {
    const r = await lib.send("organize", {
      mode: "rename",
      target: active.id,
      name: renaming.trim(),
      library: info.library,
    });
    if (r) {
      rename(null);
      setOK("Topic renamed.");
    }
  }
  const noteButton = (
    <button
      className="quiet"
      disabled={!data || busy}
      onClick={() => edit("note")}
    >
      <Plus size={16} /> Add PDF
    </button>
  );
  return (
    <section className="amCourse school8">
      <div className="spread nav8">
        <button
          className="link"
          disabled={busy}
          onClick={() =>
            editing ? setEditing(null) : active ? openTopic(null) : back()
          }
        >
          <ArrowLeft size={17} />
          {editing
            ? "Cancel"
            : active
              ? "All topics"
              : admin
                ? "Admin dashboard"
                : "My courses"}
        </button>
        {!editing && (
          <button
            className="link"
            aria-label="Refresh course"
            onClick={refreshAll}
            disabled={busy || lib.pending || !!picked}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        )}
      </div>
      <header className="amTop">
        <small>
          {active ? course.title : admin ? "Manage course" : "My classroom"}
        </small>
        <h1>{active ? active.name : course.title}</h1>
        {!active && course.description && <p>{course.description}</p>}
        {active && <p>{summary8(active)}</p>}
      </header>
      <Note>{ok}</Note>
      <Note error>{err}</Note>
      {lib.error && (
        <Note error>
          {admin
            ? lib.error
            : "Some course files could not load. Tap Refresh to try again."}
        </Note>
      )}
      {admin && editing && data && (
        <MaterialForm
          key={editing.item?.id || editing.kind}
          {...{ db, course, data, busy, setBusy, saved, ...editing }}
          chapterId={active?.chapter?.id || chapter}
          noteTopics={forNotes}
          noteTarget={active?.key || "general"}
          close={() => setEditing(null)}
        />
      )}
      {!editing && (
        <>
          {!active && (
            <button
              className="testlink8"
              onClick={() => {
                testing(true);
                top();
              }}
            >
              <ClipboardList size={20} />
              {admin ? "Manage tests" : "Course tests"}
              <ChevronRight size={17} />
            </button>
          )}
          {admin && !active && (
            <>
              <div className="row tools8">
                <button
                  className="quiet"
                  disabled={!data || busy}
                  onClick={() => edit("chapter")}
                >
                  <Plus size={16} /> Add chapter
                </button>
                <button
                  className="quiet"
                  disabled={!data?.chapters?.length || busy}
                  onClick={() => edit("lecture")}
                >
                  <Plus size={16} /> Add lecture
                </button>
                {noteButton}
                <button
                  className="quiet"
                  disabled={!info}
                  aria-expanded={settings}
                  onClick={() => toggleSettings(!settings)}
                >
                  <Send size={16} /> Telegram settings
                </button>
              </div>
              {info?.linked &&
                !settings &&
                (info.pdfGoal > info.pdfDone ||
                  info.syncing ||
                  info.problem ||
                  info.pdfError ||
                  !info.live ||
                  (!info.pdfPublic && info.pdfCount > 0)) && (
                  <div className="notice8 spread">
                    <div>
                      {info.problem ||
                        info.pdfError ||
                        (info.pdfGoal > info.pdfDone
                          ? "Finding older PDFs · " +
                            info.pdfDone +
                            " / " +
                            info.pdfGoal
                          : info.syncing
                            ? "Syncing posts · " +
                              info.cursor +
                              " / " +
                              info.last
                            : !info.live
                              ? "Telegram content is in staff preview."
                              : info.pdfCount +
                                " Telegram PDFs in staff preview.")}
                    </div>
                    <button
                      className="link"
                      onClick={() => toggleSettings(true)}
                    >
                      Review
                    </button>
                  </div>
                )}
              {settings && <TelegramTools8 lib={lib} start7={start7} />}
            </>
          )}
          {waiting && <p role="status">Loading course materials…</p>}
          {!active && !!groups.length && (
            <>
              <div className="spread topicHeading8">
                <div>
                  <h2>
                    Topics <span>{groups.length}</span>
                  </h2>
                  <p>
                    {[
                      count && plural8(count, "lecture"),
                      papers && plural8(papers, "PDF"),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <label className="finder8">
                  <Search size={18} />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    type="search"
                    aria-label="Search topics"
                    placeholder="Search topics"
                  />
                </label>
              </div>
              <div className="topics8">
                {matches.map((g) => (
                  <button
                    key={g.key}
                    className="topic8"
                    onClick={() => openTopic(g)}
                    aria-label={"Open topic " + g.name}
                  >
                    <span className={g.videos.length ? "ico8" : "ico8 paper8"}>
                      {g.videos.length ? (
                        <BookOpen size={22} />
                      ) : (
                        <FileText size={22} />
                      )}
                    </span>
                    <span className="detail8">
                      <strong>{g.name}</strong>
                      <span>{summary8(g)}</span>
                    </span>
                    <ChevronRight size={19} />
                  </button>
                ))}
              </div>
              {!matches.length && <p>No topic matches this search.</p>}
            </>
          )}
          {!active && !groups.length && ready && !lib.error && !err && (
            <p>
              {admin
                ? "Connect a group in Telegram settings or add a chapter or PDF."
                : "Your teacher hasn’t shared material for this course yet."}
            </p>
          )}
          {active && (
            <>
              {admin && !picked && renaming === null && (
                <div className="row tools8">
                  {canArrange && hasImports && (
                    <button
                      className="primary"
                      onClick={() => {
                        only(false);
                        choose(new Set());
                      }}
                    >
                      Select files
                    </button>
                  )}
                  {canArrange && active.id !== "0" && (
                    <button
                      className="quiet"
                      onClick={() => rename(active.name)}
                    >
                      Rename topic
                    </button>
                  )}
                  {active.chapter && (
                    <>
                      <button
                        className="quiet"
                        onClick={() => edit("chapter", active.chapter)}
                      >
                        Edit chapter
                      </button>
                      <button className="quiet" onClick={() => edit("lecture")}>
                        Add lecture
                      </button>
                    </>
                  )}
                  {noteButton}
                </div>
              )}
              {admin && canArrange && renaming !== null && (
                <div className="row editor8">
                  <label>
                    Topic name
                    <input
                      value={renaming}
                      onChange={(e) => rename(e.target.value)}
                      maxLength={75}
                    />
                  </label>
                  <button
                    className="primary"
                    onClick={saveName}
                    disabled={!renaming.trim() || lib.pending}
                  >
                    Save name
                  </button>
                  <button className="quiet" onClick={() => rename(null)}>
                    Cancel
                  </button>
                </div>
              )}
              {admin && canArrange && picked && (
                <Organizer8
                  {...{ picked, filtered: listing, active, lib }}
                  setPicked={choose}
                  finish={(r) => {
                    const g = r.topics?.find((t) => t.id === r.moved);
                    openTopic(
                      g ? { ...g, key: "t:" + r.library + ":" + g.id } : null,
                    );
                    setOK(
                      g
                        ? "Selection moved to " + g.name + "."
                        : "Selection restored to the original topics.",
                    );
                  }}
                />
              )}
              {(active.notes.length > 0 || active.videos.length > 0) && (
                <div className="spread listHead8">
                  <div className="tabs8">
                    {!!active.videos.length && (
                      <button
                        aria-pressed={!noteMode}
                        onClick={() => {
                          setSection("Lectures");
                          setQuery("");
                        }}
                      >
                        Lectures · {active.videos.length}
                      </button>
                    )}
                    {!!active.notes.length && (
                      <button
                        aria-pressed={!!noteMode}
                        onClick={() => {
                          setSection("Notes");
                          setQuery("");
                        }}
                      >
                        Notes · {active.notes.length}
                      </button>
                    )}
                    {!noteMode && !picked && (
                      <button
                        aria-pressed={savedOnly}
                        onClick={() => only(!savedOnly)}
                      >
                        <Bookmark size={14} /> Saved
                      </button>
                    )}
                  </div>
                  <label className="finder8">
                    <Search size={18} />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label="Search this topic"
                      placeholder={
                        noteMode ? "Search notes" : "Search lectures"
                      }
                    />
                  </label>
                </div>
              )}
              {!!listing.length && (
                <div className="files8">
                  {listing.map((row, i) => {
                    const kind = noteMode ? "note" : "lecture",
                      canRead = accessible(row, kind),
                      hidden = String(row.video_reference || "").startsWith(
                        "hide6:",
                      );
                    const toggle = () => {
                      const n = new Set(picked);
                      if (n.has(row.id)) n.delete(row.id);
                      else n.add(row.id);
                      choose(n);
                    };
                    return (
                      <article
                        key={(row.tg ? "tg:" : "local:") + row.id}
                        className={
                          "file8" + (picked?.has(row.id) ? " chosen8" : "")
                        }
                      >
                        <div className="item8">
                          {picked && row.tg ? (
                            <input
                              type="checkbox"
                              checked={picked.has(row.id)}
                              onChange={toggle}
                              aria-label={"Select " + row.title}
                            />
                          ) : noteMode ? (
                            <FileText size={21} />
                          ) : (
                            <Tile9
                              key={revisions[row.id] || 0}
                              row={row}
                              enqueue={enqueue}
                              disabled={!canRead || busy}
                              play={() => read(kind, row)}
                            />
                          )}
                          <div className="detail8">
                            <button
                              className="name8"
                              disabled={!canRead || busy}
                              onClick={
                                picked && row.tg
                                  ? toggle
                                  : () => read(kind, row)
                              }
                            >
                              {row.title}
                            </button>
                            <span>
                              {!canRead
                                ? "Attachment unavailable"
                                : (hidden ? "Hidden · " : "") +
                                  (noteMode ? "PDF" : "Lecture") +
                                  (row.size
                                    ? " · " +
                                      (row.size / 1048576).toFixed(1) +
                                      " MB"
                                    : "")}
                            </span>
                          </div>
                          {canRead && !(picked && row.tg) && (
                            <button
                              className="mini8"
                              aria-label={
                                (noteMode ? "Read " : "Play ") + row.title
                              }
                              onClick={() => read(kind, row)}
                            >
                              {noteMode ? (
                                <>
                                  <BookOpen size={17} /> Read
                                </>
                              ) : (
                                <>
                                  <Play size={15} fill="currentColor" /> Play
                                </>
                              )}
                            </button>
                          )}
                        </div>
                        {admin && !noteMode && !picked && (
                          <Poster9
                            {...{ db, course, row }}
                            changed={() =>
                              bump((m) => ({
                                ...m,
                                [row.id]: (m[row.id] || 0) + 1,
                              }))
                            }
                          />
                        )}
                        {(!row.tg || !admin) && !picked && (
                          <div className="row minor8">
                            {admin && (
                              <button
                                className="link"
                                aria-label={"Edit " + kind + " " + row.title}
                                onClick={() => edit(kind, row)}
                              >
                                Edit
                              </button>
                            )}
                            {admin &&
                              !noteMode &&
                              hosted6(row.video_reference) && (
                                <button
                                  className="link"
                                  onClick={() => visibility6(row)}
                                >
                                  {hidden ? "Show lecture" : "Hide lecture"}
                                </button>
                              )}
                            {!admin && !noteMode && (
                              <label className="lesson">
                                <input
                                  type="checkbox"
                                  aria-label={"Complete " + row.title}
                                  disabled={busy}
                                  checked={!!loadedData.done[row.id]}
                                  onChange={() => mark(row.id)}
                                />{" "}
                                Completed
                              </label>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
              {picked?.size > 0 && listing.length > 6 && (
                <div className="review8">
                  <button
                    className="primary"
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("organize8")
                        ?.scrollIntoView({ block: "start" })
                    }
                  >
                    {picked.size} selected · Review ↑
                  </button>
                </div>
              )}
              {!listing.length && (
                <p>
                  {savedOnly && !noteMode
                    ? "No matching saved lectures. Tap Saved again to show all."
                    : query
                      ? "No matching files in this topic."
                      : "There are no files here yet."}
                </p>
              )}
            </>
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
  const [hidden, hide] = useState(!!c?.hidden);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        run("save", {
          course: c?.id,
          title: f.get("title"),
          description: f.get("description"),
          level: Number(f.get("level")),
          ...(owner ? { hidden, code: hidden ? f.get("code") : "" } : {}),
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
      <label>
        Class
        <select name="level" defaultValue={c?.level || ""} required>
          <option disabled value="">
            Choose audience
          </option>
          {levels9.map((n) => (
            <option key={n} value={n}>
              {levelName9(n)}
            </option>
          ))}
        </select>
      </label>
      {owner && (
        <section className="hidden9">
          <label className="lesson">
            <input
              type="checkbox"
              checked={hidden}
              onChange={(e) => hide(e.target.checked)}
            />
            Hidden batch
          </label>
          {hidden && (
            <>
              <label>
                Exact search code
                <input
                  name="code"
                  type="password"
                  autoComplete="new-password"
                  required={!c?.hidden}
                  maxLength={96}
                  placeholder={
                    c?.hidden
                      ? "Leave blank to keep the current code"
                      : "Choose a unique code"
                  }
                />
              </label>
              <p>
                Only you manage this batch. Students can search with the exact
                code after publication. Approval is still required. Keep the
                code somewhere private.
              </p>
            </>
          )}
          {c?.hidden && !hidden && (
            <p>
              This will make the batch visible to admins and, if published, to
              students in the selected class.
            </p>
          )}
        </section>
      )}
      {owner && !c && (
        <>
          <label>
            Telegram MP4 or PDF post link (optional)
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
  const [lookup, found9] = useState(null);
  const searchSeq = useRef(0);
  const clear9 = () => {
    searchSeq.current++;
    found9(null);
  };
  async function find9() {
    if (admin || tab !== "Browse" || !query.trim() || busy) return;
    const n = ++searchSeq.current;
    fail("");
    say("");
    found9(null);
    try {
      const item = await portal(db, "discover", { code: query });
      if (n !== searchSeq.current) return;
      if (item?.slow) fail("Search limit reached. Try again in five minutes.");
      if (item?.id) found9({ query, item });
    } catch (e) {
      if (n === searchSeq.current) fail(explain(e));
    }
  }
  async function erase9(p) {
    if (lock.current || !p.email) return;
    const typed = window.prompt(
      "Permanently delete this student, their enrollments, progress and attempts? Type " +
        p.email +
        " to confirm.",
    );
    if (typed === null) return;
    if (typed !== p.email) {
      fail("Email did not match. Student unchanged.");
      return;
    }
    lock.current = true;
    wait(true);
    fail("");
    say("");
    try {
      const { data, error } = await db.functions.invoke("aimers-delete9", {
        body: { student: p.id, email: p.email, confirm: typed },
      });
      if (error || !data?.removed) throw new Error();
      say("Student deleted.");
      await reload(true);
    } catch {
      fail(
        "Could not confirm deletion. Refresh Students and check the aimers-delete9 function before retrying.",
      );
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  function switchTo(t) {
    clear9();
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
      if (op === "request" && lookup) {
        clear9();
        search("");
      }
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
    : tab === "Browse" && lookup?.query === query
      ? [lookup.item]
      : courses.filter(
          (c) =>
            match(c.title, c.description) &&
            (tab === "Browse" ? c.browse : enrolled(c.id)),
        );
  const peopleList = (tab === "Admins" ? admins : students).filter(
    (p) =>
      match(p.email, p.full_name, p.id) &&
      (filter === "Unverified"
        ? !p.verified
        : fits(p.banned ? "Banned" : p.is_active ? "Active" : "Paused")),
  );
  const menus = admin
    ? [
        ["Requests", Inbox],
        ["Courses", BookOpen],
        ["Students", GraduationCap],
        ["Access", KeyRound],
        ["Admins", ShieldCheck],
        ["Activity", History],
        ...(owner
          ? [
              ["Telegram", Send],
              ["Contact", LifeBuoy],
            ]
          : []),
      ]
    : [
        ["My courses", BookOpen],
        ["Browse", LayoutGrid],
      ];
  const options = {
    Requests: ["approved", "rejected", "cancelled"],
    Courses: ["Published", "Draft"],
    Students: ["Active", "Paused", "Unverified", "Banned"],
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
        <Cover8 course={c} />
        <div className="spread">
          <small>
            {admin
              ? (c.hidden ? "Hidden · " : "") + levelName9(c.level)
              : "Course"}
          </small>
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
          <h1>
            {admin
              ? "Academy dashboard"
              : browse
                ? "Explore courses"
                : "Welcome, " +
                  (profile.full_name?.trim().split(" ")[0] || "student")}
          </h1>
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
      {!admin && !browse && (
        <div className="splash8">
          <div>
            <small>My study desk</small>
            <h2>
              {assigned.length
                ? assigned.length === 1
                  ? "Your course is ready"
                  : assigned.length + " courses ready"
                : "Find your first course"}
            </h2>
            <p>
              {assigned.length
                ? "Pick a subject to watch a lesson, read notes or take a test."
                : "Explore courses and send a request to join."}
            </p>
            <button
              className="quiet"
              onClick={() =>
                switchTo(tab === "Browse" ? "My courses" : "Browse")
              }
            >
              {tab === "Browse" ? "My courses" : "Explore courses"}{" "}
              <ArrowRight size={17} />
            </button>
          </div>
          <Art8 />
        </div>
      )}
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
          {tab !== "Contact" && tab !== "Telegram" && tab !== "Activity" && (
            <div className="vsearch">
              <Search size={17} />
              <input
                type="search"
                aria-label="Search"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    find9();
                  }
                }}
                placeholder={
                  tab === "Courses" || !admin
                    ? "Search courses"
                    : "Search name or email"
                }
                value={query}
                onChange={(e) => {
                  clear9();
                  search(e.target.value);
                  show(25);
                }}
              />
            </div>
          )}
          {!admin && tab === "Browse" && (
            <button
              className="quiet"
              disabled={busy || !query.trim()}
              onClick={find9}
            >
              Search
            </button>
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
      {tab === "Contact" && owner && <Contact8 db={db} edit />}
      {(tab === "Students" || tab === "Admins") && (
        <div className="vlist">
          {!peopleList.length && <Empty>No matching accounts.</Empty>}
          {peopleList.slice(0, limit).map((p) => (
            <section className="vline" key={p.id}>
              {owner && p.role === "student" ? (
                <button
                  className="showPerson8"
                  aria-label={"Student details " + p.email}
                  onClick={() => choose({ kind: "details", p })}
                >
                  <UserLabel person={p} />
                </button>
              ) : (
                <UserLabel person={p} />
              )}
              <div>
                <Badge tone={p.is_active ? "good" : "wait"}>
                  {p.banned
                    ? "Banned"
                    : p.orphan
                      ? "Unverified"
                      : p.is_active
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
                    enrollments · {levelName9(p.level)}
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
                {p.role === "student" && !p.owner && p.email && (
                  <>
                    {!p.orphan && (p.is_active || p.banned) && (
                      <button
                        className="quiet"
                        disabled={busy}
                        onClick={() =>
                          run(
                            p.banned ? "unban" : "ban",
                            { student: p.id, email: p.email },
                            (p.banned
                              ? "Restore access for "
                              : "Block AIMERS access for ") +
                              p.email +
                              "?",
                          )
                        }
                      >
                        {p.banned ? "Unban" : "Ban"}
                      </button>
                    )}
                    <button
                      className="link wrong9"
                      disabled={busy}
                      onClick={() => erase9(p)}
                    >
                      Delete student
                    </button>
                  </>
                )}
                {owner && !p.owner && !p.banned && !p.orphan && (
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
            Open Courses → Manage content → Telegram settings. Paste an MP4 or
            PDF post link and send the confirmation command in that supergroup.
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
              details: "Student details",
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
          {modal.kind === "details" && owner && (
            <Student8 person={modal.p} {...{ db, access, titles, now }} />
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
      return localStorage.getItem("aimers-v8-mode") === "dark"
        ? "dark"
        : "light";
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
  const [warning, setWarning] = useState(
    mailError8
      ? "This link was rejected or expired. Use the newest email or request another link from Forgot password."
      : "",
  );
  const [recovery, recover] = useState(false);
  async function finish8(done) {
    recover(false);
    await signOut();
    setWarning(
      done
        ? "Password updated. Sign in with your new password."
        : "Recovery cancelled.",
    );
  }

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
      localStorage.setItem("aimers-v8-mode", theme);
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
          if (mailError8 && location.hash + location.search)
            history.replaceState(null, "", location.pathname);
          if (!u && event === "SIGNED_OUT") recover(false);
          if (event === "PASSWORD_RECOVERY" && u) recover(true);
          if (
            event === "INITIAL_SESSION" &&
            u &&
            reset8 &&
            session.access_token === callback8?.get("access_token")
          )
            recover(true);
          if (event === "INITIAL_SESSION" || event === "PASSWORD_RECOVERY")
            callback8 = null;
          if (event === "INITIAL_SESSION" && !u && reset8)
            setWarning(
              "Reset link could not be verified. Request a new one from Forgot password.",
            );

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
            if (confirm8) setWarning("Email confirmed. Welcome to AIMERS.");
            else if (!mailError8) setWarning("");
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
  const [connection9, notice9] = useState("");
  useEffect(() => {
    if (!client || !user) {
      notice9("");
      return;
    }
    let live = true,
      first = true,
      busy = false,
      queued = false,
      lastGood = 0,
      lastProfile = 0,
      deadline,
      retryTimer,
      control,
      misses = 0;
    const active = () => live && current.current === user.id;
    function stop() {
      live = false;
      clearTimeout(deadline);
      clearTimeout(retryTimer);
      control?.abort();
      notice9("");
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
        "This login has ended. If you signed in on another device, continue there or sign in again here.",
      );
      try {
        await client.auth.signOut({ scope: "local" });
      } catch {
      } finally {
        if (!current.current) setStatus("guest");
      }
    }
    function retrySoon() {
      if (!active()) return;
      if (misses >= 2)
        notice9("Rechecking your connection… Your place is saved.");
      clearTimeout(retryTimer);
      retryTimer = setTimeout(
        () => verify(true),
        Math.min(12000, 2000 * Math.max(1, misses)),
      );
    }
    async function verify(force = false) {
      if (!active() || (document.hidden && !first)) return;
      if (busy) {
        if (force) queued = true;
        return;
      }
      busy = true;
      clearTimeout(retryTimer);
      const revision = authRevision.current;
      const relevant = () => active() && revision === authRevision.current;
      const controller = new AbortController();
      control = controller;
      const timeout = new Promise((_, reject) => {
        deadline = setTimeout(() => {
          reject(new Error("Timeout"));
          controller.abort();
        }, 14000);
      });
      const bounded = (q) =>
        Promise.race([
          q.abortSignal ? q.abortSignal(controller.signal) : q,
          timeout,
        ]);
      try {
        const { data: ok, error: failure } = await bounded(
          client.rpc("aimers_login_current_v3"),
        );
        if (!relevant()) return;
        if (failure) {
          if (["PGRST202", "42883", "42501"].includes(failure.code))
            return pause(
              "Login permissions need attention. Check your Supabase setup.",
            );
          if (
            ["PGRST301", "PGRST303"].includes(failure.code) &&
            client.auth.refreshSession
          ) {
            if (misses === 0) {
              const fresh = await bounded(client.auth.refreshSession());
              if (!relevant()) return;
              if (
                fresh.error?.status === 401 ||
                fresh.error?.code === "session_not_found"
              )
                return endLogin();
              if (fresh.data?.session) {
                misses++;
                queued = true;
                return;
              }
            }
          }
          throw failure;
        }
        if (ok === false) return endLogin();
        if (ok !== true) throw new Error("No verification");
        if (first) {
          const { data, error } = await bounded(client.auth.getUser());
          if (!relevant()) return;
          if (
            error?.status === 401 ||
            error?.status === 403 ||
            error?.code === "session_not_found"
          )
            return endLogin();
          if (error || data?.user?.id !== user.id)
            throw error || new Error("Check session");
        }
        if (first || force || Date.now() - lastProfile >= 45000) {
          const { data: p, error } = await bounded(
            client
              .from("profiles")
              .select("id,full_name,role,is_active,aimers_level9")
              .eq("id", user.id)
              .maybeSingle(),
          );
          if (!relevant()) return;
          if (error) throw error;
          if (!p) {
            const recheck = await bounded(
              client.rpc("aimers_login_current_v3"),
            );
            if (!relevant()) return;
            if (recheck.error) throw recheck.error;
            if (recheck.data === false) return endLogin();
          }
          if (!p || !p.is_active || !["admin", "student"].includes(p.role)) {
            stop();
            setStatus("blocked");
            setError(
              !p
                ? "Profile missing or inaccessible. Contact AIMERS."
                : "Account inactive. Contact AIMERS.",
            );
            return;
          }
          lastProfile = Date.now();
          setProfile(p);
          setStatus("ready");
          setError("");
          if (first) {
            setPage("Dashboard");
            window.scrollTo(0, 0);
            first = false;
          }
        }
        lastGood = Date.now();
        misses = 0;
        notice9("");
      } catch (e) {
        if (!relevant()) return;
        misses++;
        if (
          (first && misses >= 2) ||
          (!first && Date.now() - lastGood >= 90000 && misses >= 3)
        )
          return pause(
            "Login check is still unavailable. Reconnect and tap Retry. Your last lecture position is saved.",
          );
        retrySoon();
      } finally {
        clearTimeout(deadline);
        busy = false;
        if (active() && (queued || revision !== authRevision.current)) {
          queued = false;
          clearTimeout(retryTimer);
          retryTimer = setTimeout(() => verify(true), 100);
        }
      }
    }
    function onFocus() {
      if (!document.hidden) verify(true);
    }
    function offline() {
      if (active()) notice9("Offline. Reconnecting automatically…");
    }
    verify();
    const timer = setInterval(() => {
      if (!misses) verify();
      else if (!busy) verify(true);
    }, 20000);
    for (const event of ["focus", "pageshow", "online"])
      window.addEventListener(event, onFocus);
    window.addEventListener("offline", offline);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      live = false;
      control?.abort();
      clearTimeout(deadline);
      clearTimeout(retryTimer);
      clearInterval(timer);
      for (const event of ["focus", "pageshow", "online"])
        window.removeEventListener(event, onFocus);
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
  if (recovery && user && client)
    return (
      <div className="am" data-mode={theme}>
        <style>{css}</style>
        <Password8 db={client} user={user} done={finish8} />
      </div>
    );
  if (signedIn && profile.role === "student" && !profile.aimers_level9)
    return (
      <div className="am" data-mode={theme}>
        <style>{css}</style>
        <main className="box panel8 setup9">
          <Class9
            db={client}
            profile={profile}
            update={setProfile}
            go={go}
            signOut={signOut}
          />
        </main>
      </div>
    );
  return (
    <div className="am" data-mode={theme}>
      <style>{css}</style>
      <header className="amnav">
        <div className="wrap bar">
          <button
            className="logo"
            onClick={() => go(signedIn ? "Dashboard" : "Home")}
            aria-label="AIMERS home"
          >
            <Wordmark />
          </button>
          <div className="row actions">
            <button
              className="quiet mode"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            {signedIn ? (
              <button
                aria-label="My profile"
                className="avatar8"
                onClick={() => go("Profile")}
              >
                {(profile.full_name || user.email).slice(0, 1).toUpperCase()}
              </button>
            ) : (
              <button className="primary" onClick={showLogin}>
                Sign in
              </button>
            )}
          </div>
        </div>
      </header>
      <nav className="rail8" aria-label="Main menu">
        {[
          [
            signedIn ? "Dashboard" : "Home",
            signedIn
              ? profile.role === "admin"
                ? "Admin"
                : "My learning"
              : "Home",
            House,
          ],
          ["Courses", "Courses", LibraryBig],
          ["Practice", "Practice", NotebookPen],
          ...(signedIn ? [["Profile", "Profile", CircleUserRound]] : []),
          ["Contact", "Contact us", Headphones],
        ].map(([key, name, I]) => (
          <button
            key={key}
            aria-current={key === page ? "page" : undefined}
            onClick={() => go(key)}
          >
            <I size={21} />
            {name}
          </button>
        ))}
      </nav>
      <main className="wrap content">
        <Note error>{warning}</Note>
        {connection9 && <Note>{connection9}</Note>}
        {page === "Home" && (
          <div className="welcome">
            <section>
              <small>AIMERS Academy</small>
              <h1>
                Your study space.
                <br />
                <em>One topic at a time.</em>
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
              <Art8 />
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
        {page === "Contact" && <Contact8 db={client} />}
        {page === "Profile" && signedIn && (
          <Profile8
            db={client}
            profile={profile}
            user={user}
            update={setProfile}
            signOut={signOut}
            go={go}
          />
        )}
        {page === "Practice" && (
          <>
            <div className="spread studytip8">
              <span>Find course tests inside each enrolled course.</span>
              <button
                className="link"
                onClick={() => go(signedIn ? "Dashboard" : "Courses")}
              >
                View courses →
              </button>
            </div>
            <Practice />
          </>
        )}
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
.am .school8{--tint8:color-mix(in srgb,var(--hi) 11%,var(--card));--accent8:color-mix(in srgb,var(--hi) 52%,var(--edge));padding-bottom:40px}
.am .school8 .row,.am .school8 .spread{flex-wrap:wrap;gap:12px}
.am .school8 .nav8{gap:8px}
.am .school8 .nav8 button,.am .school8 .tools8 button{display:inline-flex;align-items:center;justify-content:center;gap:7px}
.am .school8 .nav8 button:last-child{color:var(--dim);font-size:14px}
.am .school8 .amTop{margin:24px 0 26px}
.am .school8 .amTop p,.am .topicHeading8 p{margin:5px 0;color:var(--dim)}
.am .school8 .tools8{margin-bottom:18px}
.am .tools8 button.quiet{min-height:44px;padding:9px 13px}
.am .school8 .topicHeading8,.am .school8 .listHead8{margin:20px 0 17px;border-top:1px solid var(--edge);padding-top:20px}
.am .topicHeading8 h2{display:flex;align-items:center;gap:10px;margin:0;font-size:25px}
.am .topicHeading8 h2 span{font-size:14px;letter-spacing:0;color:var(--hi);font-variant-numeric:tabular-nums}
.am .topicHeading8 p{font-size:14px}
.am .school8 .finder8{position:relative;width:min(310px,100%);margin:0;display:flex;align-items:center}
.am .school8 .finder8 svg{position:absolute;left:14px;color:var(--dim);pointer-events:none}
.am .school8 .finder8 input{margin:0;width:100%;min-height:46px;padding:10px 14px 10px 41px;font-weight:450;font-size:16px;background:var(--card)}
.am .topics8{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(325px,100%),1fr));gap:14px}
.am .school8 .topic8{display:flex;align-items:center;padding:21px 18px;text-align:left;border-radius:16px;gap:15px;background:var(--card);border:1px solid var(--edge);min-width:0;min-height:94px}
.am .school8 .topic8:hover,.am .school8 .topic8:focus-visible{background:var(--tint8);border-color:var(--accent8)}
.am .topic8>svg,.am .file8 .item8>svg{color:var(--dim);flex:none}
.am .school8 .ico8{color:var(--hi);background:var(--tint8);width:46px;height:46px;display:grid;place-items:center;border-radius:13px;flex:none}
.am .school8 .paper8{color:#97c7ff;background:#75b1fa20}
.am[data-mode="light"] .school8 .paper8{color:#245f9d}
.am .school8 .detail8{min-width:0;flex:1;display:flex;align-items:start;flex-direction:column;gap:5px;overflow-wrap:anywhere}
.am .school8 .detail8 strong{font-size:18px;line-height:1.3;letter-spacing:-.02em}
.am .school8 .detail8>span{font-size:13px;font-weight:500;color:var(--dim);line-height:1.45}
.am .school8 .tabs8{display:flex;gap:21px;flex-wrap:wrap}
.am .school8 .tabs8 button{color:var(--dim);font-size:16px;border-radius:0;border-bottom:2px solid transparent}
.am .school8 .tabs8 button[aria-pressed=true]{border-color:var(--hi);color:var(--hi)}
.am .files8{background:var(--card);border-radius:16px;border:1px solid var(--edge);overflow:hidden}
.am .file8{padding:16px 20px;content-visibility:auto;contain-intrinsic-size:auto 82px}
.am .file8+.file8{border-top:1px solid var(--edge)}
.am .file8 .item8{display:flex;gap:15px;align-items:center}
.am .file8 .item8>span:first-child{color:var(--dim);font-size:13px;min-width:22px;font-variant-numeric:tabular-nums}
.am .file8 .item8 input[type="checkbox"]{width:23px;height:23px;min-height:23px;accent-color:var(--hi);flex:none;cursor:pointer;margin:0}
.am .chosen8{background:var(--tint8)}
.am .school8 .name8{padding:0;min-height:0;text-align:left;font-size:16px;line-height:1.45;overflow-wrap:anywhere;max-width:100%}
.am .school8 .mini8{display:flex;align-items:center;justify-content:center;gap:6px;border-radius:24px;background:var(--tint8);color:var(--hi);padding:0 16px;min-height:42px;flex:none}
.am .school8 .mini8:hover{color:var(--accentText);background:var(--accent)}
.am .school8 .minor8:not(:empty){margin:6px 0 0 36px}
.am .school8 .minor8 .link{min-height:32px}
.am .connect8,.am .notice8,.am .editor8{margin:14px 0 20px}
.am .connect8 p,.am .editor8 p{font-size:14px}
.am .notice8{background:var(--tint8);border-radius:12px;padding:6px 16px;font-size:14px}
.am .connect8 code{display:block;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere;margin-bottom:12px}
.am .connect8 progress{width:100%;accent-color:var(--hi)}
.am .editor8 label{flex:1 1 190px;margin:0}
.am .school8 .editor8 .row{align-items:end}
.am .editor8 input,.am .editor8 select{margin-bottom:0}
.am .school8 .connect8 summary{cursor:pointer}
.am .school8 .editor8 .fine{margin-bottom:0}
.am .school8 .review8{position:sticky;bottom:max(12px,env(safe-area-inset-bottom));margin:16px 0 0;text-align:center;pointer-events:none;z-index:3}
.am .school8 .review8 button{border-radius:999px;box-shadow:0 4px 24px #0004;pointer-events:auto}
.am #organize8{scroll-margin-top:16px}
@media(max-width:680px){
.am .school8 .finder8{width:100%}
.am .school8 .amTop{margin-top:12px}
.am .school8 .amTop h1{font-size:30px}
.am .school8 .topic8{padding:16px 14px;min-height:81px;gap:13px}
.am .school8 .topic8 .ico8{width:40px;height:40px}
.am .school8 .topics8{gap:10px}
.am .school8 .detail8 strong{font-size:17px}
.am .school8 .file8{padding:14px 12px}
.am .school8 .file8 .item8{gap:10px}
.am .school8 .mini8{padding:0 10px;font-size:13px}
.am .school8 .name8{font-size:15px}
.am .school8 .tools8{gap:7px}
.am .school8 .editor8 label{flex-basis:100%}
}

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


/* AIMERS study desk */
.am[data-mode]{--bg:#121425;--card:#1c1f35;--ink:#f7f8ff;--dim:#b3b7d0;--edge:#343951;--accent:#b3abff;--hi:#c0baff;--accentText:#181334;--wash:#302d53;--success:#8ee3c6;--rail:194px;--gutter:clamp(24px,3.4vw,60px);--shadow:0 3px 12px #14143108;min-height:100dvh}
.am[data-mode="light"]{--bg:#f5f6fc;--card:#fff;--ink:#1b1c34;--dim:#5e637b;--edge:#e0e3ef;--accent:#5244d9;--hi:#5142ce;--accentText:white;--wash:#eeedff;--success:#107967}
.am .amnav,.am .rail8{background:var(--card)}
.am header.amnav .bar{width:100%;min-height:68px;padding:0 28px;display:flex;align-items:center;justify-content:space-between}
.am .amnav .actions{display:flex;align-items:center;gap:12px}
.am .amnav .mode,.am .avatar8{display:inline-grid;place-items:center;min-height:40px;width:40px;padding:0;border-radius:50%}
.am .avatar8{font-weight:750;background:var(--wash);color:var(--hi);height:40px}
.am .amnav .wordmark{font-size:21px;letter-spacing:.022em;gap:7px}
.am .wordmark svg{width:32px}
.am .rail8{width:var(--rail);position:fixed;top:0;bottom:0;left:0;overflow:auto;padding:94px 14px 16px;display:flex;flex-direction:column;gap:8px;border-right:1px solid var(--edge);z-index:3}
.am .amnav{position:sticky;top:0;z-index:5}
.am .rail8 button{display:flex;gap:12px;align-items:center;justify-content:start;font-size:15px;border:0;border-radius:12px;padding:0 15px;min-height:50px}
.am .rail8 button:is([aria-current],:hover){color:var(--hi);background:var(--wash)}
.am .wrap.content,.am footer.wrap{width:calc(100% - var(--rail) - var(--gutter) * 2);margin-inline:calc(var(--rail) + var(--gutter)) var(--gutter)}
.am .wrap.content{padding:34px 0 42px;min-width:0}
.am .box,.am .topic8,.am .files8,.am .vmetrics button{box-shadow:var(--shadow)}
.am .box{border-radius:18px}
.am h1,.am .vtop h1,.am .amTop h1{font-size:clamp(28px,3.3vw,40px);letter-spacing:-.037em}
.am h2{letter-spacing:-.027em}
.am small{letter-spacing:.105em;font-size:11px}
.am .primary:hover:not(:disabled),.am .quiet[aria-pressed=true]:hover:not(:disabled){background:#3930a6;color:#fff;border-color:#3930a6}
.am .welcome{gap:5%}
.am .welcome h1{font-size:clamp(44px,4.6vw,76px)}
.am .welcome .art8{width:min(88%,335px);display:block;margin:14px auto -6px}
.am .login .forgot8{margin:4px 0 0 auto;min-height:30px}
.am .splash8{position:relative;isolation:isolate;overflow:hidden;display:flex;justify-content:space-between;align-items:center;gap:16px;background:radial-gradient(ellipse 65% 200% at 105% 100%,#998aff 0% 44%,#7c68f1 44% 60%,transparent 60.1%),linear-gradient(108deg,#352e93,#624ad8 72%);color:white;border-radius:20px;padding:22px 30px;margin:21px 0 26px}
.am .splash8 small,.am .splash8 p{color:#efedff}
.am .splash8 p{font-size:15px;max-width:440px;line-height:1.5;margin:6px 0 16px}
.am .splash8 h2{font-size:clamp(24px,2.2vw,36px);margin:7px 0 0;color:white}
.am .splash8 .art8{width:35%;max-width:328px;flex-shrink:0}
.am .splash8 .quiet{background:white;color:#392f9a;display:flex;align-items:center;gap:15px;padding:10px 16px;border:0}
.am .v5 .vgrid{grid-template-columns:repeat(auto-fill,minmax(min(308px,100%),1fr));align-items:stretch}
.am .v5 article.vcourse{padding:18px;gap:12px;overflow:hidden}
.am .vgrid article.vcourse :is(.desc,.vsub){margin:0}
.am .vgrid article.vcourse>.primary{width:100%;margin-top:auto}
.am .vcourse .cover8{height:114px;width:100%;border-radius:11px;position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:9px;padding:16px 21px;background:var(--cover);color:#fff;font-weight:800;letter-spacing:.04em;font-size:20px}
.am .cover8 b{display:block;font-size:10px;letter-spacing:.29em}
.am .cover8 svg{height:64px;width:64px;transform:rotate(-11deg);color:#fff}
.am .cover8:before,.am .cover8:after{content:"";position:absolute;z-index:-1;border-radius:50%;background:#ffffff12;width:174px;height:174px;right:-42px;top:-46px}
.am .cover8:after{width:122px;height:122px;top:32px;right:34px}
.am .c80{--cover:linear-gradient(125deg,#274894,#578cf3)}
.am .c81{--cover:linear-gradient(125deg,#41258e,#805af1)}
.am .c82{--cover:linear-gradient(125deg,#00595d,#19a497)}
.am .c83{--cover:linear-gradient(125deg,#81364a,#dc6e55)}
.am .v5 .vtabs{display:flex;align-items:center;flex-wrap:wrap;gap:6px;border:0;margin:22px 0}
.am .v5 .vtabs button{padding:9px 14px;border-radius:10px;justify-content:center;min-height:41px;border:1px solid var(--edge);background:var(--card);color:var(--dim)}
.am .v5 .vtabs button[aria-pressed=true]{background:var(--wash);border-color:var(--hi);color:var(--hi)}
.am .vmetrics button{border-radius:16px}
.am .showPerson8{text-align:left;min-width:0}
.am .showPerson8 b{color:var(--hi);text-decoration:underline;text-underline-offset:4px}
.am .line8{padding:12px 0;border-bottom:1px solid var(--edge)}
.am .panel8,.am .reset8{width:min(550px,100%);margin:32px auto}
.am .panel8 h2,.am .reset8 h2{margin:15px 0 6px}
.am .panel8>svg,.am .panel8 .avatar8{color:var(--hi);width:56px;height:56px;font-size:22px}
.am .panel8 .help8,.am .school8 .testlink8,.am .studytip8{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--edge);margin:18px 0;text-decoration:none;color:var(--hi);padding:15px;background:var(--wash);font-weight:650;border-radius:14px}
.am .help8 svg,.am .testlink8 svg{flex:none}
.am .testlink8 svg:last-child{margin-left:auto}
.am .school8 .topic8{background:var(--card);padding:18px}
.am .topic8:nth-child(3n+2) .ico8:not(.paper8){background:#f8aa4820;color:#ce7217}
.am .topic8:nth-child(3n) .ico8:not(.paper8){background:#16ba981b;color:var(--success)}
.am .testing8{max-width:820px;margin:auto}
.am .testing8 .box{margin:20px 0;min-width:0}
.am .testing8 fieldset{padding:22px}
.am .testing8 legend{background:var(--wash);color:var(--hi);font-weight:700;font-size:14px;padding:5px 10px;border-radius:8px}
.am .testing8 label.choice8{display:flex;align-items:center;gap:12px;border:1px solid var(--edge);border-radius:12px;padding:12px 15px;margin:12px 0;font-weight:400}
.am .testing8 label.choice8 input{display:inline-block;width:20px;height:20px;min-height:20px;flex:none;margin:0;accent-color:var(--hi)}
.am .testing8 .selected8{color:var(--hi);background:var(--wash)}
.am .testing8 .submit8{position:sticky;bottom:14px;padding:15px}
.am .watch8{max-width:none;margin:0}
.am .theater8{display:grid;grid-template-columns:minmax(0,1fr) minmax(258px,29%);align-items:start;gap:22px;margin-top:14px}
.am .film8,.am .queue8{min-width:0}
.am .film8 .a62deck{--a62green:#c1bcff;--hi:#c1bcff;border-radius:15px}
.am .film8 .a62deck:is(.a62theatre,:fullscreen){border-radius:0;display:grid;place-items:center;padding:0;margin:0}
.am .film8 .a62deck video{object-fit:contain;object-position:center;display:block;margin:0;padding:0}
.am .film8 .a62play{color:#242046;background:#cdc7ff}
.am .title8{border-top:1px solid var(--edge);margin-top:20px;padding:18px 0;align-items:flex-start}
.am .title8 h2{margin-top:8px;font-size:clamp(21px,2vw,30px);line-height:1.25}
.am .title8>div{min-width:190px;flex:1}
.am .title8 .quiet{display:flex;gap:7px;align-items:center;padding:8px 13px}
.am .queue8,.am .go8{background:var(--card);border:1px solid var(--edge);border-radius:16px;overflow:hidden}
.am .queue8 .row{border-bottom:1px solid var(--edge);padding:6px 16px;gap:16px}
.am .queue8 button[aria-pressed=true]{color:var(--hi);border-bottom:2px solid var(--hi);border-radius:0}
.am .queue8>div:last-child{position:relative;overflow:auto;max-height:min(64vh,610px);overscroll-behavior:contain}
.am .queue8 p{padding:14px}
.am .queue8 .q8,.am button.go8{display:flex;width:100%;align-items:center;text-align:left;gap:12px;padding:16px;border-radius:0;line-height:1.45}
.am .queue8 .q8+.q8{border-top:1px solid var(--edge)}
.am .queue8 .q8 span{color:var(--dim)}
.am .queue8 .q8 svg,.am button.go8 svg{flex:none}
.am .queue8 .q8[aria-current]{background:var(--wash);color:var(--hi)}
.am button.go8{border-radius:14px;justify-content:space-between;border:1px solid var(--edge);background:var(--card)}
.am .go8 strong{display:block}
.am .reader8{position:fixed;z-index:15000;inset:0;height:100vh;height:100dvh;background:#151724;color:white;display:grid;grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr);color-scheme:dark;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
.am .reader8 .sheet8{min-height:0;min-width:0;overflow:auto;text-align:center;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#343643}
.am .sheet8 canvas:not([hidden]){display:block;max-width:none;margin:0 auto}
.am .reader8 .sheet8 p{padding:20px;color:white}
.am .reader8 .pdfNotice8{margin:8vh auto;max-width:410px;padding:10px 12px 22px}
.am .reader8 .pdfNotice8 button{margin:0 auto;background:#d3f875;color:#131a28;border-radius:12px;font-weight:750;padding:10px 18px}
.am .pdfbar8,.am .pdfbar8 button,.am .pdfbar8 form{display:flex;align-items:center;gap:7px}
.am .pdfbar8{padding:6px 14px;flex-wrap:nowrap}
.am .pdfbar8 strong{min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.am .pdfbar8 a.amPDF{flex:none;font-size:14px;color:white;text-decoration:none;margin:0}
.am .pdfbar8 button{color:#fff;justify-content:center;padding:0 4px;min-width:38px}
.am .pdfbar8 svg{width:20px}
.am .pdfbar8 form input{background:#333851;color:white;border:1px solid #62687f;margin:0;text-align:center;min-height:34px;width:52px;padding:4px;appearance:textfield;-moz-appearance:textfield}
.am .bottom8{justify-content:center;gap:10px}
@media(max-width:1130px){.am[data-mode]{--rail:162px;--gutter:22px}.am .rail8{padding-inline:9px}.am .rail8 button{font-size:14px;padding-inline:9px;gap:10px}.am .theater8{grid-template-columns:1fr}}
@media(max-width:900px){
.am[data-mode]{--rail:0px;--gutter:17px}
.am .rail8{z-index:6;display:flex;flex-direction:row;align-items:center;justify-content:space-evenly;top:auto;width:100%;padding:5px 2px calc(5px + env(safe-area-inset-bottom));border:0;border-top:1px solid var(--edge);gap:0}
.am .rail8 button{flex:1;min-height:54px;gap:5px;padding:6px 0;font-size:11px;letter-spacing:-.01em;flex-direction:column;justify-content:center}
.am header.amnav .bar{min-height:60px;padding:0 16px}
.am .amnav .wordmark{font-size:18px;gap:5px}
.am .amnav .wordmark svg{width:29px}
.am .wrap.content{padding:20px 0 28px}
.am footer.wrap{padding-bottom:calc(91px + env(safe-area-inset-bottom))}
.am .welcome{grid-template-columns:1fr;gap:26px}
.am .welcome .art8{display:none}
.am .school8 .review8,.am .testing8 .submit8{bottom:calc(75px + env(safe-area-inset-bottom))}
.am .splash8{padding:21px}
.am .splash8 p{font-size:14px}
.am .v5 .vtabs button{font-size:13px;padding:8px 10px}
.am .a62deck.a62theatre{height:100dvh}
.am .theater8{display:block}
.am .queue8{margin-top:18px}
}
@media(max-width:535px){
.am .splash8 .art8{position:absolute;right:-18px;top:8px;width:42%;max-height:118px}
.am .splash8 h2{width:70%;line-height:1.25;font-size:23px}
.am .splash8 p{display:none}
.am .splash8 .quiet{font-size:13px;margin-top:13px;padding:8px 13px;min-height:40px}
.am .vtop small{font-size:10px}
.am .v5 .vtop h1{font-size:26px}
.am .welcome h1{font-size:38px}
.am .welcome p{font-size:16px}
.am .bottom8{gap:1px;padding-inline:2px;flex-wrap:wrap}
.am .pdfbar8 button{min-width:32px}
.am .pdfbar8 form{font-size:13px}
.am .pdfbar8 form input{width:44px}
.am .bottom8 button{font-size:13px}
.am .topicHeading8 h2{font-size:23px}
.am .watch8 .film8 .a62under{gap:8px;font-size:12px}
}


/* AIMERS 9 */
.am .choose9,.am .stats9,.am .hidden9{margin:19px 0 8px}
.am .setup9{padding:clamp(20px,4vw,36px);margin:auto;width:min(94%,540px)}
.am .levels9{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}
.am .levels9 button{min-width:0;padding:10px 2px;font-size:14px}
.am .levels9 button:last-child{grid-column:1/-1}
.am .profile9{display:grid;grid-template-columns:1fr 1.12fr;align-items:start;gap:22px;max-width:1080px;margin:auto}
.am .profile9>.box{min-width:0;width:100%}
.am .stat9 h3{margin:6px 0 10px}
.am .stat9{border-bottom:1px solid var(--edge);padding:14px 0}
.am .stat9 progress{width:100%;accent-color:var(--hi);height:9px;margin-top:11px}
.am .tile9{position:relative;overflow:hidden;border:none;display:grid;place-items:center;flex:none;border-radius:10px;color:#fff;padding:0;width:clamp(110px,18vw,180px);min-height:0;aspect-ratio:16/9;background:radial-gradient(ellipse at top left,#6455ec,transparent 73%),linear-gradient(140deg,#4232a4,#1a1946);isolation:isolate}
.am .tile9 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.am .tile9 small{position:absolute;left:7px;top:6px;color:white;font-size:8px;letter-spacing:.08em}
.am .tile9 b{position:absolute;bottom:4px;right:4px;background:#070818e0;color:#fff;font-size:12px;letter-spacing:.015em;line-height:1.3;padding:2px 5px;border-radius:4px;font-variant-numeric:tabular-nums}
.am .poster9{margin-top:8px;font-size:14px;color:var(--dim)}
.am .poster9 summary{cursor:pointer;color:var(--hi)}
.am .poster9 input{max-width:100%;font-size:15px}
.am .rules9{display:grid;grid-template-columns:minmax(0,1.65fr) repeat(2,minmax(0,1fr));gap:12px}
.am .rules9 :is(input,select){width:100%;min-width:0}
.am .map9 button{min-width:39px;min-height:39px;padding:4px 8px}
.am .flag9{background:#ffdc98;color:#533818;border-radius:12px}
.am .wrong9{color:var(--danger)}
.am .correct9{color:var(--success)}
.am .skipped9{color:var(--dim)}
.am .summary9,.am .stat9,.am .reviewQ9,.am .testing8 h3{overflow-wrap:anywhere}
.am .metrics9{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;font-size:14px;color:var(--dim)}
.am .metrics9>div{padding:14px;background:var(--wash);border-radius:13px}
.am .metrics9 h2{font-size:clamp(20px,4vw,28px);color:var(--ink);font-variant-numeric:tabular-nums;margin:0 0 4px}
.am .bar9{display:flex;height:9px;border-radius:12px;overflow:hidden;gap:0;background:var(--edge);margin-top:22px}
.am .bar9 i{background:var(--success)}
.am .bar9 i+i{background:var(--danger)}
.am .option9{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--edge)}
.am .option9 strong{margin-left:auto;font-size:13px;text-align:right}
.am .why9,.am .hidden9{background:var(--wash);padding:14px 16px;border-radius:12px;line-height:1.6;white-space:pre-wrap}
.am .hidden9 input[type=checkbox]{height:20px;min-height:20px;width:20px;accent-color:var(--hi);margin:0 9px 0 0}
.am .reviewQ9 h3,.am .testing8 fieldset h3{white-space:pre-wrap}
.am .testing8 .submit8{z-index:4;box-shadow:0 6px 25px #10143d1f}
@media(min-width:720px){.am .summary9 .metrics9{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:790px){.am .profile9{display:block}.am .profile9>.box{max-width:550px}}
@media(max-width:560px){
.am .rules9{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.am .rules9 label:first-child{grid-column:1/-1}
.am .file8 .item8:has(.tile9){display:grid;grid-template-columns:min(34%,126px) minmax(0,1fr);align-items:start;gap:6px 12px}
.am .file8 .item8 .tile9{width:100%;grid-row:span 2}
.am .file8 .item8:has(.tile9) .mini8{grid-column:2;justify-self:start;margin:0}
.am .tile9 small{font-size:7px;top:4px}
.am .tile9 b{font-size:10px}
.am .tile9 svg{width:14px}
.am .testing8 fieldset,.am .testing8 .box{padding:16px}
.am .testing8 .submit8{padding:10px;font-size:14px}
.am .testing8 .submit8 button{font-size:14px;padding:10px}
}
@media(prefers-reduced-motion:no-preference){
@keyframes rise9{from{opacity:.2;transform:translateY(7px)}to{opacity:1;transform:none}}
.am :is(.setup9,.summary9,.reviewQ9,.stat9,.topic8,.vcourse){animation:rise9 .22s ease-out both}
.am .tile9 img,.am .levels9 button{transition:transform .22s ease}
.am .tile9:hover img{transform:scale(1.04)}
.am .levels9 button:active{transform:scale(.96)}
}
`;
