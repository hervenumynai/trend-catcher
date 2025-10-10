import PropTypes from 'prop-types';
import './DashboardLayout.css';

const DashboardLayout = ({ title, subtitle, children }) => (
  <div className="dashboard">
    <header className="dashboard__header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <button type="button" className="dashboard__button">
        Download Report
      </button>
    </header>
    <main className="dashboard__content">{children}</main>
  </div>
);

DashboardLayout.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default DashboardLayout;
