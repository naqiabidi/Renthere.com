'use client';

import React from 'react';
import { ClipboardList, Edit, Trash2, Calendar, FileText, Landmark } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useDashboardStore, DraftListing } from '@/lib/store';
import { toast } from 'sonner';

export default function DraftManager() {
  const { drafts, deleteDraft } = useDashboardStore();
  const router = useRouter();

  const handleResumeDraft = (id: string) => {
    router.push(`/dashboard/add-appliance?resume=${id}`);
    toast.success('Draft loaded successfully!', {
      description: 'Pick up right where you left off.'
    });
  };

  const handleDeleteDraft = (id: string, name: string) => {
    deleteDraft(id);
    toast.error('Draft deleted permanently', {
      description: `Removed draft for "${name}".`
    });
  };

  if (drafts.length === 0) {
    return (
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 p-8 bg-white dark:bg-gray-900 shadow-sm text-center space-y-6 animate-in fade-in duration-300">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <FileText className="h-8 w-8" />
          </div>
        </div>

        <div className="space-y-2 max-w-sm mx-auto">
          <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
            No Incomplete Drafts
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-450 leading-relaxed">
            All your appliance drafts are published or cleared. Any incomplete listing attempts will save here automatically.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-black tracking-tight text-gray-900 dark:text-white">
          Saved Draft Listings ({drafts.length})
        </h2>
        <span className="text-xs font-bold text-gray-400">
          Incomplete listings auto-saved
        </span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {drafts.map((draft: DraftListing) => {
          const title = draft.title || `Incomplete ${draft.category || 'Appliance'} Listing`;
          const lastUpdatedStr = new Date(draft.lastUpdated).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          });

          return (
            <div
              key={draft.id}
              className="rounded-3xl border border-gray-150 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-250 group relative"
            >
              <div className="space-y-4">
                
                {/* Visual draft representation panel */}
                <div className="aspect-[4/3] w-full rounded-2xl bg-gray-50 dark:bg-gray-850 overflow-hidden flex flex-col items-center justify-center border border-gray-100 dark:border-gray-800 relative">
                  {draft.image ? (
                    <img src={draft.image} alt={title} className="h-full w-full object-cover opacity-80" />
                  ) : (
                    <FileText className="h-10 w-10 text-gray-300 dark:text-gray-600 animate-pulse" />
                  )}

                  {/* Step Completion badge */}
                  <span className="absolute top-3 left-3 bg-blue-600/90 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm">
                    Step {draft.step} of 5
                  </span>

                  {/* Draft banner watermark */}
                  <span className="absolute bottom-3 right-3 bg-gray-900/60 backdrop-blur-xs text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                    Draft In Progress
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <h3 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1">
                    {title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Saved: {lastUpdatedStr}</span>
                  </div>
                </div>

              </div>

              {/* Action Rows */}
              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleResumeDraft(draft.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm cursor-pointer active:scale-98 transition-transform"
                >
                  <Edit className="h-3.5 w-3.5" />
                  <span>Resume Listing</span>
                </button>

                <button
                  onClick={() => handleDeleteDraft(draft.id, title)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 dark:border-gray-850 dark:hover:bg-red-950/20 cursor-pointer"
                  title="Delete Draft"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
