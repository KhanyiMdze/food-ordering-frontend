import React, { useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaGlobe } from 'react-icons/fa';

function LanguagePage() {
    const [selected, setSelected] = useState('English');

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'af', name: 'Afrikaans' },
        { code: 'zu', name: 'isiZulu' },
        { code: 'xh', name: 'isiXhosa' },
        { code: 'st', name: 'Sesotho' },
    ];

    return (
        <Container className="py-5">
            <h1 className="fw-bold d-flex align-items-center gap-3 mb-4">
                <FaGlobe /> Language
            </h1>
            <p className="text-muted mb-4">Choose your preferred language</p>

            <Row className="g-3">
                {languages.map(lang => (
                    <Col key={lang.code} md={4} sm={6}>
                        <Card
                            className={`border-0 shadow-sm text-center ${selected === lang.name ? 'border-primary border-2' : ''}`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelected(lang.name)}
                        >
                            <Card.Body className="py-3">
                                <h5 className="fw-bold">{lang.name}</h5>
                                {selected === lang.name && (
                                    <div className="text-primary">✅ Selected</div>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <div className="mt-4">
                <Button variant="primary" className="rounded-pill px-4">
                    Save Preference
                </Button>
                <span className="text-muted ms-3">(This is a demo – language switching is not fully implemented)</span>
            </div>
        </Container>
    );
}

export default LanguagePage;