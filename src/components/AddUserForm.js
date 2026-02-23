import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddUserForm({ setUsers }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email) {
            alert("Name and Email are required");
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            company: { name: "New Company" }
        };

        setUsers(prev => [newUser, ...prev]);
        navigate("/");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br /><br />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            <button type="submit">Add User</button>
        </form>
    );
}

export default AddUserForm;