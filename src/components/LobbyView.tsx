/* ==========================================================================
   Zincate Subject Hub (LobbyView)
   Dynamic group filter counts, zero exam schedule, keeps DOM hooks for effects.
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { SubjectCard } from './SubjectCard';
import { useApp } from '../app/AppContext';
import { isSubjectReady } from '../services/data-service';
import { engineRegistry } from '../core/engine-registry';

type GroupFilter = 'all' | 'general' | 'major';

export const LobbyView: React.FC = () => {
  const { subjects, navigateHash, stateVersion } = useApp();
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');

  const stats = useMemo(() => {
    void stateVersion;
    let readyCount = 0;
    let totalItems = 0;
    let doneItems = 0;
    let generalCount = 0;
    let majorCount = 0;
    subjects.forEach((s) => {
      if (isSubjectReady(s)) readyCount++;
      if (s.group === 'major') majorCount++;
      else generalCount++;
      const sum = engineRegistry.getEngineForSubject(s).getLobbySummary(s);
      totalItems += sum.totalItems;
      doneItems += sum.completedItems;
    });
    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
    return { readyCount, totalItems, doneItems, pct, generalCount, majorCount };
  }, [subjects, stateVersion]);

  const filteredSubjects = useMemo(() => {
    if (groupFilter === 'all') return subjects;
    return subjects.filter((s) => (s.group === 'major' ? 'major' : 'general') === groupFilter);
  }, [subjects, groupFilter]);

  return (
    <>
      <div className="lobby-masthead">
        <div className="lobby-masthead-top">
          <div className="lobby-masthead-copy">
            <div className="hero-meta-row">
              <div className="hero-eyebrow">Thư viện ôn tập đa môn học • Zincate Edition</div>
            </div>
            <h1>Một học kì toàn A!</h1>
            <p className="muted lobby-lead">Chọn học phần để luyện tập theo chuyên đề, làm đề thi thử chuẩn ma trận và xuất đề PDF A4.</p>
          </div>
        </div>
        <div className="lobby-kpi-strip" id="lobbyStats">
          <div className="kpi-pill">
            <span className="kpi-value">{stats.readyCount} / {subjects.length}</span>
            <span className="kpi-label">Học phần sẵn sàng</span>
          </div>
          <div className="kpi-pill">
            <span className="kpi-value">{stats.totalItems.toLocaleString('vi-VN')}</span>
            <span className="kpi-label">Câu hỏi &amp; bài học</span>
          </div>
          <div className="kpi-pill">
            <span className="kpi-value">{stats.doneItems.toLocaleString('vi-VN')}</span>
            <span className="kpi-label">Đã hoàn thành ({stats.pct}%)</span>
          </div>
        </div>
      </div>

      <div className="section-header lobby-section-header">
        <div>
          <h2>Danh mục Học phần</h2>
        </div>
        <div className="segmented" id="lobbyStatusFilter" role="group" aria-label="Lọc học phần theo nhóm môn">
          {([
            { id: 'all' as const, label: `Tất cả (${subjects.length})` },
            { id: 'general' as const, label: `Môn chung (${stats.generalCount})` },
            { id: 'major' as const, label: `Chuyên ngành (${stats.majorCount})` }
          ]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`seg-btn${groupFilter === tab.id ? ' active' : ''}`}
              data-lfilter={tab.id}
              aria-pressed={groupFilter === tab.id}
              onClick={() => setGroupFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="subjects-grid" id="subjectsGrid">
        {filteredSubjects.map((subj) => (
          <SubjectCard key={subj.id} subject={subj} onOpen={navigateHash} />
        ))}
      </div>
    </>
  );
};
