import React, { useState, useEffect, useMemo, useRef } from 'react';
import Sidebar from './components/Sidebar';
import KPICards from './components/KPICards';
import DashboardCharts from './components/DashboardCharts';
import { parseExcelData, getUniqueValues, getAggregatedKPIs, getAdvancedChartData } from './utils/dataParser';
import { FileUp, Download } from 'lucide-react';
import logo from './assets/logo.png';

function App() {
  const [rawData, setRawData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [warnings, setWarnings] = useState([]);
  const dashboardRef = useRef(null);

  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonths, setSelectedMonths] = useState([]);

  const units = useMemo(() => getUniqueValues(rawData, 'unitName'), [rawData]);
  const years = useMemo(() => getUniqueValues(rawData, 'year').sort((a,b) => b.localeCompare(a)), [rawData]);
  const months = useMemo(() => [
    '01 - January', '02 - February', '03 - March', '04 - April', 
    '05 - May', '06 - June', '07 - July', '08 - August', 
    '09 - September', '10 - October', '11 - November', '12 - December'
  ], []);

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files || files.length === 0) return;

    setIsLoading(true);
    setError(null);
    setWarnings([]);
    try {
      // Use allSettled so one invalid file doesn't block the rest
      const parsedResults = await Promise.allSettled(files.map(file => parseExcelData(file)));
      
      const successfulData = parsedResults
        .filter(result => result.status === 'fulfilled')
        .map(result => result.value);
        
      const failedData = parsedResults
        .filter(result => result.status === 'rejected')
        .map(result => result.reason?.message || "Unknown error processing a file");

      if (failedData.length > 0) {
        setWarnings(failedData);
      }

      if (successfulData.length === 0) {
        throw new Error("No valid data found in any of the uploaded files.");
      }

      const combinedData = successfulData.flat();
      setRawData(combinedData);
      
      setSelectedUnits([]);
      setSelectedYear(getUniqueValues(combinedData, 'year').sort((a,b) => b.localeCompare(a))[0] || ''); 
      setSelectedMonths([]);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to parse Excel files. Please ensure they follow the correct format.');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredData = useMemo(() => {
    return rawData.filter(row => {
      const matchYear = row.year === selectedYear;
      const matchMonth = selectedMonths.length === 0 || selectedMonths.includes(row.month);
      const matchUnit = selectedUnits.length === 0 || selectedUnits.includes(row.unitName);
      return matchYear && matchMonth && matchUnit;
    });
  }, [rawData, selectedYear, selectedMonths, selectedUnits]);

  const prevFilteredData = useMemo(() => {
    if (!selectedYear) return [];

    if (selectedMonths.length > 0) {
      // MoM Comparison: Shift each selected month back by 1
      return rawData.filter(row => {
        return selectedMonths.some(selectedMonthStr => {
          const mIndex = months.indexOf(selectedMonthStr);
          if (mIndex === -1) return false;
          
          let targetMonthStr = mIndex === 0 ? months[11] : months[mIndex - 1];
          let targetYearStr = mIndex === 0 ? (parseInt(selectedYear) - 1).toString() : selectedYear;

          const matchYear = row.year === targetYearStr;
          const matchMonth = row.month === targetMonthStr;
          const matchUnit = selectedUnits.length === 0 || selectedUnits.includes(row.unitName);

          return matchYear && matchMonth && matchUnit;
        });
      });
    } else {
      // YoY Comparison
      const prevYear = (parseInt(selectedYear) - 1).toString();
      return rawData.filter(row => {
        const matchYear = row.year === prevYear;
        const matchUnit = selectedUnits.length === 0 || selectedUnits.includes(row.unitName);
        return matchYear && matchUnit;
      });
    }
  }, [rawData, selectedYear, selectedMonths, selectedUnits, months]);

  const comparisonLabel = selectedMonths.length > 0 ? 'MoM' : 'YoY';

  const kpis = useMemo(() => getAggregatedKPIs(filteredData, prevFilteredData), [filteredData, prevFilteredData]);
  const advancedData = useMemo(() => getAdvancedChartData(filteredData, prevFilteredData), [filteredData, prevFilteredData]);

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="dashboard-layout">
      <Sidebar 
        onFileUpload={handleFileUpload}
        units={units}
        years={years}
        months={months}
        selectedUnits={selectedUnits}
        setSelectedUnits={setSelectedUnits}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedMonths={selectedMonths}
        setSelectedMonths={setSelectedMonths}
      />
      
      <main className="main-content">
        <header className="header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <h1 style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={logo} alt="Brand Logo" style={{ height: '45px', width: 'auto' }} />
              Overview
            </h1>
            <p>Track your primary healthcare facility performance</p>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            {isLoading && <span style={{color: 'var(--accent-color)', fontWeight: 600}}>Loading data...</span>}
            {rawData.length > 0 && (
              <button 
                className="export-btn"
                onClick={handleExportPDF} 
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem', 
                  padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', 
                  color: 'white', border: 'none', borderRadius: '0.5rem', 
                  fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <Download size={20} />
                Extract PDF Report
              </button>
            )}
          </div>
        </header>

        {error && <div style={{padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: '0.5rem', marginBottom: '1rem'}}>{error}</div>}
        
        {warnings.length > 0 && (
          <div style={{padding: '1rem', background: '#F8FAFC', color: '#CA8A04', borderRadius: '0.5rem', marginBottom: '1.5rem'}}>
            <strong style={{ display: 'block', marginBottom: '0.5rem' }}>⚠️ Warning: Some files failed to process</strong>
            <ul style={{ marginLeft: '1.5rem', fontSize: '0.875rem' }}>
              {warnings.map((w, idx) => <li key={idx}>{w}</li>)}
            </ul>
          </div>
        )}

        {rawData.length === 0 && !isLoading && !error ? (
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '50vh', color: 'var(--text-muted)'}}>
            <FileUp size={64} style={{marginBottom: '1rem', opacity: 0.5}} />
            <h2>No Data Uploaded</h2>
            <p>Please upload an Excel file from the sidebar to view the dashboard.</p>
          </div>
        ) : (
          <div ref={dashboardRef} style={{ padding: '10px' }}>
            <KPICards kpis={kpis} comparisonLabel={comparisonLabel} />
            <DashboardCharts advancedData={advancedData} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
