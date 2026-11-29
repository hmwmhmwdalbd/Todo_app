import { useContext, useState } from "react";
import { Taskscontext } from "../Contexts/Taskscontext";

export default function Displaycomponent({ taskitem }) {
  const { updateStatus, removeTask } = useContext(Taskscontext);
  const [isHovered, setIsHovered] = useState(false);

  const status = taskitem.status || "pending";

  const statusConfig = {
    pending: { borderClass: "border-danger", badgeClass: "bg-danger-subtle text-danger", textColor: "#f2929c" },
    "in-progress": { borderClass: "border-warning", badgeClass: "bg-warning-subtle text-warning-emphasis", textColor: "#d97706" },
    completed: { borderClass: "border-success", badgeClass: "bg-success-subtle text-success", textColor: "#198754" },
  };

  const currentStyle = statusConfig[status] || statusConfig.pending;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`card h-100 rounded-4 border-0 border-start border-4  ${currentStyle.borderClass}`}
      style={{
        backgroundColor: "#f2f9ef",
        backdropFilter: "blur(6px)",
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: isHovered
          ? "0 12px 24px rgba(0, 0, 0, 0.14)"
          : "0 4px 12px rgba(0, 0, 0, 0.08)",
        transition: "transform 0.22s ease, box-shadow 0.22s ease",
      }}
    >
      <div className="card-body d-flex flex-column p-3">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h5 className="card-title fw-bold mb-0 text-dark text-break">
            {taskitem.title}
          </h5>
          <span className={`badge rounded-pill px-2 py-1 ${currentStyle.badgeClass}`}>
            {status}
          </span>
        </div>

        <small
          className="d-block mb-2 fw-semibold text-muted"
         
        >
          Deadline : {taskitem.enddate}
        </small>

        <p className="card-text text-secondary small mb-3 text-break">
          {taskitem.description}
        </p>

        <div className="d-flex align-items-center justify-content-between gap-2 mt-auto pt-2 border-top border-light-subtle">
          <select
            className="form-select form-select-sm rounded-pill w-auto"
            value={status}
            onChange={(e) => updateStatus(taskitem.id, e.target.value)}
          >
            <option value="pending">pending</option>
            <option value="in-progress">in progress</option>
            <option value="completed">completed</option>
          </select>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm rounded-pill px-3"
            onClick={() => removeTask(taskitem.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}