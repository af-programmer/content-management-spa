import { useAuth } from '../auth/AuthContext';
import './UserInfo.css';

const UserInfo = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">User Information</h2>
          <button onClick={onClose} className="modal-close-button">×</button>
        </div>

        <div className="user-info">
          <div className="user-info-item">
            <strong>Username:</strong> {user?.username || 'Not available'}
          </div>
          <div className="user-info-item">
            <strong>Full Name:</strong> {user?.name || 'Not available'}
          </div>
          <div className="user-info-item">
            <strong>Email:</strong> {user?.email || 'Not available'}
          </div>
          <div className="user-info-item">
            <strong>Phone:</strong> {user?.phone || 'Not available'}
          </div>
          <div className="user-info-item">
            <strong>Address:</strong> {user?.address?.street ? `${user.address.street}, ${user.address.city}` : 'Not available'}
          </div>
          <div className="user-info-item">
            <strong>Company:</strong> {user?.company?.name || 'Not available'}
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="modal-close-footer-button">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;