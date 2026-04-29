import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useFormData } from '../hooks/useFormData';
import Step1Form from './Step1Form';
import Step2Form from './Step2Form';
import './Register.css';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, updateField] = useFormData({
    username: '', password: '', verifyPassword: '', name: '',
    email: '', phone: '', street: '', suite: '',
    city: '', zipcode: '', lat: '', lng: '',
    companyName: '', catchPhrase: '', bs: ''
  });
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  return (
      <div className="register-card">
        <div className="register-header">
          <h2 className="register-title">Register</h2>
          <div className="step-indicator">Step {step} of 2</div>
        </div>

        {step === 1 && <Step1Form formData={formData} updateField={updateField} onNext={() => setStep(2)} />}
        {step === 2 && <Step2Form formData={formData} updateField={updateField} onBack={() => setStep(1)} />}

        <div className="login-link-container">
          <span className="login-link-text">Already have an account? </span>
          <Link to="/login" className="login-link">Login here</Link>
        </div>
      </div>
  );
};

export default Register;