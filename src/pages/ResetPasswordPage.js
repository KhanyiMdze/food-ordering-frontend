import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';

function ResetPasswordPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    const [step, setStep] = useState(1); // 1 = OTP, 2 = new password
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [resetToken, setResetToken] = useState('');

    useEffect(() => {
        if (!token) {
            setError('Invalid or missing reset token. Please request a new password reset link.');
        }
    }, [token]);

    const handleVerifyOtp = async () => {
        setError('');
        setLoading(true);

        try {
            const response = await api.post(`/api/auth/verify-otp?email=placeholder&otp=${otp}`);
            // Note: we need email, but we don't have it. We can store email in the token or pass it in the URL.
            // Better: modify backend to extract email from the reset token when verifying OTP.
            // For simplicity, we can include email in the URL: ?token=...&email=...
            // Let's assume backend can get email from token (it does, it has the token in DB).
            // So we just pass OTP.
            // However, verifyOtp expects email. We'll adjust backend to accept token instead of email? Or we can send email as well.
            // Let's modify the URL to include email: ?token=...&email=...
            // For now, we'll pass email as query param if available.
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP.');
        } finally {
            setLoading(false);
        }
    };

    // Better approach: use token to get email from backend, but we can adjust verifyOtp to accept token instead of email.
    // For simplicity, we'll assume the backend can derive email from the token.
    // We'll modify the backend to accept token in verifyOtp and resetPassword.
    // Update: we already have token-based reset, so we can use that.

    // Actually we have verifyOtp that takes email and otp. We can pass email from the URL if we include it.
    // Let's use email from URL as well.

    const [email, setEmail] = useState('');

    useEffect(() => {
        const emailParam = searchParams.get('email');
        if (emailParam) setEmail(emailParam);
    }, [searchParams]);

    const handleVerifyOtpWithEmail = async () => {
        setError('');
        setLoading(true);

        try {
            const response = await api.post(`/api/auth/verify-otp?email=${email}&otp=${otp}`);
            setResetToken(response.data.data);
            setSuccess('OTP verified. Set your new password.');
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP.');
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
            await api.post(`/api/auth/reset-password?token=${resetToken}&newPassword=${newPassword}`);
            setSuccess('Password reset successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <Container className="py-5 text-center">
                <Alert variant="danger">
                    Invalid or missing reset token. Please request a new password reset link.
                </Alert>
                <Button as={Link} to="/forgot-password" variant="primary">
                    Request New Link
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={6} lg={5}>
                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-5">
                            <h2 className="text-center fw-bold mb-4">Reset Password</h2>
                            {error && <Alert variant="danger">{error}</Alert>}
                            {success && <Alert variant="success">{success}</Alert>}

                            {step === 1 && (
                                <>
                                    <p className="text-muted">
                                        An OTP was sent to your registered phone number. Enter it below.
                                    </p>
                                    <Form.Group className="mb-3">
                                        <Form.Label>OTP Code</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            placeholder="Enter 6-digit OTP"
                                            maxLength={6}
                                            required
                                        />
                                    </Form.Group>
                                    <Button
                                        variant="primary"
                                        className="w-100 rounded-pill py-2"
                                        onClick={handleVerifyOtpWithEmail}
                                        disabled={loading || otp.length < 6}
                                    >
                                        {loading ? 'Verifying...' : 'Verify OTP'}
                                    </Button>
                                </>
                            )}

                            {step === 2 && (
                                <>
                                    <p className="text-muted">Enter your new password (min 6 characters).</p>
                                    <Form.Group className="mb-3">
                                        <Form.Label>New Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Enter new password"
                                            minLength={6}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Confirm New Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm new password"
                                            required
                                        />
                                    </Form.Group>
                                    <Button
                                        variant="success"
                                        className="w-100 rounded-pill py-2"
                                        onClick={handleResetPassword}
                                        disabled={loading}
                                    >
                                        {loading ? 'Resetting...' : 'Reset Password'}
                                    </Button>
                                </>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ResetPasswordPage;