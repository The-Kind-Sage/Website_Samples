import { useRef, useState } from 'react';
import { Upload, ImageIcon } from 'lucide-react';
import { uploadProjectImage } from '../../utils/api';
import { resolveMediaUrl } from '../../utils/links';

type Props = {
  currentUrl?: string;
  onUploaded: (imageUrl: string) => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
};

const ProjectImageUpload = ({ currentUrl, onUploaded, showToast }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const preview = resolveMediaUrl(currentUrl);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/') && !file.name.match(/\.(jpg|jpeg|png|gif|webp|avif)$/i)) {
      showToast('Please upload a JPG, PNG, or WebP image', 'error');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast('Image must be under 8MB', 'error');
      return;
    }

    setUploading(true);
    try {
      const res = await uploadProjectImage(file);
      onUploaded(res.imageUrl);
      showToast('Project photo uploaded successfully', 'success');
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
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      {preview && (
        <img src={preview} alt="Project preview" className="w-full aspect-video object-cover rounded-2xl border border-white/10" />
      )}
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-sm font-bold transition-all"
      >
        <Upload size={18} />
        {uploading ? 'UPLOADING…' : 'UPLOAD PHOTO'}
      </button>
      <p className="text-[10px] font-mono text-white/30 text-center flex items-center justify-center gap-1">
        <ImageIcon size={12} /> JPG, PNG, WebP • max 8MB
      </p>
    </div>
  );
};

export default ProjectImageUpload;
