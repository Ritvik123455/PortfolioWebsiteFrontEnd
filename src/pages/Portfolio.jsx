
import React, { useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from 'chart.js';
import { parseNavExcel } from '../utils/parseNavExcel';
Chart.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

function getDrawdown(navs) {
  let peak = navs[0];
  return navs.map(n => {
    peak = Math.max(peak, n);
    return ((n - peak) / peak) * 100;
  });
}

function getMonthlyReturns(navData) {
  const months = {};
  navData.forEach(({ date, nav }) => {
    // Accept both dd-mm-yyyy and dd/mm/yyyy
    const [day, month, year] = date.includes('-') ? date.split('-') : date.split('/');
    const key = `${month}-${year}`;
    if (!months[key]) months[key] = [];
    months[key].push(nav);
  });
  return Object.entries(months).map(([key, navs]) => {
    const start = navs[0];
    const end = navs[navs.length - 1];
    return {
      month: key,
      return: ((end - start) / start) * 100
    };
  });
}


export default function Portfolio() {
  const [navData, setNavData] = useState([]);
  const [error, setError] = useState('');

  // Prepare chart data
  const dates = navData.map(d => d.date).reverse();
  const navs = navData.map(d => d.nav).reverse();
  const drawdown = navs.length ? getDrawdown(navs) : [];
  const monthlyReturns = navData.length ? getMonthlyReturns(navData) : [];

  const handleFileChange = (e) => {
    setError('');
    const file = e.target.files[0];
    if (!file) return;
    if (!file.name.endsWith('.xlsx')) {
      setError('Please upload an .xlsx file');
      return;
    }
    parseNavExcel(file, (data) => {
      if (!data.length) {
        setError('No NAV data found in file.');
      }
      setNavData(data);
    });
  };

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', background: '#f8f9fa' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', padding: '2rem' }}>
        <h2 style={{ fontWeight: 600, fontSize: '1.5rem', marginBottom: '1.5rem' }}>Portfolio Statistics</h2>
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontWeight: 500, fontSize: '1.1rem' }}>Upload NAV Excel File</h3>
          <input type="file" accept=".xlsx" onChange={handleFileChange} />
          {error && <div style={{ color: 'red', marginTop: '1rem' }}>{error}</div>}
        </div>
        {navData.length > 0 && (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontWeight: 500, fontSize: '1.1rem' }}>Trading Returns (Month-on-Month)</h3>
              <div style={{ maxHeight: '260px', overflowY: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.03)' }}>
                <table style={{ borderCollapse: 'collapse', width: '100%', background: '#fff', fontSize: '1rem' }}>
                  <thead>
                    <tr style={{ background: '#f5f5f5' }}>
                      <th style={{ padding: '0.5rem', border: '1px solid #eee', color: '#111', fontWeight: 600 }}>Month-Year</th>
                      <th style={{ padding: '0.5rem', border: '1px solid #eee', color: '#111', fontWeight: 600 }}>Return (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyReturns.map((r, idx) => (
                      <tr key={idx}>
                        <td style={{ padding: '0.5rem', border: '1px solid #eee' }}>{r.month}</td>
                        <td style={{ padding: '0.5rem', border: '1px solid #eee' }}>{r.return.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div style={{ width: '100%', height: '350px', background: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', boxSizing: 'border-box' }}>
              <h3 style={{ fontWeight: 500, fontSize: '1.1rem' }}>Equity Curve</h3>
              <Line
                data={{
                  labels: dates,
                  datasets: [
                    {
                      label: 'NAV',
                      data: navs,
                      borderColor: '#2e7d32',
                      backgroundColor: 'rgba(46,125,50,0.08)',
                      fill: true,
                      tension: 0.2,
                      pointRadius: 0,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: {
                      display: true,
                      title: { display: false },
                      grid: { color: '#eee' },
                      ticks: { color: '#222', autoSkip: true, maxTicksLimit: 12 },
                    },
                    y: {
                      beginAtZero: false,
                      title: { display: false },
                      grid: { color: '#eee' },
                      ticks: { color: '#222' },
                    },
                  },
                  maintainAspectRatio: false,
                }}
                height={320}
              />
            </div>
            <div style={{ width: '100%', height: '180px', background: '#fff', padding: '1rem', borderRadius: '8px', boxSizing: 'border-box' }}>
              <h3 style={{ fontWeight: 500, fontSize: '1.1rem' }}>Drawdown Chart</h3>
              <Bar
                data={{
                  labels: dates,
                  datasets: [
                    {
                      label: 'Drawdown (%)',
                      data: drawdown,
                      backgroundColor: 'rgba(244,67,54,0.18)',
                      borderColor: '#f44336',
                      borderWidth: 1,
                      barPercentage: 1.0,
                      categoryPercentage: 1.0,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: {
                      display: true,
                      title: { display: false },
                      grid: { color: '#eee' },
                      ticks: { color: '#222', autoSkip: true, maxTicksLimit: 12 },
                    },
                    y: {
                      beginAtZero: true,
                      title: { display: false },
                      grid: { color: '#eee' },
                      ticks: { color: '#222' },
                    },
                  },
                  maintainAspectRatio: false,
                }}
                height={140}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
