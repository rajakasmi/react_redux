// App.js
import { Provider } from "react-redux";
import store from "./redux/store";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";


export default function App() {
  return (
    <Provider store={store}>
      <div className="max-w-md mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">📋 ToDo App</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

