import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { ModernNavbar } from '../components/ModernNavbar';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  Download,
  Search,
  Upload,
  Trash2,
  UserPlus,
  BarChart3,
  FileSpreadsheet,
  UserMinus,
  Users,
  Layers,
  Building2,
  Calendar,
  X,
  Check,
  AlertTriangle,
  ChevronDown,
  FileText,
  Info,
  RefreshCw,
  Plus,
  Filter,
} from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockStudents = [
  { id: 1,  reg_no: 'CMA23CS001', name: 'Ashish Antony Cardoz', department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 2,  reg_no: 'CMA23CS002', name: 'Abdulla Hammad S',     department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 3,  reg_no: 'CMA23CS003', name: 'Abhinesh M',           department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 4,  reg_no: 'CMA23CS004', name: 'Abhiraman M',          department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 5,  reg_no: 'CMA23CS005', name: 'Abin Biju',            department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 6,  reg_no: 'CMA23CS006', name: 'Adithyan A',           department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 7,  reg_no: 'CMA23CS007', name: 'Adithyan S',           department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 8,  reg_no: 'CMA23CS008', name: 'Afnan N',              department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 9,  reg_no: 'CMA23CS009', name: 'Ahammad Yasin S',      department: 'ECE', batch: '2022-2026', scheme_year: '2019' },
  { id: 10, reg_no: 'CMA23CS010', name: 'Aisha B',              department: 'ECE', batch: '2022-2026', scheme_year: '2019' },
  { id: 11, reg_no: 'CMA22ME011', name: 'Ajay Krishna R',       department: 'ME',  batch: '2022-2026', scheme_year: '2019' },
  { id: 12, reg_no: 'CMA22ME012', name: 'Akash Mohan',          department: 'ME',  batch: '2022-2026', scheme_year: '2019' },
  { id: 13, reg_no: 'CMA23CS013', name: 'Alan Jose',            department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 14, reg_no: 'CMA23CS014', name: 'Albin Thomas',         department: 'CSE', batch: '2023-2027', scheme_year: '2019' },
  { id: 15, reg_no: 'CMA22CE015', name: 'Aleena Mathew',        department: 'CE',  batch: '2022-2026', scheme_year: '2019' },
];

// ─── Tab definitions ──────────────────────────────────────────────────────────

type TabValue = 'overview' | 'upload' | 'manual' | 'delete';

const TABS: { value: TabValue; label: string; icon: React.ElementType }[] = [
  { value: 'overview', label: 'Overview',       icon: BarChart3      },
  { value: 'upload',   label: 'Upload CSV',     icon: FileSpreadsheet},
  { value: 'manual',   label: 'Manual Entry',   icon: UserPlus       },
  { value: 'delete',   label: 'Remove Student', icon: UserMinus      },
];

// ─── Reusable sub-components ──────────────────────────────────────────────────

function StatCard({
  icon: Icon, label, value, gradient, isDarkMode, delay = 0,
}: {
  icon: React.ElementType; label: string; value: string | number;
  gradient: string; isDarkMode: boolean; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-4 rounded-xl ${isDarkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white shadow-md'}`}
    >
      <div className="mb-3">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <h3 className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{value}</h3>
      <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{label}</p>
    </motion.div>
  );
}

function SectionCard({
  children, isDarkMode, delay = 0, className = '',
}: {
  children: React.ReactNode; isDarkMode: boolean; delay?: number; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`rounded-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white shadow-lg'} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function FieldInput({
  label, placeholder, value, onChange, isDarkMode, type = 'text', required = false,
}: {
  label: string; placeholder: string; value: string; onChange: (v: string) => void;
  isDarkMode: boolean; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
          isDarkMode
            ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 hover:border-gray-600'
            : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 hover:border-gray-300'
        }`}
      />
    </div>
  );
}

function FieldSelect({
  label, value, onChange, options, isDarkMode, required = false,
}: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[]; isDarkMode: boolean; required?: boolean;
}) {
  return (
    <div>
      <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
          isDarkMode
            ? 'bg-gray-800 border-gray-700 text-white hover:border-gray-600'
            : 'bg-white border-gray-200 text-gray-900 hover:border-gray-300'
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function StudentManagement() {
  const { isDarkMode, toggleDarkMode } = useTheme();

  const [activeTab, setActiveTab] = React.useState<TabValue>('overview');

  // Overview
  const [searchQuery,       setSearchQuery]       = React.useState('');
  const [filterBatch,       setFilterBatch]       = React.useState('all');
  const [filterDepartment,  setFilterDepartment]  = React.useState('all');

  // Upload CSV
  const [csvFile,           setCsvFile]           = React.useState<File | null>(null);
  const [csvBatch,          setCsvBatch]          = React.useState('');
  const [dragActive,        setDragActive]        = React.useState(false);
  const [uploadSuccess,     setUploadSuccess]     = React.useState(false);
  const [instructionsOpen,  setInstructionsOpen]  = React.useState(false);

  // Manual entry
  const [formData, setFormData] = React.useState({ regNo: '', name: '', department: '', schemeYear: '', batch: '' });
  const [formSuccess,  setFormSuccess]  = React.useState(false);
  const [formErrors,   setFormErrors]   = React.useState<Record<string, boolean>>({});

  // Remove student
  const [deleteSearch,      setDeleteSearch]      = React.useState('');
  const [selectedForDelete, setSelectedForDelete] = React.useState<typeof mockStudents[0] | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = React.useState('');
  const [deleteSuccess,     setDeleteSuccess]     = React.useState(false);

  // ── Derived ────────────────────────────────────────────────────────────────

  const uniqueBatches     = [...new Set(mockStudents.map((s) => s.batch))];
  const uniqueDepartments = [...new Set(mockStudents.map((s) => s.department))];
  const uniqueSchemes     = [...new Set(mockStudents.map((s) => s.scheme_year))];

  const filteredStudents = mockStudents.filter((s) => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.reg_no.toLowerCase().includes(q);
    const matchBatch  = filterBatch === 'all' || s.batch === filterBatch;
    const matchDept   = filterDepartment === 'all' || s.department === filterDepartment;
    return matchSearch && matchBatch && matchDept;
  });

  const deleteSearchResults = mockStudents.filter(
    (s) =>
      deleteSearch.length > 1 &&
      (s.reg_no.toLowerCase().includes(deleteSearch.toLowerCase()) ||
        s.name.toLowerCase().includes(deleteSearch.toLowerCase()))
  );

  const hasActiveFilters = searchQuery !== '' || filterBatch !== 'all' || filterDepartment !== 'all';

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx'))) setCsvFile(file);
  };
  const handleCsvFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setCsvFile(file);
  };
  const handleUploadSubmit = () => {
    if (!csvFile || !csvBatch) return;
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3000);
    setCsvFile(null); setCsvBatch('');
  };
  const handleManualSubmit = () => {
    const errors: Record<string, boolean> = {};
    if (!formData.regNo)      errors.regNo      = true;
    if (!formData.name)       errors.name       = true;
    if (!formData.department) errors.department = true;
    if (!formData.schemeYear) errors.schemeYear = true;
    if (!formData.batch)      errors.batch      = true;
    if (Object.keys(errors).length) { setFormErrors(errors); return; }
    setFormErrors({});
    setFormSuccess(true);
    setFormData({ regNo: '', name: '', department: '', schemeYear: '', batch: '' });
    setTimeout(() => setFormSuccess(false), 3000);
  };
  const handleDeleteConfirm = () => {
    if (!selectedForDelete || deleteConfirmText !== selectedForDelete.reg_no) return;
    setDeleteSuccess(true);
    setSelectedForDelete(null); setDeleteSearch(''); setDeleteConfirmText('');
    setTimeout(() => setDeleteSuccess(false), 3000);
  };
  const clearFilters = () => { setSearchQuery(''); setFilterBatch('all'); setFilterDepartment('all'); };

  // ── Helpers ────────────────────────────────────────────────────────────────

  const card = isDarkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white shadow-lg';

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Sidebar isDarkMode={isDarkMode} />

      <div className="ml-20">
        <ModernNavbar isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />

        <main className="p-6 max-w-[1600px] mx-auto">

          {/* ── Toast ───────────────────────────────────────────────────── */}
          <AnimatePresence>
            {(uploadSuccess || formSuccess || deleteSuccess) && (
              <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                className="fixed top-24 right-6 z-50"
              >
                <div className="bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
                  <Check className="w-5 h-5 flex-shrink-0" />
                  <span className="font-semibold">
                    {uploadSuccess ? 'CSV file uploaded successfully.'
                      : formSuccess  ? 'Student record added successfully.'
                      : 'Student record removed successfully.'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Page Header ─────────────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className={`text-3xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Enrollment Registry
                  </h1>
                  <p className={`text-base mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Register, manage and maintain student academic records
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm border transition-all ${
                    isDarkMode
                      ? 'bg-gray-800 text-white border-gray-700 hover:bg-gray-750'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400 shadow-sm'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('manual')}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-shadow"
                >
                  <Plus className="w-4 h-4" />
                  Add Student
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* ── Stats Row ───────────────────────────────────────────────── */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <StatCard icon={Users}     label="Total Students"  value={mockStudents.length}  gradient="from-blue-500 to-indigo-600"   isDarkMode={isDarkMode} delay={0.05} />
            <StatCard icon={Layers}    label="Active Batches"  value={uniqueBatches.length}  gradient="from-green-500 to-emerald-600" isDarkMode={isDarkMode} delay={0.1}  />
            <StatCard icon={Building2} label="Departments"     value={uniqueDepartments.length} gradient="from-purple-500 to-pink-600"   isDarkMode={isDarkMode} delay={0.15} />
            <StatCard icon={Calendar}  label="Scheme Years"    value={uniqueSchemes.length}  gradient="from-orange-500 to-red-500"    isDarkMode={isDarkMode} delay={0.2}  />
          </div>

          {/* ══════════════════════════════════════════════════════════════
              CUSTOM TAB BAR — matches reference image:
              full-width, 4 equal segments, active = blue bordered box
          ══════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className={`flex rounded-xl border mb-6 p-1.5 gap-1 ${
              isDarkMode
                ? 'bg-gray-900 border-gray-800'
                : 'bg-white border-gray-200 shadow-md'
            }`}
          >
            {TABS.map(({ value, label, icon: Icon }) => {
              const isActive = activeTab === value;
              return (
                <button
                  key={value}
                  onClick={() => setActiveTab(value)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? isDarkMode
                        ? 'border-2 border-blue-500 bg-blue-500/10 text-blue-400'
                        : 'border-2 border-blue-500 bg-white text-blue-600 shadow-sm'
                      : isDarkMode
                      ? 'border-2 border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-800/60'
                      : 'border-2 border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                </button>
              );
            })}
          </motion.div>

          {/* ══════════════════════════════════════════════════════════════
              TAB PANELS
          ══════════════════════════════════════════════════════════════ */}
          <AnimatePresence mode="wait">

            {/* ── OVERVIEW ──────────────────────────────────────────────── */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Filter bar */}
                <SectionCard isDarkMode={isDarkMode} delay={0.05} className="p-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-5 relative">
                      <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        type="text"
                        placeholder="Search by name or registration number..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                          isDarkMode
                            ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500'
                            : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
                        }`}
                      />
                    </div>
                    <div className="col-span-3">
                      <select
                        value={filterBatch}
                        onChange={(e) => setFilterBatch(e.target.value)}
                        title="Filter by Batch"
                        aria-label="Filter by Batch"
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                          isDarkMode
                            ? 'bg-gray-800 border-gray-700 text-white hover:border-gray-600'
                            : 'bg-white border-gray-200 text-gray-900 hover:border-gray-300'
                        }`}
                      >
                        <option value="all">All Batches</option>
                        {uniqueBatches.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="col-span-3">
                      <select
                        value={filterDepartment}
                        onChange={(e) => setFilterDepartment(e.target.value)}
                        title="Filter by Department"
                        aria-label="Filter by Department"
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                          isDarkMode
                            ? 'bg-gray-800 border-gray-700 text-white hover:border-gray-600'
                            : 'bg-white border-gray-200 text-gray-900 hover:border-gray-300'
                        }`}
                      >
                        <option value="all">All Departments</option>
                        {uniqueDepartments.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      {hasActiveFilters ? (
                        <motion.button
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={clearFilters}
                          title="Clear filters"
                          className={`p-2.5 rounded-lg transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`}
                        >
                          <RefreshCw className="w-4 h-4" />
                        </motion.button>
                      ) : (
                        <div className={`p-2.5 rounded-lg ${isDarkMode ? 'text-gray-700' : 'text-gray-300'}`}>
                          <Filter className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </div>
                </SectionCard>

                {/* Batch Overview table */}
                <SectionCard isDarkMode={isDarkMode} delay={0.1}>
                  <div className={`flex items-center justify-between px-6 py-4 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                    <div>
                      <h2 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Batch Overview</h2>
                      <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Summary of all registered batches</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className={isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}>
                        <tr>
                          {['#', 'Batch', 'Department', 'Scheme Year', 'Students'].map((col) => (
                            <th key={col} className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${isDarkMode ? 'divide-gray-800' : 'divide-gray-100'}`}>
                        {uniqueBatches.map((batch, index) => {
                          const batchStudents = mockStudents.filter((s) => s.batch === batch);
                          const depts   = [...new Set(batchStudents.map((s) => s.department))];
                          const schemes = [...new Set(batchStudents.map((s) => s.scheme_year))];
                          return (
                            <motion.tr
                              key={batch}
                              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.05 }}
                              className={`transition-colors ${isDarkMode ? 'hover:bg-gray-800/60' : 'hover:bg-gray-50'}`}
                            >
                              <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>{index + 1}</td>
                              <td className={`px-6 py-4 text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{batch}</td>
                              <td className="px-6 py-4">
                                <div className="flex flex-wrap gap-1">
                                  {depts.map((d) => (
                                    <span key={d} className={`px-2 py-0.5 rounded-full text-xs font-medium ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-700'}`}>{d}</span>
                                  ))}
                                </div>
                              </td>
                              <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{schemes.join(', ')}</td>
                              <td className={`px-6 py-4 text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{batchStudents.length}</td>
                            </motion.tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </SectionCard>

                {/* Student Records table */}
                <SectionCard isDarkMode={isDarkMode} delay={0.15}>
                  <div className={`flex items-center justify-between px-6 py-4 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                    <div>
                      <h2 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Student Records</h2>
                      <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {filteredStudents.length} of {mockStudents.length} students{hasActiveFilters && ' (filtered)'}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                    >
                      <Download className="w-4 h-4" />
                      Export
                    </motion.button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className={isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}>
                        <tr>
                          {['#', 'Reg No', 'Student Name', 'Department', 'Batch', 'Scheme Year'].map((col) => (
                            <th key={col} className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${isDarkMode ? 'divide-gray-800' : 'divide-gray-100'}`}>
                        {filteredStudents.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="px-6 py-12 text-center">
                              <div className="flex flex-col items-center gap-3">
                                <Search className={`w-8 h-8 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                                <p className={`font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No students match the current filters.</p>
                                <button onClick={clearFilters} className="text-blue-500 text-sm font-semibold hover:underline">Clear filters</button>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          filteredStudents.map((student, index) => (
                            <motion.tr
                              key={student.id}
                              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.02 }}
                              className={`transition-colors ${isDarkMode ? 'hover:bg-gray-800/60' : 'hover:bg-gray-50'}`}
                            >
                              <td className={`px-6 py-3.5 text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>{index + 1}</td>
                              <td className={`px-6 py-3.5 text-sm font-medium ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{student.reg_no}</td>
                              <td className={`px-6 py-3.5 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{student.name}</td>
                              <td className="px-6 py-3.5">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>{student.department}</span>
                              </td>
                              <td className={`px-6 py-3.5 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{student.batch}</td>
                              <td className={`px-6 py-3.5 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{student.scheme_year}</td>
                            </motion.tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </SectionCard>
              </motion.div>
            )}

            {/* ── UPLOAD CSV ────────────────────────────────────────────── */}
            {activeTab === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Instructions */}
                <div className={`rounded-2xl overflow-hidden ${card}`}>
                  <button
                    onClick={() => setInstructionsOpen(!instructionsOpen)}
                    className={`w-full flex items-center justify-between px-6 py-4 text-left transition-colors ${isDarkMode ? 'hover:bg-gray-800/60' : 'hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-3">
                      <Info className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Upload Instructions</span>
                    </div>
                    <motion.div animate={{ rotate: instructionsOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {instructionsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }} className="overflow-hidden"
                      >
                        <div className={`px-6 pb-5 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                          <ul className={`mt-4 space-y-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {[
                              'Upload a CSV or Excel file containing student data.',
                              'Required columns: reg_no, name, department, batch, scheme_year.',
                              'Maximum file size: 200 MB.',
                              'Supported formats: .csv, .xlsx',
                              'Ensure no duplicate registration numbers are present.',
                            ].map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isDarkMode ? 'bg-blue-400' : 'bg-blue-500'}`} />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Upload form — full width */}
                <div className={`rounded-2xl p-6 ${card}`}>
                  <h2 className={`font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Upload Student CSV</h2>

                  <div className="space-y-5">
                    {/* Batch year — half width centered */}
                    <div className="grid grid-cols-2 gap-5">
                      <FieldInput
                        label="Batch Year" placeholder="e.g., 2023-2027"
                        value={csvBatch} onChange={setCsvBatch}
                        isDarkMode={isDarkMode} required
                      />
                    </div>

                    {/* Drop zone — full width */}
                    <div>
                      <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        CSV / Excel File <span className="text-red-500">*</span>
                      </label>
                      <div
                        onDragEnter={handleDrag} onDragLeave={handleDrag}
                        onDragOver={handleDrag} onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-xl p-16 text-center transition-all ${
                          dragActive
                            ? isDarkMode ? 'border-blue-500 bg-blue-500/5' : 'border-blue-400 bg-blue-50'
                            : csvFile
                            ? isDarkMode ? 'border-green-500/50 bg-green-500/5' : 'border-green-400 bg-green-50'
                            : isDarkMode
                            ? 'border-gray-700 bg-gray-800/20 hover:border-blue-500/50'
                            : 'border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50/20'
                        }`}
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${csvFile ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'}`}>
                            {csvFile ? <Check className="w-7 h-7 text-white" /> : <Upload className="w-7 h-7 text-white" />}
                          </div>
                          {csvFile ? (
                            <>
                              <div>
                                <p className={`font-semibold ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>{csvFile.name}</p>
                                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{(csvFile.size / 1024).toFixed(1)} KB — Ready to upload</p>
                              </div>
                              <button
                                onClick={() => setCsvFile(null)}
                                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'}`}
                              >
                                <X className="w-3.5 h-3.5" /> Remove file
                              </button>
                            </>
                          ) : (
                            <>
                              <div>
                                <p className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Drag and drop your file here</p>
                                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Supports .csv and .xlsx — max 200 MB</p>
                              </div>
                              <label htmlFor="csv-upload">
                                <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all border ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-white hover:border-gray-400 shadow-sm'}`}>
                                  <FileText className="w-4 h-4" /> Browse File
                                </span>
                              </label>
                              <input id="csv-upload" type="file" accept=".csv,.xlsx" onChange={handleCsvFileChange} className="hidden" />
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <motion.button
                        whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                        onClick={handleUploadSubmit}
                        disabled={!csvFile || !csvBatch}
                        className={`px-10 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                          csvFile && csvBatch
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:shadow-lg'
                            : isDarkMode ? 'bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Upload and Process
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── MANUAL ENTRY ──────────────────────────────────────────── */}
            {activeTab === 'manual' && (
              <motion.div
                key="manual"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`rounded-2xl p-6 ${card}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <UserPlus className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Add Student Manually</h2>
                      <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Fill in all required fields to register a new student.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className={formErrors.regNo ? 'ring-2 ring-red-500 ring-offset-2 rounded-lg' : ''}>
                      <FieldInput
                        label="Registration Number" placeholder="e.g., CMA23CS001"
                        value={formData.regNo}
                        onChange={(v) => { setFormData({ ...formData, regNo: v }); setFormErrors({ ...formErrors, regNo: false }); }}
                        isDarkMode={isDarkMode} required
                      />
                    </div>
                    <div className={formErrors.name ? 'ring-2 ring-red-500 ring-offset-2 rounded-lg' : ''}>
                      <FieldInput
                        label="Full Name" placeholder="e.g., Rahul Sharma"
                        value={formData.name}
                        onChange={(v) => { setFormData({ ...formData, name: v }); setFormErrors({ ...formErrors, name: false }); }}
                        isDarkMode={isDarkMode} required
                      />
                    </div>
                    <div className={formErrors.department ? 'ring-2 ring-red-500 ring-offset-2 rounded-lg' : ''}>
                      <FieldSelect
                        label="Department" value={formData.department}
                        onChange={(v) => { setFormData({ ...formData, department: v }); setFormErrors({ ...formErrors, department: false }); }}
                        options={[
                          { value: '', label: 'Select department' },
                          { value: 'CSE', label: 'Computer Science Engineering' },
                          { value: 'ECE', label: 'Electronics & Communication' },
                          { value: 'ME',  label: 'Mechanical Engineering' },
                          { value: 'CE',  label: 'Civil Engineering' },
                          { value: 'EE',  label: 'Electrical Engineering' },
                          { value: 'IT',  label: 'Information Technology' },
                        ]}
                        isDarkMode={isDarkMode} required
                      />
                    </div>
                    <div className={formErrors.schemeYear ? 'ring-2 ring-red-500 ring-offset-2 rounded-lg' : ''}>
                      <FieldSelect
                        label="Scheme Year" value={formData.schemeYear}
                        onChange={(v) => { setFormData({ ...formData, schemeYear: v }); setFormErrors({ ...formErrors, schemeYear: false }); }}
                        options={[
                          { value: '', label: 'Select scheme year' },
                          { value: '2015', label: '2015' },
                          { value: '2019', label: '2019' },
                          { value: '2023', label: '2023' },
                        ]}
                        isDarkMode={isDarkMode} required
                      />
                    </div>
                    <div className={`col-span-2 ${formErrors.batch ? 'ring-2 ring-red-500 ring-offset-2 rounded-lg' : ''}`}>
                      <FieldInput
                        label="Batch" placeholder="e.g., 2023-2027"
                        value={formData.batch}
                        onChange={(v) => { setFormData({ ...formData, batch: v }); setFormErrors({ ...formErrors, batch: false }); }}
                        isDarkMode={isDarkMode} required
                      />
                    </div>
                  </div>

                  <AnimatePresence>
                    {Object.values(formErrors).some(Boolean) && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`mt-4 flex items-center gap-2 px-4 py-3 rounded-lg ${isDarkMode ? 'bg-red-500/10 border border-red-500/30 text-red-400' : 'bg-red-50 border border-red-200 text-red-600'}`}
                      >
                        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm font-medium">Please fill in all required fields before submitting.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => { setFormData({ regNo: '', name: '', department: '', schemeYear: '', batch: '' }); setFormErrors({}); }}
                      className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border transition-all ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    >
                      Clear Form
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                      onClick={handleManualSubmit}
                      className="flex-1 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-shadow"
                    >
                      Register Student
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── REMOVE STUDENT ────────────────────────────────────────── */}
            {activeTab === 'delete' && (
              <motion.div
                key="delete"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Warning */}
                <div className={`flex items-start gap-3 px-5 py-4 rounded-xl border ${isDarkMode ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-amber-50 border-amber-200 text-amber-700'}`}>
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">This action is permanent.</p>
                    <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-amber-500/80' : 'text-amber-600'}`}>
                      Removing a student will permanently delete their record from the system. This cannot be undone.
                    </p>
                  </div>
                </div>

                {/* Find student */}
                <div className={`rounded-2xl p-6 ${card}`}>
                  <h2 className={`font-bold mb-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Find Student</h2>
                  <div className="relative">
                    <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      placeholder="Search by registration number or student name..."
                      value={deleteSearch}
                      onChange={(e) => { setDeleteSearch(e.target.value); setSelectedForDelete(null); setDeleteConfirmText(''); }}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'}`}
                    />
                  </div>

                  <AnimatePresence>
                    {deleteSearchResults.length > 0 && !selectedForDelete && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                        className={`mt-3 rounded-xl border overflow-hidden ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}
                      >
                        {deleteSearchResults.slice(0, 6).map((student) => (
                          <button
                            key={student.id}
                            onClick={() => setSelectedForDelete(student)}
                            className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors border-b last:border-b-0 ${isDarkMode ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-100 hover:bg-gray-50'}`}
                          >
                            <div>
                              <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{student.name}</p>
                              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{student.reg_no} · {student.department} · {student.batch}</p>
                            </div>
                            <ChevronDown className={`w-4 h-4 -rotate-90 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Confirmation panel */}
                <AnimatePresence>
                  {selectedForDelete && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    >
                      <div className={`rounded-2xl p-6 ${card}`}>
                        <div className="flex items-start justify-between mb-5">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                              <Trash2 className="w-5 h-5 text-red-500" />
                            </div>
                            <div>
                              <h2 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Confirm Removal</h2>
                              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Review the details before proceeding.</p>
                            </div>
                          </div>
                          <button
                            onClick={() => { setSelectedForDelete(null); setDeleteConfirmText(''); }}
                            title="Dismiss confirmation"
                            aria-label="Dismiss confirmation"
                            className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className={`rounded-xl p-4 mb-5 border ${isDarkMode ? 'bg-gray-800/60 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                          <div className="grid grid-cols-3 gap-4">
                            {[
                              { label: 'Registration No.', value: selectedForDelete.reg_no },
                              { label: 'Name',             value: selectedForDelete.name },
                              { label: 'Department',       value: selectedForDelete.department },
                              { label: 'Batch',            value: selectedForDelete.batch },
                              { label: 'Scheme Year',      value: selectedForDelete.scheme_year },
                            ].map(({ label, value }) => (
                              <div key={label}>
                                <p className={`text-xs font-medium ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>{label}</p>
                                <p className={`text-sm font-semibold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{value}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mb-5">
                          <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Type the registration number{' '}
                            <span className={`font-bold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>{selectedForDelete.reg_no}</span>{' '}
                            to confirm:
                          </label>
                          <input
                            type="text"
                            value={deleteConfirmText}
                            onChange={(e) => setDeleteConfirmText(e.target.value)}
                            placeholder={selectedForDelete.reg_no}
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-600' : 'bg-white border-gray-200 text-gray-900 placeholder-gray-300'}`}
                          />
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={() => { setSelectedForDelete(null); setDeleteConfirmText(''); }}
                            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border transition-all ${isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                          >
                            Cancel
                          </button>
                          <motion.button
                            whileHover={deleteConfirmText === selectedForDelete.reg_no ? { scale: 1.01 } : {}}
                            whileTap={deleteConfirmText === selectedForDelete.reg_no ? { scale: 0.99 } : {}}
                            onClick={handleDeleteConfirm}
                            disabled={deleteConfirmText !== selectedForDelete.reg_no}
                            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                              deleteConfirmText === selectedForDelete.reg_no
                                ? 'bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg'
                                : isDarkMode ? 'bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            Remove Student
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Empty state */}
                {deleteSearch.length <= 1 && !selectedForDelete && (
                  <div className={`flex flex-col items-center justify-center py-20 rounded-2xl border-2 border-dashed ${isDarkMode ? 'border-gray-800 text-gray-600' : 'border-gray-200 text-gray-300'}`}>
                    <UserMinus className="w-10 h-10 mb-3" />
                    <p className={`font-medium text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Search for a student above to begin.</p>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}