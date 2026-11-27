import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Building,
  Award,
  Briefcase,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { apiClient } from '@/services/api';

export const AdminCurriculumCmsTab: React.FC = () => {
  const [subSection, setSubSection] = useState<'departments' | 'clubs' | 'skills' | 'careers'>('departments');
  const [departments, setDepartments] = useState<any[]>([]);
  const [clubs, setClubs] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [careers, setCareers] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedDeptId, setSelectedDeptId] = useState<string>('dept_swe');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [deptRes, clubRes, skillRes, careerRes] = await Promise.all([
        apiClient.getAdminDepartments(),
        apiClient.getAdminClubs(),
        apiClient.getAdminSkills({ departmentId: selectedDeptId }),
        apiClient.getAdminCareers(selectedDeptId),
      ]);
      setDepartments(deptRes.departments || []);
      setClubs(clubRes.clubs || []);
      setSkills(skillRes.skills || []);
      setCareers(careerRes.careers || []);
    } catch (err: any) {
      console.error('Failed to load curriculum CMS data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDeptId]);

  return (
    <div className="space-y-6">
      {/* Top Selector Bar */}
      <div className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#A3F36B]" />
            Academic Curriculum & Career Tracks CMS
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage 7 Starter Departments, Official Labs, Clubs, 56 Skill Nodes & 14 Career Tracks
          </p>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-1 bg-[#0B1324] p-1 rounded-game-lg border border-[#1E3148] overflow-x-auto">
          <button
            onClick={() => setSubSection('departments')}
            className={`px-3 py-1.5 rounded-game text-xs font-bold transition flex items-center gap-1.5 ${
              subSection === 'departments'
                ? 'bg-[#1E3148] text-[#53B8FF] shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>7 Departments ({departments.length})</span>
          </button>

          <button
            onClick={() => setSubSection('clubs')}
            className={`px-3 py-1.5 rounded-game text-xs font-bold transition flex items-center gap-1.5 ${
              subSection === 'clubs'
                ? 'bg-[#1E3148] text-[#A3F36B] shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Clubs ({clubs.length})</span>
          </button>

          <button
            onClick={() => setSubSection('skills')}
            className={`px-3 py-1.5 rounded-game text-xs font-bold transition flex items-center gap-1.5 ${
              subSection === 'skills'
                ? 'bg-[#1E3148] text-amber-300 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>56 Skills</span>
          </button>

          <button
            onClick={() => setSubSection('careers')}
            className={`px-3 py-1.5 rounded-game text-xs font-bold transition flex items-center gap-1.5 ${
              subSection === 'careers'
                ? 'bg-[#1E3148] text-purple-300 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>14 Career Tracks</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="p-8 text-center text-xs font-mono text-slate-400">Loading curriculum data...</div>
      ) : (
        <>
          {/* 1. DEPARTMENTS SECTION */}
          {subSection === 'departments' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {departments.map((d) => (
                <div
                  key={d._id}
                  className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-black px-2 py-0.5 rounded bg-[#0A1220] text-[#53B8FF] border border-slate-700">
                        {d.code}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-100">{d.name}</h4>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/50 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>

                  <p className="text-xs text-[#A3F36B] font-sans font-medium">{d.nameBn}</p>

                  <div className="space-y-1 pt-1">
                    <span className="text-[11px] font-bold text-slate-400">Official Department Labs:</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {d.labs?.map((lab: any) => (
                        <div
                          key={lab.id}
                          className="p-2 rounded bg-[#0B1324] border border-slate-800 text-[11px] text-slate-300"
                        >
                          <div className="font-bold text-slate-200 truncate">{lab.name}</div>
                          <div className="text-[9px] text-slate-500">{lab.building} &bull; {lab.room}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                    <span className="text-slate-500 font-mono text-[10px]">Portal:</span>
                    <a
                      href={d.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#53B8FF] hover:underline flex items-center gap-1 text-[11px] truncate"
                    >
                      <span>{d.sourceUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 2. CLUBS SECTION */}
          {subSection === 'clubs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clubs.map((c) => (
                <div
                  key={c._id}
                  className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0A1220] text-amber-300 border border-slate-700 uppercase">
                          {c.gate} Gate
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {c.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-100">{c.name}</h4>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/50 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>

                  <p className="text-xs text-[#A3F36B] font-sans">{c.nameBn}</p>

                  {/* Sub Wings */}
                  {c.subWings && c.subWings.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-slate-400">Autonomous Wings:</span>
                      <div className="grid grid-cols-2 gap-1">
                        {c.subWings.map((w: any) => (
                          <div
                            key={w.id}
                            className="p-1.5 rounded bg-[#0B1324] border border-slate-800 text-[10px] text-slate-300"
                          >
                            <span className="font-bold text-[#53B8FF]">{w.name}:</span> {w.focus}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                    <span className="text-slate-500 font-mono text-[10px]">Official Page:</span>
                    <a
                      href={c.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#53B8FF] hover:underline flex items-center gap-1 text-[11px] truncate"
                    >
                      <span>{c.sourceUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. SKILLS SECTION */}
          {subSection === 'skills' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400">Filter Department:</span>
                <select
                  value={selectedDeptId}
                  onChange={(e) => setSelectedDeptId(e.target.value)}
                  className="px-3 py-1.5 rounded-game bg-[#101B2D] border border-[#1E3148] text-xs font-bold text-slate-200 focus:outline-none"
                >
                  <option value="dept_swe">Software Engineering (SWE)</option>
                  <option value="dept_cse">Computer Science & Eng (CSE)</option>
                  <option value="dept_bba">Business Administration (BBA)</option>
                  <option value="dept_eee">Electrical & Electronic Eng (EEE)</option>
                  <option value="dept_nfe">Nutrition & Food Eng (NFE)</option>
                  <option value="dept_law">Department of Law (LAW)</option>
                  <option value="dept_pharm">Department of Pharmacy (PHARM)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((s) => (
                  <div
                    key={s._id}
                    className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0A1220] text-[#A3F36B] border border-slate-700">
                          Year {s.year} &bull; {s.branch === 'technical' ? 'Branch A (Tech)' : 'Branch B (Soft)'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">+{s.xpReward} XP</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 font-mono">
                        {s.linkedClubName || 'DIU Club'}
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-100">{s.titleEn}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{s.descriptionEn}</p>

                    <div className="p-2 rounded bg-[#0B1324] border border-slate-800 text-[11px] text-amber-300 font-mono">
                      Portfolio Goal: {s.portfolioGoal}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. CAREER TRACKS SECTION */}
          {subSection === 'careers' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400">Filter Department:</span>
                <select
                  value={selectedDeptId}
                  onChange={(e) => setSelectedDeptId(e.target.value)}
                  className="px-3 py-1.5 rounded-game bg-[#101B2D] border border-[#1E3148] text-xs font-bold text-slate-200 focus:outline-none"
                >
                  <option value="dept_swe">Software Engineering (SWE)</option>
                  <option value="dept_cse">Computer Science & Eng (CSE)</option>
                  <option value="dept_bba">Business Administration (BBA)</option>
                  <option value="dept_eee">Electrical & Electronic Eng (EEE)</option>
                  <option value="dept_nfe">Nutrition & Food Eng (NFE)</option>
                  <option value="dept_law">Department of Law (LAW)</option>
                  <option value="dept_pharm">Department of Pharmacy (PHARM)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {careers.map((c) => (
                  <div
                    key={c._id}
                    className="p-4 rounded-game-xl bg-[#101B2D] border border-[#1E3148] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0A1220] text-purple-300 border border-slate-700">
                        Career Track
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/50 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Verified
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-100">{c.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{c.descriptionEn}</p>

                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-slate-400">4-Year Milestones:</span>
                      <div className="space-y-1">
                        {c.portfolioMilestones?.map((m: any) => (
                          <div
                            key={m.year}
                            className="p-1.5 rounded bg-[#0B1324] border border-slate-800 text-[10px] text-slate-300"
                          >
                            <span className="font-bold text-[#53B8FF]">Year {m.year}:</span> {m.milestoneEn}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
