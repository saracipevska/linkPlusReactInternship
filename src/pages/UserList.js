import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserCard from "../components/UserCard";

function UserList({ users, setUsers }) {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (users.length === 0) {
            fetch("https://jsonplaceholder.typicode.com/users")
                .then(res => res.json())
                .then(data => setUsers(data));
        }
    }, [users, setUsers]);

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
        }
    };

    return (
        <div className="page">
            <h1>User Management App</h1>

            <button onClick={() => navigate("/add-user")}>
                ➕ Add New User
            </button>

            <br/><br/>

            <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/*<div className="cards">*/}
            {/*    {filteredUsers.map(user => (*/}
            {/*        <UserCard key={user.id} user={user} />*/}
            {/*    ))}*/}
            {/*</div>*/}
            <div className="cards">
                {filteredUsers.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        onDelete={handleDelete}  // ← pass it here
                    />
                ))}
            </div>
        </div>
    );
}

export default UserList;