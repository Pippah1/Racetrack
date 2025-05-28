import React, {useEffect, useState} from "react";
import "./Authentication.css";

const roleType = {
    Receptionist: "receptionist",
    SafetyOfficial: "security_officer",
    LapLineObserver: "race_observer",
}

const AuthComponent = ({ role, onAuthenticated }) => {

    const [accessKey, setAccessKey] = useState("");
    const [Authenticated, setAuthenticated] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    
    const handleLogin = async () => {
        setErrorMessage("");

        const res = await fetch("http://localhost:5000/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                token: accessKey,
                type: roleType[role],
            }),
        });

        if (!res.ok) {
            await new Promise(resolve => setTimeout(resolve, 500));
            const errorData = await res.json();
            setErrorMessage(errorData.message || "Authentication failed");
            return;
        } 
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
          <button onClick={handleLogin}>Login</button>
          {errorMessage && <p className="error">{errorMessage}</p>}
        </div>
    );
}

export default AuthComponent;