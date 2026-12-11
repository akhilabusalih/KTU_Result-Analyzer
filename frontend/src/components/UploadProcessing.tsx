import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Upload, FileCheck, Database, FileSearch, BarChart3, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { analysisApi } from "../api/client";

interface UploadProcessingProps {
  fileCount: number;
  totalSize: number;
  onComplete: (data?: any) => void;
  uploadMetadata?: any;
  department?: string;
  isPrivate?: boolean;
}

interface ProcessingStep {
  id: number;
  label: string;
  icon: React.ComponentType<any>;
}

export function UploadProcessing({ 
  fileCount, 
  totalSize, 
  onComplete, 
  uploadMetadata, 
  department,
  isPrivate = false
}: UploadProcessingProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isStepComplete, setIsStepComplete] = useState(false);
  const [isFullyComplete, setIsFullyComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasFinishedRef = useRef(false);
  const analysisResultRef = useRef<any>(null);
  const [backendStatus, setBackendStatus] = useState<'pending' | 'success' | 'error'>('pending');

  const steps: ProcessingStep[] = [
    { id: 1, label: "Uploading file", icon: Upload },
    { id: 2, label: "Validating file format", icon: FileCheck },
    { id: 3, label: "Extracting student records", icon: FileSearch },
    { id: 4, label: "Storing data in database", icon: Database },
    { id: 5, label: "Generating analytics", icon: BarChart3 },
  ];

  const currentStep = steps[currentStepIndex];

  useEffect(() => {
    if (!uploadMetadata || !department || hasFinishedRef.current) return;

    const runFinalize = async () => {
      try {
        setBackendStatus('pending');
        const data = {
          upload_id: uploadMetadata.upload_id,
          original_name: uploadMetadata.original_name,
          stored_name: uploadMetadata.stored_name,
          department: department
        };

        const result = isPrivate 
          ? await analysisApi.finalizePrivate(data)
          : await analysisApi.finalizePublic(data);
        
        hasFinishedRef.current = true;
        analysisResultRef.current = result;
        setBackendStatus('success');
      } catch (err: any) {
        setError(err.response?.data?.detail || "An error occurred during analysis.");
        setBackendStatus('error');
      }
    };

    runFinalize();
  }, [uploadMetadata, department, isPrivate]);

  useEffect(() => {
    if (error) return;
    
    let animationFrameId: number;
    let startTime = Date.now();
    const duration = 20000; // Estimated max 'creep' duration

    const animateProgress = () => {
      const elapsed = Date.now() - startTime;
      
      let currentProgress: number;

      if (backendStatus === 'pending') {
        // Logarithmic creep: starts fast, slows down to 90% over 'duration' ms
        const progressBase = Math.min(elapsed / duration, 0.95);
        // Using a deceleration curve
        currentProgress = (1 - Math.pow(1 - progressBase, 2)) * 90;
      } else if (backendStatus === 'success') {
        // Fast finish from current progress to 100
        setProgress(prev => {
          const next = prev + 3;
          if (next >= 100) {
            setIsFullyComplete(true);
            setTimeout(() => {
              onComplete(analysisResultRef.current);
            }, 1000);
            return 100;
          }
          animationFrameId = requestAnimationFrame(animateProgress);
          return next;
        });
        return;
      } else {
        return; 
      }

      setProgress(currentProgress);

      // Update current step based on progress thresholds
      if (currentProgress < 20) setCurrentStepIndex(0);
      else if (currentProgress < 40) setCurrentStepIndex(1);
      else if (currentProgress < 70) setCurrentStepIndex(2);
      else if (currentProgress < 90) setCurrentStepIndex(3);
      else setCurrentStepIndex(4);

      if (currentProgress < 98) {
        animationFrameId = requestAnimationFrame(animateProgress);
      }
    };

    animationFrameId = requestAnimationFrame(animateProgress);
    return () => cancelAnimationFrame(animationFrameId);
  }, [backendStatus, error, onComplete]);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0.00 MB";
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(2) + " MB";
  };

  const radius = 110;
  const strokeWidth = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-gray-900/60 dark:bg-gray-950/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border-2 border-gray-200 dark:border-gray-700 p-12"
      >
        <div className="absolute top-6 left-1/2 -translate-x-1/2">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-full">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
              {fileCount} file{fileCount > 1 ? "s" : ""} • {formatFileSize(totalSize)}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="relative w-72 h-72 mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#14B8A6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              <circle
                cx="144"
                cy="144"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                className="text-gray-200 dark:text-gray-700"
              />
              
              <motion.circle
                cx="144"
                cy="144"
                r={radius}
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{
                  transition: "stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  filter: "url(#glow)",
                }}
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {isFullyComplete || isStepComplete ? (
                  <motion.div
                    key="checkmark"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle2 className="w-11 h-11 text-white" strokeWidth={2.5} />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`step-${currentStep.id}`}
                    initial={{ scale: 0.7, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.7, opacity: 0, rotate: 20 }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center shadow-lg relative"
                  >
                    <currentStep.icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                    <motion.div
                      className="absolute inset-0 rounded-full bg-blue-400"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 0, 0.4],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isFullyComplete ? "complete" : `label-${currentStep.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-center"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {error ? "Processing Failed" : (isFullyComplete ? "Processing Complete" : currentStep.label)}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                {error 
                  ? error 
                  : (isFullyComplete 
                      ? "Your analytics are ready" 
                      : "Please wait while we process your files")
                }
              </p>
              {error && (
                <Button 
                  variant="outline" 
                  onClick={() => window.location.reload()} 
                  className="mt-4 border-red-200 text-red-600 hover:bg-red-50"
                >
                  Back to Upload
                </Button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {!isFullyComplete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-blue-800 dark:text-blue-300">
                  This process typically takes 5-10 seconds
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
                  Please don't close or refresh this page
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
