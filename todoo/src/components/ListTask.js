
// ListTask.js
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";



export default function ListTask() {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredList = list.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="flex gap-2 my-2">
        <button onClick={() => dispatch(setFilter("all"))} className="px-3 py-1 border rounded">
          Toutes
        </button>
        <button onClick={() => dispatch(setFilter("done"))} className="px-3 py-1 border rounded">
          Fait
        </button>
        <button onClick={() => dispatch(setFilter("notDone"))} className="px-3 py-1 border rounded">
          Pas fait
        </button>
      </div>
      <div>
        {filteredList.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
const mapStateToProps = (state) => ({
  tasks: state.list,
  filter: state.filter,
});

const mapDispatchToProps = (dispatch) => ({
  setFilter: (f) => dispatch({ type: "SET_FILTER", payload: f }),
});

