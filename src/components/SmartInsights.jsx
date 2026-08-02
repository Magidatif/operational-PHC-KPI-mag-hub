import React from 'react';
import { Lightbulb, TrendingUp, TrendingDown } from 'lucide-react';

const SmartInsights = ({ kpis }) => {
  const getInsights = () => {
    const insights = [];
    
    // Utilization
    const utilDiff = parseFloat(kpis.utilization.diff);
    if (utilDiff >= 5) insights.push({ text: `${utilDiff}% improvement in Service Utilization compared to previous year.`, icon: <TrendingUp size={18} color="#16A34A"/> });
    else if (utilDiff <= -5) insights.push({ text: `${Math.abs(utilDiff)}% decline in Service Utilization compared to previous year.`, icon: <TrendingDown size={18} color="#DC2626"/> });

    // Chronic
    const chronicDiff = parseFloat(kpis.chronic.diff);
    if (chronicDiff >= 3) insights.push({ text: `Strong progress! Chronic follow-up increased by ${chronicDiff}%.`, icon: <TrendingUp size={18} color="#16A34A"/> });
    else if (chronicDiff <= -3) insights.push({ text: `Alert: Chronic disease follow-up dropped by ${Math.abs(chronicDiff)}%. Need intervention.`, icon: <TrendingDown size={18} color="#DC2626"/> });

    // Visits
    const visitsDiff = parseFloat(kpis.visits.diff);
    if (visitsDiff > 10) insights.push({ text: `Surge in patient visits by ${visitsDiff}% YoY.`, icon: <TrendingUp size={18} color="#0F7A5C"/> });

    return insights.slice(0, 3); // top 3
  };

  const insights = getInsights();

  if (insights.length === 0) return null;

  return (
    <div style={{ background: '#F8FAFC', border: '1px solid #E5E7EB', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontWeight: '600', color: '#111827' }}>
        <Lightbulb size={20} color="#CA8A04" />
        <span>Smart Insights</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {insights.map((insight, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: '#111827' }}>
            <div style={{ padding: '0.5rem', background: '#FFFFFF', borderRadius: '50%', display: 'flex', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
              {insight.icon}
            </div>
            {insight.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartInsights;
