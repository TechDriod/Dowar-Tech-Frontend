import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { BsLightningChargeFill } from 'react-icons/bs';
import { useAuth } from '../context/AuthContext';
import { validateRegistrationForm } from '../utils/validators';

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegistrationForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const success = await register(form.name, form.email, form.password);
    if (success) navigate('/');
  };

  const fields = [
    { label: 'Full Name', key: 'name', type: 'text', icon: <FiUser />, placeholder: 'John Doe', autocomplete: 'name' },
    { label: 'Email Address', key: 'email', type: 'email', icon: <FiMail />, placeholder: 'your@email.com', autocomplete: 'email' },
    { label: 'Password', key: 'password', type: 'password', icon: <FiLock />, placeholder: '••••••••', autocomplete: 'new-password', hasToggle: true },
    { label: 'Confirm Password', key: 'confirmPassword', type: 'password', icon: <FiLock />, placeholder: '••••••••', autocomplete: 'new-password' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: '#0a0a0f' }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-gaming font-bold text-2xl">
            <BsLightningChargeFill style={{ color: '#b537f2' }} className="text-3xl" />
            <span style={{ color: '#b537f2' }}>DOWAR</span>
            <span className="text-white">TECH</span>
          </Link>
          <p className="text-gray-400 mt-2">Create your gaming account</p>
        </div>

        <div className="gaming-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {fields.map(({ label, key, type, icon, placeholder, autocomplete, hasToggle }) => (
              <div key={key}>
                <label className="block text-sm text-gray-400 mb-1">{label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
                  <input
                    type={hasToggle && showPassword ? 'text' : type}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder}
                    autoComplete={autocomplete}
                    className={`gaming-input pl-10 ${hasToggle ? 'pr-10' : ''} ${errors[key] ? 'border-red-500' : ''}`}
                  />
                  {hasToggle && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  )}
                </div>
                {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="btn-neon-purple w-full py-3 text-base"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="font-medium hover:underline" style={{ color: '#b537f2' }}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
