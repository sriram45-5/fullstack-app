import "./App.css";
import AddProject from "./components/AddProject";
import AddClient from "./components/AddClient";
import ViewContacts from "./components/ViewContacts";
import ViewSubscribers from "./components/ViewSubscribers";

function App() {
  return (
    <div className="container">
      <h1>Admin Panel</h1>

      <AddProject />
      <hr />

      <AddClient />
      <hr />

      <ViewContacts />
      <hr />

      <ViewSubscribers />
    </div>
  );
}

export default App;
