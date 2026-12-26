import { Link } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout'
import { useState } from 'react'
import axios from 'axios';
import { useNavigate } from "react-router-dom"
import { apiUrl } from '../../config/api'

export default function FoodPartnerRegister() {

  const navigate = useNavigate();

  const [resturantName, setResturantName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(apiUrl("/api/auth/food-partner/register"), {
      name: resturantName,
      contactName,
      phone,
      address,
      email,
      password
    }, {
      withCredentials: true
    })
      .then(() => {
        navigate("/create-food");
      })
      .catch(() => {})
  }

  return (
    <AuthLayout mode="register" className="partner-register">
      <form onSubmit={handleSubmit}>
        <label>
          Restaurant name
          <input
            type="text"
            name="name"
            autoComplete="organization"
            value={resturantName}
            onChange={(e) => setResturantName(e.target.value)}
          />
        </label>
        <label>
          Contact name
          <input
            type="text"
            name="contactName"
            autoComplete="name"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
          />
        </label>
        <label>
          Phone number
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <label>
          Restaurant address
          <input
            type="text"
            name="address"
            autoComplete="street-address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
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
        <Link to="/food-partner/login">Log in</Link>
      </p>
    </AuthLayout>
  )
}
