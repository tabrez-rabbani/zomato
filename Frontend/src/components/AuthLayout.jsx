import { NavLink } from 'react-router-dom'
import '../styles/auth.css'

export default function AuthLayout({ mode, className, children }) {
  const register = mode === 'register'

  return (
    <main className="auth">
      <section className={className}>
        <p className="auth-brand">zomato</p>
        <nav aria-label="Account type">
          <NavLink to={`/user/${mode}`}>
            {register ? 'Register as a normal user' : 'User'}
          </NavLink>
          <NavLink to={`/food-partner/${mode}`}>
            {register ? 'Register as a food partner' : 'Food partner'}
          </NavLink>
        </nav>
        <h1>{register ? 'Create your account' : 'Welcome back'}</h1>
        {children}
      </section>
    </main>
  )
}
