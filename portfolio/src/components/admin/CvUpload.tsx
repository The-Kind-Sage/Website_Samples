import { useRef, useState } from 'react';
import { Upload, FileText, ExternalLink } from 'lucide-react';
import { uploadCv } from '../../utils/api';

type Props = {
  currentUrl?: string;
  onUploaded: (cvUrl: string) => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
};

const CvUpload = ({ currentUrl, onUploaded, showToast }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File) => {
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
      showToast('Please upload a PDF or Word document', 'error');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast('File must be under 8MB', 'error');
      return;
    }

    setUploading(true);
    try {
      const res = await uploadCv(file);
      onUploaded(res.cvUrl);
      showToast('CV uploaded successfully', 'success');
    } catch {
      showToast('Upload failed — is the API running?', 'error');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-bold transition-all touch-manipulation"
      >
        <Upload size={18} />
        {uploading ? 'UPLOADING…' : 'UPLOAD CV FILE'}
      </button>
      <p className="text-[10px] font-mono text-white/30 text-center">PDF or DOC • max 8MB</p>
      {currentUrl && (
        <a
          href={currentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 py-2"
        >
          <FileText size={14} />
          View current CV
          <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
};

export default CvUpload;
