import React from 'react';
import { 
  Users, AlertTriangle, TrendingUp, TrendingDown, Minus, 
  Stethoscope, Activity, ShieldAlert, Microscope, UserCheck, 
  Pill, HeartPulse, Percent, Syringe, DollarSign, Target, Repeat
} from 'lucide-react';

const KPICards = ({ kpis, comparisonLabel = 'YoY' }) => {
  const renderTrend = (diff, reverseColor = false) => {
    if (diff === null) return <span className="kpi-comparison neutral" style={{ color: '#6B7280', fontSize: '1.1rem' }}><Minus size={18}/> No comparison data</span>;
    
    const num = parseFloat(diff);
    if (isNaN(num) || num === 0) return <span className="kpi-comparison neutral" style={{ color: '#6B7280', fontSize: '1.1rem' }}><Minus size={18}/> 0% ({comparisonLabel})</span>;
    
    let isPositive = num > 0;
    if (reverseColor) isPositive = !isPositive; 

    return (
      <span className={`kpi-comparison ${isPositive ? 'positive' : 'negative'}`} style={{ fontSize: '1.1rem' }}>
        {num > 0 ? <TrendingUp size={20}/> : <TrendingDown size={20}/>}
        {Math.abs(num)}% ({comparisonLabel})
      </span>
    );
  };

  const Card = ({ title, icon, data, isPercent = false, isCurrency = false, reverseColor = false }) => {
    if (!data) return null;
    return (
      <div className="kpi-card" style={{ padding: '1.5rem' }}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem'}}>
          <div className="kpi-title" style={{ fontSize: '1.35rem', lineHeight: '1.2' }}>{title}</div>
          {React.cloneElement(icon, { size: 24 })}
        </div>
        <div className="kpi-value" style={{ fontSize: '2.5rem' }}>
          {isCurrency ? 'EGP ' : ''}{isPercent ? `${data.value.toLocaleString()}%` : data.value.toLocaleString()}
        </div>
        <div style={{ marginTop: '0.5rem', fontSize: '1rem' }}>
          {renderTrend(data.diff, reverseColor)}
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '2rem' }}>
      
      {/* Group 1: Operational Overview */}
      <section>
        <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-main)', fontSize: '1.65rem', fontWeight: 700, borderBottom: '2px solid #E5E7EB', paddingBottom: '0.75rem' }}>
          Operational Overview
        </h3>
        <div className="kpi-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          <Card title="Total Visits" icon={<Users size={18} color="#0F7A5C" />} data={kpis.totalVisits} />
          <Card title="Visits w/o ER" icon={<UserCheck size={18} color="#0F7A5C" />} data={kpis.visitsWithoutER} />
          <Card title="No Show (Avg)" icon={<AlertTriangle size={18} color="#CA8A04" />} data={kpis.noShowAvg} isPercent reverseColor />
          <Card title="Utilization Rate" icon={<Percent size={18} color="#16A34A" />} data={kpis.utilizationRate} isPercent />
        </div>
      </section>

      {/* Group 2: Clinical Services */}
      <section>
        <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-main)', fontSize: '1.65rem', fontWeight: 700, borderBottom: '2px solid #E5E7EB', paddingBottom: '0.75rem' }}>
          Clinical Services
        </h3>
        <div className="kpi-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          <Card title="Family Medicine" icon={<Stethoscope size={18} color="#1D4ED8" />} data={kpis.familyMedVisits} />
          <Card title="Dental Visits" icon={<Activity size={18} color="#DC2626" />} data={kpis.dentalVisits} />
          <Card title="ER Visits" icon={<ShieldAlert size={18} color="#DC2626" />} data={kpis.erVisits} reverseColor />
          <Card title="Specialized Clinics" icon={<Microscope size={18} color="#1D4ED8" />} data={kpis.specializedTotal} />
          <Card title="Pharmacy Dispenses" icon={<Pill size={18} color="#16A34A" />} data={kpis.pharmacyVisits} />
          <Card title="Chronic Follow-up" icon={<HeartPulse size={18} color="#DC2626" />} data={kpis.chronicVisits} />
          <Card title="Immunization Cov." icon={<Syringe size={18} color="#1D4ED8" />} data={kpis.immunizationCoverage} isPercent />
        </div>
      </section>

      {/* Group 3: Financial & Quality */}
      <section>
        <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-main)', fontSize: '1.65rem', fontWeight: 700, borderBottom: '2px solid #E5E7EB', paddingBottom: '0.75rem' }}>
          Financial & Quality Indicators
        </h3>
        <div className="kpi-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          <Card title="Referral Rate" icon={<Repeat size={18} color="#1D4ED8" />} data={kpis.referralRate} isPercent />
          <Card title="Feedback Rate" icon={<Activity size={18} color="#0F7A5C" />} data={kpis.feedbackRate} isPercent />
          <Card title="Financial Target Achieved" icon={<Target size={18} color="#CA8A04" />} data={kpis.financialAchievement} isPercent />
          <Card title="Revenue / Patient" icon={<DollarSign size={18} color="#16A34A" />} data={kpis.revenuePerPatient} isCurrency />
          <Card title="Cost / Patient" icon={<TrendingDown size={18} color="#DC2626" />} data={kpis.costPerPatient} isCurrency reverseColor />
        </div>
      </section>

    </div>
  );
};

export default KPICards;
