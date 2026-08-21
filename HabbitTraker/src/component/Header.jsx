
import "../App.css";

function Header({ totalhabits, completedtoday }) {
  const percentage =
    totalhabits > 0 ? Math.round((completedtoday / totalhabits) * 100) : 0;

  const datalable = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <h1 className="header-title"> Habit Flow</h1>
      <p className="header-date">{datalable}</p>

      <div className="header-stats">
        <div className="stat">
          <span className="stat-value" style={{ color: "#FFD93D" }}>
            {percentage}%
          </span>
          <span className="stat-lable"> Done Today</span>
        </div>
        <div className="stat">
          <span className="stat-value" style={{ color: "#6BCB77" }}>
            {completedtoday}
          </span>
          <span className="stat-lable"> Completed</span>
        </div>
        <div className="stat">
          <span className="stat-value" style={{ color: "#4D96FF" }}>
            {totalhabits}
          </span>
          <span className="stat-lable"> Total one</span>
        </div>
      </div>

      {/* Progress bar — only show if there are habits */}
      {totalhabits > 0 && (
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </header>
  );
}

export default Header;
