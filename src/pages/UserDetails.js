import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function UserDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => res.json())
            .then(data => setUser(data));
    }, [id]);

    if (!user) return <p>Loading...</p>;

    return (
        <div className="page">
            <div className="card">
                <h2>{user.name}</h2>
                <p><b>Email:</b> {user.email}</p>
                <p><b>Phone:</b> {user.phone}</p>
                <p><b>Website:</b> {user.website}</p>
                <p>
                    <b>Address:</b>{" "}
                    {user.address?.street
                        ? `${user.address.street}, ${user.address.city}`
                        : "No address available"}
                </p>
            </div>
        </div>
    );
}

export default UserDetails;