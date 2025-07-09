import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog';
import { Button } from './button';
import { Copy, X, Share2, Linkedin, Facebook, Twitter } from 'lucide-react';
import { useState } from 'react';

interface ShareJobModalProps {
  open: boolean;
  onClose: () => void;
  jobTitle: string;
  company: string;
  url: string;
}

export function ShareJobModal({ open, onClose, jobTitle, company, url }: ShareJobModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-6 rounded-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-orange-600">
            <Share2 className="w-5 h-5" /> Share this Job
          </DialogTitle>
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-orange-600">
            <X className="w-5 h-5" />
          </button>
        </DialogHeader>
        <div className="mb-4">
          <div className="font-bold text-lg text-gray-900 mb-1">{jobTitle}</div>
          <div className="text-sm text-gray-600 mb-2">{company}</div>
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 mb-2 overflow-x-auto whitespace-nowrap max-w-full">
            <span className="text-xs text-gray-700 truncate flex-1">{url}</span>
            <Button size="icon" variant="ghost" onClick={handleCopy} className="ml-2">
              <Copy className="w-4 h-4" />
            </Button>
            {copied && <span className="ml-2 text-green-600 text-xs">Copied!</span>}
          </div>
        </div>
        <div className="flex gap-3 justify-center">
          <a href={`https://wa.me/?text=${encodeURIComponent(jobTitle + ' at ' + company + ' - ' + url)}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon" className="hover:bg-green-100">
              <span className="text-orange-600 font-bold">WA</span>
            </Button>
          </a>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon" className="hover:bg-blue-100">
              <Linkedin className="w-5 h-5 text-orange-600" />
            </Button>
          </a>
          <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(jobTitle + ' at ' + company)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon" className="hover:bg-blue-50">
              <Twitter className="w-5 h-5 text-orange-600" />
            </Button>
          </a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon" className="hover:bg-blue-50">
              <Facebook className="w-5 h-5 text-orange-600" />
            </Button>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
} 