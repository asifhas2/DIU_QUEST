import React, { useState, useEffect } from 'react';
import {
  ScrollText,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  HelpCircle,
  Clock,
  Sparkles,
  Award,
  ChevronUp,
  ChevronDown,
  X,
  Smartphone
} from 'lucide-react';
import { apiClient } from '@/services/api';

interface AdminMissionsTabProps {
  campusId: string;
}

interface StepItem {
  id: string;
  type: 'explore' | 'clue' | 'quiz' | 'puzzle' | 'observe' | 'action' | 'qr';
  title: string;
  instruction: string;
  targetLocationId?: string;
  hint?: string;
  question?: string;
  options?: string[];
  correctIndex?: number;
  checkpointId?: string;
}

export const AdminMissionsTab: React.FC<AdminMissionsTabProps> = ({ campusId }) => {
  const [missions, setMissions] = useState<any[]>([]);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Edit / Create Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState<any | null>(null);

  // Preview Modal state
  const [previewMission, setPreviewMission] = useState<any | null>(null);

  // Form Fields
  const [formData, setFormData] = useState<{
    id: string;
    title: string;
    narrative: string;
    category: string;
    chapter: number;
    order: number;
    baseXp: number;
    estimatedMinutes: number;
    repeatability: string;
    badgeIdReward?: string;
    prerequisites: string;
    status: 'draft' | 'published' | 'archived';
    steps: StepItem[];
  }>({
    id: '',
    title: '',
    narrative: '',
    category: 'discovery',
    chapter: 1,
    order: 1,
    baseXp: 150,
    estimatedMinutes: 15,
    repeatability: 'once',
    badgeIdReward: '',
    prerequisites: '',
    status: 'published',
    steps: [],
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [missionsData, locsData] = await Promise.all([
        apiClient.getAdminMissions(campusId),
        apiClient.getAdminLocations(campusId),
      ]);
      setMissions(missionsData.missions || []);
      setLocations(locsData.locations || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load missions data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [campusId]);

  const handleOpenCreate = () => {
    setEditingMission(null);
    const newId = `mission_campus_${Date.now().toString(36)}`;
    setFormData({
      id: newId,
      title: '',
      narrative: '',
      category: 'discovery',
      chapter: 1,
      order: missions.length + 1,
      baseXp: 150,
      estimatedMinutes: 15,
      repeatability: 'once',
      badgeIdReward: '',
      prerequisites: '',
      status: 'published',
      steps: [
        {
          id: 'step_1',
          type: 'explore',
          title: 'Navigate to Location',
          instruction: 'Proceed to the designated campus landmark.',
          hint: 'Look for the official signpost near the main avenue.',
        },
      ],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (m: any) => {
    setEditingMission(m);
    setFormData({
      id: m.id || m._id,
      title: m.title || '',
      narrative: m.narrative || m.description || '',
      category: m.category || 'discovery',
      chapter: m.chapter || 1,
      order: m.order || 1,
      baseXp: m.baseXp || 100,
      estimatedMinutes: m.estimatedMinutes || 15,
      repeatability: m.repeatability || 'once',
      badgeIdReward: m.badgeIdReward || '',
      prerequisites: Array.isArray(m.prerequisites) ? m.prerequisites.join(', ') : '',
      status: m.status || 'published',
      steps: Array.isArray(m.steps) && m.steps.length > 0 ? m.steps : [
        {
          id: 'step_1',
          type: 'explore',
          title: 'Step 1',
          instruction: 'Explore the landmark.',
        }
      ],
    });
    setIsModalOpen(true);
  };

  const handleAddStep = () => {
    const nextIdx = formData.steps.length + 1;
    const newStep: StepItem = {
      id: `step_${nextIdx}`,
      type: 'quiz',
      title: `Step ${nextIdx}: Knowledge Check`,
      instruction: 'Answer the question correctly to verify your discovery.',
      hint: 'Re-read the historical plaque near the entrance.',
      question: 'What year was this landmark inaugurated?',
      options: ['2018', '2020', '2022', '2024'],
      correctIndex: 1,
    };
    setFormData(prev => ({
      ...prev,
      steps: [...prev.steps, newStep],
    }));
  };

  const handleRemoveStep = (index: number) => {
    setFormData(prev => ({
      ...prev,
      steps: prev.steps.filter((_, idx) => idx !== index),
    }));
  };

  const handleStepChange = (index: number, field: string, val: any) => {
    setFormData(prev => {
      const updated = [...prev.steps];
      updated[index] = { ...updated[index], [field]: val };
      return { ...prev, steps: updated };
    });
  };

  const handleMoveStep = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === formData.steps.length - 1)) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    setFormData(prev => {
      const updated = [...prev.steps];
      const temp = updated[index];
      updated[index] = updated[targetIdx];
      updated[targetIdx] = temp;
      return { ...prev, steps: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Mission title is required.');
      return;
    }

    const payload = {
      ...formData,
      campusId,
      prerequisites: formData.prerequisites
        ? formData.prerequisites.split(',').map(s => s.trim()).filter(Boolean)
        : [],
    };

    try {
      if (editingMission) {
        await apiClient.updateAdminMission(editingMission.id || editingMission._id, payload);
      } else {
        await apiClient.createAdminMission(payload);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err: any) {
      alert(err.message || 'Error saving mission.');
    }
  };

  const handleArchive = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to soft-archive "${title}"? Existing player XP will remain intact.`)) {
      return;
    }
    try {
      await apiClient.archiveAdminMission(id);
      fetchData();
    } catch (err: any) {
      alert(err.message || 'Error archiving mission.');
    }
  };

  const filteredMissions = missions.filter(m => {
    if (filterStatus === 'all') return true;
    return m.status === filterStatus;
  });

  return (
    <div className="space-y-6">
      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-game-lg bg-[#101B2D] border border-[#1E3148]">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-[#53B8FF]" />
            Mission & Step Builder
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Design quests, author quiz checkpoints, set hint penalties, and configure prerequisites.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#0B132B] p-1 rounded-game border border-[#1E3148] text-xs">
            {['all', 'published', 'draft', 'archived'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-2.5 py-1 rounded capitalize font-medium transition ${
                  filterStatus === status
                    ? 'bg-[#1E3148] text-[#A3F36B] font-bold shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-game bg-[#A3F36B] hover:bg-[#8ee052] text-[#0B132B] font-bold text-xs shadow-glow transition"
          >
            <Plus className="w-4 h-4" />
            New Mission
          </button>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 rounded-game bg-red-950/40 border border-red-700/50 text-red-300 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button onClick={fetchData} className="px-3 py-1 rounded bg-red-900/60 font-bold hover:bg-red-800">
            Retry
          </button>
        </div>
      )}

      {/* Missions Grid / Table */}
      {loading ? (
        <div className="p-8 text-center text-slate-400">Loading missions catalog...</div>
      ) : filteredMissions.length === 0 ? (
        <div className="p-8 text-center text-slate-500 rounded-game-lg bg-[#101B2D] border border-[#1E3148]">
          No missions found under this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMissions.map((m) => {
            const mId = m.id || m._id;
            const isArchived = m.status === 'archived';
            const isDraft = m.status === 'draft';
            return (
              <div
                key={mId}
                className={`p-4 rounded-game-lg bg-[#101B2D] border transition space-y-3 flex flex-col justify-between ${
                  isArchived
                    ? 'border-slate-700/40 opacity-60'
                    : isDraft
                    ? 'border-amber-500/40'
                    : 'border-[#1E3148] hover:border-[#53B8FF]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B132B] text-slate-400 border border-[#1E3148]">
                        Ch {m.chapter || 1} &bull; #{m.order || 1}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          isArchived
                            ? 'bg-slate-800 text-slate-400'
                            : isDraft
                            ? 'bg-amber-950/60 text-amber-300 border border-amber-600/40'
                            : 'bg-emerald-950/60 text-emerald-300 border border-emerald-600/40'
                        }`}
                      >
                        {m.status || 'published'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#A3F36B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      +{m.baseXp || 100} XP
                    </div>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-100 line-clamp-1">{m.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {m.narrative || m.description || 'No narrative provided.'}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 bg-[#1E3148]/60 px-2 py-0.5 rounded">
                      <Clock className="w-3 h-3 text-[#53B8FF]" />
                      ~{m.estimatedMinutes || 15} min
                    </span>
                    <span className="flex items-center gap-1 bg-[#1E3148]/60 px-2 py-0.5 rounded capitalize">
                      {m.category || 'discovery'}
                    </span>
                    <span className="bg-[#1E3148]/60 px-2 py-0.5 rounded font-mono text-[10px]">
                      {m.steps?.length || 0} Steps
                    </span>
                    {m.badgeIdReward && (
                      <span className="flex items-center gap-1 bg-amber-950/40 text-amber-300 border border-amber-700/30 px-2 py-0.5 rounded">
                        <Award className="w-3 h-3 text-amber-400" />
                        Badge: {m.badgeIdReward.replace('badge_', '')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E3148] flex items-center justify-between">
                  <button
                    onClick={() => setPreviewMission(m)}
                    className="flex items-center gap-1 text-xs text-[#53B8FF] hover:text-[#88d1ff] font-bold"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    Student Preview
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEdit(m)}
                      className="p-1.5 rounded hover:bg-[#1E3148] text-slate-300 hover:text-white transition"
                      title="Edit Mission"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    {!isArchived && (
                      <button
                        onClick={() => handleArchive(mId, m.title)}
                        className="p-1.5 rounded hover:bg-red-950/40 text-slate-400 hover:text-red-400 transition"
                        title="Archive Mission"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE / EDIT MISSION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#101B2D] border border-[#1E3148] rounded-game-xl shadow-2xl p-6 my-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1E3148] pb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
                  <ScrollText className="w-5 h-5 text-[#A3F36B]" />
                  {editingMission ? 'Edit Quest Mission' : 'Author New Campus Mission'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">ID: {formData.id}</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-game hover:bg-[#1E3148] text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300">Mission Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="e.g. 06. The Innovation Hub Explorer"
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100 focus:outline-none focus:border-[#53B8FF]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100 focus:outline-none focus:border-[#53B8FF]"
                  >
                    <option value="discovery">Discovery</option>
                    <option value="academic">Academic</option>
                    <option value="culture">Culture</option>
                    <option value="puzzle">Puzzle</option>
                    <option value="wellness">Wellness</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Narrative & Briefing</label>
                <textarea
                  value={formData.narrative}
                  onChange={(e) => setFormData({ ...formData, narrative: e.target.value })}
                  rows={2}
                  placeholder="Set the immersive campus lore or challenge description for the student..."
                  className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100 focus:outline-none focus:border-[#53B8FF]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300">Chapter</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.chapter}
                    onChange={(e) => setFormData({ ...formData, chapter: parseInt(e.target.value) || 1 })}
                    className="mt-1 w-full px-3 py-1.5 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300">Order</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                    className="mt-1 w-full px-3 py-1.5 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300">Base XP</label>
                  <input
                    type="number"
                    min="10"
                    step="10"
                    value={formData.baseXp}
                    onChange={(e) => setFormData({ ...formData, baseXp: parseInt(e.target.value) || 100 })}
                    className="mt-1 w-full px-3 py-1.5 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300">Est. Mins</label>
                  <input
                    type="number"
                    min="5"
                    value={formData.estimatedMinutes}
                    onChange={(e) => setFormData({ ...formData, estimatedMinutes: parseInt(e.target.value) || 15 })}
                    className="mt-1 w-full px-3 py-1.5 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e: any) => setFormData({ ...formData, status: e.target.value })}
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  >
                    <option value="published">Published (Live for Students)</option>
                    <option value="draft">Draft (Admin Only)</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300">Repeatability</label>
                  <select
                    value={formData.repeatability}
                    onChange={(e) => setFormData({ ...formData, repeatability: e.target.value })}
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  >
                    <option value="once">One-time Conquest</option>
                    <option value="daily">Daily Reset (Dhaka Midnight)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300">Award Badge ID</label>
                  <input
                    type="text"
                    value={formData.badgeIdReward || ''}
                    onChange={(e) => setFormData({ ...formData, badgeIdReward: e.target.value })}
                    placeholder="e.g. badge_freshers_graduate"
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Prerequisite Mission IDs (comma separated)</label>
                <input
                  type="text"
                  value={formData.prerequisites}
                  onChange={(e) => setFormData({ ...formData, prerequisites: e.target.value })}
                  placeholder="e.g. mission_dsc_01_transport, mission_dsc_02_library"
                  className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                />
              </div>

              {/* ORDERED STEPS BUILDER */}
              <div className="pt-4 border-t border-[#1E3148] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-extrabold text-[#53B8FF] uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Ordered Quest Steps ({formData.steps.length})
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      Students must complete each step in sequence to unlock mission rewards.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddStep}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1E3148] hover:bg-[#253d5a] text-[#A3F36B] font-bold text-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Step
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.steps.map((st, sIdx) => (
                    <div
                      key={st.id || sIdx}
                      className="p-3.5 rounded-game bg-[#0B132B] border border-[#1E3148] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#1E3148] text-[#53B8FF] font-bold text-[10px] flex items-center justify-center">
                            {sIdx + 1}
                          </span>
                          <span className="text-xs font-bold text-slate-200">
                            Step #{sIdx + 1}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveStep(sIdx, 'up')}
                            disabled={sIdx === 0}
                            className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveStep(sIdx, 'down')}
                            disabled={sIdx === formData.steps.length - 1}
                            className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveStep(sIdx)}
                            className="p-1 text-red-400 hover:text-red-300 ml-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400">Step Title</label>
                          <input
                            type="text"
                            value={st.title}
                            onChange={(e) => handleStepChange(sIdx, 'title', e.target.value)}
                            placeholder="e.g. Inspect the Knowledge Tree"
                            className="w-full mt-1 px-2.5 py-1.5 rounded bg-[#101B2D] border border-[#1E3148] text-xs text-slate-100"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400">Step Type</label>
                          <select
                            value={st.type}
                            onChange={(e) => handleStepChange(sIdx, 'type', e.target.value)}
                            className="w-full mt-1 px-2.5 py-1.5 rounded bg-[#101B2D] border border-[#1E3148] text-xs text-slate-100"
                          >
                            <option value="explore">Explore Landmark (GPS Arrival)</option>
                            <option value="clue">Clue Investigation</option>
                            <option value="quiz">Interactive Quiz Question</option>
                            <option value="puzzle">Logic Puzzle</option>
                            <option value="observe">Campus Observation</option>
                            <option value="action">Action / Task</option>
                            <option value="qr">Physical QR Scan</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400">Instruction for Student</label>
                        <input
                          type="text"
                          value={st.instruction}
                          onChange={(e) => handleStepChange(sIdx, 'instruction', e.target.value)}
                          placeholder="e.g. Find the entrance of Knowledge Tower..."
                          className="w-full mt-1 px-2.5 py-1.5 rounded bg-[#101B2D] border border-[#1E3148] text-xs text-slate-100"
                        />
                      </div>

                      {/* Quiz Specific fields */}
                      {st.type === 'quiz' && (
                        <div className="p-2.5 rounded bg-[#101B2D] border border-[#1E3148] space-y-2">
                          <label className="text-[10px] font-bold text-amber-300">Quiz Question</label>
                          <input
                            type="text"
                            value={st.question || ''}
                            onChange={(e) => handleStepChange(sIdx, 'question', e.target.value)}
                            placeholder="e.g. How many book volumes does the central library hold?"
                            className="w-full px-2 py-1 rounded bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                          />

                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {(st.options || ['Option A', 'Option B', 'Option C', 'Option D']).map((opt, oIdx) => (
                              <div key={oIdx} className="flex items-center gap-1.5">
                                <input
                                  type="radio"
                                  name={`correct_${sIdx}`}
                                  checked={(st.correctIndex ?? 0) === oIdx}
                                  onChange={() => handleStepChange(sIdx, 'correctIndex', oIdx)}
                                  title="Mark as correct answer"
                                />
                                <input
                                  type="text"
                                  value={opt}
                                  onChange={(e) => {
                                    const opts = [...(st.options || ['A', 'B', 'C', 'D'])];
                                    opts[oIdx] = e.target.value;
                                    handleStepChange(sIdx, 'options', opts);
                                  }}
                                  className="w-full px-2 py-1 rounded bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400">Target Campus Location</label>
                          <select
                            value={st.targetLocationId || ''}
                            onChange={(e) => handleStepChange(sIdx, 'targetLocationId', e.target.value)}
                            className="w-full mt-1 px-2 py-1.5 rounded bg-[#101B2D] border border-[#1E3148] text-xs text-slate-100"
                          >
                            <option value="">-- No specific location link --</option>
                            {locations.map(loc => (
                              <option key={loc.id || loc._id} value={loc.id || loc._id}>
                                {loc.name} ({loc.category || 'landmark'})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400">Hint (Applies -10% XP penalty if used)</label>
                          <input
                            type="text"
                            value={st.hint || ''}
                            onChange={(e) => handleStepChange(sIdx, 'hint', e.target.value)}
                            placeholder="Optional clue to assist stuck players"
                            className="w-full mt-1 px-2.5 py-1.5 rounded bg-[#101B2D] border border-[#1E3148] text-xs text-slate-100"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1E3148]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-game bg-[#1E3148] hover:bg-[#253d5a] text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-game bg-[#A3F36B] hover:bg-[#8ee052] text-[#0B132B] font-bold text-xs shadow-glow"
                >
                  {editingMission ? 'Save Mission Changes' : 'Publish New Mission'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STUDENT PREVIEW MODAL */}
      {previewMission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-[#0B132B] border-2 border-[#53B8FF]/60 rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1E3148] pb-3">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#53B8FF]" />
                <span className="text-xs font-bold text-slate-200">Mobile Student View Preview</span>
              </div>
              <button
                onClick={() => setPreviewMission(null)}
                className="p-1 rounded-full bg-[#1E3148] text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-game bg-[#101B2D] border border-[#1E3148] space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-400">Chapter {previewMission.chapter || 1} &bull; Quest #{previewMission.order || 1}</span>
                  <span className="text-[#A3F36B] font-bold">+{previewMission.baseXp} XP</span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-100">{previewMission.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  {previewMission.narrative || previewMission.description}
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#53B8FF] uppercase tracking-wider block">
                  Quest Objectives ({previewMission.steps?.length || 0})
                </span>
                {previewMission.steps?.map((step: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-game bg-[#101B2D] border border-[#1E3148] space-y-2 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-200">
                      <span>Step {idx + 1}: {step.title}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B132B] text-slate-400">
                        {step.type}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px]">{step.instruction}</p>

                    {step.type === 'quiz' && (
                      <div className="mt-2 space-y-1.5 p-2 rounded bg-[#0B132B] border border-[#1E3148]">
                        <p className="text-amber-300 font-semibold text-[11px]">{step.question}</p>
                        <div className="grid grid-cols-1 gap-1">
                          {step.options?.map((opt: string, optIdx: number) => (
                            <div
                              key={optIdx}
                              className={`px-2 py-1 rounded text-[10px] flex items-center justify-between ${
                                optIdx === step.correctIndex
                                  ? 'bg-[#A3F36B]/20 text-[#A3F36B] border border-[#A3F36B]/40 font-bold'
                                  : 'bg-[#1E3148]/40 text-slate-400'
                              }`}
                            >
                              <span>{String.fromCharCode(65 + optIdx)}. {opt}</span>
                              {optIdx === step.correctIndex && <CheckCircle2 className="w-3 h-3 text-[#A3F36B]" />}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {step.hint && (
                      <div className="flex items-center gap-1.5 text-[10px] text-amber-400/90 bg-amber-950/30 p-1.5 rounded border border-amber-800/30">
                        <HelpCircle className="w-3 h-3 shrink-0" />
                        <span>Hint available (-10% XP penalty)</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-game bg-[#101B2D] border border-[#1E3148] text-center">
                <button
                  disabled
                  className="w-full py-2 rounded-game bg-[#A3F36B] text-[#0B132B] font-bold text-xs opacity-80 cursor-not-allowed"
                >
                  Start Quest (Simulated)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
