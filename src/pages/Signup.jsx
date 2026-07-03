import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialState = {
  fullName: '',
  phone: '',
  email: '',
  password: '',
  company: '',
  isAgency: 'yes',
}

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialState)

  const update = (key) => (e) =>
    setForm({
      ...form,
      [key]: e.target.value,
    })

  const isValid =
    form.fullName.trim() !== '' &&
    form.phone.trim() !== '' &&
    form.email.trim() !== '' &&
    form.password.trim() !== ''

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return

    navigate('/account', {
      state: {
        user: form,
      },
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
            Create your <br /> PopX account
          </h1>
        </div>

        <div className="form-body">
          <div className="field">
            <label htmlFor="fullName">
              Full Name<span className="req">*</span>
            </label>

            <input
              id="fullName"
              type="text"
              value={form.fullName}
              onChange={update('fullName')}
            />
          </div>

          <div className="field">
            <label htmlFor="phone">
              Phone Number<span className="req">*</span>
            </label>

            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={update('phone')}
            />
          </div>

          <div className="field">
            <label htmlFor="email">
              Email Address<span className="req">*</span>
            </label>

            <input
              id="email"
              type="email"
              value={form.email}
              onChange={update('email')}
            />
          </div>

          <div className="field">
            <label htmlFor="password">
              Password<span className="req">*</span>
            </label>

            <input
              id="password"
              type="password"
              value={form.password}
              onChange={update('password')}
            />
          </div>

          <div className="field">
            <label htmlFor="company">Company Name</label>

            <input
              id="company"
              type="text"
              value={form.company}
              onChange={update('company')}
            />
          </div>

          <div className="radio-group">
            <span>
              Are you an Agency?
              <span className="req">*</span>
            </span>

            <div className="radio-options">
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={form.isAgency === 'yes'}
                  onChange={update('isAgency')}
                />
                Yes
              </label>

              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={form.isAgency === 'no'}
                  onChange={update('isAgency')}
                />
                No
              </label>
            </div>
          </div>
        </div>

        <div className="form-footer">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isValid}
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  )
}