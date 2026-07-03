import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isValid = email.trim() !== '' && password.trim() !== ''

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return

    const user = {
      fullName: 'User',
      email,
    }

    navigate('/account', {
      state: { user },
    })
  }

  return (
    <div className="mobile-frame">
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
      >
        <div className="form-header">
          <h1>
            Signin to your <br /> PopX account
          </h1>

          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>
        </div>

        <div className="form-body">
          <div className="field">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="form-footer">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isValid}
          >
            Login
          </button>
        </div>
      </form>
    </div>
  )
}