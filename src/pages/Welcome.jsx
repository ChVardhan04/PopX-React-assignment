import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="mobile-frame welcome-page">
      <div className="welcome-content">
        <h1>
          Welcome to <br /> PopX
        </h1>
        <p>
          Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/signup')}>
          Create Account
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/login')}>
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}
