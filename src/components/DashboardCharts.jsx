import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, BarChart, Bar, ComposedChart, ScatterChart, Scatter, 
  XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, RadialBarChart, RadialBar, PolarAngleAxis, LabelList
} from 'recharts';

const COLORS = ['#0F7A5C', '#16A34A', '#CA8A04', '#DC2626', '#1D4ED8', '#0F7A5C'];

const DashboardCharts = ({ advancedData }) => {
  const fmt = (val) => typeof val === 'number' ? val.toLocaleString('en-US') : val;
  if (!advancedData) return null;
  const { 
    timelineData, serviceMixData, unitData, benchmarkData, 
    waterfallData, financialGaugeValue, funnelData, donutData, heatmapData 
  } = advancedData;

  const [targetSortOrder, setTargetSortOrder] = useState('Rev-High');
  const [qualitySortOrder, setQualitySortOrder] = useState('none');

  const sortedBenchmarkData = useMemo(() => {
    if (targetSortOrder === 'Rev-High') {
      return [...benchmarkData].sort((a, b) => b.actualRevenue - a.actualRevenue);
    } else if (targetSortOrder === 'Rev-Low') {
      return [...benchmarkData].sort((a, b) => a.actualRevenue - b.actualRevenue);
    } else if (targetSortOrder === 'A-Z') {
      return [...benchmarkData].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    }
    return benchmarkData;
  }, [benchmarkData, targetSortOrder]);

  const sortedQualityData = useMemo(() => {
    if (qualitySortOrder === 'A-Z') {
      return [...benchmarkData].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    } else if (qualitySortOrder === 'Z-A') {
      return [...benchmarkData].sort((a, b) => b.name.localeCompare(a.name, 'ar'));
    } else if (qualitySortOrder === 'High-Low') {
      return [...benchmarkData].sort((a, b) => b.qualityScore - a.qualityScore);
    } else if (qualitySortOrder === 'Low-High') {
      return [...benchmarkData].sort((a, b) => a.qualityScore - b.qualityScore);
    }
    return benchmarkData;
  }, [benchmarkData, qualitySortOrder]);

  const SectionHeader = ({ title }) => (
    <div style={{ gridColumn: '1 / -1', marginTop: '2rem', marginBottom: '1rem' }}>
      <h2 style={{ color: 'var(--text-color)', borderBottom: '2px solid var(--accent-color)', paddingBottom: '0.5rem', display: 'inline-block' }}>{title}</h2>
    </div>
  );

  return (
    <div style={{ marginTop: '2rem' }}>
      <div className="charts-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)' }}>
        
        {/* ================= SECTION 1: OPERATIONS & FLOW ================= */}
        <SectionHeader title="Operations & Flow" />
            {/* 1. Combo Chart (Visits + Utilization) */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header">Visits & Utilization Trend</div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <ComposedChart data={timelineData} margin={{ top: 25, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 16}} />
                  <YAxis yAxisId="left" tick={{fontSize: 16}} label={{ value: 'Visits', angle: -90, position: 'insideLeft' }} tickFormatter={fmt} />
                  <YAxis yAxisId="right" orientation="right" tick={{fontSize: 16}} domain={[0, 100]} label={{ value: 'Util %', angle: 90, position: 'insideRight' }} tickFormatter={fmt} />
                  <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}} formatter={fmt} />
                  <Legend />
                  <Bar yAxisId="left" dataKey="totalVisits" name="Total Visits" fill="#0F7A5C" radius={[4, 4, 0, 0]} ><LabelList dataKey="totalVisits" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Line yAxisId="right" type="monotone" dataKey="utilizationRate" name="Utilization %" stroke="#DC2626" strokeWidth={3} ><LabelList dataKey="utilizationRate" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                </ComposedChart>
              </ResponsiveContainer></div>
            </div>

            {/* 2. Multi-Line Chart (Services) */}
            <div className="chart-card">
              <div className="chart-header">Core Services Trend</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <LineChart data={timelineData} margin={{ top: 25, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 16}} />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend />
                  <Line type="monotone" dataKey="familyMed" name="Family Med" stroke="#1D4ED8" strokeWidth={2} ><LabelList dataKey="familyMed" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                  <Line type="monotone" dataKey="dental" name="Dental" stroke="#DC2626" strokeWidth={2} ><LabelList dataKey="dental" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                  <Line type="monotone" dataKey="er" name="ER" stroke="#DC2626" strokeWidth={2} ><LabelList dataKey="er" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                </LineChart>
              </ResponsiveContainer></div>
            </div>

            {/* 3. Area Chart (Volume) */}
            <div className="chart-card">
              <div className="chart-header">Total Patient Volume Area</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <AreaChart data={timelineData} margin={{ top: 25, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 16}} />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Area type="monotone" dataKey="totalVisits" stroke="#16A34A" fill="#D1FAE5" />
                </AreaChart>
              </ResponsiveContainer></div>
            </div>

            {/* 4. Pie Chart (Service Mix) */}
            <div className="chart-card">
              <div className="chart-header">Service Proportions Mix</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <PieChart>
                  <Pie data={serviceMixData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#0F7A5C" paddingAngle={5} dataKey="value" label={(entry) => fmt(entry.value)}>
                    {serviceMixData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={fmt} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer></div>
            </div>

            {/* 5. Funnel Chart (Patient Flow Hack) */}
            <div className="chart-card">
              <div className="chart-header">Patient Flow Pipeline</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <BarChart data={funnelData} layout="vertical" margin={{ top: 25, right: 30, left: 50, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide tickFormatter={fmt} />
                  <YAxis type="category" dataKey="name" tick={{fontSize: 14}} width={100} tickFormatter={fmt} />
                  <Tooltip cursor={{fill: '#F8FAFC'}} formatter={fmt} />
                  <Bar dataKey="value" fill="#1D4ED8" radius={[0, 4, 4, 0]} ><LabelList dataKey="value" position="right" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>

            {/* 6. Trend Line (YoY Utilization) */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header">YoY Utilization Trend</div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <LineChart data={timelineData} margin={{ top: 25, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 14}} />
                  <YAxis tick={{fontSize: 16}} domain={[0, 100]} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend />
                  <Line type="monotone" dataKey="utilizationRate" name="Current Year Util %" stroke="#0F7A5C" strokeWidth={3} ><LabelList dataKey="utilizationRate" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                  <Line type="monotone" dataKey="prevUtilizationRate" name="Prev Year Util %" stroke="#E5E7EB" strokeDasharray="5 5" strokeWidth={2} ><LabelList dataKey="prevUtilizationRate" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                </LineChart>
              </ResponsiveContainer></div>
            </div>
        {/* ================= SECTION 2: CLINICAL QUALITY ================= */}
        <SectionHeader title="Clinical Quality" />
            {/* 6. Stacked Column (Specialized Clinics) */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header">Specialized Clinics Distribution</div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <BarChart data={benchmarkData} margin={{ top: 30, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 14}} />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend />
                  <Bar dataKey="internalMed" stackId="a" name="Internal Med" fill="#0F7A5C" ><LabelList dataKey="internalMed" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="pediatrics" stackId="a" name="Pediatrics" fill="#CA8A04" ><LabelList dataKey="pediatrics" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="obgyn" stackId="a" name="OBGYN" fill="#DC2626" ><LabelList dataKey="obgyn" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="ophthalmology" stackId="a" name="Ophthalmology" fill="#1D4ED8" ><LabelList dataKey="ophthalmology" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="dermatology" stackId="a" name="Dermatology" fill="#16A34A" ><LabelList dataKey="dermatology" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>

            {/* 7. Line Chart YoY (Immunization) */}
            <div className="chart-card">
              <div className="chart-header">Immunization Coverage % (YoY)</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <LineChart data={timelineData} margin={{ top: 25, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 16}} />
                  <YAxis domain={[0, 100]} tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend />
                  <Line type="monotone" dataKey="immunizationCoverage" name="Current Year %" stroke="#16A34A" strokeWidth={3} ><LabelList dataKey="immunizationCoverage" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                  <Line type="monotone" dataKey="prevImmunizationCoverage" name="Prev Year %" stroke="#E5E7EB" strokeDasharray="5 5" strokeWidth={2} ><LabelList dataKey="prevImmunizationCoverage" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                </LineChart>
              </ResponsiveContainer></div>
            </div>

            {/* 8. Clustered Bar (Chronic Controlled vs Uncontrolled) */}
            <div className="chart-card">
              <div className="chart-header">Chronic Patients (Controlled vs Uncontrolled)</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <BarChart data={benchmarkData} margin={{ top: 25, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 14}} />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend />
                  <Bar dataKey="controlled" name="Controlled" fill="#16A34A" radius={[4, 4, 0, 0]} ><LabelList dataKey="controlled" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="uncontrolled" name="Uncontrolled" fill="#DC2626" radius={[4, 4, 0, 0]} ><LabelList dataKey="uncontrolled" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>

            {/* 9. Stacked Bar (Family Planning) */}
            <div className="chart-card">
              <div className="chart-header">Family Planning Methods Mix</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <BarChart data={benchmarkData} layout="vertical" margin={{ top: 25, right: 30, left: 50, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide tickFormatter={fmt} />
                  <YAxis type="category" dataKey="name" tick={{fontSize: 14}} width={90} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend />
                  <Bar dataKey="pills" stackId="a" name="Pills" fill="#CA8A04" ><LabelList dataKey="pills" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="iud" stackId="a" name="IUDs" fill="#1D4ED8" ><LabelList dataKey="iud" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="inj" stackId="a" name="Injectables" fill="#0F7A5C" ><LabelList dataKey="inj" position="center" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>

            {/* 10. Scatter Plot (Quality vs Util) */}
            <div className="chart-card">
              <div className="chart-header">Quadrant: Quality vs Utilization</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <ScatterChart margin={{ top: 30, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="utilizationRate" name="Utilization %" tick={{fontSize: 16}} tickFormatter={fmt} />
                  <YAxis type="number" dataKey="qualityScore" name="Quality Score" tick={{fontSize: 16}} tickFormatter={fmt} />
                  <ZAxis type="number" dataKey="visits" range={[60, 400]} name="Visits Volume" />
                  <Tooltip cursor={{strokeDasharray: '3 3'}} formatter={fmt} />
                  <Scatter name="Units" data={unitData} fill="#0F7A5C" fillOpacity={0.6} />
                </ScatterChart>
              </ResponsiveContainer></div>
            </div>


        {/* ================= SECTION 3: FINANCE & REFERRALS ================= */}
        <SectionHeader title="Finance & Referrals" />
            {/* 11. Waterfall Chart Hack */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header">Revenue vs Expense Waterfall</div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <BarChart data={waterfallData} margin={{ top: 30, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 16}} />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                    {waterfallData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>

            {/* 12. Gauge Chart (Financial Target) */}
            <div className="chart-card">
              <div className="chart-header">Financial Target Achievement</div>
              <div style={{ height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <ResponsiveContainer width="100%" height="80%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" barSize={20} data={[{name: 'Achievement', value: financialGaugeValue, fill: '#16A34A'}]} startAngle={180} endAngle={0}>
                    <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                    <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={10} />
                    <Tooltip formatter={fmt} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <h2 style={{marginTop: '-2rem', color: '#111827'}}>{financialGaugeValue.toFixed(1)}%</h2>
              </div>
            </div>

            {/* 13. Donut (Referrals) */}
            <div className="chart-card">
              <div className="chart-header">Referral Destinations Mix</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <PieChart>
                  <Pie data={donutData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} fill="#0F7A5C" paddingAngle={5} dataKey="value" label={(entry) => fmt(entry.value)}>
                    {donutData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={fmt} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer></div>
            </div>
            
            {/* 14. Bar Chart (Target vs Actual) */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>Unit Target Achievements</span>
                <select 
                  value={targetSortOrder} 
                  onChange={(e) => setTargetSortOrder(e.target.value)}
                  style={{ padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: '1px solid #E5E7EB', fontSize: '0.875rem', outline: 'none' }}
                >
                  <option value="Rev-High">Actual Revenue (High to Low)</option>
                  <option value="Rev-Low">Actual Revenue (Low to High)</option>
                  <option value="A-Z">Alphabetical (A-Z)</option>
                  <option value="none">Default Sort (By Visits)</option>
                </select>
              </div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <BarChart data={sortedBenchmarkData} margin={{ top: 30, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 14}} height={60} interval={0} angle={-30} textAnchor="end" />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip cursor={{fill: '#F8FAFC'}} formatter={fmt} />
                  <Legend verticalAlign="top" />
                  <Bar dataKey="targetRevenue" name="Target Revenue" fill="#0F7A5C" radius={[4, 4, 0, 0]} ><LabelList dataKey="targetRevenue" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Bar dataKey="actualRevenue" name="Actual Revenue" fill="#16A34A" radius={[4, 4, 0, 0]} ><LabelList dataKey="actualRevenue" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>
        {/* ================= SECTION 4: BENCHMARKS ================= */}
        <SectionHeader title="Facility Benchmarks" />
            {/* 15. Column Chart Benchmark vs Avg */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>Quality Score Benchmark vs Average</span>
                <select 
                  value={qualitySortOrder} 
                  onChange={(e) => setQualitySortOrder(e.target.value)}
                  style={{ padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: '1px solid #E5E7EB', fontSize: '0.875rem', outline: 'none' }}
                >
                  <option value="none">Default Sort (By Visits)</option>
                  <option value="High-Low">Quality (High to Low)</option>
                  <option value="Low-High">Quality (Low to High)</option>
                  <option value="A-Z">Alphabetical (A-Z)</option>
                  <option value="Z-A">Alphabetical (Z-A)</option>
                </select>
              </div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <ComposedChart data={sortedQualityData} margin={{ top: 30, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 14}} height={60} interval={0} angle={-30} textAnchor="end" />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Legend verticalAlign="top" />
                  <Bar dataKey="qualityScore" name="Quality Score" fill="#1D4ED8" radius={[4, 4, 0, 0]} ><LabelList dataKey="qualityScore" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Line type="step" dataKey="avgQuality" name="Average Quality" stroke="#DC2626" strokeWidth={2} ><LabelList dataKey="avgQuality" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Line>
                </ComposedChart>
              </ResponsiveContainer></div>
            </div>

            {/* 16. Box Plot (Distribution via Min-Max Range Hack) */}
            <div className="chart-card">
              <div className="chart-header">Utilization Range (Min-Max Spread)</div>
              <div style={{ height: 380 }}><ResponsiveContainer>
                <ComposedChart data={benchmarkData} margin={{ top: 30, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 14}} />
                  <YAxis tick={{fontSize: 16}} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  {/* Creating a simplistic range scatter/line combo to emulate distribution spread visually */}
                  <Bar dataKey="utilizationRate" fill="#6B7280" barSize={2} ><LabelList dataKey="utilizationRate" position="top" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                  <Scatter dataKey="utilizationRate" fill="#111827" />
                </ComposedChart>
              </ResponsiveContainer></div>
            </div>

            {/* 17. HTML Matrix Heatmap */}
            <div className="chart-card">
              <div className="chart-header">Performance Heatmap Matrix</div>
              <div style={{ height: 380, overflow: 'auto', padding: '0.5rem' }}>
                <table style={{width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem'}}>
                  <thead>
                    <tr>
                      <th style={{padding: '0.5rem', textAlign: 'left', borderBottom: '2px solid #E5E7EB'}}>Unit</th>
                      <th style={{padding: '0.5rem', textAlign: 'center', borderBottom: '2px solid #E5E7EB'}}>Util %</th>
                      <th style={{padding: '0.5rem', textAlign: 'center', borderBottom: '2px solid #E5E7EB'}}>Quality</th>
                      <th style={{padding: '0.5rem', textAlign: 'center', borderBottom: '2px solid #E5E7EB'}}>Chronic Ctrl</th>
                    </tr>
                  </thead>
                  <tbody>
                    {heatmapData.map((row, i) => {
                      const colorScale = (val) => `rgba(16, 185, 129, ${Math.min(val/100, 1)})`;
                      return (
                        <tr key={i}>
                          <td style={{padding: '0.5rem', borderBottom: '1px solid #F8FAFC'}}>{row.name}</td>
                          <td style={{padding: '0.5rem', textAlign: 'center', background: colorScale(row.util)}}>{row.util.toFixed(0)}</td>
                          <td style={{padding: '0.5rem', textAlign: 'center', background: colorScale(row.qual)}}>{row.qual.toFixed(0)}</td>
                          <td style={{padding: '0.5rem', textAlign: 'center', background: colorScale(row.ctrl)}}>{row.ctrl.toFixed(0)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 18. Bar Chart (Top Units) */}
            <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
              <div className="chart-header">Top Units by Quality</div>
              <div style={{ height: 450 }}><ResponsiveContainer>
                <BarChart data={benchmarkData} layout="vertical" margin={{ top: 25, right: 30, left: 80, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} hide tickFormatter={fmt} />
                  <YAxis type="category" dataKey="name" tick={{fontSize: 14}} width={90} tickFormatter={fmt} />
                  <Tooltip formatter={fmt} />
                  <Bar dataKey="qualityScore" name="Quality Score" fill="#16A34A" radius={[0, 4, 4, 0]} ><LabelList dataKey="qualityScore" position="right" formatter={fmt} fontSize={11} fill="#6B7280" fontWeight="bold" /></Bar>
                </BarChart>
              </ResponsiveContainer></div>
            </div>
            
      </div>
    </div>
  );
};

export default DashboardCharts;
