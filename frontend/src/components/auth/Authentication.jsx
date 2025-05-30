import React, {useEffect, useState} from "react";
import "./Authentication.css";

const roleType = {
    Receptionist: "receptionist",
    SafetyOfficial: "security_officer",
    LapLineObserver: "race_observer",
}

const AuthComponent = ({ role, onAuthenticated }) => {

    useEffect(() => {
        const storedToken = localStorage.getItem("userKey");
        const storedUserType = localStorage.getItem("userRole");

        if (storedToken && storedUserType === roleType[role]) {
          setAccessKey(storedToken);
          onAuthenticated?.(true);
        }

    }, [onAuthenticated, role]);

    const [accessKey, setAccessKey] = useState("");
    const [Authenticated, setAuthenticated] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);
    
    const handleLogin = async () => {
        if (loading) return; 

        setLoading(true);
        setErrorMessage("");

        const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                token: accessKey,
                type: roleType[role],
            }),
        });

        setTimeout(() => setLoading(false), 500);

        if (!res.ok) {
            const errorData = await res.json();
            setErrorMessage(errorData.message || "Authentication failed");
            return;
        } 

        localStorage.setItem("userKey", accessKey);
        localStorage.setItem("userRole", roleType[role]);

        setAuthenticated(true);
        onAuthenticated && onAuthenticated(true);
    }

    return (
        <div className="auth-container">
          <h2>Access required for {role}</h2>
          <input
            type="password"
            value={accessKey}
            onChange={(e) => setAccessKey(e.target.value)}
            placeholder="Enter access key"
            name="passInput"
          />
          {!loading && (
            <button onClick={handleLogin}>Login</button>
          )}
          {errorMessage && <p className="error">{errorMessage}</p>}
        </div>
    );
}

export default AuthComponent;