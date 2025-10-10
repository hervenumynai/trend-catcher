import PropTypes from 'prop-types';
import './MetricCard.css';

const MetricCard = ({ label, value, change }) => (
  <article className="metric-card">
    <header>
      <p>{label}</p>
      <span className={`metric-card__badge ${change.startsWith('-') ? 'negative' : 'positive'}`}>
        {change}
      </span>
    </header>
    <strong>{value}</strong>
    <div className="metric-card__spark" aria-hidden="true">
      <div className="metric-card__spark-line" />
    </div>
  </article>
);

MetricCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  change: PropTypes.string.isRequired,
};

export default MetricCard;
