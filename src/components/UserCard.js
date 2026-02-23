// // import { Link } from "react-router-dom";
// //
// // function UserCard({ user }) {
// //     return (
// //         <div className="card">
// //             <h3>{user.name}</h3>
// //             <p>{user.email}</p>
// //             <p><b>Company:</b> {user.company?.name}</p>
// //
// //             <Link to={`/user/${user.id}`}>
// //                 View Details →
// //             </Link>
// //         </div>
// //     );
// // }
// //
// // export default UserCard;
// import { Link } from "react-router-dom";
//
// function UserCard({ user, onDelete }) {
//     return (
//         <div className="card">
//             <h3>{user.name}</h3>
//             <p>{user.email}</p>
//             <p><b>Company:</b> {user.company?.name}</p>
//
//             <div style={{ marginTop: "10px", display: "flex", justifyContent: "space-between" }}>
//                 <Link to={`/user/${user.id}`} style={{ textDecoration: "none" }}>
//                     View Details →
//                 </Link>
//
//                 {/* Delete Button */}
//                 <button
//                     style={{ backgroundColor: "#ef4444", marginLeft: "10px" }}
//                     onClick={() => onDelete(user.id)}
//                 >
//                     Delete
//                 </button>
//             </div>
//         </div>
//     );
// }
//
// export default UserCard;

import { Link } from "react-router-dom";

function UserCard({ user, onDelete }) {
    return (
        <div className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p><b>Company:</b> {user.company?.name}</p>

            <div style={{
                marginTop: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                {/* View Details Link */}
                <Link to={`/user/${user.id}`} style={{
                    textDecoration: "none",
                    color: "#4f46e5",
                    fontWeight: 500
                }}>
                    View Details →
                </Link>

                {/* Delete Button */}
                <button
                    onClick={() => onDelete(user.id)}
                    style={{
                        backgroundColor: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default UserCard;