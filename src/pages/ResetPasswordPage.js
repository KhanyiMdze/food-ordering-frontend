import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { FaKey } from 'react-icons/fa';
import api from '../services/api';

function ResetPasswordPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const email = searchParams.get('email') || '';

    const [step, setStep] = useState(1);
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [resetToken, setResetToken] = useState('');

    useEffect(() => {
        console.log('🔑 Token from URL:', token);
        console.log('📧 Email from URL:', email);
        if (!token) {
            setError('Invalid or missing reset token. Please request a new link.');
        }
    }, [token]);

    const handleVerifyOtp = async () => {
        setError('');
        setSuccess('');
        setLoading(true);

        console.log('📤 Sending OTP verification for:', email);
        console.log('🔑 OTP entered:', otp);

        try {
            const response = await api.post(`/api/auth/verify-otp?email=${encodeURIComponent(email)}&otp=${otp}`);
            console.log('✅ OTP verification response:', response);

            // Check if response is successful
            if (response.status === 200 && response.data?.data) {
                const receivedToken = response.data.data;
                setResetToken(receivedToken);
                setSuccess('OTP verified! Set your new password.');
                setStep(2);
                console.log('🔄 Step changed to 2, resetToken:', receivedToken);
            } else {
                // Unexpected response structure
                setError('Unexpected response from server. Please try again.');
                console.warn('⚠️ Unexpected response structure:', response);
            }
        } catch (err) {
            console.error('❌ OTP verification error:', err);
            const errorMessage = err.response?.data?.message || err.message || 'Invalid OTP. Please try again.';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setError('');
        setLoading(true);

        try {
            console.log('📤 Resetting password with token:', resetToken);
            await api.post(`/api/auth/reset-password?token=${resetToken}&newPassword=${newPassword}`);
            setSuccess('Password reset successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            console.error('❌ Password reset error:', err);
            setError(err.response?.data?.message || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <Container className="py-5 text-center">
                <Alert variant="danger">
                    <h5>Invalid Reset Link</h5>
                    <p>The link you used is invalid or has expired. Please request a new one.</p>
                    <Button as={Link} to="/forgot-password" variant="primary" className="rounded-pill px-4">
                        Request New Link
                    </Button>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={6} lg={5}>
                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-5">
                            <div className="text-center mb-4">
                                <div className="display-4 text-primary mb-3">
                                    <FaKey />
                                </div>
                                <h2 className="fw-bold">Reset Password</h2>
                                <p className="text-muted">
                                    {step === 1
                                        ? 'Enter the OTP sent to your registered phone number.'
                                        : 'Create a new password for your account.'}
                                </p>
                            </div>

                            {error && <Alert variant="danger">{error}</Alert>}
                            {success && <Alert variant="success">{success}</Alert>}

                            {step === 1 && (
                                <Form>
                                    <Form.Group className="mb-3">
                                        <Form.Label>OTP Code</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            placeholder="Enter 6-digit OTP"
                                            maxLength={6}
                                            required
                                            disabled={loading}
                                        />
                                        <Form.Text className="text-muted">
                                            Check your phone for the OTP (check the backend console).
                                        </Form.Text>
                                    </Form.Group>
                                    <Button
                                        variant="primary"
                                        className="w-100 rounded-pill py-2"
                                        onClick={handleVerifyOtp}
                                        disabled={loading || otp.length < 6}
                                    >
                                        {loading ? (
                                            <>
                                                <Spinner as="span" animation="border" size="sm" className="me-2" />
                                                Verifying...
                                            </>
                                        ) : (
                                            'Verify OTP'
                                        )}
                                    </Button>
                                    <div className="text-center mt-3">
                                        <Link to="/forgot-password" className="text-muted small">
                                            ← Back to request a new OTP
                                        </Link>
                                    </div>
                                </Form>
                            )}

                            {step === 2 && (
                                <Form>
                                    <Form.Group className="mb-3">
                                        <Form.Label>New Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Enter new password (min 6 characters)"
                                            minLength={6}
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Confirm New Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm your new password"
                                            required
                                            disabled={loading}
                                        />
                                    </Form.Group>
                                    <Button
                                        variant="success"
                                        className="w-100 rounded-pill py-2"
                                        onClick={handleResetPassword}
                                        disabled={loading || newPassword.length < 6 || newPassword !== confirmPassword}
                                    >
                                        {loading ? (
                                            <>
                                                <Spinner as="span" animation="border" size="sm" className="me-2" />
                                                Resetting...
                                            </>
                                        ) : (
                                            'Reset Password'
                                        )}
                                    </Button>
                                    <div className="text-center mt-3">
                                        <Button
                                            variant="link"
                                            className="text-muted small"
                                            onClick={() => { setStep(1); setError(''); setSuccess(''); }}
                                            disabled={loading}
                                        >
                                            ← Back to OTP
                                        </Button>
                                    </div>
                                </Form>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ResetPasswordPage;