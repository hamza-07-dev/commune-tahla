import { useRef, useState } from 'react';

/*
|--------------------------------------------------------------------------
| ImageUpload
|--------------------------------------------------------------------------
| Reusable image upload component with drag-and-drop, preview,
| file validation, and existing image display.
|
| Props:
|   value          — current File object (or null)
|   onChange        — (file: File | null) => void
|   existingUrl     — URL of the already-saved image (for edit forms)
|   onRemoveExisting — () => void — called when user clicks "Replace image"
|   maxSizeMB       — max file size in MB (default: 2)
|   accept          — accepted MIME types (default: 'image/jpeg,image/jpg,image/png,image/webp')
*/

const DEFAULT_ACCEPT = 'image/jpeg,image/jpg,image/png,image/webp';
const DEFAULT_MAX_MB = 2;

export default function ImageUpload({
  value,
  onChange,
  existingUrl,
  onRemoveExisting,
  maxSizeMB = DEFAULT_MAX_MB,
  accept    = DEFAULT_ACCEPT,
  label     = 'Cover Image',
}) {
  const inputRef        = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [sizeError, setSizeError] = useState('');

  /* Preview URL — created from the selected File object */
  const previewUrl = value ? URL.createObjectURL(value) : null;

  function validateAndSet(file) {
    setSizeError('');

    if (!file) return;

    /* Size check */
    if (file.size > maxSizeMB * 1024 * 1024) {
      setSizeError(`File is too large. Maximum size is ${maxSizeMB} MB.`);
      return;
    }

    /* Type check */
    const allowedTypes = accept.split(',').map((t) => t.trim());
    if (!allowedTypes.includes(file.type)) {
      setSizeError(`Invalid file type. Allowed: ${allowedTypes.join(', ')}`);
      return;
    }

    onChange(file);
  }

  function handleFileChange(e) {
    validateAndSet(e.target.files?.[0] ?? null);
    /* Reset input so the same file can be re-selected after clearing */
    e.target.value = '';
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    validateAndSet(e.dataTransfer.files?.[0] ?? null);
  }

  function handleRemove() {
    onChange(null);
    setSizeError('');
  }

  function formatBytes(bytes) {
    if (bytes < 1024)       return `${bytes} B`;
    if (bytes < 1048576)    return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <span className="form-label">{label}</span>

      {/* ── Show existing image (edit mode) ────────────────── */}
      {existingUrl && !value && (
        <div className="existing-image-row">
          <img
            src={existingUrl}
            alt="Current"
            className="existing-image-thumb"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="existing-image-info">
            <div className="existing-image-label">Current image</div>
            <div className="existing-image-name">
              {existingUrl.split('/').pop()}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              onRemoveExisting?.();
              inputRef.current?.click();
            }}
          >
            Replace
          </button>
        </div>
      )}

      {/* ── New file preview ────────────────────────────────── */}
      {previewUrl && (
        <div className="image-preview-panel animate-scale-in">
          <img src={previewUrl} alt="Preview" />
          <div className="image-preview-controls">
            <span className="image-preview-name">{value.name}</span>
            <span className="image-preview-size">{formatBytes(value.size)}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleRemove}
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* ── Upload zone (shown when no file selected yet) ─── */}
      {!value && (
        <div
          className={`upload-zone${dragOver ? ' drag-over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          aria-label="Upload image"
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            aria-hidden
            tabIndex={-1}
          />
          <div className="upload-zone-icon">
            {dragOver ? '📂' : '🖼️'}
          </div>
          <div className="upload-zone-title">
            {dragOver ? 'Drop to upload' : 'Click or drag image here'}
          </div>
          <div className="upload-zone-hint">
            Optional — leave empty to publish without an image
          </div>
          <div className="upload-zone-formats">
            JPG, PNG, WebP · max {maxSizeMB} MB
          </div>
        </div>
      )}

      {/* ── Size/type error ─────────────────────────────────── */}
      {sizeError && (
        <div className="alert alert-error animate-fade-in">
          <span className="alert-icon">⚠️</span>
          <span>{sizeError}</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => { setSizeError(''); inputRef.current?.click(); }}
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}