import React, { useState } from "react";
import { connect } from "react-redux";

function Task({ task, toggleTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => toggleTask(task.id)}
      />
      {isEditing ? (
        <>
          <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
          <button onClick={() => { editTask(task.id, newDesc); setIsEditing(false); }}>Sauver</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Modifier</button>
        </>
      )}
    </div>
  );
}

const mapDispatchToProps = (dispatch) => ({
  toggleTask: (id) => dispatch({ type: "TOGGLE_TASK", payload: id }),
  editTask: (id, desc) => dispatch({ type: "EDIT_TASK", payload: { id, description: desc } }),
});

export default connect(null, mapDispatchToProps)(Task);
