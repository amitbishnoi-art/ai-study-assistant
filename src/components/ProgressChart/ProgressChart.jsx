import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  AreaChart, Area,
} from 'recharts';
import { useProgress } from '../../hooks/useProgress';
import './ProgressChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(18, 18, 30, 0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        padding: '10px 14px',
        fontSize: '0.8rem',
      }}>
        <p style={{ color: '#f0f0f5', fontWeight: 600 }}>{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color || '#a78bfa', marginTop: 2 }}>
            {entry.name}: {entry.value}{entry.name === 'percentage' ? '%' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function SubjectProgressChart() {
  const { subjectProgress } = useProgress();

  return (
    <div className="chart-card glass-card">
      <h3>📊 Subject Progress</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={subjectProgress} barSize={28}>
          <XAxis dataKey="name" tick={{ fill: '#6b6b82', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b6b82', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
            {subjectProgress.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.8} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CompletionDonut() {
  const { completionPercentage, overallStats } = useProgress();

  const data = [
    { name: 'Completed', value: overallStats.completed },
    { name: 'Remaining', value: Math.max(0, overallStats.total - overallStats.completed) },
  ];

  const COLORS = ['#6366f1', 'rgba(255,255,255,0.06)'];

  return (
    <div className="chart-card glass-card">
      <h3>🎯 Completion Rate</h3>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{ position: 'absolute', textAlign: 'center' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{completionPercentage}%</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Complete</div>
        </div>
      </div>
    </div>
  );
}

export function WeeklyProductivityChart() {
  const { weeklyProductivity } = useProgress();

  return (
    <div className="chart-card glass-card">
      <h3>📈 Weekly Productivity</h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={weeklyProductivity}>
          <defs>
            <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" tick={{ fill: '#6b6b82', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b6b82', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="tasks"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#colorTasks)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
