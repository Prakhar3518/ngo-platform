// ─── Volunteer Tasks Page ─────────────────────────────────────────────────────
// Full task list with status filters and detail view.

import React, { useState } from 'react';
import { DUMMY_TASKS } from '../../services/dummyData';
import { statusColor, priorityDot, formatDate } from '../../utils/helpers';
import Button from '../../components/Button';

const STATUS_OPTIONS = ['All', 'Pending', 'In Progress', 'Completed'];

export default function VolunteerTasks() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(null);
  const [taskStatuses, setTaskStatuses] = useState(
    Object.fromEntries(DUMMY_TASKS.map((t) => [t.id, t.status]))
  );

  const filtered = DUMMY_TASKS.filter((t) =>
    filter === 'All' ? true : taskStatuses[t.id] === filter
  );

  const updateStatus = (taskId, newStatus) => {
    setTaskStatuses((prev) => ({ ...prev, [taskId]: newStatus }));
  };

  const nextStatus = (current) => {
    const flow = { Pending: 'In Progress', 'In Progress': 'Completed', Completed: 'Completed' };
    return flow[current] || 'Pending';
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-ink">My Tasks</h1>
        <p className="text-sm text-muted mt-1">
          {DUMMY_TASKS.length} total · {DUMMY_TASKS.filter((t) => taskStatuses[t.id] !== 'Completed').length} pending
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap">
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={[
              'px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all',
              filter === s ? 'bg-ink text-white' : 'bg-fog text-slate hover:bg-silver/50',
            ].join(' ')}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-sm">No tasks in this category.</p>
          </div>
        )}

        {filtered.map((task) => {
          const currentStatus = taskStatuses[task.id];
          const isExpanded = expanded === task.id;

          return (
            <div
              key={task.id}
              className="bg-white rounded-xl border border-fog shadow-card overflow-hidden transition-all duration-300"
            >
              {/* Task row */}
              <div
                className="flex items-start gap-4 p-5 cursor-pointer hover:bg-snow/50 transition-colors"
                onClick={() => setExpanded(isExpanded ? null : task.id)}
              >
                {/* Priority dot */}
                <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${priorityDot(task.priority)}`} />

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className={`badge ${statusColor(currentStatus)}`}>{currentStatus}</span>
                    <span className="text-xs text-muted">📍 {task.villageName}</span>
                    <span className="text-xs text-muted">Due {formatDate(task.dueDate)}</span>
                    <span className="text-xs text-muted font-mono">Priority: {task.priority}</span>
                  </div>
                </div>

                <svg
                  className={`w-4 h-4 text-muted shrink-0 mt-0.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-0 border-t border-fog animate-fade-in">
                  <p className="text-sm text-slate leading-relaxed mt-4 mb-4">{task.description}</p>

                  {currentStatus !== 'Completed' && (
                    <Button
                      size="sm"
                      variant={currentStatus === 'Pending' ? 'secondary' : 'primary'}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateStatus(task.id, nextStatus(currentStatus));
                      }}
                    >
                      {currentStatus === 'Pending' ? '▶ Mark as In Progress' : '✓ Mark as Completed'}
                    </Button>
                  )}

                  {currentStatus === 'Completed' && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <span>✅</span> Task completed
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
