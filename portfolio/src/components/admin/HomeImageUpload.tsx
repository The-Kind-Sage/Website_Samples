import { useRef, useState } from 'react';
import { Upload, ImageIcon } from 'lucide-react';
import { uploadHomeImage } from '../../utils/api';
import { resolveMediaUrl } from '../../utils/links';

type Props = {
  currentUrl?: string;
  onUploaded: (imageUrl: string) => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
};

const HomeImageUpload = ({ currentUrl, onUploaded, showToast }: Props) => {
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
      const res = await uploadHomeImage(file);
      onUploaded(res.imageUrl);
      showToast('Homepage photo uploaded successfully', 'success');
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Upload failed';
      showToast(`Upload failed: ${message}`, 'error');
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
        <div className="relative overflow-hidden rounded-2xl border border-white/10">
          <img
            src={preview}
            alt="Homepage preview"
            className="w-full aspect-[4/5] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute left-4 bottom-4 text-white text-xs">Current homepage image</div>
        </div>
      )}
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-sm font-bold transition-all"
      >
        <Upload size={18} />
        {uploading ? 'UPLOADING…' : 'UPLOAD HOME IMAGE'}
      </button>
      <p className="text-[10px] font-mono text-white/30 text-center flex items-center justify-center gap-1">
        <ImageIcon size={12} /> JPG, PNG, WebP • max 8MB
      </p>
    </div>
  );
};

export default HomeImageUpload;
