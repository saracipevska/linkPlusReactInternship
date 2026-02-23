import AddUserForm from "../components/AddUserForm";

function AddUserPage({ setUsers }) {
    return (
        <div style={{ padding: "20px" }}>
            <h2>Add New User</h2>
            <AddUserForm setUsers={setUsers} />
        </div>
    );
}

export default AddUserPage;