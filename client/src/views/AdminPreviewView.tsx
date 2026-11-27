import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Building2,
  ScrollText,
  Map,
  FileCheck,
  BarChart3,
  Lock
} from 'lucide-react';
import { apiClient, DemoRole } from '@/services/api';
import { AdminAnalyticsTab } from '@/components/admin/AdminAnalyticsTab';
import { AdminRoadmapTab } from '@/components/admin/AdminRoadmapTab';
import { AdminAuditLogsTab } from '@/components/admin/AdminAuditLogsTab';
import { AdminLevelsCmsTab } from '@/components/admin/AdminLevelsCmsTab';
import { AdminCurriculumCmsTab } from '@/components/admin/AdminCurriculumCmsTab';

type AdminTab =
  | 'analytics'
  | 'levels'
  | 'curriculum'
  | 'roadmap'
  | 'audit-logs';

export const AdminPreviewView: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<DemoRole>('super_admin');
  const [activeCampusId, setActiveCampusId] = useState<string>('campus_diu_smart_city');
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');

  // Load current demo role on mount
  useEffect(() => {
    const role = apiClient.getDemoRole();
    setCurrentRole(role);
  }, []);

  const handleRoleChange = (newRole: DemoRole) => {
    apiClient.setDemoRole(newRole);
    setCurrentRole(newRole);
  };

  const isAccessDenied = currentRole === 'student';

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; superOnly?: boolean }[] = [
    { id: 'analytics', label: 'Analytics & Health', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'levels', label: 'Levels 0–7 & Overview Cards', icon: <ScrollText className="w-4 h-4" /> },
    { id: 'curriculum', label: 'Departments & Curriculum', icon: <Building2 className="w-4 h-4" /> },
    { id: 'roadmap', label: 'Roadmap 3D', icon: <Map className="w-4 h-4" /> },
    { id: 'audit-logs', label: 'Audit Trail', icon: <FileCheck className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Top Header & Role Switcher */}
      <div className="p-5 rounded-game-xl bg-[#101B2D] border border-[#1E3148] shadow-surface-elevated flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-game flex items-center justify-center shadow ${
            isAccessDenied
              ? 'bg-red-950/40 border border-red-600/50 text-red-400'
              : 'bg-[#A3F36B]/20 border border-[#A3F36B]/40 text-[#A3F36B]'
          }`}>
            {isAccessDenied ? <ShieldAlert className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-extrabold text-slate-100 font-manrope">
                DIU QUEST Operations Suite
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B132B] text-[#53B8FF] border border-[#1E3148]">
                RBAC v2.0
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Authorized Campus Administration, Mission Authoring & Security Governance
            </p>
          </div>
        </div>

        {/* DEMO ROLE SWITCHER BAR */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 bg-[#0B132B] p-2 rounded-game-lg border border-[#1E3148]">
          <span className="text-[11px] font-mono text-slate-400 font-bold px-1">
            Active Demo Role:
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleRoleChange('student')}
              className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                currentRole === 'student'
                  ? 'bg-red-900/60 text-red-200 border border-red-600 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              👨‍🎓 Student
            </button>
            <button
              onClick={() => handleRoleChange('campus_admin')}
              className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                currentRole === 'campus_admin' || currentRole === 'admin'
                  ? 'bg-[#53B8FF]/20 text-[#53B8FF] border border-[#53B8FF]/50 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              🛡️ Campus Admin
            </button>
            <button
              onClick={() => handleRoleChange('super_admin')}
              className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                currentRole === 'super_admin'
                  ? 'bg-[#A3F36B]/20 text-[#A3F36B] border border-[#A3F36B]/50 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              👑 Super Admin
            </button>
          </div>
        </div>
      </div>

      {/* 403 FORBIDDEN BARRIER FOR STUDENTS */}
      {isAccessDenied ? (
        <div className="p-8 rounded-game-xl bg-[#101B2D] border-2 border-red-600/60 text-center max-w-2xl mx-auto space-y-5 my-8 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-600/80 text-red-400 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-400">
              HTTP 403 &bull; Access Forbidden
            </span>
            <h3 className="text-xl font-extrabold text-slate-100">
              Administrative Authorization Required
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-lg mx-auto">
              Your active persona is currently set to <strong>Student</strong> (<code className="text-slate-300">fresher.cse@diu.edu.bd</code>). Under DIU QUEST's server-authoritative RBAC rules, student accounts are strictly prohibited from viewing or mutating campus locations, quest builder parameters, roadmap sequences, and QR checkpoints.
            </p>
          </div>

          <div className="p-4 rounded-game bg-[#0B132B] border border-[#1E3148] text-left text-xs space-y-2 max-w-md mx-auto">
            <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">
              Enforced Security Policies:
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li>Backend Express middleware: <code className="text-red-400">requireAdmin</code></li>
              <li>Frontend Navigation Route Guard: <code className="text-red-400">Role &gt;= campus_admin</code></li>
              <li>Zero data leakage of unpublished / draft quests or raw QR secret keys</li>
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => handleRoleChange('campus_admin')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-game bg-[#53B8FF] hover:bg-[#3ca5f0] text-[#0B132B] font-bold text-xs shadow-glow transition"
            >
              Switch to Campus Admin (admin@diu.edu.bd)
            </button>
            <button
              onClick={() => handleRoleChange('super_admin')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-game bg-[#A3F36B] hover:bg-[#8ee052] text-[#0B132B] font-bold text-xs shadow-glow transition"
            >
              Switch to Super Admin (superadmin@diu.edu.bd)
            </button>
          </div>
        </div>
      ) : (
        /* AUTHORIZED ADMIN INTERFACE */
        <div className="space-y-6">
          {/* Campus Selector & Sub-Navigation Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Campus selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#53B8FF]" />
                Target Campus:
              </span>
              <select
                value={activeCampusId}
                onChange={(e) => setActiveCampusId(e.target.value)}
                className="px-3 py-1.5 rounded-game bg-[#101B2D] border border-[#1E3148] text-xs font-bold text-slate-200 focus:outline-none focus:border-[#53B8FF]"
              >
                <option value="campus_diu_smart_city">Daffodil Smart City (Birulia/Ashulia)</option>
                <option value="campus_diu_dhanmondi" disabled>Dhanmondi Campus (Legacy / Read-Only)</option>
                <option value="campus_diu_uttara" disabled>Uttara Satellite Campus (Coming Soon)</option>
              </select>
            </div>

            {/* Navigation tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 scrollbar-none bg-[#0B132B] p-1 rounded-game-lg border border-[#1E3148]">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-game text-xs font-bold whitespace-nowrap transition ${
                      isActive
                        ? 'bg-[#1E3148] text-[#A3F36B] shadow'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE TAB CONTENT */}
          <div className="animate-fadeIn">
            {activeTab === 'analytics' && <AdminAnalyticsTab campusId={activeCampusId} />}
            {activeTab === 'levels' && <AdminLevelsCmsTab />}
            {activeTab === 'curriculum' && <AdminCurriculumCmsTab />}
            {activeTab === 'roadmap' && <AdminRoadmapTab campusId={activeCampusId} />}
            {activeTab === 'audit-logs' && <AdminAuditLogsTab campusId={activeCampusId} />}
          </div>
        </div>
      )}
    </div>
  );
};
