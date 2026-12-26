import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout'
import { useState } from 'react'
import axios from 'axios';
import { apiUrl } from '../../config/api'

export default function UserRegister() {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(apiUrl("/api/auth/user/register"), {
      fullName,
      email,
      password
    }, {
      withCredentials: true
    })
    .then(() => {
      navigate("/");
    })
    .catch(() => {})
  }

  return (
    <AuthLayout mode="register">
      <form onSubmit={handleSubmit}>
        <label>
          Full name
          <input
            type="text"
            name="fullName"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit">Create account</button>
      </form>

      <p className="auth-footer">
        Already have an account?{' '}
        <Link to="/user/login">Log in</Link>
      </p>
    </AuthLayout>
  )
}
