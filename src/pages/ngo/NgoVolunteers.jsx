// ─── NGO Volunteers Page ──────────────────────────────────────────────────────
// Full volunteer search with priority scoring.

import React from 'react';
import { DUMMY_VOLUNTEERS } from '../../services/dummyData';
import VolunteerSearch from '../../components/VolunteerSearch';
import { StatCard } from '../../components/Card';

export default function NgoVolunteers() {
  const active = DUMMY_VOLUNTEERS.filter((v) => v.status === 'Active').length;
  const available = DUMMY_VOLUNTEERS.filter((v) => v.status === 'Available').length;
  const avgRating = (DUMMY_VOLUNTEERS.reduce((s, v) => s + v.rating, 0) / DUMMY_VOLUNTEERS.length).toFixed(1);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-ink">Volunteers</h1>
        <p className="text-sm text-muted mt-1">
          Search, filter and prioritize volunteers for deployment.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Active" value={active} icon="✅" sub="Currently deployed" />
        <StatCard label="Available" value={available} icon="🟢" sub="Ready to assign" />
        <StatCard label="Avg Rating" value={avgRating} icon="⭐" sub="Across all volunteers" />
      </div>

      {/* Search component */}
      <div className="bg-white rounded-xl border border-fog shadow-card p-6">
        <div className="mb-5">
          <h2 className="text-base font-display font-semibold text-ink">Find Volunteers</h2>
          <p className="text-xs text-muted mt-0.5">
            Top 3 results are prioritized by score (experience × tasks × rating).
          </p>
        </div>
        <VolunteerSearch />
      </div>
    </div>
  );
}
