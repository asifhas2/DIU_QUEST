import React, { useState, useEffect } from 'react';
import {
  FileCheck,
  Search,
  Clock,
  User,
  ChevronDown,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { apiClient } from '@/services/api';

interface AdminAuditLogsTabProps {
  campusId: string;
}

export const AdminAuditLogsTab: React.FC<AdminAuditLogsTabProps> = ({ campusId }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const fetchLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.getAuditLogs(campusId);
      setLogs(data.logs || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load audit logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [campusId]);

  const filteredLogs = logs.filter((log) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      log.action?.toLowerCase().includes(term) ||
      log.actorEmail?.toLowerCase().includes(term) ||
      log.targetId?.toLowerCase().includes(term) ||
      log.targetType?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Control Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-game-lg bg-[#101B2D] border border-[#1E3148]">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#53B8FF]" />
            Immutable Security Audit Ledger
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Cryptographically auditable trail of all mission publications, checkpoint rotations, and role changes.
          </p>
        </div>

        <button
          onClick={fetchLogs}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-game bg-[#1E3148] hover:bg-[#253d5a] text-slate-200 font-bold text-xs border border-[#1E3148] transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Ledger
        </button>
      </div>

      {/* Search Input */}
      <div className="flex items-center gap-2 p-2 rounded-game bg-[#0B132B] border border-[#1E3148]">
        <Search className="w-4 h-4 text-slate-400 ml-2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter audit logs by action, admin email, or target ID..."
          className="w-full bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </div>

      {error && (
        <div className="p-3 rounded-game bg-red-950/40 border border-red-600/40 text-red-300 text-xs">
          {error}
        </div>
      )}

      {/* Logs Table */}
      {loading ? (
        <div className="p-8 text-center text-slate-400">Loading audit records...</div>
      ) : filteredLogs.length === 0 ? (
        <div className="p-8 text-center text-slate-500 rounded-game-lg bg-[#101B2D] border border-[#1E3148]">
          No audit records found matching your query.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-game-lg border border-[#1E3148]">
          <table className="w-full text-left text-xs text-slate-300 bg-[#101B2D]">
            <thead className="bg-[#0B132B] text-slate-400 font-mono uppercase text-[10px] border-b border-[#1E3148]">
              <tr>
                <th className="py-3 px-4">Timestamp (UTC+6)</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target Entity</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3148]">
              {filteredLogs.map((log) => {
                const logId = log.id || log._id;
                const isExpanded = expandedLogId === logId;

                return (
                  <React.Fragment key={logId}>
                    <tr
                      onClick={() => setExpandedLogId(isExpanded ? null : logId)}
                      className="hover:bg-[#1E3148]/30 transition cursor-pointer"
                    >
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          {new Date(log.timestamp || log.createdAt).toLocaleString('en-US', {
                            timeZone: 'Asia/Dhaka',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#1E3148] flex items-center justify-center text-[10px] font-bold text-[#53B8FF]">
                            <User className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-200 text-xs">
                              {log.actorEmail || 'Admin'}
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">
                              {log.actorRole || 'campus_admin'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider bg-[#0B132B] text-[#A3F36B] border border-[#1E3148]">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-300">
                        {log.targetType}: <span className="text-slate-400">{log.targetId}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="text-slate-400 hover:text-white transition">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>

                    {/* Expandable JSON details */}
                    {isExpanded && (
                      <tr className="bg-[#0B132B]/80">
                        <td colSpan={5} className="py-3 px-6">
                          <div className="p-3 rounded bg-[#070c18] border border-[#1E3148] space-y-1 font-mono text-[11px]">
                            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">
                              Action Metadata & Diff Snapshot
                            </div>
                            <pre className="text-slate-300 whitespace-pre-wrap overflow-x-auto">
                              {JSON.stringify(log.metadata || log.details || {}, null, 2)}
                            </pre>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
