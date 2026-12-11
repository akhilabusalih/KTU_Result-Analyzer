import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { ModernNavbar } from '../components/ModernNavbar';
import { WelcomeCard } from '../components/WelcomeCard';
import { CalendarWidget } from '../components/CalendarWidget';
import { ModernPerformanceChart } from '../components/ModernPerformanceChart';
import { SubjectScores } from '../components/SubjectScores';
import { TopPerformers } from '../components/TopPerformers';
import { ChatBot } from '../components/ChatBot';
import { useTheme } from '../context/ThemeContext';
import { usersApi } from '../api/client';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router';

export function Dashboard() {
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [showProfileAlert, setShowProfileAlert] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    async function checkProfile() {
      try {
        const res = await usersApi.getMe();
        // Check if role or bio is missing to consider profile "incomplete"
        if (!res.profile?.role || !res.profile?.bio) {
          setShowProfileAlert(true);
        }
      } catch (err) {
        console.error(err);
      }
    }
    checkProfile();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Sidebar isDarkMode={isDarkMode} />
      
      <div className="ml-20">
        <ModernNavbar isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />
        
        <main className="p-6 max-w-[1600px] mx-auto">
          {/* Profile Alert */}
          <AnimatePresence>
            {showProfileAlert && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="mb-6 relative overflow-hidden rounded-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-10 dark:opacity-20"></div>
                <div className={`p-4 border shadow-sm rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDarkMode ? 'bg-gray-800/80 border-blue-900/50' : 'bg-blue-50/80 border-blue-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-900'}`}>
                        Complete Your Profile
                      </h3>
                      <p className={`text-sm ${isDarkMode ? 'text-blue-200' : 'text-blue-700'}`}>
                        You have missing information. Please add your professional details to get the best experience!
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/dashboard/profile"
                    className="whitespace-nowrap px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors self-start sm:self-auto shadow-md shadow-blue-500/20 z-50 cursor-pointer"
                  >
                    Setup Profile <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Welcome Card */}
          <WelcomeCard isDarkMode={isDarkMode} />

          {/* Main Grid Layout */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - 2 spans */}
            <div className="lg:col-span-2 space-y-6">
              <ModernPerformanceChart isDarkMode={isDarkMode} />
              <SubjectScores isDarkMode={isDarkMode} />
            </div>

            {/* Right Column - 1 span */}
            <div className="space-y-6">
              <CalendarWidget isDarkMode={isDarkMode} />
              <TopPerformers isDarkMode={isDarkMode} />
            </div>
          </div>
        </main>
      </div>

      {/* Floating Chat Button — rendered by ChatBot when isOpen=false */}

      <ChatBot isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} isDarkMode={isDarkMode} />
    </div>
  );
}