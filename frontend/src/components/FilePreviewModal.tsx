import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { X, ZoomIn, ZoomOut, FileText, FileSpreadsheet, FileCode, File as FileIcon } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { motion } from "motion/react";
import * as XLSX from "xlsx";
import mammoth from "mammoth";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// ─── File type helpers ────────────────────────────────────────────────────────

export type PreviewFileType = "pdf" | "excel" | "word" | "html" | "unknown";

export function getPreviewFileType(file: File): PreviewFileType {
  const name = file.name.toLowerCase();
  const type = file.type;
  if (type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (
    type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
    type === "application/vnd.ms-excel" ||
    type === "text/csv" ||
    name.endsWith(".xlsx") || name.endsWith(".xls") || name.endsWith(".csv")
  ) return "excel";
  if (
    type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    type === "application/msword" ||
    name.endsWith(".docx") || name.endsWith(".doc")
  ) return "word";
  if (type === "text/html" || name.endsWith(".html") || name.endsWith(".htm")) return "html";
  return "unknown";
}

export function isPreviewSupported(file: File): boolean {
  return getPreviewFileType(file) !== "unknown";
}

interface FileIconMeta {
  Icon: React.ComponentType<{ className?: string }>;
  bg: string;
  label: string;
}

function getFileIconMeta(type: PreviewFileType): FileIconMeta {
  switch (type) {
    case "pdf":    return { Icon: FileText,        bg: "bg-red-500",    label: "PDF Document" };
    case "excel":  return { Icon: FileSpreadsheet, bg: "bg-green-600",  label: "Spreadsheet"  };
    case "word":   return { Icon: FileText,        bg: "bg-blue-600",   label: "Word Document" };
    case "html":   return { Icon: FileCode,        bg: "bg-orange-500", label: "HTML File"    };
    default:       return { Icon: FileIcon,        bg: "bg-gray-500",   label: "File"         };
  }
}

// ─── Shared file-card icon (used by parent pages) ────────────────────────────

export function FileTypeIconBlock({ file, size = "sm" }: { file: File; size?: "sm" | "md" }) {
  const type = getPreviewFileType(file);
  const { Icon, bg } = getFileIconMeta(type);
  const dim = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const icon = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  return (
    <div className={`${dim} rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
      <Icon className={`${icon} text-white`} />
    </div>
  );
}

// ─── Sub-viewers ─────────────────────────────────────────────────────────────

function PdfViewer({ fileUrl, scale }: { fileUrl: string; scale: number }) {
  const [numPages, setNumPages] = useState(0);
  return (
    <Document
      file={fileUrl}
      onLoadSuccess={({ numPages }) => setNumPages(numPages)}
      className="flex flex-col items-center gap-4"
    >
      {Array.from({ length: numPages }, (_, i) => (
        <div key={i} className="rounded-xl overflow-hidden shadow-md w-fit">
          <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 text-xs text-gray-600 dark:text-gray-300">
            Page {i + 1} of {numPages}
          </div>
          <div className="flex justify-center bg-white p-2">
            <Page
              pageNumber={i + 1}
              scale={scale}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="shadow-sm"
            />
          </div>
        </div>
      ))}
    </Document>
  );
}

function ExcelViewer({ file }: { file: File }) {
  const [sheets, setSheets] = useState<{ name: string; data: (string | number | boolean | null)[][] }[]>([]);
  const [activeSheet, setActiveSheet] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "array" });
        const parsed = workbook.SheetNames.map((name) => ({
          name,
          data: XLSX.utils.sheet_to_json<(string | number | boolean | null)[]>(
            workbook.Sheets[name],
            { header: 1, defval: null }
          ),
        }));
        setSheets(parsed);
      } catch {
        setError("Could not parse this spreadsheet.");
      }
      setLoading(false);
    };
    reader.onerror = () => { setError("Failed to read file."); setLoading(false); };
    reader.readAsArrayBuffer(file);
  }, [file]);

  if (loading) return <LoadingState label="Loading spreadsheet…" color="text-green-500" />;
  if (error)   return <ErrorState message={error} />;
  if (!sheets.length || !sheets[activeSheet]?.data?.length)
    return <EmptyState message="This spreadsheet appears to be empty." />;

  const headers = (sheets[activeSheet].data[0] ?? []) as (string | number | boolean | null)[];
  const rows    = sheets[activeSheet].data.slice(1);

  return (
    <div className="flex flex-col gap-3">
      {/* Sheet tabs */}
      {sheets.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {sheets.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveSheet(i)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                activeSheet === i
                  ? "bg-green-600 text-white shadow"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="overflow-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <table className="min-w-full text-xs">
          <thead>
            <tr>
              {/* Row-number header */}
              <th className="w-10 bg-gray-100 dark:bg-gray-800 border-b border-r border-gray-200 dark:border-gray-700 px-3 py-2 text-center text-gray-400 dark:text-gray-500 font-normal select-none">
                #
              </th>
              {headers.map((h, ci) => (
                <th
                  key={ci}
                  className="bg-green-50 dark:bg-green-950/30 border-b border-r border-gray-200 dark:border-gray-700 px-4 py-2.5 text-left font-semibold text-green-900 dark:text-green-300 whitespace-nowrap"
                >
                  {h !== null && h !== undefined ? String(h) : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={ri}
                className={ri % 2 === 0 ? "bg-white dark:bg-gray-900" : "bg-gray-50 dark:bg-gray-800/50"}
              >
                <td className="border-b border-r border-gray-100 dark:border-gray-700/50 px-3 py-2 text-center text-gray-400 dark:text-gray-600 select-none">
                  {ri + 1}
                </td>
                {headers.map((_, ci) => (
                  <td
                    key={ci}
                    className="border-b border-r border-gray-100 dark:border-gray-700/50 px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap"
                  >
                    {row[ci] !== null && row[ci] !== undefined ? String(row[ci]) : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500">
        {rows.length} row{rows.length !== 1 ? "s" : ""} × {headers.length} column{headers.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
}

function WordViewer({ file }: { file: File }) {
  const [html, setHtml]     = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");

  useEffect(() => {
    if (file.name.toLowerCase().endsWith(".doc")) {
      setError('Legacy ".doc" format is not supported for preview. Please convert to .docx to view.');
      setLoading(false);
      return;
    }
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const result = await mammoth.convertToHtml({ arrayBuffer });
        setHtml(result.value || "<p><em>Document is empty.</em></p>");
      } catch {
        setError("Could not render this document. The file may be corrupted or unsupported.");
      }
      setLoading(false);
    };
    reader.onerror = () => { setError("Failed to read file."); setLoading(false); };
    reader.readAsArrayBuffer(file);
  }, [file]);

  if (loading) return <LoadingState label="Rendering document…" color="text-blue-500" />;
  if (error)   return <ErrorState message={error} />;

  return (
    <div
      className="
        bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700
        px-10 py-8 shadow-sm
        prose prose-sm prose-gray dark:prose-invert max-w-none
        prose-headings:font-bold prose-p:leading-relaxed prose-table:text-xs
      "
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function HtmlViewer({ file }: { file: File }) {
  const [srcDoc,  setSrcDoc]  = useState("");
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => { setSrcDoc(e.target?.result as string); setLoading(false); };
    reader.onerror = () => { setError("Failed to read HTML file."); setLoading(false); };
    reader.readAsText(file);
  }, [file]);

  if (loading) return <LoadingState label="Loading HTML…" color="text-orange-500" />;
  if (error)   return <ErrorState message={error} />;

  return (
    <iframe
      srcDoc={srcDoc}
      title={file.name}
      sandbox="allow-same-origin"
      className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white shadow-sm"
      style={{ height: "540px" }}
    />
  );
}

// ─── Shared micro-states ──────────────────────────────────────────────────────

function LoadingState({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-48 gap-3">
      <div className={`w-8 h-8 border-4 border-gray-200 dark:border-gray-700 border-t-current rounded-full animate-spin ${color}`} />
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-48 gap-3 px-8 text-center">
      <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
        <X className="w-6 h-6 text-red-500" />
      </div>
      <p className="text-sm text-red-600 dark:text-red-400">{message}</p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-48 gap-3 text-center">
      <FileIcon className="w-10 h-10 text-gray-300 dark:text-gray-600" />
      <p className="text-sm text-gray-500 dark:text-gray-400">{message}</p>
    </div>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────

interface FilePreviewModalProps {
  file: File;
  onClose: () => void;
}

export function FilePreviewModal({ file, onClose }: FilePreviewModalProps) {
  const [scale,   setScale]   = useState(1);
  const [fileUrl, setFileUrl] = useState("");

  const fileType              = getPreviewFileType(file);
  const { Icon, bg, label }  = getFileIconMeta(fileType);
  const isPdf                 = fileType === "pdf";

  /* Object URL for PDF viewer */
  useEffect(() => {
    if (!isPdf) return;
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file, isPdf]);

  /* Close on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: "spring", damping: 26, stiffness: 320 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-gray-700 flex-shrink-0 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center flex-shrink-0 shadow-sm`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{file.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {label} • {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 ml-3">
            {/* Zoom controls — only for PDF */}
            {isPdf && (
              <div className="flex items-center gap-0.5 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setScale((p) => Math.max(p - 0.2, 0.4))}
                  disabled={scale <= 0.4}
                  className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  title="Zoom out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setScale(1)}
                  className="px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 rounded transition-colors min-w-[3.25rem] text-center tabular-nums"
                  title="Reset zoom"
                >
                  {Math.round(scale * 100)}%
                </button>
                <button
                  onClick={() => setScale((p) => Math.min(p + 0.2, 2))}
                  disabled={scale >= 2}
                  className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  title="Zoom in"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              title="Close (Esc)"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="flex-1 overflow-y-auto file-preview-scrollbar bg-gray-100 dark:bg-gray-950 p-5">
          {fileType === "pdf"   && fileUrl && <PdfViewer fileUrl={fileUrl} scale={scale} />}
          {fileType === "excel" && <ExcelViewer file={file} />}
          {fileType === "word"  && <WordViewer  file={file} />}
          {fileType === "html"  && <HtmlViewer  file={file} />}
          {fileType === "unknown" && (
            <EmptyState message="Preview is not available for this file type." />
          )}
        </div>
      </motion.div>

      <style>{`
        .file-preview-scrollbar::-webkit-scrollbar { width: 6px; }
        .file-preview-scrollbar::-webkit-scrollbar-track { background: transparent; border-radius: 10px; }
        .file-preview-scrollbar::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #3b82f6 0%, #14b8a6 100%); border-radius: 10px; }
        .file-preview-scrollbar::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, #2563eb 0%, #0d9488 100%); }
        .dark .file-preview-scrollbar::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #60a5fa 0%, #2dd4bf 100%); }
        .file-preview-scrollbar { scrollbar-width: thin; scrollbar-color: #3b82f6 transparent; }
        .dark .file-preview-scrollbar { scrollbar-color: #60a5fa transparent; }
      `}</style>
    </div>
  );
}
