import React, { useState, useEffect } from 'react';
import {
  Map,
  Plus,
  Save,
  Edit2,
  Trash2,
  ChevronUp,
  ChevronDown,
  Link,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { apiClient } from '@/services/api';

interface RoadmapNodeItem {
  nodeId: string;
  title: string;
  chapter: number;
  order: number;
  coordinates3D: [number, number, number];
  missionId: string;
  prerequisiteNodeIds: string[];
}

export const AdminRoadmapTab: React.FC<{ campusId: string }> = ({ campusId }) => {
  const [nodes, setNodes] = useState<RoadmapNodeItem[]>([]);
  const [missions, setMissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Modal for editing/adding single node
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [nodeFormData, setNodeFormData] = useState<RoadmapNodeItem>({
    nodeId: '',
    title: '',
    chapter: 1,
    order: 1,
    coordinates3D: [0, 0, 0],
    missionId: '',
    prerequisiteNodeIds: [],
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchRoadmap = async () => {
    setLoading(true);
    setError(null);
    try {
      const [roadmapRes, missionsRes] = await Promise.all([
        apiClient.getAdminRoadmap(campusId),
        apiClient.getAdminMissions(campusId),
      ]);
      setNodes(roadmapRes.nodes || []);
      setMissions(missionsRes.missions || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load roadmap.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, [campusId]);

  const handleOpenAdd = () => {
    setEditingIndex(null);
    const nextOrder = nodes.length + 1;
    setNodeFormData({
      nodeId: `node_ch1_0${nextOrder}_custom`,
      title: `Milestone ${nextOrder}`,
      chapter: 1,
      order: nextOrder,
      coordinates3D: [(nextOrder - 1) * 6 - 12, 0, (nextOrder % 2 === 0 ? 3 : -3)],
      missionId: missions[0]?.id || '',
      prerequisiteNodeIds: nodes.length > 0 ? [nodes[nodes.length - 1].nodeId] : [],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (idx: number) => {
    setEditingIndex(idx);
    setNodeFormData({ ...nodes[idx] });
    setIsModalOpen(true);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingIndex !== null) {
      const updated = [...nodes];
      updated[editingIndex] = nodeFormData;
      setNodes(updated);
    } else {
      setNodes([...nodes, nodeFormData]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteNode = (idx: number) => {
    if (!confirm('Are you sure you want to remove this milestone node from the roadmap?')) return;
    setNodes(nodes.filter((_, i) => i !== idx));
  };

  const handleMoveNode = (idx: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && idx === 0) || (direction === 'down' && idx === nodes.length - 1)) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const updated = [...nodes];
    const temp = updated[idx];
    updated[idx] = updated[targetIdx];
    updated[targetIdx] = temp;
    // Re-assign sequential order numbers
    updated.forEach((n, i) => {
      n.order = i + 1;
    });
    setNodes(updated);
  };

  const handleSaveRoadmap = async () => {
    setSaving(true);
    setError(null);
    setSuccessMsg(null);
    try {
      await apiClient.updateAdminRoadmap(campusId, nodes);
      setSuccessMsg('Roadmap layout saved and published to 3D Journey!');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      setError(err.message || 'Failed to save roadmap.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Control Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-game-lg bg-[#101B2D] border border-[#1E3148]">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <Map className="w-5 h-5 text-[#A3F36B]" />
            Roadmap & 3D Milestone Sequencer
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure the 3D diorama curve, milestone prerequisites, and required quest unlocks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-game bg-[#1E3148] hover:bg-[#253d5a] text-slate-200 font-bold text-xs border border-[#1E3148]"
          >
            <Plus className="w-4 h-4 text-[#A3F36B]" />
            Add Milestone Node
          </button>

          <button
            onClick={handleSaveRoadmap}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-game bg-[#A3F36B] hover:bg-[#8ee052] text-[#0B132B] font-bold text-xs shadow-glow transition disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Sequence'}
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-3 rounded-game bg-emerald-950/40 border border-emerald-600/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-game bg-red-950/40 border border-red-600/40 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Node Sequence Cards */}
      {loading ? (
        <div className="p-8 text-center text-slate-400">Loading campus roadmap nodes...</div>
      ) : nodes.length === 0 ? (
        <div className="p-8 text-center text-slate-500 rounded-game-lg bg-[#101B2D] border border-[#1E3148]">
          No roadmap milestones configured yet. Click "Add Milestone Node" to create the student journey path.
        </div>
      ) : (
        <div className="space-y-3">
          {nodes.map((node, idx) => {
            const linkedMission = missions.find(m => (m.id || m._id) === node.missionId);
            return (
              <div
                key={node.nodeId || idx}
                className="p-4 rounded-game-lg bg-[#101B2D] border border-[#1E3148] hover:border-[#53B8FF]/40 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0B132B] border border-[#53B8FF]/40 text-[#53B8FF] flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    {idx + 1}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-extrabold text-slate-100">{node.title}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B132B] text-slate-400 border border-[#1E3148]">
                        Chapter {node.chapter || 1}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="font-mono text-[11px] text-slate-300 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-[#53B8FF]" />
                        Coords: [{node.coordinates3D?.join(', ')}]
                      </span>

                      <span className="text-[11px] text-[#A3F36B] flex items-center gap-1 font-semibold">
                        <Link className="w-3.5 h-3.5" />
                        Quest: {linkedMission ? linkedMission.title : node.missionId || 'None'}
                      </span>

                      {node.prerequisiteNodeIds?.length > 0 && (
                        <span className="text-[10px] text-slate-400">
                          Prereqs: {node.prerequisiteNodeIds.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => handleMoveNode(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 rounded hover:bg-[#1E3148] text-slate-400 hover:text-white disabled:opacity-30"
                    title="Move Earlier in Journey"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleMoveNode(idx, 'down')}
                    disabled={idx === nodes.length - 1}
                    className="p-1.5 rounded hover:bg-[#1E3148] text-slate-400 hover:text-white disabled:opacity-30"
                    title="Move Later in Journey"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(idx)}
                    className="p-1.5 rounded hover:bg-[#1E3148] text-slate-300 hover:text-white"
                    title="Edit Node Coordinates"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteNode(idx)}
                    className="p-1.5 rounded hover:bg-red-950/40 text-slate-400 hover:text-red-400"
                    title="Remove Node"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* EDIT / ADD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#101B2D] border border-[#1E3148] rounded-game-xl p-6 space-y-4">
            <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
              <Map className="w-5 h-5 text-[#A3F36B]" />
              {editingIndex !== null ? 'Edit Milestone Node' : 'Add Milestone Node'}
            </h3>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300">Milestone Title</label>
                <input
                  type="text"
                  value={nodeFormData.title}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, title: e.target.value })}
                  required
                  className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300">Node Identifier</label>
                  <input
                    type="text"
                    value={nodeFormData.nodeId}
                    onChange={(e) => setNodeFormData({ ...nodeFormData, nodeId: e.target.value })}
                    required
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs font-mono text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300">Chapter</label>
                  <input
                    type="number"
                    min="1"
                    value={nodeFormData.chapter}
                    onChange={(e) => setNodeFormData({ ...nodeFormData, chapter: parseInt(e.target.value) || 1 })}
                    className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Linked Mission (Unlocks Node)</label>
                <select
                  value={nodeFormData.missionId}
                  onChange={(e) => setNodeFormData({ ...nodeFormData, missionId: e.target.value })}
                  className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                >
                  <option value="">-- Select Mission --</option>
                  {missions.map((m) => (
                    <option key={m.id || m._id} value={m.id || m._id}>
                      {m.title} (+{m.baseXp} XP)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">3D Position [X, Y, Z] Offsets</label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  <div>
                    <span className="text-[10px] text-slate-400">X (Lateral)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={nodeFormData.coordinates3D[0]}
                      onChange={(e) => {
                        const coords: [number, number, number] = [...nodeFormData.coordinates3D];
                        coords[0] = parseFloat(e.target.value) || 0;
                        setNodeFormData({ ...nodeFormData, coordinates3D: coords });
                      }}
                      className="w-full px-2 py-1 rounded bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400">Y (Height)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={nodeFormData.coordinates3D[1]}
                      onChange={(e) => {
                        const coords: [number, number, number] = [...nodeFormData.coordinates3D];
                        coords[1] = parseFloat(e.target.value) || 0;
                        setNodeFormData({ ...nodeFormData, coordinates3D: coords });
                      }}
                      className="w-full px-2 py-1 rounded bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400">Z (Depth)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={nodeFormData.coordinates3D[2]}
                      onChange={(e) => {
                        const coords: [number, number, number] = [...nodeFormData.coordinates3D];
                        coords[2] = parseFloat(e.target.value) || 0;
                        setNodeFormData({ ...nodeFormData, coordinates3D: coords });
                      }}
                      className="w-full px-2 py-1 rounded bg-[#0B132B] border border-[#1E3148] text-xs text-slate-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Prerequisite Node IDs (comma separated)</label>
                <input
                  type="text"
                  value={nodeFormData.prerequisiteNodeIds.join(', ')}
                  onChange={(e) => setNodeFormData({
                    ...nodeFormData,
                    prerequisiteNodeIds: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                  })}
                  placeholder="e.g. node_ch1_01_transport"
                  className="mt-1 w-full px-3 py-2 rounded-game bg-[#0B132B] border border-[#1E3148] text-xs font-mono text-slate-100"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1E3148]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-game bg-[#1E3148] text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-game bg-[#A3F36B] text-[#0B132B] font-bold text-xs shadow-glow"
                >
                  Apply Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
