import { FileText, TrendingUp, Users, Award, FileDown, FileSpreadsheet, FileCode, UserX, Trophy, RefreshCw, RotateCcw, ArrowUp, CheckCircle2, Info } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { analysisApi } from "../api/client";

interface ResultsDisplayProps {
  fileName: string;
  department: string;
  detailedAnalysis: boolean;
  onDepartmentChange?: (department: string) => void;
  onReset?: () => void;
  analysisData?: any;
  mode?: "Public" | "Private";
}

export function ResultsDisplay({
  fileName,
  department,
  detailedAnalysis,
  onDepartmentChange,
  onReset,
  analysisData,
  mode = "Public",
}: ResultsDisplayProps) {
  const [showDisabledWarning, setShowDisabledWarning] = useState(false);
  const [isReprocessing, setIsReprocessing] = useState(false);
  const [pendingDepartment, setPendingDepartment] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<string | null>(null);

  const handleDepartmentChange = useCallback((newDept: string) => {
    if (newDept === department) return;
    setPendingDepartment(newDept);
    setIsReprocessing(true);
  }, [department]);

  const handleReprocessingComplete = useCallback(() => {
    setIsReprocessing(false);
    if (pendingDepartment && onDepartmentChange) {
      onDepartmentChange(pendingDepartment);
    }
    setPendingDepartment(null);
  }, [pendingDepartment, onDepartmentChange]);

  const departmentDisplayName = department;

  // ─── Derive subjects (column headers) from backend data ───
  const subjects: string[] = analysisData?.headers || [];

  const FAIL_GRADES = ["F", "FE", "I", "ABSENT", "WITHHELD", "F(S)", "AB"];

  // ─── Transform students from backend format to table-friendly format ───
  const studentResults = (analysisData?.students || []).map((s: any) => {
    // Build grade map: { CST201: "A+", EST200: "B", ... }
    const gradeMap: Record<string, string> = {};
    (s.subjects || []).forEach((sub: any) => {
      gradeMap[sub.subject_code] = sub.grade;
    });

    // Count arrears
    const noArrea = (s.subjects || []).filter(
      (sub: any) => FAIL_GRADES.includes(sub.grade?.toUpperCase?.() || "")
    ).length;

    return {
      registerNo: s.reg_no,
      name: s.name || "",
      ...gradeMap,
      SGPA: s.SGPA ?? 0,
      noArrea: String(noArrea),
    };
  });

  // ─── Native Backend Stats ───
  const overview = analysisData?.overview || {};
  const stats = {
    totalStudents: overview.totalStudents || 0,
    averageScore: overview.averageScore || "0.00",
    highestSGPA: overview.highestSGPA || "0.00",
    lowestSGPA: overview.lowestSGPA || "0.00",
    failedStudents: overview.failedStudents || 0,
    passRate: overview.passRate || "0.00",
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "S": return "bg-emerald-500 text-white shadow-sm";
      case "A+": return "bg-green-500 text-white shadow-sm";
      case "A": return "bg-green-600 text-white shadow-sm";
      case "B+": return "bg-blue-400 text-white shadow-sm";
      case "B": return "bg-blue-500 text-white shadow-sm";
      case "C+": return "bg-amber-400 text-white shadow-sm";
      case "C": return "bg-amber-500 text-white shadow-sm";
      case "D": return "bg-orange-500 text-white shadow-sm";
      case "F": return "bg-red-600 text-white shadow-sm";
      case "P": return "bg-red-500 text-white shadow-sm";
      case "Absent": return "bg-gray-400 text-white shadow-sm";
      default: return "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100";
    }
  };

  const downloadReport = async (type: "pdf" | "excel" | "html", extension: string) => {
    const analysisId = analysisData?.upload_id || analysisData?.analysis_id;
    if (!analysisId) {
      alert("Analysis ID not found. Cannot export.");
      return;
    }

    try {
      setIsExporting(type);
      const blob = await analysisApi.exportReport(mode, type, analysisId);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `Analysis_${fileName.replace(/\.[^/.]+$/, "")}_${departmentDisplayName}.${extension}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error(`Failed to export ${type}:`, error);
      alert(`Failed to download ${extension.toUpperCase()} report from server.`);
    } finally {
      setIsExporting(null);
    }
  };

  const exportToPDF = () => downloadReport('pdf', 'pdf');
  const exportToExcel = () => downloadReport('excel', 'xlsx');
  const exportToHTML = () => downloadReport('html', 'html');

  const gradeTypes = ["S", "A+", "A", "B+", "B", "C+", "C", "D", "P", "F"];

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      {/* Header Info */}
      <Card className="p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-gray-200 dark:border-gray-700 transition-colors shadow-lg">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-4 flex-1">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-teal-500 dark:from-blue-400 dark:to-teal-400 flex items-center justify-center shadow-md">
              <FileText className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent mb-2 text-[20px]">Analysed Result</h2>
              <div className="flex items-center gap-2 mb-2">
                <div className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate max-w-md">{fileName}</p>
                </div>
              </div>
              {onReset && (
                <button
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-teal-400 hover:text-white dark:hover:text-white bg-blue-50 dark:bg-teal-900/30 hover:bg-blue-600 dark:hover:bg-teal-500 border border-blue-200 dark:border-teal-600 hover:border-blue-600 dark:hover:border-teal-500 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Analyze another file
                </button>
              )}
            </div>
          </div>
          
          <div className="flex items-start gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 dark:from-indigo-400 dark:to-indigo-500 text-white shadow-md hover:shadow-lg transition-all"
                  onClick={exportToPDF}
                  disabled={isExporting === 'pdf'}
                >
                  {isExporting === 'pdf' ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <FileDown className="w-3.5 h-3.5" />
                  )}
                  {isExporting === 'pdf' ? "Exporting..." : "Export PDF"}
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 dark:from-emerald-400 dark:to-emerald-500 text-white shadow-md hover:shadow-lg transition-all"
                  onClick={exportToExcel}
                  disabled={isExporting === 'excel'}
                >
                  {isExporting === 'excel' ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                  )}
                  {isExporting === 'excel' ? "Exporting..." : "Export Excel"}
                </Button>
              </div>
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 dark:from-orange-400 dark:to-amber-400 text-white shadow-md hover:shadow-lg transition-all"
                onClick={exportToHTML}
                disabled={isExporting === 'html'}
              >
                {isExporting === 'html' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FileCode className="w-3.5 h-3.5" />
                )}
                {isExporting === 'html' ? "Exporting HTML..." : "Export HTML"}
              </Button>
            </div>

            <div className="text-right border-l border-gray-200 dark:border-gray-700 pl-6">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5">Department</p>
              <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-400 dark:to-teal-400 bg-clip-text text-transparent whitespace-nowrap">{departmentDisplayName}</p>
              {onDepartmentChange && (
                <div className="mt-1.5 relative">
                  <p className={`text-xs mb-1 text-right ${!detailedAnalysis ? 'text-gray-400 dark:text-gray-600' : 'text-gray-500 dark:text-gray-400'}`}>
                    Wish to change?
                  </p>
                  <div className="relative">
                    <Select 
                      value={department} 
                      onValueChange={handleDepartmentChange}
                      disabled={!detailedAnalysis}
                    >
                      <SelectTrigger 
                        className={`w-full min-w-[280px] h-8 text-xs transition-all ${
                          !detailedAnalysis 
                            ? 'opacity-40 cursor-not-allowed bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700' 
                            : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-teal-500'
                        }`}
                        disabled={!detailedAnalysis}
                      >
                        <SelectValue>
                          <span className="text-xs text-gray-700 dark:text-gray-300">
                            {departmentDisplayName}
                          </span>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                        <SelectItem value="Civil Engineering">Civil Engineering</SelectItem>
                        <SelectItem value="Computer Science & Engineering">Computer Science & Engineering</SelectItem>
                        <SelectItem value="Electrical and Electronics Engineering">Electrical and Electronics Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                    {!detailedAnalysis && (
                      <div 
                        className="absolute inset-0 cursor-not-allowed z-10"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowDisabledWarning(true);
                          setTimeout(() => setShowDisabledWarning(false), 4000);
                        }}
                      />
                    )}
                  </div>
                  {showDisabledWarning && !detailedAnalysis && (
                    <div className="absolute top-full left-0 right-0 mt-3 z-50 p-3.5 bg-amber-50 dark:bg-amber-900/30 border-2 border-amber-400 dark:border-amber-600 rounded-lg shadow-xl animate-fade-in">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500 dark:bg-amber-600 flex items-center justify-center">
                          <span className="text-white text-sm font-bold">!</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">Feature Disabled</p>
                          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                            You haven't selected "Detailed Analysis". This feature is only available with detailed analysis enabled.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800 transition-colors">
          <div className="flex items-center gap-3">
            <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-xs text-blue-700 dark:text-blue-300">Total Students</p>
              <p className="text-xl font-bold text-blue-900 dark:text-blue-100">{stats.totalStudents}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 border-emerald-200 dark:border-emerald-800 transition-colors">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">Avg SGPA</p>
              <p className="text-xl font-bold text-emerald-900 dark:text-emerald-100">{stats.averageScore}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border-teal-200 dark:border-teal-800 transition-colors">
          <div className="flex items-center gap-3">
            <ArrowUp className="w-7 h-7 text-teal-600 dark:text-teal-400" />
            <div>
              <p className="text-xs text-teal-700 dark:text-teal-300">Highest SGPA</p>
              <p className="text-xl font-bold text-teal-900 dark:text-teal-100">{stats.highestSGPA}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200 dark:border-amber-800 transition-colors">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-7 h-7 text-amber-600 dark:text-amber-400 rotate-180" />
            <div>
              <p className="text-xs text-amber-700 dark:text-amber-300">Lowest SGPA</p>
              <p className="text-xl font-bold text-amber-900 dark:text-amber-100">{stats.lowestSGPA}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-red-50 to-rose-100 dark:from-red-950 dark:to-rose-900 border-red-200 dark:border-red-800 transition-colors">
          <div className="flex items-center gap-3">
            <UserX className="w-7 h-7 text-red-600 dark:text-red-400" />
            <div>
              <p className="text-xs text-red-700 dark:text-red-300">Total Failures</p>
              <p className="text-xl font-bold text-red-900 dark:text-blue-100">{stats.failedStudents}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Student Results Table */}
      {detailedAnalysis && (
        <Card className="p-4 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-colors overflow-x-auto shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Student Results</h3>
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 mb-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-500 dark:to-teal-500">
                  <th className="px-4 py-3 text-left text-sm font-bold text-white border-r border-white/20">Register No</th>
                  {mode === "Private" && (
                    <th className="px-4 py-3 text-left text-sm font-bold text-white border-r border-white/20">Name</th>
                  )}
                  {subjects.map(sub => (
                    <th key={sub} className="px-3 py-3 text-center text-sm font-bold text-white border-r border-white/20">{sub}</th>
                  ))}
                  <th className="px-3 py-3 text-center text-sm font-bold text-white border-r border-white/20">SGPA</th>
                  <th className="px-3 py-3 text-center text-sm font-bold text-white">No_Arrea</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900">
                {studentResults.map((student: any, index: number) => (
                  <tr
                    key={student.registerNo}
                    className={`${
                      index % 2 === 0
                        ? "bg-gray-50 dark:bg-gray-900"
                        : "bg-white dark:bg-gray-800"
                    } hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200`}
                  >
                    <td className="px-4 py-3 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">
                      {student.registerNo}
                    </td>
                    {mode === "Private" && (
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">
                        {student.name || "—"}
                      </td>
                    )}
                    {subjects.map(sub => (
                      <td key={sub} className="px-3 py-3 text-center border-b border-gray-200 dark:border-gray-700">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${getGradeColor((student as any)[sub])}`}>
                          {(student as any)[sub]}
                        </span>
                      </td>
                    ))}
                    <td className="px-3 py-3 text-center text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">
                      {student.SGPA}
                    </td>
                    <td className="px-3 py-3 text-center border-b border-gray-200 dark:border-gray-700">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                        student.noArrea === "0" 
                          ? "bg-emerald-500 text-white" 
                          : "bg-red-600 text-white"
                      }`}>
                        {student.noArrea}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Performance Key */}
          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2.5">Performance Key</h4>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { grade: "S", label: "Outstanding", color: "bg-emerald-500" },
                { grade: "A", label: "Excellent", color: "bg-green-500" },
                { grade: "B", label: "Good", color: "bg-blue-500" },
                { grade: "C", label: "Average", color: "bg-amber-500" },
                { grade: "D", label: "Below Avg", color: "bg-orange-500" },
                { grade: "F", label: "Fail", color: "bg-red-600" },
                { grade: "Ab", label: "Absent", color: "bg-gray-400" },
              ].map(item => (
                <div key={item.grade} className="flex items-center gap-1.5">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${item.color} text-white shadow-sm`}>{item.grade}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Performance Analysis */}
      {detailedAnalysis && (
        <Card className="p-4 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-colors overflow-x-auto shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Performance Analysis of All Students</h3>
          
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 mb-4">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-500 dark:to-teal-500">
                  <th className="px-4 py-2.5 text-left text-sm font-bold text-white border-r border-white/20">Metric</th>
                  {subjects.map(sub => (
                    <th key={sub} className="px-3 py-2.5 text-center text-sm font-bold text-white border-r border-white/20">{sub}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900">
                <tr className="bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-all duration-200">
                  <td className="px-4 py-2.5 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">Pass Percentage</td>
                  {subjects.map(sub => (
                    <td key={sub} className="px-3 py-2.5 text-center text-sm font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.pass_percentage || "0.00"}%</td>
                  ))}
                </tr>
                <tr className="bg-gray-50 dark:bg-gray-900 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200">
                  <td className="px-4 py-2.5 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">Pass Count</td>
                  {subjects.map(sub => (
                    <td key={sub} className="px-3 py-2.5 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.pass_count || 0}</td>
                  ))}
                </tr>
                <tr className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200">
                  <td className="px-4 py-2.5 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">Fail Count</td>
                  {subjects.map(sub => (
                    <td key={sub} className="px-3 py-2.5 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.fail_count || 0}</td>
                  ))}
                </tr>
                {gradeTypes.map((grade: string, gi: number) => (
                  <tr key={grade} className={`${gi % 2 === 0 ? "bg-gray-50 dark:bg-gray-900" : "bg-white dark:bg-gray-800"} hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200`}>
                    <td className="px-6 py-3 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">No of {grade} grades</td>
                    {subjects.map(sub => (
                      <td key={sub} className="px-4 py-3 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.[grade] || 0}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Statistics */}
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 mb-8">
            <table className="min-w-full border-collapse">
              <tbody className="bg-white dark:bg-gray-900">
                <tr className="bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900 transition-all duration-200">
                  <td className="px-6 py-3 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">Total Students (REGULAR)</td>
                  <td className="px-6 py-3 text-center text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{stats.totalStudents}</td>
                </tr>
                <tr className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200">
                  <td className="px-6 py-3 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">Total Failed (REGULAR) (students having one or more arrears)</td>
                  <td className="px-6 py-3 text-center text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">
                    {stats.failedStudents}
                  </td>
                </tr>
                <tr className="bg-gray-50 dark:bg-gray-900 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200">
                  <td className="px-6 py-3 text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">Total Passed (REGULAR) (students having no arrears)</td>
                  <td className="px-6 py-3 text-center text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">
                    {Number(stats.totalStudents) - Number(stats.failedStudents)}
                  </td>
                </tr>
                <tr className="bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-all duration-200">
                  <td className="px-6 py-3 text-sm font-bold text-gray-900 dark:text-gray-100">Pass Percentage (REGULAR)</td>
                  <td className="px-6 py-3 text-center text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    {stats.passRate}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Subject wise analysis */}
      {detailedAnalysis && (
        <Card className="p-4 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-colors overflow-x-auto shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Subject wise analysis</h3>
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-500 dark:to-teal-500">
                  {["SubCode", "Pass %", "Pass", "Fail", "S", "A+", "A", "B+", "B", "C+", "C", "D", "P", "F", "FE/I"].map(h => (
                    <th key={h} className="px-3 py-2.5 text-center text-sm font-bold text-white border-r border-white/20 last:border-r-0">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900">
                {subjects.map((sub, si) => (
                  <tr key={sub} className={`${si % 2 === 0 ? "bg-gray-50 dark:bg-gray-900" : "bg-white dark:bg-gray-800"} hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200`}>
                    <td className="px-3 py-2.5 text-center text-sm font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{sub}</td>
                    <td className="px-3 py-2.5 text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.pass_percentage || "0.00"}</td>
                    <td className="px-3 py-2.5 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.pass_count || 0}</td>
                    <td className="px-3 py-2.5 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.fail_count || 0}</td>
                    {["S", "A+", "A", "B+", "B", "C+", "C", "D", "P", "F"].map(g => (
                      <td key={g} className="px-3 py-2.5 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.[g] || 0}</td>
                    ))}
                    <td className="px-3 py-2.5 text-center text-sm text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">{analysisData?.subjectAnalysis?.[sub]?.FE_I || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Reprocessing Modal */}
      <AnimatePresence>
        {isReprocessing && (
          <ReprocessingModal onComplete={handleReprocessingComplete} />
        )}
      </AnimatePresence>
    </div>
  );
}

// Reprocessing Modal Component (department change)
function ReprocessingModal({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'processing' | 'complete'>('processing');

  useEffect(() => {
    if (stage !== 'processing') return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStage('complete');
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [stage, onComplete]);

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4 border border-gray-200 dark:border-gray-700"
      >
        <div className="flex flex-col items-center">
          {/* Circular Progress */}
          <div className="relative w-40 h-40 mb-6">
            <svg className="w-40 h-40 -rotate-90" viewBox="0 0 140 140">
              {/* Background circle */}
              <circle
                cx="70"
                cy="70"
                r="60"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200 dark:text-gray-700"
              />

              {/* Progress Circle */}
              {stage === 'processing' && (
                <motion.circle
                  cx="70"
                  cy="70"
                  r="60"
                  stroke="url(#reprocess-gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.3 }}
                />
              )}

              {/* Complete Circle */}
              {stage === 'complete' && (
                <motion.circle
                  cx="70"
                  cy="70"
                  r="60"
                  stroke="url(#reprocess-gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <defs>
                <linearGradient id="reprocess-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center content */}
            <div className="absolute inset-0 flex items-center justify-center">
              {stage === 'processing' && (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-400 dark:to-teal-400 bg-clip-text text-transparent">
                    {Math.round(progress)}%
                  </div>
                </motion.div>
              )}

              {stage === 'complete' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.4 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-teal-500" />
                </motion.div>
              )}
            </div>
          </div>

          {/* Status Text */}
          {stage === 'processing' && (
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Reprocessing
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Please wait while we update the department...
              </p>
            </motion.div>
          )}

          {stage === 'complete' && (
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-400 mb-2">
                Complete!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Department updated successfully
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}