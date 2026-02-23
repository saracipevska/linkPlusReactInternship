
import {Routes, Route} from "react-router-dom"
import {useState} from "react";
import UserList from "./pages/UserList"
import UserDetails from "./pages/UserDetails"
import AddUserPage from "./pages/AddUserPage"
import "./App.css";

function App() {
    const [users, setUsers] = useState([]);
    return (
        <Routes>
            <Route path="/" element={<UserList users={users} setUsers={setUsers}/>}/>
            <Route path="/user/:id" element={<UserDetails/>}/>
            <Route path="/add-user" element={<AddUserPage setUsers={setUsers}/>}/>
        </Routes>
    )
}

export default App;
