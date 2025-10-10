import PropTypes from 'prop-types';
import './TrendTable.css';

const TrendTable = ({ rows }) => (
  <section className="trend-table">
    <header>
      <div>
        <h2>Key initiatives</h2>
        <p>Monitor project health and potential impact</p>
      </div>
      <button type="button">Create initiative</button>
    </header>
    <table>
      <thead>
        <tr>
          <th scope="col">Initiative</th>
          <th scope="col">Status</th>
          <th scope="col">Impact</th>
          <th scope="col">Owner</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <th scope="row">{row.name}</th>
            <td>
              <span className={`status status--${row.status.toLowerCase().replace(/\s+/g, '-')}`}>
                {row.status}
              </span>
            </td>
            <td>{row.impact}</td>
            <td>
              <div className="owner">
                <span className="owner__avatar" aria-hidden="true">
                  {row.name.slice(0, 2).toUpperCase()}
                </span>
                <span>Alex Morgan</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

TrendTable.propTypes = {
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
      impact: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default TrendTable;
