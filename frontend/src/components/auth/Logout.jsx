import "./Logout.css";

const Logout = () => {

    const handleLogout = () => {
        localStorage.removeItem("userKey");
        localStorage.removeItem("userRole");
        window.location.reload();
    }


    return (
        <div>
            <button onClick={handleLogout}>
                logout
            </button>
        </div>
    )
}

export default Logout;