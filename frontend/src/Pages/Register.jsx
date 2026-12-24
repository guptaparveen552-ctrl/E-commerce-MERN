import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../Styles/auth.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();

      if (response.ok) {
        alert('Registration Successful! Please check your email for the Welcome OTP.')
        login(data);
        navigate('/');
      }
      else{
        alert(data.message);
      }
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <main className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <header className="auth-heading">
          <p className="auth-eyebrow">QuickShop account</p>
          <h1>Create your account</h1>
          <p>Sign up to start shopping.</p>
        </header>
        <label className="auth-field" htmlFor="register-name">
          <span>Name</span>
          <input
            id="register-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </label>
        <label className="auth-field" htmlFor="register-email">
          <span>Email address</span>
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
        <label className="auth-field" htmlFor="register-password">
          <span>Password</span>
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            autoComplete="new-password"
            required
          />
        </label>
        <button type="submit" className="btn">
          Create account
        </button>
        <div className="auth-form-footer">
          <span>Already have an account?</span>
          <Link to="/login">Log in</Link>
        </div>
      </form>
    </main>
  );
};

export default Register;