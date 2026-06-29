import React, { useState, useMemo } from 'react';

const coursesDB = [
  // --- متطلبات الجامعة الإجبارية ---
  { id: "0201099", name: "العربية الاستدراكية", credits: 0, prereqs: [], category: "جامعة إجباري" },
  { id: "0202099", name: "الإنجليزية الاستدراكية", credits: 0, prereqs: [], category: "جامعة إجباري" },
  { id: "0612099", name: "حاسوب استدراكي", credits: 0, prereqs: [], category: "جامعة إجباري" },
  { id: "0205100", name: "التربية الوطنية", credits: 3, prereqs: [], category: "جامعة إجباري" },
  { id: "0201101", name: "اللغة العربية", credits: 3, prereqs: ["0201099"], category: "جامعة إجباري" },
  { id: "0202101", name: "اللغة الإنجليزية", credits: 3, prereqs: ["0202099"], category: "جامعة إجباري" },
  { id: "100102", name: "العلوم العسكرية", credits: 3, prereqs: [], category: "جامعة إجباري" },
  { id: "1001", name: "الحوار والمسؤولية المجتمعية", credits: 3, prereqs: [], category: "جامعة إجباري" },
  // --- متطلبات الجامعة الاختيارية ---
  { id: "0903100", name: "الأمن والأمان الإشعاعي", credits: 3, prereqs: [], category: "جامعة اختياري" },
  { id: "0503100", name: "مبادئ السلامة العامة", credits: 3, prereqs: [], category: "جامعة اختياري" },
  { id: "0303100", name: "مقدمة في علم الفلك", credits: 3, prereqs: [], category: "جامعة اختياري" },
  // --- متطلبات الكلية الإجبارية ---
  { id: "0306101", name: "كيمياء عامة (1)", credits: 3, prereqs: [], category: "كلية إجباري" },
  { id: "0302101", name: "تفاضل وتكامل (1)", credits: 3, prereqs: [], category: "كلية إجباري" },
  { id: "0304101", name: "علوم حياتية (1)", credits: 3, prereqs: [], category: "كلية إجباري" },
  { id: "0303101", name: "فيزياء عامة (1)", credits: 3, prereqs: [], category: "كلية إجباري" },
  { id: "0612114", name: "لغة البرمجة C++", credits: 3, prereqs: [], category: "كلية إجباري" },
  { id: "0302133", name: "طرق إحصائية", credits: 3, prereqs: [], category: "كلية إجباري" },
  { id: "0304272", name: "علوم بيئية عامة", credits: 3, prereqs: [], category: "كلية إجباري" },
  // --- تخصص إجباري - السنة الأولى ---
  { id: "0306102", name: "كيمياء عامة (2)", credits: 3, prereqs: ["0306101"], category: "تخصص إجباري" },
  { id: "0304102", name: "علوم حياتية (2)", credits: 3, prereqs: ["0304101"], category: "تخصص إجباري" },
  { id: "0306103", name: "كيمياء عامة عملي (1)", credits: 1, prereqs: ["0306101"], category: "تخصص إجباري" },
  { id: "0304104", name: "علوم حياتية عملي (1)", credits: 1, prereqs: ["0304101"], category: "تخصص إجباري" },
  // --- تخصص إجباري - السنة الثانية ---
  { id: "0306235", name: "كيمياء عضوية", credits: 3, prereqs: ["0306102"], category: "تخصص إجباري" },
  { id: "0306236", name: "كيمياء عضوية عملي", credits: 1, prereqs: ["0306235"], category: "تخصص إجباري" },
  { id: "0304251", name: "بيولوجيا خلية", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  { id: "0304226", name: "مورفولوجيا نبات", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  { id: "0304228", name: "مورفولوجيا نبات عملي", credits: 1, prereqs: ["0304226"], category: "تخصص إجباري" },
  { id: "0304210", name: "بيولوجيا لافقاريات", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  { id: "0304217", name: "بيولوجيا لافقاريات عملي", credits: 1, prereqs: ["0304210"], category: "تخصص إجباري" },
  { id: "0304220", name: "تشريح نبات", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  { id: "0304225", name: "تشريح نبات عملي", credits: 1, prereqs: ["0304220"], category: "تخصص إجباري" },
  { id: "0304218", name: "تشريح مقارن", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  { id: "0304219", name: "تشريح مقارن عملي", credits: 1, prereqs: ["0304218"], category: "تخصص إجباري" },
  { id: "0304281", name: "إحصاء حيوي", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  // --- تخصص إجباري - السنة الثالثة ---
  { id: "0304360", name: "أنسجة وتحضير مجهري", credits: 3, prereqs: ["0304251"], category: "تخصص إجباري" },
  { id: "0304364", name: "أنسجة عملي", credits: 1, prereqs: ["0304360"], category: "تخصص إجباري" },
  { id: "0304347", name: "كيمياء حيوية", credits: 3, prereqs: ["0304251", "0306235"], category: "تخصص إجباري" },
  { id: "0304348", name: "كيمياء حيوية عملي", credits: 1, prereqs: ["0304347"], category: "تخصص إجباري" },
  { id: "0304352", name: "علم الوراثة", credits: 3, prereqs: ["0304251"], category: "تخصص إجباري" },
  { id: "0304353", name: "علم الوراثة عملي", credits: 1, prereqs: ["0304352"], category: "تخصص إجباري" },
  { id: "0304334", name: "أحياء دقيقة", credits: 3, prereqs: ["0304251"], category: "تخصص إجباري" },
  { id: "0304335", name: "أحياء دقيقة عملي", credits: 1, prereqs: ["0304334"], category: "تخصص إجباري" },
  { id: "0304325", name: "فسيولوجيا نبات", credits: 3, prereqs: ["0304220"], category: "تخصص إجباري" },
  { id: "0304326", name: "فسيولوجيا نبات عملي", credits: 1, prereqs: ["0304325"], category: "تخصص إجباري" },
  { id: "0304316", name: "فسيولوجيا حيوان", credits: 3, prereqs: ["0304218"], category: "تخصص إجباري" },
  { id: "0304317", name: "فسيولوجيا حيوان عملي", credits: 1, prereqs: ["0304316"], category: "تخصص إجباري" },
  { id: "0304372", name: "علم البيئة", credits: 3, prereqs: ["0304102"], category: "تخصص إجباري" },
  // --- تخصص إجباري - السنة الرابعة ---
  { id: "0304449", name: "بيولوجيا جزيئية", credits: 3, prereqs: ["0304347"], category: "تخصص إجباري" },
  { id: "0304450", name: "بيولوجيا جزيئية عملي", credits: 1, prereqs: ["0304449"], category: "تخصص إجباري" },
  { id: "0304430", name: "علم المناعة", credits: 3, prereqs: ["0304347"], category: "تخصص إجباري" },
  { id: "0304435", name: "علم المناعة عملي", credits: 1, prereqs: ["0304430"], category: "تخصص إجباري" },
  { id: "0304456", name: "التطور", credits: 3, prereqs: ["0304352"], category: "تخصص إجباري" },
  { id: "0304459", name: "تقنيات حيوية", credits: 3, prereqs: ["0304352"], category: "تخصص إجباري" },
  { id: "0304460", name: "تقنيات حيوية عملي", credits: 1, prereqs: ["0304459"], category: "تخصص إجباري" },
  { id: "0304431", name: "علم الفيروسات", credits: 3, prereqs: ["0304334"], category: "تخصص إجباري" },
  { id: "0304410", name: "علم الدم", credits: 3, prereqs: ["0304316"], category: "تخصص إجباري" },
  { id: "0304416", name: "علم الدم عملي", credits: 1, prereqs: ["0304410"], category: "تخصص إجباري" },
  { id: "0304491", name: "ندوة", credits: 1, prereqs: [], category: "تخصص إجباري" },
  // --- تخصص اختياري ---
  { id: "0304110", name: "أخلاقيات طبية", credits: 3, prereqs: [], category: "تخصص اختياري" },
  { id: "0304229", name: "تصنيف النبات", credits: 3, prereqs: ["0304102"], category: "تخصص اختياري" },
  { id: "0304312", name: "علم طفيليات", credits: 3, prereqs: ["0304210"], category: "تخصص اختياري" },
];

const TOTAL_REQUIRED = 132;

const CATEGORY_COLORS = {
  "جامعة إجباري":    { bg: "bg-slate-50",   border: "border-slate-300",  badge: "bg-slate-200 text-slate-700",   dot: "#64748b" },
  "جامعة اختياري":   { bg: "bg-purple-50",  border: "border-purple-200", badge: "bg-purple-100 text-purple-700", dot: "#7c3aed" },
  "كلية إجباري":     { bg: "bg-sky-50",     border: "border-sky-200",    badge: "bg-sky-100 text-sky-700",       dot: "#0284c7" },
  "تخصص إجباري":    { bg: "bg-emerald-50", border: "border-emerald-200", badge: "bg-emerald-100 text-emerald-700",dot: "#059669" },
  "تخصص اختياري":   { bg: "bg-amber-50",   border: "border-amber-200",  badge: "bg-amber-100 text-amber-700",   dot: "#d97706" },
};

function getCategoryStyle(cat) {
  return CATEGORY_COLORS[cat] || { bg: "bg-gray-50", border: "border-gray-200", badge: "bg-gray-100 text-gray-700", dot: "#6b7280" };
}

function getCreditBreakdown(courseIds) {
  const result = {};
  courseIds.forEach(id => {
    const c = coursesDB.find(x => x.id === id);
    if (!c) return;
    result[c.category] = (result[c.category] || 0) + c.credits;
  });
  return result;
}

export default function StudyPlanApp() {
  const [semesters, setSemesters] = useState(() => {
    try {
      const saved = localStorage.getItem('study-plan-semesters');
      return saved ? JSON.parse(saved) : [{ id: 1, type: 'regular', name: 'الفصل الأول — السنة الأولى', selectedCourses: [] }];
    } catch { return [{ id: 1, type: 'regular', name: 'الفصل الأول — السنة الأولى', selectedCourses: [] }]; }
  });
  const [collapsed, setCollapsed] = useState({});

  // حفظ تلقائي عند كل تغيير
  React.useEffect(() => {
    try { localStorage.setItem('study-plan-semesters', JSON.stringify(semesters)); } catch {}
  }, [semesters]);

  const allTakenCourseIds = useMemo(() => {
    const ids = new Set();
    semesters.forEach(sem => sem.selectedCourses.forEach(c => ids.add(c.id)));
    return Array.from(ids);
  }, [semesters]);

  const totalCompletedCredits = useMemo(() => {
    return allTakenCourseIds.reduce((sum, id) => {
      const c = coursesDB.find(x => x.id === id);
      return sum + (c ? c.credits : 0);
    }, 0);
  }, [allTakenCourseIds]);

  const progressPct = Math.min((totalCompletedCredits / TOTAL_REQUIRED) * 100, 100);

  const availableNewCourses = useMemo(() => {
    return coursesDB.filter(course => {
      if (allTakenCourseIds.includes(course.id)) return false;
      return course.prereqs.every(p => allTakenCourseIds.includes(p));
    });
  }, [allTakenCourseIds]);

  const availableRetakeCourses = useMemo(() => {
    return coursesDB.filter(c => allTakenCourseIds.includes(c.id));
  }, [allTakenCourseIds]);

  const addSemester = (type) => {
    const newId = Date.now();
    const idx = semesters.length + 1;
    const name = type === 'summer' ? `الفصل الصيفي — ${idx}` : `فصل عادي — ${idx}`;
    setSemesters(prev => [...prev, { id: newId, type, name, selectedCourses: [] }]);
  };

  const removeSemester = (semId) => {
    setSemesters(prev => prev.filter(s => s.id !== semId));
  };

  const addCourseToSemester = (semId, courseId, isRetake) => {
    const course = coursesDB.find(c => c.id === courseId);
    if (!course) return;
    setSemesters(prev => prev.map(sem => {
      if (sem.id !== semId) return sem;
      if (sem.selectedCourses.find(c => c.id === courseId && c.isRetake === isRetake)) return sem;
      return { ...sem, selectedCourses: [...sem.selectedCourses, { ...course, isRetake }] };
    }));
  };

  const removeCourseFromSemester = (semId, courseId, isRetake) => {
    setSemesters(prev => prev.map(sem => {
      if (sem.id !== semId) return sem;
      return { ...sem, selectedCourses: sem.selectedCourses.filter(c => !(c.id === courseId && c.isRetake === isRetake)) };
    }));
  };

  const validateCredits = (semester) => {
    const total = semester.selectedCourses.reduce((s, c) => s + c.credits, 0);
    if (semester.type === 'regular') {
      if (total === 0) return { status: 'empty', message: 'لم تُضف أي مواد بعد', total };
      if (total < 12) return { status: 'low',   message: `أقل من الحد الأدنى ← ${total}/12 ساعة`, total };
      if (total > 18) return { status: 'over',  message: `تجاوز الحد الأقصى ← ${total}/18 ساعة`, total };
      return              { status: 'ok',    message: `${total} ساعة ✓`, total };
    } else {
      if (total === 0) return { status: 'empty', message: 'لم تُضف أي مواد بعد', total };
      if (total > 10) return  { status: 'over',  message: `تجاوز الحد الأقصى ← ${total}/10 ساعة`, total };
      return               { status: 'ok',    message: `${total} ساعة ✓`, total };
    }
  };

  const statusColor = (s) => ({
    empty: 'text-gray-400',
    low:   'text-amber-600',
    over:  'text-red-600',
    ok:    'text-emerald-600',
  }[s] || 'text-gray-500');

  const breakdown = getCreditBreakdown(allTakenCourseIds);

  const toggleCollapse = (id) => setCollapsed(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div dir="rtl" style={{ fontFamily: "'Segoe UI', Tahoma, Arial, sans-serif", background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f4c81 0%, #1a6fb5 60%, #2d8ed4 100%)', padding: '32px 24px 24px', color: '#fff' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <p style={{ fontSize: 13, opacity: 0.75, marginBottom: 4, letterSpacing: 1 }}>جامعة الحسين بن طلال</p>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>خطتي الدراسية التفاعلية</h1>
          <p style={{ fontSize: 14, opacity: 0.8, marginTop: 4 }}>قسم العلوم الحياتية — بكالوريوس</p>

          {/* Progress */}
          <div style={{ marginTop: 24, background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 13, opacity: 0.85 }}>الإنجاز التراكمي</span>
              <span style={{ fontWeight: 700, fontSize: 18 }}>{totalCompletedCredits} <span style={{ fontSize: 13, fontWeight: 400, opacity: 0.8 }}>/ {TOTAL_REQUIRED} ساعة</span></span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 99, height: 8, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progressPct}%`, background: progressPct >= 100 ? '#34d399' : '#7dd3fc', borderRadius: 99, transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: '8px 18px' }}>
              {Object.entries(breakdown).map(([cat, hrs]) => (
                <span key={cat} style={{ fontSize: 12, opacity: 0.85 }}>
                  <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: getCategoryStyle(cat).dot, marginLeft: 5 }} />
                  {cat}: {hrs} ساعة
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px 60px' }}>

        {/* Legend */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {Object.entries(CATEGORY_COLORS).map(([cat, style]) => (
            <span key={cat} style={{ fontSize: 12, padding: '3px 10px', borderRadius: 99, background: style.badge.includes('slate') ? '#e2e8f0' : style.badge.includes('purple') ? '#ede9fe' : style.badge.includes('sky') ? '#e0f2fe' : style.badge.includes('emerald') ? '#d1fae5' : '#fef3c7', color: style.dot, border: `1px solid ${style.dot}33` }}>
              {cat}
            </span>
          ))}
        </div>

        {/* Semesters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {semesters.map((sem) => {
            const v = validateCredits(sem);
            const isOpen = !collapsed[sem.id];
            const isSummer = sem.type === 'summer';
            return (
              <div key={sem.id} style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                {/* Semester Header */}
                <div
                  onClick={() => toggleCollapse(sem.id)}
                  style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: isSummer ? '#fffbeb' : '#f8fafc', borderBottom: isOpen ? '1px solid #e2e8f0' : 'none' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: isSummer ? '#92400e' : '#1e40af' }}>{sem.name}</span>
                    {isSummer && <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 99, background: '#fde68a', color: '#92400e' }}>صيفي</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, className: statusColor(v.status), color: v.status === 'ok' ? '#059669' : v.status === 'over' ? '#dc2626' : v.status === 'low' ? '#d97706' : '#9ca3af' }}>
                      {v.message}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); removeSemester(sem.id); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: 18, lineHeight: 1, padding: '0 4px' }}
                      title="حذف الفصل"
                    >✕</button>
                    <span style={{ color: '#9ca3af', fontSize: 14 }}>{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div style={{ padding: '16px 20px' }}>
                    {/* Course list */}
                    {sem.selectedCourses.length === 0 ? (
                      <p style={{ color: '#9ca3af', fontSize: 13, textAlign: 'center', padding: '12px 0' }}>لا توجد مواد — اختر من القوائم أدناه</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                        {sem.selectedCourses.map((course) => {
                          const cs = getCategoryStyle(course.category);
                          return (
                            <div key={`${course.id}-${course.isRetake}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 8, background: course.isRetake ? '#fff7ed' : '#f9fafb', border: `1px solid ${course.isRetake ? '#fed7aa' : '#e5e7eb'}` }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                                <span style={{ width: 9, height: 9, borderRadius: '50%', background: cs.dot, flexShrink: 0, display: 'inline-block' }} />
                                <span style={{ fontSize: 14, fontWeight: 500 }}>{course.name}</span>
                                {course.isRetake && <span style={{ fontSize: 11, padding: '1px 7px', borderRadius: 99, background: '#fed7aa', color: '#92400e' }}>إعادة</span>}
                                <span style={{ fontSize: 11, padding: '1px 7px', borderRadius: 99, background: '#f3f4f6', color: '#6b7280' }}>{course.category}</span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ fontSize: 13, fontWeight: 700, color: '#374151', whiteSpace: 'nowrap' }}>{course.credits} ساعة</span>
                                <button onClick={() => removeCourseFromSemester(sem.id, course.id, course.isRetake)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#d1d5db', fontSize: 16, lineHeight: 1, transition: 'color 0.15s' }} onMouseOver={e => e.target.style.color='#ef4444'} onMouseOut={e => e.target.style.color='#d1d5db'}>✕</button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Add course selects */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <label style={{ fontSize: 11, color: '#6b7280', display: 'block', marginBottom: 4 }}>تنزيل مادة جديدة</label>
                        <select
                          style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #bfdbfe', borderRadius: 8, fontSize: 13, background: '#fff', color: '#1e3a5f', cursor: 'pointer', direction: 'rtl' }}
                          value=""
                          onChange={(e) => { if (e.target.value) addCourseToSemester(sem.id, e.target.value, false); }}
                        >
                          <option value="">+ اختر مادة...</option>
                          {Object.entries(
                            availableNewCourses.reduce((acc, c) => {
                              (acc[c.category] = acc[c.category] || []).push(c);
                              return acc;
                            }, {})
                          ).map(([cat, courses]) => (
                            <optgroup key={cat} label={cat}>
                              {courses.map(c => (
                                <option key={c.id} value={c.id}>{c.name} ({c.credits} ساعة)</option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: 11, color: '#6b7280', display: 'block', marginBottom: 4 }}>إعادة مادة سابقة</label>
                        <select
                          disabled={availableRetakeCourses.length === 0}
                          style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #fed7aa', borderRadius: 8, fontSize: 13, background: availableRetakeCourses.length === 0 ? '#f9fafb' : '#fff', color: '#92400e', cursor: availableRetakeCourses.length === 0 ? 'not-allowed' : 'pointer', direction: 'rtl', opacity: availableRetakeCourses.length === 0 ? 0.5 : 1 }}
                          value=""
                          onChange={(e) => { if (e.target.value) addCourseToSemester(sem.id, e.target.value, true); }}
                        >
                          <option value="">+ إعادة مادة...</option>
                          {availableRetakeCourses.map(c => (
                            <option key={c.id} value={c.id}>{c.name} ({c.credits} ساعة)</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Semester credit summary */}
                    <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end', gap: 8, fontSize: 12, color: '#6b7280' }}>
                      <span>إجمالي الفصل:</span>
                      <strong style={{ color: '#111827' }}>{v.total} ساعة</strong>
                      <span>|</span>
                      <span>الحد {sem.type === 'regular' ? '12–18' : '≤10'} ساعة</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Add semester buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
          <button
            onClick={() => addSemester('regular')}
            style={{ background: '#1a6fb5', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseOver={e => e.target.style.background='#0f4c81'}
            onMouseOut={e => e.target.style.background='#1a6fb5'}
          >
            + إضافة فصل عادي
          </button>
          <button
            onClick={() => addSemester('summer')}
            style={{ background: '#d97706', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseOver={e => e.target.style.background='#92400e'}
            onMouseOut={e => e.target.style.background='#d97706'}
          >
            + إضافة فصل صيفي
          </button>
        </div>

        {/* Stats footer */}
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { label: 'الساعات المنجزة', value: totalCompletedCredits, color: '#1a6fb5' },
            { label: 'الساعات المتبقية', value: Math.max(0, TOTAL_REQUIRED - totalCompletedCredits), color: '#dc2626' },
            { label: 'نسبة الإنجاز', value: `${Math.round(progressPct)}%`, color: '#059669' },
          ].map(stat => (
            <div key={stat.label} style={{ background: '#fff', borderRadius: 12, padding: '16px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
