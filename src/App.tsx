import MultiSeriesChart from "./MultiSeriesChart";
import { sampleSeries } from "./data/sampleData";
import "./index.css";

export default function App() {
  return (
    <main className="page">
      <section className="board">
        <div className="board__header" />

        <div className="board__body">
          <aside className="left-panel">
            <div className="tdy-label">Tdy</div>

            <div className="axis-labels">
              <span className="axis-label axis-label--white">0%</span>
              <span className="axis-label axis-label--pink axis-label--money">
                $0
              </span>
              <span className="axis-label axis-label--white axis-label--money">
                $0
              </span>
              <span className="axis-label axis-label--pink">0</span>
              <span className="axis-label axis-label--white">0</span>
              <span className="axis-label axis-label--pink axis-label--dash">
                —
              </span>
            </div>
          </aside>

          <div className="chart-section">
            <button
              className="edit-button"
              type="button"
              aria-label="Edit chart"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>

              <span className="edit-button__arrow">▼</span>
            </button>

            <div className="chart-wrap">
              <MultiSeriesChart series={sampleSeries} height={320} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
