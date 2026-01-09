import Link from 'next/link';
import { AI } from '@/lib/data';
import { ExternalLink } from 'lucide-react';

interface AICardProps {
  ai: AI;
}

export default function AICard({ ai }: AICardProps) {
  const getAccentGradient = () => {
    const gradients: Record<string, string> = {
      'chat': 'bg-gradient-to-r from-green-500 to-emerald-400',
      'image': 'bg-gradient-to-r from-purple-500 to-pink-500',
      'code': 'bg-gradient-to-r from-blue-500 to-cyan-400',
      'search': 'bg-gradient-to-r from-cyan-500 to-teal-400',
      'video': 'bg-gradient-to-r from-red-500 to-orange-400',
      'writing': 'bg-gradient-to-r from-gray-700 to-gray-500',
      'multimodal': 'bg-gradient-to-r from-indigo-500 to-purple-400',
    };
    return gradients[ai.category || 'multimodal'] || 'bg-gradient-to-r from-gray-600 to-gray-400';
  };

  const accentGradient = getAccentGradient();

  const cardContent = (
    <div className="relative cursor-pointer h-full min-h-[200px] p-1">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10" />
      
      <div className={`relative h-full backdrop-blur-xl backdrop-saturate-150 ${ai.color} border border-white/40 rounded-xl shadow-lg group-hover:shadow-2xl group-hover:-translate-y-1 transition-all duration-300 overflow-hidden`}>
        <div className={`absolute top-0 left-0 right-0 h-1 ${accentGradient}`} />
        
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`relative w-10 h-10 flex items-center justify-center ${accentGradient} rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-white text-lg">{ai.icon}</div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 truncate">
                  {ai.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-0.5 px-2 py-0.5 bg-amber-100 rounded-full">
                    <span className="text-xs font-bold text-amber-700">★</span>
                    <span className="text-xs font-semibold text-amber-700">{ai.popularity || 3}/5</span>
                  </div>
                  {ai.freeTier && (
                    <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full">Free</span>
                  )}
                </div>
              </div>
            </div>
            {ai.type === 'external' && <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors duration-300 flex-shrink-0" />}
          </div>
          
          <p className="text-sm text-gray-700 line-clamp-2 mb-3 flex-grow">{ai.description}</p>
          
          {/* Tag section - Improved Key handling */}
          <div className="flex flex-wrap gap-1 mb-3">
            {ai.tags?.slice(0, 2).map((tag) => (
              <span key={`${ai.id}-${tag}`} className="px-2 py-1 text-xs font-medium bg-white/40 text-gray-700 rounded-lg backdrop-blur-sm">
                {tag}
              </span>
            ))}
            {ai.tags && ai.tags.length > 2 && (
              <span className="px-2 py-1 text-xs font-medium bg-white/40 text-gray-600 rounded-lg backdrop-blur-sm">
                +{ai.tags.length - 2}
              </span>
            )}
          </div>
          
          <div className="pt-3 border-t border-white/30 flex items-center justify-between">
            <span className="text-xs font-semibold px-2 py-1 bg-white/40 text-blue-600 rounded-md backdrop-blur-sm">
              {ai.category?.toUpperCase() || 'AI'}
            </span>
            <div className="text-xs font-medium text-blue-600 group-hover:text-blue-700 transition-colors duration-300 flex items-center gap-1">
              Visit <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return ai.type === 'external' ? (
    <a href={ai.link} target="_blank" rel="noopener noreferrer" className="block group">
      {cardContent}
    </a>
  ) : (
    <Link href={ai.link} className="block group">
      {cardContent}
    </Link>
  );
}