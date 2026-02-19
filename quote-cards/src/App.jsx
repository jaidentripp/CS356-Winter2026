import React, { useMemo, useState } from "react";
import "./App.css";
import { QUOTES } from "./quotes";

function groupByTwoLevels(items, topKey, subKey) {
  const out = {};
  for (const item of items) {
    const top = item[topKey];
    const sub = item[subKey];
    out[top] ??= {};
    out[top][sub] ??= [];
    out[top][sub].push(item);
  }
  return out;
}

const TABS = [
  { id: "theme", label: "By Theme", topKey: "themeTop", subKey: "themeSub" },
  { id: "use", label: "By Use", topKey: "useTop", subKey: "useSub" },
  { id: "tone", label: "By Tone", topKey: "toneTop", subKey: "toneSub" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("theme");

  const grouped = useMemo(() => {
    const tab = TABS.find((t) => t.id === activeTab);
    return groupByTwoLevels(QUOTES, tab.topKey, tab.subKey);
  }, [activeTab]);

  return (
    <div className="page">
      <header className="header">
        <h1>Quote Cards</h1>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`tab ${t.id === activeTab ? "tabActive" : ""}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main>
        {Object.entries(grouped).map(([topLevel, subs]) => (
          <section key={topLevel} className="section">
            <h2>{topLevel}</h2>

            <div className="subGrid">
              {Object.entries(subs).map(([subLevel, items]) => (
                <div key={subLevel} className="subSection">
                  <h3>{subLevel}</h3>

                  <div className="cardGrid">
                    {items.map((q) => (
                      <article key={q.id} className="card">
                        <p>“{q.text}”</p>
                        <small>— {q.author}</small>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}