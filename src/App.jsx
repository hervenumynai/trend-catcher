import DashboardLayout from './components/DashboardLayout.jsx';
import MetricCard from './components/MetricCard.jsx';
import PlaceholderChart from './components/PlaceholderChart.jsx';
import TrendTable from './components/TrendTable.jsx';

const App = () => {
  const metrics = [
    { label: 'Active Users', value: '1,248', change: '+12.5%' },
    { label: 'Conversion Rate', value: '4.8%', change: '+0.6%' },
    { label: 'Revenue', value: '$82.4K', change: '+8.1%' },
    { label: 'Retention', value: '76%', change: '-1.2%' },
  ];

  const charts = [
    {
      title: 'User Growth',
      subtitle: 'Weekly sign-ups vs. goal',
      variant: 'line',
    },
    {
      title: 'Engagement Mix',
      subtitle: 'Time spent across features',
      variant: 'area',
    },
    {
      title: 'Revenue Breakdown',
      subtitle: 'Top performing channels',
      variant: 'bar',
    },
  ];

  const trends = [
    { name: 'Email Campaign', status: 'On Track', impact: 'High' },
    { name: 'Referral Program', status: 'Needs Attention', impact: 'Medium' },
    { name: 'SEO Initiative', status: 'Off Track', impact: 'High' },
    { name: 'Influencer Pilot', status: 'On Track', impact: 'Low' },
  ];

  return (
    <DashboardLayout
      title="Trend Catcher Overview"
      subtitle="Real-time snapshot of growth and engagement signals"
    >
      <section className="metrics">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="charts">
        {charts.map((chart) => (
          <PlaceholderChart key={chart.title} {...chart} />
        ))}
      </section>

      <TrendTable rows={trends} />
    </DashboardLayout>
  );
};

export default App;
