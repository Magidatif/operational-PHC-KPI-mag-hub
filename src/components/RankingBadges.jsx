import React from 'react';
import { Trophy, ArrowUpCircle } from 'lucide-react';

const RankingBadges = ({ benchmarkData }) => {
  if (!benchmarkData || benchmarkData.length === 0) return null;

  // Assuming benchmarkData is sorted by utilization from getChartData
  const topPerformer = benchmarkData[0];
  
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem', background: 'linear-gradient(to right, #F8FAFC, #CA8A04)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid #fcd34d' }}>
        <Trophy size={32} color="#CA8A04" />
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#CA8A04', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Top Performer</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#CA8A04' }}>{topPerformer.name}</div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem', background: 'linear-gradient(to right, #F8FAFC, #1D4ED8)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid #a5b4fc' }}>
        <ArrowUpCircle size={32} color="#1D4ED8" />
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Most Visits</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#111827' }}>
            {[...benchmarkData].sort((a,b) => b.visits - a.visits)[0]?.name || 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankingBadges;
