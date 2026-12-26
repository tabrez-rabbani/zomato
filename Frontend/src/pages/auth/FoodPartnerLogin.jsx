import { Link } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout'
import { useState } from 'react'
import axios from 'axios';
import { useNavigate } from "react-router-dom"
import { apiUrl } from '../../config/api'

export default function FoodPartnerLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(apiUrl("/api/auth/food-partner/login"), {
      email,
      password
    }, { withCredentials: true })
      .then(() => {
        navigate("/create-food");
      })
      .catch(() => {});
  }

  return (
    <AuthLayout mode="login">
      <form onSubmit={handleSubmit}>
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
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit">Log in</button>
      </form>

      <p className="auth-footer">
        New to Zomato?{' '}
        <Link to="/food-partner/register">Create an account</Link>
      </p>
    </AuthLayout>
  )
}
