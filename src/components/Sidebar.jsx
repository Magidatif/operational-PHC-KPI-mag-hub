import React from 'react';
import { Upload, X } from 'lucide-react';
import logo from '../assets/logo.png';
const Sidebar = ({ 
  onFileUpload, 
  units, 
  years, 
  months, 
  selectedUnits, 
  setSelectedUnits, 
  selectedYear, 
  setSelectedYear, 
  selectedMonths, 
  setSelectedMonths 
}) => {

  const toggleMultiSelect = (item, selectedList, setter) => {
    if (selectedList.includes(item)) {
      setter(selectedList.filter(i => i !== item));
    } else {
      setter([...selectedList, item]);
    }
  };

  return (
    <div className="sidebar">
      <div className="header" style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <img src={logo} alt="Brand Logo" style={{ width: '280px', maxWidth: '100%', height: 'auto', margin: '0 auto 1rem auto', display: 'block' }} />
        <h1>PHC Performance</h1>
        <p>Dashboard</p>
      </div>

      <div className="filter-group">
        <label>Upload Excel File</label>
        <label className="file-upload">
          <Upload size={24} color="var(--accent-color)" />
          <div style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Click or drag file</div>
          <input 
            type="file" 
            className="file-input" 
            accept=".xlsx, .xls"
            multiple 
            onChange={onFileUpload} 
          />
        </label>
      </div>

      <div className="filter-group">
        <label>Select Year</label>
        <select 
          className="form-control"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="">-- All Years --</option>
          {years.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Select Month(s)</label>
        <div className="multi-select-container">
          {months.length === 0 && <span style={{fontSize: '0.75rem', color: '#6B7280'}}>No data</span>}
          {months.map(m => (
            <label key={m} className="multi-select-option">
              <input 
                type="checkbox" 
                checked={selectedMonths.includes(m)}
                onChange={() => toggleMultiSelect(m, selectedMonths, setSelectedMonths)}
              />
              {m.replace(/^\d+\s*-\s*/, '')}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Select Unit(s)</label>
        <select 
          className="form-control"
          value={selectedUnits.length === 1 ? selectedUnits[0] : ""}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "") setSelectedUnits([]);
            else setSelectedUnits([val]);
          }}
        >
          <option value="">-- All Units --</option>
          {units.map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Sidebar;
