
import "./StatsCard.css";

const StatsCard = ({ title, value, icon, color }) => {
  return (
    <div className={`stats-card ${color}`}>
      <div className="stats-card-info">
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <div className="stats-card-icon">
        {icon}
      </div>
    </div>
  );
};

export default StatsCard;
