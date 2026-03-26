// ─── VolunteerSearch Component ────────────────────────────────────────────────
// Search bar + filter + top-3 priority results + remaining list.

import React, { useState, useMemo } from 'react';
import { DUMMY_VOLUNTEERS } from '../services/dummyData';
import { getInitials, statusColor } from '../utils/helpers';
import Input from './Input';

export default function VolunteerSearch() {
  const [query, setQuery] = useState('');
  const [filterSkill, setFilterSkill] = useState('All');

  // All unique skills across volunteers
  const allSkills = useMemo(() => {
    const s = new Set();
    DUMMY_VOLUNTEERS.forEach((v) => v.skills.forEach((sk) => s.add(sk)));
    return ['All', ...Array.from(s)];
  }, []);

  // Filter + sort by priorityScore
  const results = useMemo(() => {
    return DUMMY_VOLUNTEERS
      .filter((v) => {
        const q = query.toLowerCase();
        const matchQuery =
          !q ||
          v.name.toLowerCase().includes(q) ||
          v.location.toLowerCase().includes(q) ||
          v.skills.some((s) => s.toLowerCase().includes(q));
        const matchSkill = filterSkill === 'All' || v.skills.includes(filterSkill);
        return matchQuery && matchSkill;
      })
      .sort((a, b) => b.priorityScore - a.priorityScore);
  }, [query, filterSkill]);

  const top3 = results.slice(0, 3);
  const rest = results.slice(3);

  return (
    <div className="space-y-5">
      {/* Search + Filter row */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-48">
          <Input
            placeholder="Search by name, location, or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leftIcon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />
        </div>

        {/* Skill filter pills */}
        <div className="flex gap-2 flex-wrap items-center">
          {allSkills.map((sk) => (
            <button
              key={sk}
              onClick={() => setFilterSkill(sk)}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all',
                filterSkill === sk
                  ? 'bg-ink text-white'
                  : 'bg-fog text-slate hover:bg-silver/50',
              ].join(' ')}
            >
              {sk}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 prioritized */}
      {top3.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono uppercase tracking-wide text-muted">
              Top Matches
            </span>
            <div className="h-px flex-1 bg-fog" />
            <span className="badge bg-ink text-white">Priority</span>
          </div>

          <div className="grid gap-3">
            {top3.map((v, i) => (
              <VolunteerCard key={v.id} volunteer={v} rank={i + 1} highlighted />
            ))}
          </div>
        </div>
      )}

      {/* Remaining results */}
      {rest.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono uppercase tracking-wide text-muted">
              Other Volunteers
            </span>
            <div className="h-px flex-1 bg-fog" />
          </div>

          <div className="grid gap-3">
            {rest.map((v) => (
              <VolunteerCard key={v.id} volunteer={v} />
            ))}
          </div>
        </div>
      )}

      {results.length === 0 && (
        <div className="text-center py-10 text-muted">
          <div className="text-3xl mb-2">🔍</div>
          <p className="text-sm">No volunteers found for "{query}"</p>
        </div>
      )}
    </div>
  );
}

/** Individual volunteer card in search results */
function VolunteerCard({ volunteer: v, rank, highlighted }) {
  return (
    <div
      className={[
        'flex items-center gap-4 p-4 rounded-xl border transition-all duration-200',
        highlighted
          ? 'bg-white border-ink/10 shadow-card hover:shadow-card-hover'
          : 'bg-snow border-fog hover:bg-white',
      ].join(' ')}
    >
      {/* Rank badge */}
      {rank && (
        <div className="w-7 h-7 rounded-full bg-ink text-white text-xs font-mono font-semibold flex items-center justify-center shrink-0">
          {rank}
        </div>
      )}

      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-graphite text-white text-sm font-semibold flex items-center justify-center font-display shrink-0">
        {getInitials(v.name)}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-ink font-body">{v.name}</p>
          <span className={`badge ${statusColor(v.status)}`}>{v.status}</span>
        </div>
        <p className="text-xs text-muted mt-0.5">{v.location} · {v.experience} experience</p>
        <div className="flex gap-1 mt-1.5 flex-wrap">
          {v.skills.map((s) => (
            <span key={s} className="badge bg-fog text-slate">{s}</span>
          ))}
        </div>
      </div>

      {/* Score */}
      <div className="text-right shrink-0">
        <p className="text-lg font-display font-semibold text-ink">{v.priorityScore}</p>
        <p className="text-xs text-muted">score</p>
        <p className="text-xs text-muted mt-0.5">⭐ {v.rating}</p>
      </div>
    </div>
  );
}
