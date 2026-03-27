'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useAuth } from '@/context/AuthContext';
import { X } from 'lucide-react';
import LoginForm from './LoginForm';
import TwoFactorForm from './TwoFactorForm';
import RegisterForm from './RegisterForm';
import ForgetPasswordForm from './ForgetPasswordForm';
import ResetPasswordForm from './ResetPasswordForm';
import SecurityOnboarding from './SecurityOnboarding';

const AuthOverlay = () => {
  const { isAuthOpen, setIsAuthOpen } = useAuth();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [step, setStep] = useState('login'); // login | 2fa | register | otp | forget-password | onboarding
  const [tempData, setTempData] = useState(null);

  const handleClose = () => {
    setIsAuthOpen(false);
    setStep('login');
    setTempData(null);
  };

  const onLoginSuccess = (data) => {
    if (data.type === 'unverified') {
      setTempData({ ...data, type: 'email_verification' });
      setStep('otp');
    } else {
      if (data['2fa_required']) {
        setTempData(data);
        setStep('2fa');
      } else {
        handleClose();
      }
    }

  };



  const Content = () => {
    return <>
      <Header onClose={handleClose} title={step === 'login' ? 'Welcome Back' : 'Security Verification'} />
      <div style={{ marginTop: '1.5rem' }}>
        {step === 'login' && (
          <LoginForm
            onSuccess={onLoginSuccess}
            onRegister={() => setStep('register')}
            onForgetPassword={() => setStep('forget-password')}
          />
        )}
        {step === 'register' && (
          <RegisterForm
            onSuccess={(data) => {
              setTempData({ ...data, type: 'register_email_verification' });
              setStep('otp_register');
            }}
            onSignIn={() => setStep('login')}
          />
        )}
        {step === 'otp_register' && (
          <TwoFactorForm
            data={{ ...tempData, type: 'register_email_verification' }}
            onSuccess={() => setStep('onboarding')}
            onBack={() => setStep('register')}
          />
        )}
        {step === 'otp' && (
          <TwoFactorForm
            data={{ ...tempData, type: 'email_verification' }}
            onSuccess={() => setStep('onboarding')}
            onBack={() => setStep('login')}
          />
        )}

        {step === '2fa' && (
          <TwoFactorForm data={tempData} onBack={() => setStep('login')} />
        )}


        {step === 'forget-password' && (
          <ForgetPasswordForm
            onSuccess={(email) => { setTempData({ email }); setStep('reset-password'); }}
            onBack={() => setStep('login')}
          />
        )}
        {step === 'reset-password' && (
          <ResetPasswordForm
            email={tempData?.email}
            onSuccess={() => setStep('login')}
            onBack={() => setStep('login')}
          />
        )}
        {step === 'onboarding' && (
          <SecurityOnboarding onComplete={handleClose} />
        )}
      </div>
    </>

  }


  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="overlay-container">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="overlay-backdrop"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.2)',
              backdropFilter: 'blur(8px)',
            }}
          />

          {isDesktop ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="modal-content glass-effect"
            >
              <Content />
            </motion.div>
          ) : (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 20, stiffness: 150 }}
              className="drawer-content glass-effect"
            >
              <div
                style={{
                  width: '40px',
                  height: '4px',
                  background: 'var(--border)',
                  borderRadius: '2px',
                  margin: '0 auto 1.5rem',
                }}
              />
              <Content />
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};

const Header = ({ title, onClose }) => {
  const getDisplayTitle = () => {
    switch (title) {
      case 'login': return 'Welcome Back';
      case 'register': return 'Create Account';
      case '2fa': return '2FA Verification';
      case 'otp': return 'Verify Email';
      case 'forget-password': return 'Reset Password';
      case 'onboarding': return 'Secure Your Account';
      default: return title;
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{getDisplayTitle()}</h2>
      <button onClick={onClose} style={{ color: 'var(--foreground)', opacity: 0.5 }}>
        <X size={24} />
      </button>
    </div>
  );
};

export default AuthOverlay;
