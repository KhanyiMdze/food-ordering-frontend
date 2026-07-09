import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';

function ResetPasswordPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const email = searchParams.get('email') || '';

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
                                        onClick={handleVerifyOtp}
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