"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { writeups } from "@/lib/writeups";

type WriteupItem = (typeof writeups)[number];

export function WriteupExplorer({ items }: { items: WriteupItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [view, setView] = useState<"grid" | "index">("grid");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return ["All", ...Array.from(counts.keys())];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .slice()
      .reverse()
      .filter((item) => {
        if (selectedCategory !== "All" && item.category !== selectedCategory) {
          return false;
        }
        if (!q) return true;

        const haystack = [
          item.title,
          item.event,
          item.category,
          item.difficulty,
          item.pattern ?? "",
          item.summary,
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(q);
      });
  }, [items, query, selectedCategory]);

  const hasActiveFilter = query.trim() !== "" || selectedCategory !== "All";

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
  };

  return (
    <div className="explorer-wrap">
      <div className="explorer-panel">
        <div className="window-bar">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <span>query://writeup-archive.sh</span>
        </div>

        <div className="explorer-body">
          <div className="search-box">
            <span className="search-prompt">$ grep -i</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, vulnerability pattern, or event..."
              className="search-input"
              aria-label="Search writeups"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="search-clear"
                aria-label="Clear search"
              >
                ESC
              </button>
            ) : null}
          </div>

          <div className="filter-row">
            <span className="filter-label">CATEGORY</span>
            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="explorer-toolbar">
        <div className="explorer-count">
          Showing <strong>{filtered.length}</strong> of {items.length} notes
          {hasActiveFilter ? (
            <button type="button" onClick={resetFilters} className="reset-link">
              [Reset filters]
            </button>
          ) : null}
        </div>

        <div className="view-switch" role="group" aria-label="View mode">
          <button
            type="button"
            onClick={() => setView("grid")}
            className={`view-btn ${view === "grid" ? "active" : ""}`}
          >
            Cards
          </button>
          <button
            type="button"
            onClick={() => setView("index")}
            className={`view-btn ${view === "index" ? "active" : ""}`}
          >
            Index
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No writeups matched your current filter.</p>
          <button type="button" onClick={resetFilters} className="button">
            Reset all filters
          </button>
        </div>
      ) : view === "grid" ? (
        <div className="retro-grid">
          {filtered.map((item) => (
            <Link href={`/writeups/${item.slug}`} className="retro-card" key={item.slug}>
              <div className="window-bar">
                <div className="window-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-meta">
                  {item.event} - {item.category}
                </span>
              </div>

              <div className="retro-card-body">
                <div className="retro-card-top">
                  <span className="badge-diff">{item.difficulty}</span>
                  {item.points ? <span className="badge-pts">{item.points} pts</span> : null}
                </div>
                <h3 className="retro-card-title">{item.title}</h3>
                <p className="retro-card-summary">{item.summary}</p>
                <div className="retro-card-footer">
                  <div className="tag-row">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="read-more">Read &gt;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="index-list">
          {filtered.map((item, idx) => (
            <Link href={`/writeups/${item.slug}`} className="index-row" key={item.slug}>
              <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
              <div className="index-main">
                <strong>{item.title}</strong>
                <small>
                  {item.event} / {item.category} / {item.points ? `${item.points} pts / ` : ""}
                  {item.difficulty}
                </small>
              </div>
              <span className="index-pattern">{item.pattern}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}