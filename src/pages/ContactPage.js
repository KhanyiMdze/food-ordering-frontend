import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <Container className="py-5">
            <Row className="text-center mb-5">
                <Col>
                    <h1 className="display-4 fw-bold">Contact Us</h1>
                    <p className="lead text-muted">We'd love to hear from you</p>
                </Col>
            </Row>

            <Row className="g-4">
                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="p-4">
                            <h4 className="fw-bold mb-4">Send Us a Message</h4>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Your Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your name"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        placeholder="Your message here..."
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="w-100 rounded-pill">
                                    Send Message
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="p-4">
                            <h4 className="fw-bold mb-4">Get in Touch</h4>
                            <p className="text-muted">
                                <strong>📍 Address:</strong><br />
                                123 Food Street,<br />
                                Johannesburg, 2000
                            </p>
                            <p className="text-muted">
                                <strong>📞 Phone:</strong><br />
                                +27 82 123 4567
                            </p>
                            <p className="text-muted">
                                <strong>✉️ Email:</strong><br />
                                info@foodorder.co.za
                            </p>
                            <p className="text-muted">
                                <strong>🕐 Working Hours:</strong><br />
                                Mon - Fri: 8:00 AM - 10:00 PM<br />
                                Sat - Sun: 9:00 AM - 11:00 PM
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ContactPage;