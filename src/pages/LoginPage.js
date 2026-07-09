// Add state for forgot password
const [showForgotModal, setShowForgotModal] = useState(false);
const [forgotEmail, setForgotEmail] = useState('');
const [otpSent, setOtpSent] = useState(false);
const [otp, setOtp] = useState('');
const [resetToken, setResetToken] = useState('');
const [newPassword, setNewPassword] = useState('');
const [forgotStep, setForgotStep] = useState(1); // 1=email, 2=otp, 3=reset

// Add functions:
const handleForgotPassword = async () => {
    try {
        await api.post(`/api/auth/forgot-password?email=${forgotEmail}`);
        setOtpSent(true);
        setForgotStep(2);
    } catch (err) {
        setError(err.response?.data?.message || 'Failed to send OTP');
    }
};

const handleVerifyOtp = async () => {
    try {
        const response = await api.post(`/api/auth/verify-otp?email=${forgotEmail}&otp=${otp}`);
        setResetToken(response.data.data);
        setForgotStep(3);
    } catch (err) {
        setError('Invalid OTP');
    }
};

const handleResetPassword = async () => {
    try {
        await api.post(`/api/auth/reset-password?token=${resetToken}&newPassword=${newPassword}`);
        alert('Password reset successfully! Please login.');
        setShowForgotModal(false);
        setForgotStep(1);
    } catch (err) {
        setError(err.response?.data?.message || 'Failed to reset password');
    }
};