// ─── NGO Uploads Page ─────────────────────────────────────────────────────────
// Upload field reports, images, and documents.

import React, { useState } from 'react';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import { DUMMY_VILLAGES } from '../../services/dummyData';
import { formatDate } from '../../utils/helpers';

// Mock previously uploaded reports
const MOCK_REPORTS = [
  { id: 'r1', name: 'Rampur Kalan — March Report.pdf', village: 'Rampur Kalan', uploadedOn: '2024-03-10', type: 'pdf', size: '1.2 MB' },
  { id: 'r2', name: 'Medical camp photos.zip', village: 'Nagla Fateh Singh', uploadedOn: '2024-03-08', type: 'image', size: '8.4 MB' },
  { id: 'r3', name: 'Clothing drive summary.docx', village: 'Sitapur Gaon', uploadedOn: '2024-03-05', type: 'doc', size: '340 KB' },
];

export default function NgoUploads() {
  const [selectedVillage, setSelectedVillage] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!selectedVillage || uploadedFiles.length === 0) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setUploadedFiles([]);
      setSelectedVillage('');
      setTimeout(() => setSubmitted(false), 3000);
    }, 1200);
  };

  const fileIcon = (type) => ({ pdf: '📄', image: '🖼️', doc: '📝' }[type] || '📎');

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-ink">Uploads</h1>
        <p className="text-sm text-muted mt-1">
          Attach field reports, photographs, and documents to a village.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload card */}
        <div className="bg-white rounded-xl border border-fog shadow-card p-6 space-y-5">
          <div>
            <h2 className="text-base font-display font-semibold text-ink">New Upload</h2>
            <p className="text-xs text-muted mt-0.5">Link files to a specific village.</p>
          </div>

          {/* Village selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono uppercase tracking-wide text-slate">
              Village
            </label>
            <select
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="w-full rounded-lg border border-fog bg-white px-3.5 py-2.5 text-sm text-ink font-body focus:ring-2 focus:ring-ink/10 focus:border-ink transition-all hover:border-silver"
            >
              <option value="">Select a village…</option>
              {DUMMY_VILLAGES.map((v) => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </div>

          {/* File upload */}
          <FileUpload
            onFiles={setUploadedFiles}
            label="Attach Files"
          />

          {/* Submit */}
          {submitted && (
            <div className="p-3 rounded-lg bg-fog border border-silver/50 text-xs text-ink text-center animate-fade-in">
              ✅ Files uploaded successfully!
            </div>
          )}

          <Button
            className="w-full"
            onClick={handleSubmit}
            loading={submitting}
            disabled={!selectedVillage || uploadedFiles.length === 0}
          >
            Submit Upload
          </Button>
        </div>

        {/* Previous reports */}
        <div className="bg-white rounded-xl border border-fog shadow-card p-6">
          <div className="mb-4">
            <h2 className="text-base font-display font-semibold text-ink">Previous Uploads</h2>
            <p className="text-xs text-muted mt-0.5">{MOCK_REPORTS.length} files on record</p>
          </div>

          <div className="space-y-3">
            {MOCK_REPORTS.map((r) => (
              <div
                key={r.id}
                className="flex items-center gap-3 p-3.5 rounded-lg border border-fog hover:bg-snow transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-fog flex items-center justify-center text-lg shrink-0">
                  {fileIcon(r.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-ink truncate">{r.name}</p>
                  <p className="text-xs text-muted mt-0.5">{r.village} · {formatDate(r.uploadedOn)}</p>
                </div>
                <span className="text-xs text-muted font-mono shrink-0">{r.size}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
