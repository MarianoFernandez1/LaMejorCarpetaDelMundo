import './register.css';
import InputField from '../assets/components/react/InputField';
import { useState } from 'react';
import { Link } from 'react-router-dom';
function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
const [password, setPassword] = useState('')

 const checkemail = () => {

  if (email.trim() === '') {
    setError('El campo de correo electrónico no puede estar vacío.');
    return false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    setError('Por favor, ingresa un correo electrónico válido.');
    return false;
  }

  setError('');

  return true;
};
  const handleLogin = async () => {
const response = await fetch('http://localhost:4002/auth/authenticate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  console.log(data);
};

return (
<>
<div className="register-page">

    <div className="left-section">
        <div className="header">
            <div className="logo">SUPLEMENTOS PUNCHIS</div>
        </div>

        <div className="left-content">
            <div className="est-badge">EST. MMXXIV</div>

            <h1 className="main-title">
                WELCOME
                <span className="highlight">BACK</span>
            </h1>

            <p className="description">
                Accedé a tu cuenta para gestionar pedidos, explorar suplementos
                y seguir formando parte de la comunidad Punchis.
            </p>

            <div className="stats">
                <div className="stat">
                    <div>
                        <div className="stat-label">ENERGIA</div>
                        <div className="stat-value">100%</div>
                    </div>
                </div>

                <div className="stat-divider"></div>

                <div className="stat">
                    <div>
                        <div className="stat-label">POWER</div>
                        <div className="stat-value">24/7</div>
                    </div>
                </div>
            </div>
        </div>

        <div className="background-text">PUNCHIS</div>
    </div>

    <div className="right-section">
        <div className="logo-icon">⚡</div>

        <div className="form-container">

            <form
                onSubmit={(e) => {
                    e.preventDefault();

                    if (checkemail()) {
                        handleLogin();
                    }
                }}
            >

                <div className="form-group">
                    <label>EMAIL ADDRESS</label>

                    <InputField
                        type="email"
                        placeholder="EMAIL"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={error}
                    />
                </div>

                <div className="form-group">
                    <label>PASSWORD</label>

                    <InputField
                        type="password"
                        placeholder="PASSWORD"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit" className="submit-btn">
                    SIGN IN
                    <span className="lightning">⚡</span>
                </button>

                <div className="login-link">
                    DON'T HAVE AN ACCOUNT?{" "}
                    <Link to="/register">REGISTER HERE</Link>
                </div>

            </form>
        </div>
    </div>
</div>
</>
);
}

export default Login;