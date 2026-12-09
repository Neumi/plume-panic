// Global high scores, shared by everyone, kept in Supabase (see supabase/setup.sql and js/config.js).
// Plain fetch to Supabase's REST API: no library. window.DeepRun.global.
window.DeepRun = window.DeepRun || {};
(() => {
"use strict";
const { supabaseUrl = "", supabaseKey = "" } = DeepRun.config || {};
const enabled = Boolean(supabaseUrl && supabaseKey);
const base = supabaseUrl.replace(/\/+$/, "") + "/rest/v1/scores";
const KEEP = 100; // places shown
const COLS = "name,score,distance,passed,seen";

function headers(extra = {}) {
  const h = { apikey: supabaseKey, ...extra };
  if (supabaseKey.startsWith("eyJ")) h.Authorization = `Bearer ${supabaseKey}`; // older anon keys are JWTs
  return h;
}
async function call(url, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal });
    if (!res.ok) {
      let msg = `server said ${res.status}`;
      try { const j = await res.json(); if (j.message) msg = j.message; } catch { /* not JSON */ }
      throw new Error(msg);
    }
    return res;
  } catch (e) {
    throw new Error(e.name === "AbortError" ? "the score server didn't answer" : e.message || "no connection");
  } finally { clearTimeout(timer); }
}

/** The best KEEP scores of everyone, best first. */
async function topScores(mode = "medium") {
  const res = await call(`${base}?select=${COLS}&difficulty=eq.${encodeURIComponent(mode)}&order=score.desc,created_at.asc&limit=${KEEP}`, { headers: headers() });
  return (await res.json()).filter((r) => r && Number.isFinite(r.score));
}

/** Sends a run; returns its place (1 = best) and the current top list. */
async function addScore(run) {
  const row = {
    name: String(run.name || "").trim().slice(0, 24) || "Anonymous",
    score: Math.floor(run.score), distance: Math.floor(run.distance || 0),
    passed: Math.floor(run.passed || 0), items: Math.floor(run.items || 0),
    seconds: Math.max(0.1, Number(run.seconds) || 0.1),
    seafloor: String(run.seafloor || "").slice(0, 100), seen: run.seen || {}, difficulty: run.mode || "medium",
  };
  await call(base, { method: "POST", headers: headers({ "Content-Type": "application/json", Prefer: "return=minimal" }), body: JSON.stringify(row) });
  const [top, better] = await Promise.all([
    topScores(row.difficulty),
    call(`${base}?select=id&difficulty=eq.${encodeURIComponent(row.difficulty)}&score=gt.${row.score}`, { method: "HEAD", headers: headers({ Prefer: "count=exact" }) })
      .then((r) => Number((r.headers.get("content-range") || "").split("/")[1]))
      .catch(() => NaN),
  ]);
  let rank = Number.isFinite(better) ? better + 1 : null;
  // mark the right row in the list: the first one with this name and score at or after the counted place
  const i = top.findIndex((r, k) => r.name === row.name && r.score === row.score && (rank == null || k + 1 >= rank));
  if (i >= 0) rank = i + 1;
  return { rank, top };
}

DeepRun.global = { enabled, topScores, addScore };
})();
