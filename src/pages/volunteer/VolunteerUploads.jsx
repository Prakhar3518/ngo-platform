// ─── Volunteer Uploads Page ───────────────────────────────────────────────────
// Let volunteers upload status updates, photos, and notes for their tasks.

import React, { useState } from 'react';
import { DUMMY_TASKS, DUMMY_VILLAGES, DUMMY_VOLUNTEERS } from '../../services/dummyData';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { formatDate, statusColor } from '../../utils/helpers';

export default function VolunteerUploads() {
  const volunteer = DUMMY_VOLUNTEERS[0];
  const myTasks = DUMMY_TASKS.filter((t) =>
    volunteer.assignedVillages.includes(t.village)
  );

  const [selectedTask, setSelectedTask] = useState('');
  const [note, setNote] = useState('');
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Mock previously submitted updates
  const [updates] = useState([
    {
      id: 'u1',
      taskTitle: 'Food distribution — Rampur Kalan',
      note: 'Distributed 120 packets today. 80 remaining for tomorrow.',
      date: '2024-03-11',
      files: ['distribution_day1.jpg'],
    },
    {
      id: 'u2',
      taskTitle: 'Clothing drive — Rampur Kalan',
      note: 'Collection complete. Sorted and packed 200 items.',
      date: '2024-03-09',
      files: ['clothing_packed.jpg', 'receipt.pdf'],
    },
  ]);

  const handleSubmit = () => {
    if (!selectedTask || !note.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setSelectedTask('');
      setNote('');
      setFiles([]);
      setTimeout(() => setSubmitted(false), 3000);
    }, 900);
  };

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-ink">Update Status</h1>
        <p className="text-sm text-muted mt-1">
          Post progress notes and attach photos or documents for your tasks.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* ── Update form ── */}
        <div className="bg-white rounded-xl border border-fog shadow-card p-6 space-y-5">
          <div>
            <h2 className="text-base font-display font-semibold text-ink">New Update</h2>
            <p className="text-xs text-muted mt-0.5">Link your update to a task.</p>
          </div>

          {/* Task selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono uppercase tracking-wide text-slate">Task</label>
            <select
              value={selectedTask}
              onChange={(e) => setSelectedTask(e.target.value)}
              className="w-full rounded-lg border border-fog bg-white px-3.5 py-2.5 text-sm text-ink font-body focus:ring-2 focus:ring-ink/10 focus:border-ink transition-all hover:border-silver"
            >
              <option value="">Select a task…</option>
              {myTasks.map((t) => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </div>

          {/* Progress note */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono uppercase tracking-wide text-slate">Progress Note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              placeholder="Describe what was accomplished today…"
              className="w-full rounded-lg border border-fog bg-white px-3.5 py-2.5 text-sm text-ink font-body placeholder:text-silver focus:ring-2 focus:ring-ink/10 focus:border-ink transition-all hover:border-silver resize-none"
            />
          </div>

          {/* File upload */}
          <FileUpload onFiles={setFiles} label="Attach Evidence (optional)" />

          {submitted && (
            <div className="p-3 rounded-lg bg-fog border border-silver/50 text-xs text-ink text-center animate-fade-in">
              ✅ Update submitted successfully!
            </div>
          )}

          <Button
            className="w-full"
            onClick={handleSubmit}
            loading={submitting}
            disabled={!selectedTask || !note.trim()}
          >
            Submit Update
          </Button>
        </div>

        {/* ── Previous updates ── */}
        <div className="bg-white rounded-xl border border-fog shadow-card p-6">
          <div className="mb-4">
            <h2 className="text-base font-display font-semibold text-ink">Your Updates</h2>
            <p className="text-xs text-muted mt-0.5">{updates.length} updates submitted</p>
          </div>

          <div className="space-y-4">
            {updates.map((u) => (
              <div key={u.id} className="p-4 rounded-lg border border-fog hover:bg-snow transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="text-xs font-semibold text-ink leading-snug">{u.taskTitle}</p>
                  <span className="text-xs text-muted font-mono shrink-0">{formatDate(u.date)}</span>
                </div>
                <p className="text-xs text-slate leading-relaxed">{u.note}</p>
                {u.files.length > 0 && (
                  <div className="flex gap-2 mt-2.5 flex-wrap">
                    {u.files.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-fog text-xs text-slate font-mono">
                        📎 {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
