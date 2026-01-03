import { Heart, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function ImageCard({ image }) {
  const [liked, setLiked] = useState(false);
  return (
    
      <div className="w-full max-w-sm bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition duration-300 shadow-lg hover:shadow-2xl hover:shadow-blue-500/20">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-slate-700 aspect-video group">
        <img
          src={image.download_url}
          alt={image.author}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-end justify-start p-4">
          <div className="translate-y-full group-hover:translate-y-0 transition duration-300">
            <p className="text-white font-semibold text-sm">
              {image.width} × {image.height}px
            </p>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5">
        {/* Author */}
        <p className="text-slate-300 text-sm mb-3">
          By <span className="text-blue-400 font-semibold">{image.author}</span>
        </p>

        {/* ID */}
        <p className="text-xs text-slate-500 mb-4">ID: {image.id}</p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg font-medium transition duration-200 ${
              liked
                ? 'bg-red-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <Heart
              size={18}
              fill={liked ? 'currentColor' : 'none'}
            />
            <span className="text-sm">Like</span>
          </button>

          <a
            href={image.url}
            target='_blank'
            download
            className="flex items-center justify-center gap-2 flex-1 py-2 px-3 bg-slate-700 text-slate-300 hover:bg-slate-600 rounded-lg font-medium transition duration-200"
            title="Download image"
          >
            <Download size={18} />
            <span className="text-sm">Download</span>
          </a>

          <a
            href={image.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 flex-1 py-2 px-3 bg-slate-700 text-slate-300 hover:bg-slate-600 rounded-lg font-medium transition duration-200"
            title="View on source"
          >
            <ExternalLink size={18} />
            <span className="text-sm">View</span>
          </a>
        </div>
      </div>
    </div>

  );
}