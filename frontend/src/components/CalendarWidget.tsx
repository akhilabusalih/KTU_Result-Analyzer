import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

interface CalendarWidgetProps {
  isDarkMode: boolean;
}

interface CalendarEvent {
  id: number;
  title: string;
  type: 'holiday' | 'weekend' | 'specialty' | 'academic';
  date: string;
  day: number;
  color: string;
}

export function CalendarWidget({ isDarkMode }: CalendarWidgetProps) {
  const daysOfWeek = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Calendar logic
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayStr = new Date(year, month, 1).getDay();
  // Adjust so Monday is 0
  const firstDay = firstDayStr === 0 ? 6 : firstDayStr - 1;

  // Dynamic Month Events
  // Generate some pseudo-dynamic events based on the current month to make it look alive
  const monthEvents: CalendarEvent[] = [
    {
      id: 1,
      title: 'University Founders Day',
      type: 'specialty',
      date: `5th ${currentDate.toLocaleString('default', { month: 'long' })}`,
      day: 5,
      color: 'blue'
    },
    {
      id: 2,
      title: 'Mid-Term Break / Holiday',
      type: 'holiday',
      date: `14th ${currentDate.toLocaleString('default', { month: 'long' })}`,
      day: 14,
      color: 'pink'
    },
    {
      id: 3,
      title: 'Faculty Workshop Weekend',
      type: 'weekend',
      date: `20th ${currentDate.toLocaleString('default', { month: 'long' })}`,
      day: 20,
      color: 'orange'
    },
    {
      id: 4,
      title: 'Global Science Convention',
      type: 'academic',
      date: `28th ${currentDate.toLocaleString('default', { month: 'long' })}`,
      day: 28,
      color: 'green'
    }
  ];

  const paddingDays = Array.from({ length: firstDay }, () => ({ day: null, isWeekend: false, event: null, isToday: false }));
  
  const monthDays = Array.from({ length: daysInMonth }, (_, index) => {
    const d = index + 1;
    const dateObj = new Date(year, month, d);
    const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
    const isToday = new Date().toDateString() === dateObj.toDateString();
    
    const event = monthEvents.find(e => e.day === d) || null;

    return { 
      day: d, 
      isWeekend, 
      isToday,
      event 
    };
  });

  const allDays = [...paddingDays, ...monthDays];
  const currentMonthStr = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' }).toUpperCase();

  const getColorClasses = (color: string, isActive: boolean = false, isWeekend: boolean = false) => {
    if (isActive) {
      const activeColors: any = {
        blue: 'bg-blue-500 text-white shadow-md shadow-blue-500/20',
        pink: 'bg-pink-500 text-white shadow-md shadow-pink-500/20',
        green: 'bg-green-500 text-white shadow-md shadow-green-500/20',
        orange: 'bg-orange-500 text-white shadow-md shadow-orange-500/20',
      };
      return activeColors[color] || 'bg-blue-500 text-white';
    }
    
    if (isWeekend) {
      return isDarkMode ? 'text-red-400/70 hover:bg-red-500/10' : 'text-red-500/70 hover:bg-red-50';
    }
    
    return isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100';
  };

  const getEventBadge = (type: string) => {
    switch(type) {
      case 'holiday': return '🏖️ Holiday';
      case 'weekend': return '🎉 Weekend Focus';
      case 'specialty': return '⭐ Specialty';
      case 'academic': return '📚 Academic';
      default: return '📍 Event';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`rounded-2xl p-6 ${
        isDarkMode ? 'bg-gray-900/50 border border-gray-800' : 'bg-white border border-gray-100'
      } shadow-xl flex flex-col`}
    >
      {/* Calendar Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
              <CalendarIcon className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            </div>
            <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Master Calendar
            </h3>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrevMonth}
              title="Previous Month"
              className={`p-1.5 rounded-md transition-colors ${isDarkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className={`text-xs font-bold tracking-wider ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {currentMonthStr}
            </span>
            <button 
              onClick={handleNextMonth}
              title="Next Month"
              className={`p-1.5 rounded-md transition-colors ${isDarkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1.5 mb-3">
          {daysOfWeek.map((day, idx) => (
            <div
              key={day}
              className={`text-center text-[10px] uppercase font-bold tracking-wider ${
                (idx === 5 || idx === 6)
                  ? (isDarkMode ? 'text-red-400/50' : 'text-red-500/50')
                  : (isDarkMode ? 'text-gray-500' : 'text-gray-400')
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {allDays.map((dayObj, index) => {
            const hasEvent = !!dayObj.event;
            
            return (
              <motion.div
                key={index}
                whileHover={dayObj.day ? { scale: 1.1 } : {}}
                className={`relative aspect-square flex flex-col items-center justify-center text-sm rounded-xl transition-all ${
                  !dayObj.day
                    ? ''
                    : hasEvent
                    ? `${getColorClasses(dayObj.event!.color, true, false)} font-bold cursor-pointer`
                    : dayObj.isToday
                    ? `border-2 border-blue-500 font-bold cursor-pointer ${isDarkMode ? 'text-white' : 'text-gray-900'}`
                    : `${getColorClasses('', false, dayObj.isWeekend)} cursor-pointer font-medium`
                }`}
              >
                <span>{dayObj.day}</span>
                {dayObj.isToday && !hasEvent && (
                  <div className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-500" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className={`h-px mb-6 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`} />

      {/* Events / Specialties List */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-sm font-bold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Month Specialties
          </h3>
          <span className="text-[10px] font-bold px-2 py-1 bg-blue-500/10 text-blue-500 rounded-full">
            {monthEvents.length} Events
          </span>
        </div>

        <div className="space-y-3 overflow-y-auto pr-1 flex-1 custom-scrollbar">
          {monthEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className={`flex items-start gap-4 p-3.5 rounded-xl cursor-pointer transition-all group ${
                isDarkMode 
                  ? 'bg-gray-800/40 hover:bg-gray-800 border-transparent hover:border-gray-700' 
                  : 'bg-gray-50/50 hover:bg-white border-transparent hover:border-gray-200 hover:shadow-sm'
              } border`}
            >
              <div className={`w-11 h-11 rounded-xl ${getColorClasses(event.color, true, false)} flex flex-col items-center justify-center flex-shrink-0`}>
                <span className="text-xs font-medium opacity-80 leading-none mb-0.5">
                   {currentDate.toLocaleString('default', { month: 'short' })}
                </span>
                <span className="text-base font-bold leading-none">{event.day}</span>
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold tracking-wide ${
                    event.type === 'holiday' ? 'text-pink-500' :
                    event.type === 'weekend' ? 'text-orange-500' :
                    event.type === 'specialty' ? 'text-blue-500' : 'text-green-500'
                  }`}>
                    {getEventBadge(event.type)}
                  </span>
                </div>
                <h4 className={`font-semibold text-sm truncate ${isDarkMode ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'} transition-colors`}>
                  {event.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}