// ─── NGO Villages Page ────────────────────────────────────────────────────────
// Full grid of all targeted villages with filter controls.

import React, { useState, useMemo } from 'react';
import { DUMMY_VILLAGES } from '../../services/dummyData';
import VillageCard from '../../components/VillageCard';
import Input from '../../components/Input';

const URGENCY_FILTERS = ['All', 'High', 'Medium', 'Low'];
const STATUS_FILTERS = ['All', 'Active', 'Pending'];

export default function NgoVillages() {
  const [search, setSearch] = useState('');
  const [urgency, setUrgency] = useState('All');
  const [status, setStatus] = useState('All');

  const filtered = useMemo(() => {
    return DUMMY_VILLAGES.filter((v) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.district.toLowerCase().includes(q) ||
        v.needs.some((n) => n.toLowerCase().includes(q));
      const matchUrgency = urgency === 'All' || v.urgency === urgency;
      const matchStatus = status === 'All' || v.status === status;
      return matchSearch && matchUrgency && matchStatus;
    });
  }, [search, urgency, status]);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-ink">Villages</h1>
        <p className="text-sm text-muted mt-1">
          {DUMMY_VILLAGES.length} villages tracked · {filtered.length} shown
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="w-64">
          <Input
            placeholder="Search by name, district, need…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />
        </div>

        {/* Urgency pills */}
        <div className="flex gap-2">
          {URGENCY_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setUrgency(f)}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all',
                urgency === f ? 'bg-ink text-white' : 'bg-fog text-slate hover:bg-silver/50',
              ].join(' ')}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Status pills */}
        <div className="flex gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatus(f)}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all',
                status === f ? 'bg-graphite text-white' : 'bg-snow border border-fog text-slate hover:bg-fog',
              ].join(' ')}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Village grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((v) => (
            <VillageCard key={v.id} village={v} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted">
          <div className="text-4xl mb-3">🏘️</div>
          <p className="text-sm">No villages match your filters.</p>
          <button
            onClick={() => { setSearch(''); setUrgency('All'); setStatus('All'); }}
            className="text-xs text-ink underline underline-offset-2 mt-2 hover:text-slate"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
