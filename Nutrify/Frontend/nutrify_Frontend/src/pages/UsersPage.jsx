import { useCallback, useEffect, useState } from 'react';
import { getAllUsers } from '../services/authService';
import './AppPages.css';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [reloadTick, setReloadTick] = useState(0);

  const loadUsers = useCallback(() => {
    setIsLoading(true);
    setError('');
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    let active = true;

    getAllUsers()
      .then((data) => {
        if (!active) return;
        setUsers(data);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load users.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-head__eyebrow">Admin Directory</span>
          <h1 className="page-head__title">Registered Users</h1>
          <p className="page-head__subtitle">
            View registered Nutrify accounts (admin access only).
          </p>
        </div>
        <button type="button" className="page-btn page-btn--secondary" onClick={loadUsers}>
          Refresh
        </button>
      </div>

      <section className="panel">
        {isLoading ? (
          <div className="state-box">
            <p className="state-box__title">Loading users...</p>
          </div>
        ) : error ? (
          <div className="state-box state-box--error" role="alert">
            <p className="state-box__title">Unable to load users</p>
            <p className="state-box__desc">{error}</p>
          </div>
        ) : users.length === 0 ? (
          <div className="state-box">
            <p className="state-box__title">No users found</p>
          </div>
        ) : (
          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Height</th>
                  <th>Weight</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.age}</td>
                    <td>{u.height} cm</td>
                    <td>{u.weight} kg</td>
                    <td>
                      <span className="macro-chip">{u.role}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default UsersPage;
