import React from 'react';
import { BarChart3, TrendingUp, Users, Activity, Target, ShieldCheck, Heart } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import './ManagerAnalytics.css';

// Mock Data
const kpis = {
  productivity: 92,
  leaveTrends: '4.2%', // Absenteeism rate
  training: 88, // % completion
  health: 'Excellent'
};

const productivityData = [
  { month: 'Jan', prod: 85, leave: 15 },
  { month: 'Feb', prod: 88, leave: 12 },
  { month: 'Mar', prod: 82, leave: 25 }, // High leave, drop in prod
  { month: 'Apr', prod: 90, leave: 10 },
  { month: 'May', prod: 94, leave: 8 },
  { month: 'Jun', prod: 92, leave: 12 }
];

const skillsData = [
  { skill: 'React / Frontend', count: 18, color: 'var(--color-primary)' },
  { skill: 'Node.js / Backend', count: 14, color: '#3B82F6' },
  { skill: 'UI/UX Design', count: 6, color: 'var(--text-tertiary)' },
  { skill: 'Data Science', count: 4, color: '#60A5FA' },
  { skill: 'DevOps', count: 3, color: '#93C5FD' }
];

const departmentBreakdown = [
  { team: 'Engineering Alpha', headcount: 12, output: 'High', attritionRisk: 'Low' },
  { team: 'Engineering Beta', headcount: 10, output: 'Medium', attritionRisk: 'Medium' },
  { team: 'Product Design', headcount: 6, output: 'High', attritionRisk: 'Low' },
  { team: 'QA & Testing', headcount: 4, output: 'High', attritionRisk: 'High' }
];

export const ManagerAnalytics = () => {
  return (
    <div className="manager-analytics-page fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-3xl font-bold m-0 text-primary-color flex items-center gap-sm">
          <BarChart3 size={28} /> Department Analytics
        </h1>
        <p className="text-secondary mt-sm m-0">Bird's-eye view of department performance, health, and skills.</p>
      </div>

      {/* KPI Row */}
      <div className="analytics-kpi-grid mb-xl">
        <div className="kpi-card">
          <div className="kpi-icon bg-primary-light text-primary"><TrendingUp size={24} /></div>
          <div>
            <p className="kpi-label">Productivity Score</p>
            <h2 className="kpi-value">{kpis.productivity}<span className="text-sm font-normal">/100</span></h2>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon bg-main text-secondary"><Users size={24} /></div>
          <div>
            <p className="kpi-label">Leave / Absenteeism</p>
            <h2 className="kpi-value">{kpis.leaveTrends}</h2>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon bg-main text-secondary"><Target size={24} /></div>
          <div>
            <p className="kpi-label">Training Completion</p>
            <h2 className="kpi-value">{kpis.training}%</h2>
          </div>
        </div>
        <div className="kpi-card border-primary">
          <div className="kpi-icon bg-primary text-white"><Heart size={24} /></div>
          <div>
            <p className="kpi-label font-bold text-primary-color">Company Health</p>
            <h2 className="kpi-value text-primary-color">{kpis.health}</h2>
          </div>
        </div>
      </div>

      <div className="analytics-charts-grid mb-xl">
        {/* Productivity vs Leave Trends */}
        <Card className="span-2">
          <CardHeader 
            title={<span className="flex items-center gap-sm"><Activity size={18} /> Productivity vs. Leave Trends (6 Months)</span>}
          />
          <CardBody>
            <div className="chart-legend mb-md flex gap-md justify-end">
              <span className="flex items-center gap-xs text-xs font-bold text-secondary">
                <div className="w-3 h-3 bg-primary rounded-sm"></div> Productivity Score
              </span>
              <span className="flex items-center gap-xs text-xs font-bold text-secondary">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#BFDBFE' }}></div> Leave Volume
              </span>
            </div>
            
            <div className="combo-chart-container">
              <div className="chart-y-axis">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>
              <div className="chart-plot-area">
                {productivityData.map((data, idx) => (
                  <div key={idx} className="plot-column">
                    <div className="combo-bars">
                      {/* Leave Bar (Background/Shorter) */}
                      <div 
                        className="bar leave-bar" 
                        style={{ height: `${data.leave}%`, backgroundColor: '#BFDBFE' }}
                        title={`Leave Volume: ${data.leave}`}
                      ></div>
                      {/* Productivity Bar (Foreground) */}
                      <div 
                        className="bar prod-bar" 
                        style={{ height: `${data.prod}%` }}
                        title={`Productivity: ${data.prod}`}
                      >
                        <span className="bar-value">{data.prod}</span>
                      </div>
                    </div>
                    <span className="chart-x-label mt-sm">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Skills Distribution */}
        <Card>
          <CardHeader 
            title={<span className="flex items-center gap-sm"><ShieldCheck size={18} /> Skills Distribution</span>}
          />
          <CardBody>
            <div className="skills-chart">
              {skillsData.map((skill, idx) => {
                const maxCount = Math.max(...skillsData.map(s => s.count));
                const widthPercent = (skill.count / maxCount) * 100;
                
                return (
                  <div key={idx} className="skill-row mb-md">
                    <div className="flex-between mb-xs">
                      <span className="text-sm font-bold text-secondary">{skill.skill}</span>
                      <span className="text-sm font-bold text-primary-color">{skill.count}</span>
                    </div>
                    <div className="skill-track bg-main rounded-full h-2 overflow-hidden">
                      <div 
                        className="skill-fill h-full rounded-full" 
                        style={{ width: `${widthPercent}%`, backgroundColor: skill.color }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-secondary mt-lg text-center">
              Frontend engineering is currently over-indexed compared to Data Science capabilities.
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Department Breakdown Table */}
      <Card>
        <CardHeader title="Department Sub-Team Breakdown" />
        <CardBody className="p-0">
          <div className="table-responsive">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-main border-b border-light">
                  <th className="p-md text-sm text-secondary font-bold uppercase tracking-wide">Team Name</th>
                  <th className="p-md text-sm text-secondary font-bold uppercase tracking-wide">Headcount</th>
                  <th className="p-md text-sm text-secondary font-bold uppercase tracking-wide">Output Level</th>
                  <th className="p-md text-sm text-secondary font-bold uppercase tracking-wide">Attrition Risk</th>
                </tr>
              </thead>
              <tbody>
                {departmentBreakdown.map((dept, idx) => (
                  <tr key={idx} className="border-b border-light hover:bg-main transition-colors">
                    <td className="p-md font-bold text-primary-color">{dept.team}</td>
                    <td className="p-md">{dept.headcount}</td>
                    <td className="p-md">
                      <span className="badge outline">{dept.output}</span>
                    </td>
                    <td className="p-md">
                      <span className={`badge ${dept.attritionRisk === 'High' ? 'danger' : dept.attritionRisk === 'Medium' ? 'warning' : 'success'}`}>
                        {dept.attritionRisk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
