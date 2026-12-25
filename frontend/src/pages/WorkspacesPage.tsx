import { useState, type FormEvent } from 'react';
import {
  AiContextPill,
  BottomSheet,
  Button,
  CitationChip,
  ConfirmDialog,
  Input,
  JobTracker,
  LowConfidenceBanner,
  Modal,
  ProvenanceBadge,
  StudyCard,
} from '../components';
import {
  MOCK_FOLDERS,
  MOCK_JOBS,
  MOCK_MATERIALS,
  MOCK_WORKSPACES,
  TEACHING_MODES,
  type TeachingModeId,
} from '../data/mockAppData';
import { AppShell } from '../layouts/AppShell';
import './pages.css';

export function WorkspacesPage() {
  const [workspaceId, setWorkspaceId] = useState(MOCK_WORKSPACES[0].id);
  const workspace = MOCK_WORKSPACES.find((item) => item.id === workspaceId) ?? MOCK_WORKSPACES[0];
  const folders = MOCK_FOLDERS.filter((item) => item.workspaceId === workspace.id);
  const materials = MOCK_MATERIALS.filter((item) => item.workspaceId === workspace.id);

  const [selectedFolderId, setSelectedFolderId] = useState<string>('all');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(MOCK_MATERIALS[0].id);
  const [modeId, setModeId] = useState<TeachingModeId>('explain');
  const [mobilePane, setMobilePane] = useState<'kit' | 'source'>('kit');
  const [activeChunkId, setActiveChunkId] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [retainOriginal, setRetainOriginal] = useState<'retain' | 'delete'>('retain');
  const [deleteTargetTitle, setDeleteTargetTitle] = useState<string | null>(null);
  const [askAiOpen, setAskAiOpen] = useState(false);
  const [askQuestion, setAskQuestion] = useState('');
  const [askReply, setAskReply] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState('');

  const visibleMaterials =
    selectedFolderId === 'all'
      ? materials
      : materials.filter((item) => item.folderId === selectedFolderId);

  const currentMaterial =
    visibleMaterials.find((item) => item.id === selectedMaterialId) ??
    materials[0] ??
    MOCK_MATERIALS[0];

  function handleWorkspaceSwitch(nextId: string) {
    setWorkspaceId(nextId);
    setSelectedFolderId('all');
    const first = MOCK_MATERIALS.find((item) => item.workspaceId === nextId);
    if (first) setSelectedMaterialId(first.id);
    setActiveChunkId(null);
    setAskReply(null);
  }

  function handleAskSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = askQuestion.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase().includes('cutoff') || trimmed.toLowerCase().includes('rank')) {
      setAskReply(
        'Not enough information in your uploaded materials to answer this reliably. Gyaani does not predict exam ranks or cutoffs.',
      );
    } else {
      setAskReply(
        `Mock grounded response for "${trimmed}" inside ${workspace.name}: see ${currentMaterial.citations[0]?.label ?? 'source excerpt'} (${currentMaterial.citations[0]?.chunkId ?? 'no_chunk'}).`,
      );
    }
  }

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Workspaces &amp; Library</h1>
          <p className="gy-app-subtitle">{workspace.description}</p>
        </div>
        <div className="gy-app-actions">
          <Button variant="secondary" onClick={() => setAskAiOpen(true)}>
            Ask AI
          </Button>
          <Button variant="primary" onClick={() => setUploadOpen(true)}>
            Upload / Jobs
          </Button>
        </div>
      </div>

      <div className="gy-app-toolbar">
        <div className="gy-tablist" role="tablist" aria-label="Workspace scope">
          {MOCK_WORKSPACES.map((ws) => (
            <button
              key={ws.id}
              type="button"
              role="tab"
              className="gy-tab"
              aria-selected={ws.id === workspace.id}
              onClick={() => handleWorkspaceSwitch(ws.id)}
            >
              {ws.scope === 'private' ? 'Personal' : 'Shared Group'}
            </button>
          ))}
        </div>
        <AiContextPill mode={workspace.scope} />
      </div>

      {statusNote && (
        <div className="gy-page-inline-banner gy-page-inline-banner--info" role="status">
          {statusNote}
        </div>
      )}

      <div className="gy-ws-layout">
        <StudyCard title="Folders & Materials">
          <nav className="gy-ws-tree" aria-label="Folders">
            <button
              type="button"
              className={`gy-ws-node ${selectedFolderId === 'all' ? 'gy-ws-node--active' : ''}`}
              onClick={() => setSelectedFolderId('all')}
            >
              All materials ({materials.length})
            </button>
            {folders.map((folder) => (
              <button
                key={folder.id}
                type="button"
                className={`gy-ws-node ${folder.parentId ? 'gy-ws-node--nested' : ''} ${
                  selectedFolderId === folder.id ? 'gy-ws-node--active' : ''
                }`}
                onClick={() => setSelectedFolderId(folder.id)}
              >
                {folder.parentId ? `↳ ${folder.name}` : folder.name}
              </button>
            ))}
          </nav>

          <div className="gy-ws-materials">
            {visibleMaterials.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`gy-ws-node ${
                  item.id === currentMaterial.id ? 'gy-ws-node--active' : ''
                }`}
                onClick={() => {
                  setSelectedMaterialId(item.id);
                  setActiveChunkId(null);
                }}
              >
                <span>{item.title}</span>
                <span className="gy-muted-caption">{item.fileType}</span>
              </button>
            ))}
          </div>
        </StudyCard>

        <div className="gy-ws-reader-wrap">
          <div className="gy-ws-mobile-switch" role="tablist" aria-label="Reader pane">
            <button
              type="button"
              role="tab"
              className="gy-tab"
              aria-selected={mobilePane === 'kit'}
              onClick={() => setMobilePane('kit')}
            >
              Study Kit
            </button>
            <button
              type="button"
              role="tab"
              className="gy-tab"
              aria-selected={mobilePane === 'source'}
              onClick={() => setMobilePane('source')}
            >
              Source
            </button>
          </div>

          <div className="gy-ws-split">
            <div className={mobilePane === 'kit' ? '' : 'gy-ws-pane--mobile-hidden'}>
              <StudyCard
                title={currentMaterial.title}
                badge={<ProvenanceBadge type={currentMaterial.provenance} />}
                actions={
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteTargetTitle(currentMaterial.title)}
                  >
                    Delete kit
                  </Button>
                }
              >
                {currentMaterial.lowConfidence && (
                  <LowConfidenceBanner reason="hwr" message={currentMaterial.lowConfidenceNote} />
                )}

                <div className="gy-tablist" role="tablist" aria-label="Teaching modes">
                  {TEACHING_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      className="gy-tab"
                      aria-selected={mode.id === modeId}
                      onClick={() => setModeId(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <p className="gy-step__text">{currentMaterial.summaryByMode[modeId]}</p>

                <div className="gy-preview-row">
                  {currentMaterial.citations.map((cit) => (
                    <CitationChip
                      key={cit.chunkId}
                      chunkId={cit.chunkId}
                      label={cit.label}
                      verified={cit.verified}
                      onSelect={(id) => {
                        setActiveChunkId(id);
                        setMobilePane('source');
                      }}
                    />
                  ))}
                </div>
              </StudyCard>
            </div>

            <div className={mobilePane === 'source' ? '' : 'gy-ws-pane--mobile-hidden'}>
              <StudyCard title="Source Excerpts">
                {currentMaterial.citations.map((cit) => {
                  const selected = cit.chunkId === activeChunkId;
                  return (
                    <div
                      key={cit.chunkId}
                      className={`gy-app-source-chunk ${
                        selected ? 'gy-app-source-chunk--active' : ''
                      }`}
                    >
                      <div className="gy-preview-row">
                        <strong>{cit.label}</strong>
                        <code className="gy-page-reqid">{cit.chunkId}</code>
                      </div>
                      <p className="gy-step__text">{cit.excerpt}</p>
                    </div>
                  );
                })}
              </StudyCard>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload material & processing jobs"
        footer={
          <Button variant="primary" onClick={() => setUploadOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="gy-auth-form">
          <p className="gy-muted-caption">
            Supported: .pdf, .pptx, .docx, pasted notes, OCR/HWR scans, and max 1 YouTube link per
            chat. Audio and video file uploads are excluded.
          </p>

          <fieldset className="gy-fieldset">
            <legend className="gy-legend">Original file retention (PDR-002)</legend>
            <label className="gy-option-card">
              <input
                type="radio"
                name="retention"
                checked={retainOriginal === 'retain'}
                onChange={() => setRetainOriginal('retain')}
              />
              <span>Retain original file for source viewing</span>
            </label>
            <label className="gy-option-card">
              <input
                type="radio"
                name="retention"
                checked={retainOriginal === 'delete'}
                onChange={() => setRetainOriginal('delete')}
              />
              <span>Auto-delete original after text extraction</span>
            </label>
          </fieldset>

          <div className="gy-auth-form">
            {MOCK_JOBS.map((job) => (
              <JobTracker
                key={job.id}
                title={job.title}
                status={job.status}
                stageLabel={job.stageLabel}
                progress={job.progress}
                errorMessage={job.errorMessage}
                requestId={job.requestId}
                retryable={job.retryable}
                onRetry={() => setStatusNote(`Mock retry queued for ${job.title}.`)}
                onOpen={() => {
                  setUploadOpen(false);
                  setStatusNote(`Opened processed study kit for ${job.title} (mock).`);
                }}
              />
            ))}
          </div>
        </div>
      </Modal>

      <BottomSheet
        open={askAiOpen}
        onClose={() => setAskAiOpen(false)}
        title="Ask AI · Source-Grounded Doubt Solver"
        variant="ask-ai"
        footer={
          <Button variant="secondary" onClick={() => setAskAiOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="gy-auth-form">
          <AiContextPill mode={workspace.scope} />
          <p className="gy-muted-caption">
            Grounded mock assistant (max 92vh sheet cap). Try asking about &ldquo;cutoff&rdquo; to
            preview the honest insufficient-context fallback.
          </p>
          <form className="gy-auth-form" onSubmit={handleAskSubmit}>
            <Input
              label="Your question"
              placeholder="e.g., Why is U a state function?"
              value={askQuestion}
              onChange={(event) => setAskQuestion(event.target.value)}
            />
            <Button type="submit" variant="primary">
              Ask (mock)
            </Button>
          </form>
          {askReply && (
            <div className="gy-page-inline-banner gy-page-inline-banner--info" role="status">
              {askReply}
            </div>
          )}
        </div>
      </BottomSheet>

      <ConfirmDialog
        open={deleteTargetTitle !== null}
        title="Delete study kit?"
        description={`Remove "${deleteTargetTitle ?? ''}" from this mock preview? Separately retained original files are not deleted automatically (MVP-041).`}
        confirmLabel="Delete kit"
        cancelLabel="Cancel"
        destructive
        onCancel={() => setDeleteTargetTitle(null)}
        onConfirm={() => {
          setStatusNote(`Deleted "${deleteTargetTitle ?? ''}" in mock view only.`);
          setDeleteTargetTitle(null);
        }}
      />
    </AppShell>
  );
}
