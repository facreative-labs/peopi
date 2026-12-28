"use client";
import Link from "next/link";
import { useEffect, useRef, useReducer } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  LockKeyhole,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import { personas, stages } from "@/lib/example";
import { Avatar, Cast } from "./characters";
import { initial, replay } from "@/lib/replay";
import { Tote } from "./tote";

function Shop({ step, person }: { step: number; person: number }) {
  const page = step === 3 ? [1, 3, 2][person] : step;
  const labels = ["tote", "bag", "account", "delivery"];
  return (
    <div className="shop" aria-hidden="true">
      <div className="address">
        <span>
          <i />
          <i />
          <i />
        </span>
        <LockKeyhole size={12} /> shop.example/{labels[page]}
      </div>
      <div className="store">
        <b>Goodform</b>
        <ShoppingBag size={19} />
        {page !== 0 && <sup>1</sup>}
      </div>
      <div className="screen" key={page}>
        {page < 2 ? (
          <>
            <div className="tote">
              <Tote />
            </div>
            <div className="product">
              {page === 1 && <small>Shopping bag (1)</small>}
              <strong>Daily Tote</strong>
              <span>Canvas · Cobalt</span>
              <b>$32.00</b>
              <div className="fake">{page === 0 ? "Add to bag" : "Checkout"}</div>
            </div>
          </>
        ) : (
          <div className="signin">
            <strong>{page === 2 ? "Sign in" : "Delivery details"}</strong>
            <span>{page === 2 ? "Email address" : "Guest checkout"}</span>
            <div className="field">{page === 3 ? "Street address" : ""}</div>
            <div className="fake">Continue</div>
            {page === 2 && <small>Continue as guest</small>}
          </div>
        )}
        <div className={`pointer p${step} person${person}`}>
          <MousePointer2 size={26} fill="currentColor" />
          <span>{personas[person].name}</span>
        </div>
      </div>
    </div>
  );
}
export function Showcase() {
  const [state, dispatch] = useReducer(replay, initial);
  const { person, step, playing } = state;
  const demo = useRef<HTMLElement>(null);
  const current = personas[person];
  const last = step === current.steps.length - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => dispatch({ type: "tick" }), 3200);
    return () => clearTimeout(timer);
  }, [playing, step, person]);
  function start(index: number) {
    dispatch({ type: "start", person: index });
    demo.current?.focus({ preventScroll: true });
    demo.current?.scrollIntoView({ block: "start" });
  }
  function jump(next: number) {
    dispatch({ type: "seek", step: next });
  }
  return (
    <>
      <section
        className="hero"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const y = (event.clientY - bounds.top) / bounds.height;
          const x = (event.clientX - bounds.left) / bounds.width;
          event.currentTarget.style.setProperty("--look-y", y * 13 - 9 + "px");
          event.currentTarget.style.setProperty("--look-x", x * 7 - 3.5 + "px");
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty("--look-y");
          event.currentTarget.style.removeProperty("--look-x");
        }}
      >
        <Cast />
        <div className="heroText">
          <h1>
            See your product
            <br />
            through different{" "}
            <span>
              eyes.
              <svg viewBox="0 0 220 26" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M5 19Q76 -2 212 8Q163 8 52 22"
                  fill="none"
                  stroke="#ad8aff"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>
          <p>
            AI personas test your website, show you where they get stuck, and suggest fixes before
            you launch.
          </p>
          <div className="actions">
            <a className="button" href="#early-access">
              Get early access <ArrowUpRight size={20} />
            </a>
            <button className="button secondary" onClick={() => start(person)}>
              <Play size={16} fill="currentColor" /> Play demo
            </button>
          </div>
        </div>
      </section>
      <section className="preview" id="demo" aria-label="Interactive demo" tabIndex={-1} ref={demo}>
        <div className="player">
          <div className="bar">
            <div className="demoTitle">
              <span className="rec" />
              <h2>Session replay</h2>
              <span className="sim">Simulated demo</span>
            </div>
            <div className="controls">
              <button
                aria-label="Previous step"
                disabled={step === 0}
                onClick={() => jump(step - 1)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className="play"
                aria-label={playing ? "Pause replay" : last ? "Restart replay" : "Play replay"}
                onClick={() => dispatch({ type: "toggle" })}
              >
                {playing ? (
                  <Pause size={15} fill="currentColor" />
                ) : last ? (
                  <RotateCcw size={17} />
                ) : (
                  <Play size={15} fill="currentColor" />
                )}
              </button>
              <button aria-label="Next step" disabled={last} onClick={() => jump(step + 1)}>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="playerBody">
            <Shop step={step} person={person} />
            <div className="log">
              <div className="who">
                <Avatar face={current.face} />
                <div>
                  <h3>{current.name}</h3>
                  <span>{current.role}</span>
                </div>
              </div>
              <div className="task">Reach delivery without an account</div>
              <div className="progress">
                {current.steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => jump(i)}
                    aria-label={`Go to step ${i + 1}`}
                    aria-current={i === step ? "step" : undefined}
                    className={i <= step ? "passed" : ""}
                  />
                ))}
              </div>
              <div aria-live="polite" aria-atomic="true">
                <small>
                  Step {step + 1} of 4 · {last ? current.result : stages[step]}
                </small>
                <p>“{current.steps[step]}”</p>
              </div>
              {last ? (
                <Link className="textlink" href="/report">
                  {current.result === "Completed" ? <Check size={18} /> : <CircleAlert size={18} />}{" "}
                  Read the findings <ArrowRight size={18} />
                </Link>
              ) : (
                <button className="textlink" onClick={() => jump(step + 1)}>
                  Next step <ArrowRight size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
        <p className="caption">
          An illustrated walkthrough of a fictional store. All three sessions are scripted.
        </p>
      </section>
      <section className="block" id="how-it-works">
        <div className="explain">
          <h2>How it works</h2>
          <p>Peopi is in development. Here’s the workflow we’re building for product teams.</p>
        </div>
        <ol className="steps">
          <li>
            <h3>Give Peopi a task</h3>
            <p>
              Start with a test site you control and a goal like “Buy a tote without creating an
              account.” Leave the route open.
            </p>
          </li>
          <li>
            <h3>Watch each persona try</h3>
            <p>
              Each AI agent uses a separate browser. It reads the screen and decides what to click
              based on its goals and habits.
            </p>
          </li>
          <li>
            <h3>Check the evidence</h3>
            <p>
              Compare replays, see the choices behind a missed button and pick a change to validate
              with real people.
            </p>
          </li>
        </ol>
      </section>
      <section id="personas" className="people">
        <h2>One task, three perspectives.</h2>
        <p>Pick a persona to play their checkout session.</p>
        <div className="portraits">
          {personas.map((p, i) => (
            <button key={p.name} onClick={() => start(i)} aria-label={`Play ${p.name}’s session`}>
              <span className="portrait">
                <Avatar face={p.face} />
                <span>
                  <Play size={16} fill="currentColor" />
                </span>
              </span>
              <strong>{p.name}</strong>
              <b>{p.role}</b>
              <span>{p.habit}</span>
            </button>
          ))}
        </div>
        <Link className="button secondary" href="/report">
          View sample report <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
