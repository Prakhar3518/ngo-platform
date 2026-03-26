// ─── NGO Dashboard ────────────────────────────────────────────────────────────
// Overview: stats, recent villages, quick actions.

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../utils/AuthContext';
import { DUMMY_VILLAGES, DUMMY_VOLUNTEERS } from '../../services/dummyData';
import { StatCard } from '../../components/Card';
import VillageCard from '../../components/VillageCard';
import Button from '../../components/Button';

export default function NgoDashboard() {
  const { user } = useAuth();

  // Quick stats
  const activeVillages = DUMMY_VILLAGES.filter((v) => v.status === 'Active').length;
  const highUrgency = DUMMY_VILLAGES.filter((v) => v.urgency === 'High').length;
  const totalVolunteers = DUMMY_VOLUNTEERS.length;
  const totalAssigned = DUMMY_VOLUNTEERS.filter((v) => v.assignedVillages.length > 0).length;

  // Top 3 high urgency villages for the overview
  const urgentVillages = DUMMY_VILLAGES
    .filter((v) => v.urgency === 'High')
    .slice(0, 3);

  return (
    <div className="space-y-8 animate-slide-up">
      {/* ── Greeting ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink">
            Good morning, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-muted mt-1">
            Here's what's happening across your villages today.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/ngo/villages">
            <Button variant="secondary" size="sm">View All Villages</Button>
          </Link>
          <Link to="/ngo/uploads">
            <Button size="sm">Upload Report</Button>
          </Link>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Villages" value={activeVillages} sub="Currently deployed" icon="🏘️" />
        <StatCard label="High Urgency" value={highUrgency} sub="Need immediate action" icon="⚠️" />
        <StatCard label="Total Volunteers" value={totalVolunteers} sub="Registered on platform" icon="👥" />
        <StatCard label="Volunteers Assigned" value={totalAssigned} sub="Actively working" icon="✅" />
      </div>

      {/* ── Urgent villages ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-display font-semibold text-ink">High-Priority Villages</h2>
            <p className="text-xs text-muted mt-0.5">Requiring immediate attention</p>
          </div>
          <Link to="/ngo/villages">
            <Button variant="ghost" size="sm">See all →</Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {urgentVillages.map((v) => (
            <VillageCard key={v.id} village={v} />
          ))}
        </div>
      </div>

      {/* ── Quick links ── */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          {
            to: '/ngo/volunteers',
            icon: '🔍',
            title: 'Search Volunteers',
            desc: 'Find and assign skilled volunteers to villages.',
          },
          {
            to: '/ngo/uploads',
            icon: '📁',
            title: 'Upload Reports',
            desc: 'Share progress images and field reports.',
          },
          {
            to: '/ngo/villages',
            icon: '🗺️',
            title: 'Manage Villages',
            desc: 'View needs, status and volunteer assignments.',
          },
        ].map((item) => (
          <Link key={item.to} to={item.to}>
            <div className="bg-white rounded-xl border border-fog shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 p-5 h-full">
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="text-sm font-semibold text-ink font-body">{item.title}</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
