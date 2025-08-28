import React, { useState } from 'react';
import { register } from '../services/authService';
import { validateRegisterForm } from '../utils/formValidator';
import { Link } from 'react-router-dom';
import '../styles/authStyles.css';
import { showSuccess } from '../services/ToastService/toastContainer';

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateRegisterForm({
      email,
      password,
      confirmPassword,
      name,
      phoneNumber,
      address,
      zipcode
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    await register({ email, password, confirmPassword, name, phoneNumber, address, zipcode }).then(() => {
      showSuccess("Registration successful! 🚀");
    });
  };

  return (
    <div className="form-bg">
      <div className="form-card">
        <h2 className="form-title">Register</h2>
        <form onSubmit={handleSubmit} className="form-main">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Name"
            className="form-input"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            className="form-input"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            className="form-input"
          />
          {errors.password && <span className="form-error">{errors.password}</span>}
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            className="form-input"
          />
          {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
          <input
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            placeholder="Phone Number"
            className="form-input"
          />
          {errors.phoneNumber && <span className="form-error">{errors.phoneNumber}</span>}
          <input
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="Address"
            className="form-input"
          />
          {errors.address && <span className="form-error">{errors.address}</span>}
          <input
            value={zipcode}
            onChange={e => setZipcode(e.target.value)}
            placeholder="Zipcode"
            className="form-input"
          />
          {errors.zipcode && <span className="form-error">{errors.zipcode}</span>}
          <button type="submit" className="form-btn">Register</button>
        </form>
        <div className="form-links">
          <Link to="/login" className="form-link">Already have an account? Sign in</Link>
          <Link to="/forgot-password" className="form-link">Forgot password?</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
