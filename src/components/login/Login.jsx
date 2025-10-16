// import React from 'react'
// import './Login.css'

// const Login = () => {
//   return (
//     <div className='login'>

//     </div>
//   )
// }

// export default Login
import React, { useState } from 'react';
import './Login.css';

const Login = ({ setShowLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        // Basic validation
        if (username && password) {
            alert(`Logged in as ${username}`);
            setShowLogin(false);
        }
    };

    return (
        <div className="login-container" onClick={() => setShowLogin(false)}>
            <form className="login-form" onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
                <h2>Welcome Back! 🍕</h2>
                <p>Log in to continue ordering.</p>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn-login">Login</button>
            </form>
        </div>
    );
};

export default Login;