import { useLocation } from 'react-router-dom'

export default function Account() {
  const location = useLocation()
  const user = location.state?.user

  return (
    <div className="mobile-frame">
      <div className="account-header">
        <h1>Account Settings</h1>
      </div>

      <div className="account-profile">
        <div className="account-profile-top">
          <div className="avatar-wrap">
            <img
              src="https://i.pravatar.cc/100"
              alt="profile-pic"
            />

            <span className="avatar-badge">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 8a2 2 0 0 1 2-2h1.2l.9-1.5A1 1 0 0 1 8.96 4h6.08a1 1 0 0 1 .86.5L16.8 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z"
                  fill="white"
                />
                <circle
                  cx="12"
                  cy="13"
                  r="3.2"
                  fill="#6c25ff"
                />
              </svg>
            </span>
          </div>

          <div>
            <p className="account-name">
              {user?.fullName || 'Guest User'}
            </p>

            <p className="account-email">
              {user?.email || 'No Email'}
            </p>

            {user?.phone && (
              <p>{user.phone}</p>
            )}

            {user?.company && (
              <p>{user.company}</p>
            )}

            {user?.isAgency && (
              <p>
                Agency:{' '}
                {user.isAgency === 'yes'
                  ? 'Yes'
                  : 'No'}
              </p>
            )}
          </div>
        </div>

        <p className="account-bio">
          Welcome{' '}
          {user?.fullName || 'User'} to PopX.
        </p>
      </div>

      <hr className="account-divider" />
      <div className="account-body" />
    </div>
  )
}