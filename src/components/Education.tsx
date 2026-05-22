import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { EDUCATION_COURSES, formatCurrency } from '../data';
import { BookOpen, GraduationCap, CheckCircle2, Play, Lock, Clock, Calendar } from 'lucide-react';
import { EducationCourse } from '../types';

export const Education = () => {
  const { state, startEducation } = useGame();
  const [activeCategory, setActiveCategory] = useState<'all' | 'basic' | 'skill' | 'professional' | 'permit'>('all');

  const currentAge = 18 + Math.floor((state.day - 1) / 30);

  const filteredCourses = EDUCATION_COURSES.filter(course => {
    if (course.id === 'school_completed') return false; // Hide starter school completed
    if (activeCategory === 'all') return true;
    return course.category === activeCategory;
  });

  const activeCourseObj = state.activeEducation 
    ? EDUCATION_COURSES.find(x => x.id === state.activeEducation?.courseId) 
    : null;

  const getCategoryTheme = (cat: string) => {
    switch(cat) {
      case 'basic': return 'bg-sky-50 text-sky-700 border-sky-100';
      case 'skill': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'professional': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'permit': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default: return 'bg-stone-50 text-stone-700';
    }
  };

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Active Study Banner */}
      {state.activeEducation && activeCourseObj && (
        <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10">
            <GraduationCap size={120} />
          </div>
          <div className="relative z-10 space-y-3">
            <p className="text-[10px] text-white/80 font-bold uppercase tracking-widest flex items-center gap-1.5"><Clock size={11}/> Currently Enrolled</p>
            <div>
              <h3 className="text-lg font-serif font-bold leading-tight">{activeCourseObj.name}</h3>
              <p className="text-xs text-orange-55%">{activeCourseObj.description}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span>Studying Progress</span>
                <span>{state.activeEducation.daysRemaining} days left</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-300" 
                  style={{ width: `${((activeCourseObj.durationDays - state.activeEducation.daysRemaining) / activeCourseObj.durationDays) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Categories Horizontal Scroller */}
      <div className="flex gap-1.5 overflow-x-auto pb-1.5 hide-scrollbar shrink-0">
        {(['all', 'basic', 'skill', 'professional', 'permit'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 border capitalize transition-all ${
              activeCategory === cat 
                ? 'bg-orange-600 text-white border-orange-600' 
                : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {cat === 'all' ? 'All Specializations' : `${cat} courses`}
          </button>
        ))}
      </div>

      {/* Courses List */}
      <div className="flex flex-col gap-3">
        {filteredCourses.map((course) => {
          const isCompleted = state.education.includes(course.id);
          const isCurrentlyStudying = state.activeEducation?.courseId === course.id;
          
          // Verify eligibility status
          const hasAgeRequirement = currentAge >= course.requiredAge;
          const hasPrereq = !course.requiredEducation || state.education.includes(course.requiredEducation);
          const canEnroll = hasAgeRequirement && hasPrereq && !isCompleted && !state.activeEducation;

          return (
            <div 
              id={`course-${course.id}`}
              key={course.id} 
              className={`bg-white rounded-2xl p-4 border transition-all ${
                isCompleted 
                  ? 'border-emerald-200 bg-emerald-50/20' 
                  : isCurrentlyStudying
                    ? 'border-orange-300 ring-1 ring-orange-300'
                    : 'border-stone-200'
              }`}
            >
              <div className="flex justify-between items-start gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${getCategoryTheme(course.category)}`}>
                      {course.category}
                    </span>
                    <span className="text-[10px] text-stone-400 font-bold font-mono">Age {course.requiredAge}+</span>
                  </div>
                  <h3 className="font-serif font-bold text-stone-800 text-base flex items-center gap-1.5">
                    {course.name}
                    {isCompleted && <CheckCircle2 size={16} className="text-emerald-600 shrink-0" fill="currentColor" />}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-stone-800 font-bold font-mono text-sm">{formatCurrency(course.cost)}</p>
                  <p className="text-[10px] text-stone-400 font-semibold flex items-center justify-end gap-1"><Calendar size={11}/> {course.durationDays} Days</p>
                </div>
              </div>

              <p className="text-xs text-stone-500 mb-4">{course.description}</p>

              {/* Course Prereqs Details */}
              {course.requiredEducation && !state.education.includes(course.requiredEducation) && (
                <div className="mb-4 bg-orange-50 border border-orange-100 py-1.5 px-3 rounded-xl flex items-center gap-1.5 text-[10px] text-orange-800 font-bold">
                  <Lock size={12}/> Requires prior specialty: "{EDUCATION_COURSES.find(x => x.id === course.requiredEducation)?.name}"
                </div>
              )}

              {/* Footer actions */}
              <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                <div className="text-[10px] font-bold text-stone-500 flex flex-col">
                  {course.skillBonus && (
                    <span className="text-orange-700">+{course.skillBonus}% Payout efficiency</span>
                  )}
                  {course.businessBonus && (
                    <span className="text-emerald-700">+{Math.round(course.businessBonus * 100)}% Business revenue</span>
                  )}
                </div>

                {isCompleted ? (
                  <span className="text-xs font-bold text-emerald-600 px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-200 uppercase tracking-wide">Specialty Mastered</span>
                ) : isCurrentlyStudying ? (
                  <span className="text-xs font-bold text-orange-600 px-3 py-1.5 rounded-xl bg-orange-100 border border-orange-200 flex items-center gap-1 animate-pulse uppercase tracking-wide">Attending class</span>
                ) : canEnroll ? (
                  <button
                    onClick={() => startEducation(course)}
                    disabled={state.cash < course.cost}
                    className="bg-orange-600 text-white text-xs font-bold py-2 px-4 rounded-xl shadow-sm border border-orange-700 hover:bg-orange-700 disabled:opacity-50 transition-all flex items-center gap-1.5"
                  >
                    <Play size={12} fill="currentColor"/> Pay Tuition & Study
                  </button>
                ) : (
                  <span className="text-stone-400 text-xs font-bold flex items-center gap-1 py-2 px-4"><Lock size={12}/> Locked Course</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
