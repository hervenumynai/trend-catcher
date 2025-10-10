import PropTypes from 'prop-types';
import './PlaceholderChart.css';

const PlaceholderChart = ({ title, subtitle, variant }) => (
  <article className={`placeholder-chart placeholder-chart--${variant}`}>
    <header>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <button type="button">View details</button>
    </header>
    <div className="placeholder-chart__canvas" aria-hidden="true">
      <svg viewBox="0 0 320 140" role="img" aria-label={`${variant} chart placeholder`}>
        <defs>
          <linearGradient id={`gradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        {variant === 'bar' && (
          <g>
            {[40, 80, 110, 150, 190, 230, 270].map((x, index) => (
              <rect
                key={x}
                x={x}
                y={140 - (index % 3 === 0 ? 90 : index % 2 === 0 ? 70 : 50)}
                width="22"
                height={index % 3 === 0 ? 90 : index % 2 === 0 ? 70 : 50}
                rx="6"
                fill={`url(#gradient-${variant})`}
                opacity={0.75 - index * 0.07}
              />
            ))}
          </g>
        )}
        {variant === 'line' && (
          <g fill="none" stroke={`url(#gradient-${variant})`} strokeWidth="4">
            <path
              d="M20 110 C 60 50, 100 130, 140 90 S 220 40, 300 70"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
            <circle cx="60" cy="70" r="6" fill="#bfdbfe" stroke="white" strokeWidth="3" />
            <circle cx="160" cy="80" r="6" fill="#c4b5fd" stroke="white" strokeWidth="3" />
            <circle cx="250" cy="60" r="6" fill="#fdba74" stroke="white" strokeWidth="3" />
          </g>
        )}
        {variant === 'area' && (
          <g>
            <path
              d="M20 120 L20 80 C 80 40, 140 130, 200 70 S 260 40, 300 90 L300 120 Z"
              fill={`url(#gradient-${variant})`}
              opacity="0.4"
            />
            <path
              d="M20 80 C 80 40, 140 130, 200 70 S 260 40, 300 90"
              fill="none"
              stroke={`url(#gradient-${variant})`}
              strokeWidth="4"
              opacity="0.9"
            />
          </g>
        )}
      </svg>
    </div>
  </article>
);

PlaceholderChart.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['line', 'area', 'bar']).isRequired,
};

export default PlaceholderChart;
