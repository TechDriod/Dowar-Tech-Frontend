import React, { useState } from 'react';
import { FiUser, FiMail, FiLock, FiEdit2, FiCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import { validatePassword, validatePasswordConfirm } from '../utils/validators';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savingPassword, setSavingPassword] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    const success = await updateProfile({ name, email });
    if (success) setEditMode(false);
    setSavingProfile(false);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!passwordForm.current) errors.current = 'Current password is required';
    const newErr = validatePassword(passwordForm.newPass);
    if (newErr) errors.newPass = newErr;
    const confirmErr = validatePasswordConfirm(passwordForm.newPass, passwordForm.confirm);
    if (confirmErr) errors.confirm = confirmErr;
    if (Object.keys(errors).length > 0) { setPasswordErrors(errors); return; }
    setSavingPassword(true);
    try {
      await userAPI.changePassword({ currentPassword: passwordForm.current, newPassword: passwordForm.newPass });
      toast.success('Password changed successfully');
      setPasswordForm({ current: '', newPass: '', confirm: '' });
      setPasswordErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <h1 className="text-3xl font-gaming font-bold text-white mb-8">
        My <span style={{ color: '#b537f2' }}>Profile</span>
      </h1>

      {/* Profile Info */}
      <div className="gaming-card p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #b537f2, #00f5ff)' }}
            >
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{user?.name}</h2>
              <p className="text-gray-400 text-sm">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => setEditMode(!editMode)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            {editMode ? <FiCheck style={{ color: '#39ff14' }} /> : <FiEdit2 />}
          </button>
        </div>

        {editMode ? (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="gaming-input pl-10"
                  placeholder="Your name"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="gaming-input pl-10"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setEditMode(false)} className="flex-1 py-2 border border-gray-600 rounded-lg text-gray-300 hover:text-white transition-colors text-sm">
                Cancel
              </button>
              <button type="submit" disabled={savingProfile} className="flex-1 btn-neon-purple py-2 text-sm">
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <FiUser className="text-gray-400" />
              <span className="text-gray-400">Name:</span>
              <span className="text-white">{user?.name}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <FiMail className="text-gray-400" />
              <span className="text-gray-400">Email:</span>
              <span className="text-white">{user?.email}</span>
            </div>
          </div>
        )}
      </div>

      {/* Change Password */}
      <div className="gaming-card p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <FiLock style={{ color: '#b537f2' }} />
          Change Password
        </h3>
        <form onSubmit={handleChangePassword} className="space-y-4">
          {[
            { label: 'Current Password', key: 'current', placeholder: '••••••••' },
            { label: 'New Password', key: 'newPass', placeholder: '••••••••' },
            { label: 'Confirm New Password', key: 'confirm', placeholder: '••••••••' },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="block text-sm text-gray-400 mb-1">{label}</label>
              <input
                type="password"
                value={passwordForm[key]}
                onChange={(e) => setPasswordForm({ ...passwordForm, [key]: e.target.value })}
                placeholder={placeholder}
                className={`gaming-input ${passwordErrors[key] ? 'border-red-500' : ''}`}
              />
              {passwordErrors[key] && <p className="text-red-400 text-xs mt-1">{passwordErrors[key]}</p>}
            </div>
          ))}
          <button type="submit" disabled={savingPassword} className="btn-neon-purple w-full py-3">
            {savingPassword ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
