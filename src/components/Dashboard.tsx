import type { Point } from "../types";
import { getDistance, estimateTime } from "../utils/math";

type Props = {
  route: Point[];
  onOptimize: () => void;
  onClear: () => void;
};

export default function Dashboard({ route, onOptimize, onClear }: Props) {
  const totalDistance = route.reduce((sum, point, i) => {
    if (i === route.length - 1) return sum;
    return sum + getDistance(point, route[i + 1]);
  }, 0);

  const totalTime = estimateTime(totalDistance);

  return (
    <div style={styles.container}>
      <h2>🚚 Logistics Dashboard</h2>

      <div style={styles.stats}>
        <p>Stops: {route.length}</p>
        <p>Distance: {totalDistance.toFixed(2)} km</p>
        <p>ETA: {totalTime.toFixed(2)} hrs</p>
      </div>

      <div style={styles.list}>
        {route.map((p, i) => (
          <div key={p.id} style={styles.item}>
            <span>Stop {i + 1}</span>
            <span>{p.priority}</span>
          </div>
        ))}
      </div>

      <button onClick={onOptimize} style={styles.btnPrimary}>
        Optimize Route
      </button>

      <button onClick={onClear} style={styles.btnSecondary}>
        Clear All
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "16px",
    background: "#111",
    color: "white",
    height: "100%",
    overflowY: "auto",
  },
  stats: {
    marginBottom: "20px",
  },
  list: {
    marginBottom: "20px",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    marginBottom: "8px",
    background: "#222",
    borderRadius: "6px",
  },
  btnPrimary: {
    width: "100%",
    padding: "10px",
    background: "green",
    color: "white",
    border: "none",
    marginBottom: "10px",
    cursor: "pointer",
  },
  btnSecondary: {
    width: "100%",
    padding: "10px",
    background: "#444",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};