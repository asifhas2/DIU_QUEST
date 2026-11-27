import React, { useState, useEffect } from 'react';
import {
  MapPin,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Edit2,
  Save,
  CheckCircle2,
  RefreshCw,
  Search,
  BookOpen,
} from 'lucide-react';
import { apiClient } from '@/services/api';

export const AdminLevelsCmsTab: React.FC = () => {
  const [levels, setLevels] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');
  const [editingCard, setEditingCard] = useState<{ levelId: string; cardId: string; headingEn: string; sourceUrl: string } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const fetchLevels = async () => {
    setLoading(true);
    try {
      const res = await apiClient.getAdminWorldLevels();
      setLevels(res.levels || []);
    } catch (err: any) {
      console.error('Failed to fetch levels:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLevels();
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleToggleVerification = async (level: any, cardId?: string) => {
    const newStatus =
      level.verificationStatus === 'verified_official'
        ? 'needs_official_verification'
        : 'verified_official';

    try {
      await apiClient.updateOverviewCardVerification(level._id, cardId || level.overviewCards?.[0]?.cardId || 'card_01', {
        verificationStatus: newStatus,
      });

      setLevels((prev) =>
        prev.map((l) => (l._id === level._id ? { ...l, verificationStatus: newStatus } : l))
      );
      showToast(
        `✓ ${level.titleEn} verification status updated to ${
          newStatus === 'verified_official' ? 'Official Verified' : 'Needs Verification'
        }`
      );
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const handleSaveSourceUrl = async (levelId: string, cardId: string, newUrl: string) => {
    try {
      await apiClient.updateOverviewCardVerification(levelId, cardId, { sourceUrl: newUrl });
      setLevels((prev) =>
        prev.map((l) => (l._id === levelId ? { ...l, sourceUrl: newUrl } : l))
      );
      setEditingCard(null);
      showToast('✓ Provenance URL updated & logged to audit trail');
    } catch (err: any) {
      showToast(`Error: ${err.message}`);
    }
  };

  const filteredLevels = levels.filter((l) => {
    const matchesSearch =
      l.titleEn?.toLowerCase().includes(search.toLowerCase()) ||
      l.titleBn?.includes(search) ||
      l.slug?.includes(search.toLowerCase());
    if (filterType === 'primary') return matchesSearch && l.nodeType !== 'sub_level';
    if (filterType === 'satellite') return matchesSearch && l.nodeType === 'sub_level';
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#53B8FF]" />
            Levels 0–7 & Campus Satellites CMS
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage 8 Archipelago Islands, 7 Campus Hub Satellites, Overview Cards & Official Verification Badges
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search level or slug..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-game bg-[#0B1324] border border-[#1E3148] text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#53B8FF]"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-2.5 py-1.5 rounded-game bg-[#0B1324] border border-[#1E3148] text-xs font-bold text-slate-300 focus:outline-none"
          >
            <option value="all">All ({levels.length})</option>
            <option value="primary">Primary 0–7 (8)</option>
            <option value="satellite">Sub-Zones (7)</option>
          </select>

          <button
            onClick={fetchLevels}
            className="p-2 rounded-game bg-[#142336] hover:bg-[#1C3252] border border-slate-700 text-slate-300 transition"
            title="Refresh"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/60 rounded-game-md text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Grid of Levels */}
      {loading ? (
        <div className="p-8 text-center text-xs text-slate-400 font-mono">Loading world levels...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredLevels.map((lvl) => {
            const isVerified = lvl.verificationStatus === 'verified_official';
            const cardCount = lvl.overviewCards?.length || 0;

            return (
              <div
                key={lvl._id}
                className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] hover:border-slate-600 transition space-y-3"
              >
                {/* Level Title Bar */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#0A1220] border border-slate-700 text-[#53B8FF]">
                        {lvl.nodeType === 'sub_level' ? 'Campus Satellite' : `Level ${lvl.order}`}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {lvl.slug}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        +{lvl.rewardXp || 100} XP
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
                      <span>{lvl.titleEn}</span>
                      {lvl.titleBn && (
                        <span className="text-xs text-[#A3F36B] font-normal font-sans">
                          ({lvl.titleBn})
                        </span>
                      )}
                    </h4>
                  </div>

                  {/* 1-Click Verification Toggle Badge */}
                  <button
                    onClick={() => handleToggleVerification(lvl)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase border flex items-center gap-1 transition ${
                      isVerified
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/60 hover:bg-emerald-900/60'
                        : 'bg-amber-950/60 text-amber-300 border-amber-500/60 hover:bg-amber-900/60'
                    }`}
                    title="Click to toggle official verification badge"
                  >
                    {isVerified ? (
                      <>
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>Official Verified</span>
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="w-3 h-3 text-amber-400" />
                        <span>Needs Review</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Source Provenance URL */}
                <div className="p-2 rounded-game bg-[#0B1324] border border-[#1A2A40] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate text-slate-300">
                    <span className="text-[10px] font-mono uppercase text-slate-500 font-bold">Source:</span>
                    <a
                      href={lvl.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#53B8FF] hover:underline truncate text-xs flex items-center gap-1"
                    >
                      <span>{lvl.sourceUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                  <button
                    onClick={() =>
                      setEditingCard({
                        levelId: lvl._id,
                        cardId: lvl.overviewCards?.[0]?.cardId || 'card_01',
                        headingEn: lvl.overviewCards?.[0]?.headingEn || '',
                        sourceUrl: lvl.sourceUrl,
                      })
                    }
                    className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-700/50"
                    title="Edit Provenance"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                </div>

                {/* Overview Cards Preview */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-[#A3F36B]" />
                      Overview Cards ({cardCount}):
                    </span>
                  </div>
                  {lvl.overviewCards?.map((c: any) => (
                    <div
                      key={c.cardId}
                      className="p-2 rounded bg-[#0E1A2C] border border-slate-800 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-200">
                        <span>{c.headingEn}</span>
                        <span className="text-[9px] font-mono text-slate-500">{c.cardId}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {c.bodyEn}
                      </p>
                      {c.seniorTipEn && (
                        <div className="text-[10px] text-amber-300 font-mono mt-1">
                          Senior Tip: {c.seniorTipEn}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Edit Modal */}
      {editingCard && (
        <div className="fixed inset-0 z-[99999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#101B2D] border border-slate-700 rounded-game-xl p-5 space-y-4 shadow-2xl">
            <h4 className="text-sm font-black text-slate-100 flex items-center gap-2">
              <Edit2 className="w-4 h-4 text-[#53B8FF]" />
              Update Official Source Provenance URL
            </h4>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Target Official URL:</label>
              <input
                type="text"
                defaultValue={editingCard.sourceUrl}
                id="editSourceUrlInput"
                className="w-full px-3 py-2 rounded-game bg-[#0B1324] border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-[#53B8FF]"
              />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingCard(null)}
                className="px-3 py-1.5 rounded-game bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const input = document.getElementById('editSourceUrlInput') as HTMLInputElement;
                  handleSaveSourceUrl(editingCard.levelId, editingCard.cardId, input?.value || '');
                }}
                className="px-4 py-1.5 rounded-game bg-[#53B8FF] hover:bg-[#3ca5f0] text-[#0B132B] text-xs font-bold flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Provenance</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
