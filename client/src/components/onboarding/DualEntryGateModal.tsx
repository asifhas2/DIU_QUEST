import React, { useState } from 'react';
import {
  Compass,
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X,
  BookOpen
} from 'lucide-react';
interface GateDeptOption {
  id: string;
  code: string;
  nameEn: string;
  facultyEn?: string;
}

const DEFAULT_DEPARTMENTS: GateDeptOption[] = [
  { id: 'dept_swe', code: 'SWE', nameEn: 'Software Engineering (SWE)', facultyEn: 'FSIT' },
  { id: 'dept_cse', code: 'CSE', nameEn: 'Computer Science & Engineering (CSE)', facultyEn: 'FSIT' },
  { id: 'dept_bba', code: 'BBA', nameEn: 'Business Administration (BBA)', facultyEn: 'FBE' },
  { id: 'dept_eee', code: 'EEE', nameEn: 'Electrical & Electronic Engineering (EEE)', facultyEn: 'FE' },
  { id: 'dept_nfe', code: 'NFE', nameEn: 'Nutrition & Food Engineering (NFE)', facultyEn: 'FAHS' },
  { id: 'dept_law', code: 'LAW', nameEn: 'Department of Law (LL.B.)', facultyEn: 'FHSS' },
  { id: 'dept_pharm', code: 'PHARM', nameEn: 'Department of Pharmacy (B.Pharm)', facultyEn: 'FAHS' },
];

interface DualEntryGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  departments?: GateDeptOption[];
  onSelectModeA: () => Promise<void>;
  onSelectModeB: (deptId: string, year: number, studentId?: string) => Promise<void>;
  onLaunchMatchmaker?: () => void;
  onOpenMatchmaker?: () => void;
  currentMode?: string;
}

export const DualEntryGateModal: React.FC<DualEntryGateModalProps> = ({
  isOpen,
  onClose,
  departments = DEFAULT_DEPARTMENTS,
  onSelectModeA,
  onSelectModeB,
  onLaunchMatchmaker,
  onOpenMatchmaker,
  currentMode,
}) => {
  const [selectedMode, setSelectedMode] = useState<'mode_a' | 'mode_b'>(
    currentMode === 'running_student' || currentMode === 'mode_b_running' ? 'mode_b' : 'mode_a'
  );
  const [selectedDeptId, setSelectedDeptId] = useState<string>(departments[0]?.id || 'dept_swe');
  const [selectedYear, setSelectedYear] = useState<number>(1);
  const [studentIdInput, setStudentIdInput] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleLaunchMatchmaker = onOpenMatchmaker || onLaunchMatchmaker;

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      if (selectedMode === 'mode_a') {
        await onSelectModeA();
      } else {
        await onSelectModeB(selectedDeptId, selectedYear, studentIdInput.trim() || undefined);
      }
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to configure entry mode. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-midnight-900 border border-slateSurface-border rounded-game-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slateSurface-border bg-gradient-to-r from-slateSurface to-midnight flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-game bg-questLime/20 border border-questLime/40 flex items-center justify-center text-questLime shadow-lime-glow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-questLime/15 text-questLime border border-questLime/30 uppercase">
                  Level 0 • Start Gate
                </span>
                <span className="text-xs text-slate-400">Daffodil Smart City</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-100 font-manrope mt-0.5">
                Choose Your DIU Campus Gateway
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-game text-slate-400 hover:text-slate-200 hover:bg-slateSurface transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {error && (
            <div className="p-3 rounded-game bg-red-950/40 border border-red-500/50 text-red-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Mode Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Mode A: New Applicant */}
            <div
              onClick={() => setSelectedMode('mode_a')}
              className={`p-5 rounded-game-lg border cursor-pointer transition-all flex flex-col justify-between ${
                selectedMode === 'mode_a'
                  ? 'bg-discoveryBlue/15 border-discoveryBlue shadow-blue-glow-sm ring-1 ring-discoveryBlue'
                  : 'bg-slateSurface hover:bg-slateSurface-light border-slateSurface-border text-slate-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/30">
                    Mode A
                  </span>
                  {selectedMode === 'mode_a' && (
                    <CheckCircle2 className="w-5 h-5 text-discoveryBlue" />
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100 font-manrope">
                    New Applicant / Fresher
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Start from the Admission Gate (Level 1). Explore DIU requirements, document verification, payment channels, and portal setup sequentially.
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slateSurface-border/60 text-[11px] text-slate-400 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-discoveryBlue" />
                <span>Unlocks Starter <strong>Applicant Pass</strong></span>
              </div>
            </div>

            {/* Mode B: Running DIU Student */}
            <div
              onClick={() => setSelectedMode('mode_b')}
              className={`p-5 rounded-game-lg border cursor-pointer transition-all flex flex-col justify-between ${
                selectedMode === 'mode_b'
                  ? 'bg-questLime/15 border-questLime shadow-lime-glow-sm ring-1 ring-questLime'
                  : 'bg-slateSurface hover:bg-slateSurface-light border-slateSurface-border text-slate-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-questLime/20 text-questLime border border-questLime/30">
                    Mode B • Fast Track
                  </span>
                  {selectedMode === 'mode_b' && (
                    <CheckCircle2 className="w-5 h-5 text-questLime" />
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100 font-manrope">
                    Running DIU Student
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Already enrolled at DIU? Auto-bypass Admission & Registration (Levels 1–2) and drop directly into Level 3 Department Hub!
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slateSurface-border/60 text-[11px] text-slate-400 flex items-center space-x-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-questLime" />
                <span>Direct Level 3 Department Access</span>
              </div>
            </div>
          </div>

          {/* Mode B Department & Year Form */}
          {selectedMode === 'mode_b' && (
            <div className="p-4 rounded-game-lg bg-slateSurface border border-questLime/40 space-y-4 animate-fadeIn">
              <div className="flex items-center space-x-2 text-xs font-bold text-questLime font-manrope">
                <GraduationCap className="w-4 h-4" />
                <span>Specify Your Academic Department & Current Standing</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Department Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Academic Department
                  </label>
                  <select
                    value={selectedDeptId}
                    onChange={(e) => setSelectedDeptId(e.target.value)}
                    className="w-full px-3 py-2 rounded-game bg-midnight border border-slateSurface-border text-slate-100 text-xs font-semibold focus:border-questLime outline-none"
                  >
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.nameEn} ({dept.code})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Current Year */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Current Year
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-game bg-midnight border border-slateSurface-border text-slate-100 text-xs font-semibold focus:border-questLime outline-none"
                  >
                    <option value={1}>1st Year (Freshman)</option>
                    <option value={2}>2nd Year (Sophomore)</option>
                    <option value={3}>3rd Year (Junior)</option>
                    <option value={4}>4th Year (Senior / Finalist)</option>
                  </select>
                </div>
              </div>

              {/* Student ID input (optional) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>DIU Student ID (Optional)</span>
                  <span className="text-[10px] text-slate-400">e.g. 221-35-789</span>
                </label>
                <input
                  type="text"
                  placeholder="XXX-XX-XXXX"
                  value={studentIdInput}
                  onChange={(e) => setStudentIdInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-game bg-midnight border border-slateSurface-border text-slate-100 text-xs font-mono focus:border-questLime outline-none"
                />
              </div>

              <div className="p-2.5 rounded bg-midnight/60 border border-slateSurface-border/80 text-[11px] text-slate-400 flex items-start space-x-2">
                <BookOpen className="w-4 h-4 text-discoveryBlue flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Note:</strong> Levels 1 and 2 will be marked as bypassed on your 3D roadmap. You can review all Admission and Student Portal rules anytime inside the <strong>Survival Backpack</strong>.
                </span>
              </div>
            </div>
          )}

          {/* Matchmaker Callout Banner */}
          <div className="p-4 rounded-game-lg bg-gradient-to-r from-discoveryBlue/10 to-questLime/10 border border-discoveryBlue/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-questLime" />
                <span className="text-xs font-bold text-slate-200">
                  Unsure which department or club suits you?
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Take the 30-Second Matchmaker quiz to find your ideal DIU program & clubs!
              </p>
            </div>
            <button
              type="button"
              onClick={handleLaunchMatchmaker}
              className="px-3.5 py-1.5 rounded-game bg-discoveryBlue/20 hover:bg-discoveryBlue/30 text-discoveryBlue border border-discoveryBlue/40 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors whitespace-nowrap"
            >
              <span>Launch Matchmaker ⚡</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-slateSurface-border bg-midnight-950 flex items-center justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-game text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight-900 text-xs font-extrabold shadow-lime-glow flex items-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Configuring Mode...' : selectedMode === 'mode_b' ? 'Enter as Running Student' : 'Begin as New Applicant'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
