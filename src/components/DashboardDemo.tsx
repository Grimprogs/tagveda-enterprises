"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X, RotateCcw, Check, LayoutDashboard } from "lucide-react";
import s from "./Tour.module.css";

const initial = [
  { title: "Review mobile checkout", owner: "Asha", status: 1 },
  { title: "Connect inventory feed", owner: "Dev", status: 0 },
  { title: "Test order notifications", owner: "Noor", status: 0 },
  { title: "Publish product photos", owner: "Ira", status: 2 },
  { title: "Check delivery addresses", owner: "Jay", status: 1 },
];
const stages = ["Assigned", "In review", "Approved"];
export function DashboardDemo({ pause }: { pause: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tasks, setTasks] = useState(initial);
  const [tab, select] = useState(1);
  const [notice, say] = useState("");
  const reduced = useReducedMotion();
  return (
    <>
      <button
        className={s.try}
        onClick={() => {
          pause();
          dialog.current?.showModal();
        }}
      >
        <LayoutDashboard size={17} />
        Try dashboard
      </button>
      <dialog
        ref={dialog}
        aria-label="Task dashboard demo"
        className={s.demo}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <div>
              <small>INTERACTIVE DEMO · SAMPLE DATA</small>
              <h3>Team dashboard</h3>
            </div>
            <button
              aria-label="Close dashboard"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </header>
          <p>Choose a status, submit a task for review or approve it.</p>
          <div className={s.filters}>
            {stages.map((name, n) => (
              <button
                key={name}
                aria-pressed={tab === n}
                onClick={() => select(n)}
              >
                {tab === n && (
                  <motion.i
                    layoutId={reduced ? undefined : "task-glide"}
                    transition={{ type: "spring", stiffness: 490, damping: 32 }}
                  />
                )}
                <span>
                  {name}{" "}
                  <b>{tasks.filter((task) => task.status === n).length}</b>
                </span>
              </button>
            ))}
          </div>
          <div className={s.rows}>
            {tasks
              .filter((task) => task.status === tab)
              .map((task) => (
                <div key={task.title}>
                  <div>
                    <strong>{task.title}</strong>
                    <p>{task.owner}</p>
                  </div>
                  {tab === 2 ? (
                    <Check color="#13784e" />
                  ) : (
                    <button
                      onClick={() => {
                        setTasks(
                          tasks.map((t) =>
                            t === task ? { ...t, status: tab + 1 } : t,
                          ),
                        );
                        say(task.title + " · " + stages[tab + 1]);
                      }}
                    >
                      {tab ? "Approve" : "Submit"}
                    </button>
                  )}
                </div>
              ))}
            {!tasks.some((t) => t.status === tab) && (
              <p>No tasks left in this view.</p>
            )}
          </div>
          <footer>
            <span role="status">
              {notice ||
                tasks.filter((t) => t.status === 2).length +
                  " of " +
                  tasks.length +
                  " approved"}
            </span>
            <button
              onClick={() => {
                setTasks(initial);
                select(1);
                say("");
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
