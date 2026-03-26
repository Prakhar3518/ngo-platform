// ─── Volunteer Dashboard ──────────────────────────────────────────────────────
// Shows assigned villages, tasks summary, and profile stats.

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../utils/AuthContext';
import { DUMMY_VILLAGES, DUMMY_TASKS, DUMMY_VOLUNTEERS } from '../../services/dummyData';
import { StatCard } from '../../components/Card';
import Button from '../../components/Button';
import { urgencyColor, statusColor, priorityDot, NEED_ICONS, formatDate } from '../../utils/helpers';

export default function VolunteerDashboard() {
  const { user } = useAuth();

  // Find the volunteer's data (use first volunteer as logged-in user for demo)
  const volunteer = DUMMY_VOLUNTEERS[0];

  // Assigned villages
  const assignedVillages = DUMMY_VILLAGES.filter((v) =>
    volunteer.assignedVillages.includes(v.id)
  );

  // Tasks for this volunteer (filter by their villages)
  const myTasks = DUMMY_TASKS.filter((t) =>
    volunteer.assignedVillages.includes(t.village)
  );

  const pendingTasks = myTasks.filter((t) => t.status !== 'Completed').length;
  const completedTasks = myTasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="space-y-8 animate-slide-up">
      {/* ── Greeting ── */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink">
            Hello, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-muted mt-1">
            You have {pendingTasks} pending task{pendingTasks !== 1 ? 's' : ''} across {assignedVillages.length} village{assignedVillages.length !== 1 ? 's' : ''}.
          </p>
        </div>
        <Link to="/volunteer/uploads">
          <Button size="sm">Update Status</Button>
        </Link>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Villages Assigned" value={assignedVillages.length} icon="🏘️" sub="Active deployments" />
        <StatCard label="Pending Tasks" value={pendingTasks} icon="⏳" sub="Need your attention" />
        <StatCard label="Completed Tasks" value={volunteer.completedTasks} icon="✅" sub="All time" />
        <StatCard label="Your Rating" value={`${volunteer.rating}★`} icon="⭐" sub="Platform average" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* ── Assigned Villages ── */}
        <div className="bg-white rounded-xl border border-fog shadow-card p-6">
          <h2 className="text-base font-display font-semibold text-ink mb-4">Assigned Villages</h2>
          <div className="space-y-3">
            {assignedVillages.map((v) => (
              <div
                key={v.id}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-fog hover:bg-snow transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-fog flex items-center justify-center text-lg shrink-0">
                  🏘️
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-ink">{v.name}</p>
                    <span className={`badge ${urgencyColor(v.urgency)}`}>{v.urgency}</span>
                  </div>
                  <p className="text-xs text-muted mt-0.5">{v.district}, {v.state}</p>
                  <div className="flex gap-1 mt-1.5 flex-wrap">
                    {v.needs.map((n) => (
                      <span key={n} className="text-xs text-slate">
                        {NEED_ICONS[n]} {n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Recent Tasks ── */}
        <div className="bg-white rounded-xl border border-fog shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-semibold text-ink">My Tasks</h2>
            <Link to="/volunteer/tasks">
              <Button variant="ghost" size="sm">View all →</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {myTasks.slice(0, 4).map((t) => (
              <div key={t.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-snow transition-colors">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${priorityDot(t.priority)}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink leading-snug">{t.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`badge ${statusColor(t.status)}`}>{t.status}</span>
                    <span className="text-xs text-muted">Due {formatDate(t.dueDate)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Profile card ── */}
      <div className="bg-white rounded-xl border border-fog shadow-card p-6">
        <h2 className="text-base font-display font-semibold text-ink mb-4">Your Profile</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          {[
            { label: 'Experience', value: volunteer.experience },
            { label: 'Availability', value: volunteer.availability },
            { label: 'Location', value: volunteer.location },
            { label: 'Member Since', value: formatDate(volunteer.joinedDate) },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-xs font-mono uppercase tracking-wide text-muted">{item.label}</p>
              <p className="text-sm font-medium text-ink mt-0.5">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-fog">
          <p className="text-xs font-mono uppercase tracking-wide text-muted mb-2">Skills</p>
          <div className="flex gap-2 flex-wrap">
            {volunteer.skills.map((s) => (
              <span key={s} className="badge bg-fog text-slate">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
