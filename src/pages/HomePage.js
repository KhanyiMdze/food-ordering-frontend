import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../services/api';

function HomePage() {
    const [categories, setCategories] = useState([]);
    const [featuredItems, setFeaturedItems] = useState([]);

    useEffect(() => {
        // Fetch categories
        api.get('/api/categories')
            .then(res => setCategories(res.data.data || []))
            .catch(err => console.error('Error fetching categories:', err));

        // Fetch featured items
        api.get('/api/menu?page=0&size=4')
            .then(res => {
                const content = res.data.data?.content || [];
                setFeaturedItems(content);
            })
            .catch(err => console.error('Error fetching menu:', err));
    }, []);

    return (
        <>
            {/* Hero Section */}
            <div className="bg-primary text-white py-5" style={{ background: 'linear-gradient(135deg, #ff6b00, #ff8c00)' }}>
                <Container className="py-5 text-center">
                    <h1 className="display-2 fw-bold">🍔 Craving Something?</h1>
                    <p className="lead fs-3">Order your favorite food and get it delivered fast!</p>
                    <Button as={Link} to="/menu" variant="light" size="lg" className="mt-3 rounded-pill px-5">
                        Browse Menu
                    </Button>
                </Container>
            </div>

            <Container className="py-5">
                {/* Categories */}
                <h2 className="mb-4 fw-bold">Explore Categories</h2>
                <Row className="mb-5">
                    {categories.map(category => (
                        <Col key={category.id} md={2} sm={4} xs={6} className="mb-3">
                            <Card className="text-center h-100 border-0 shadow-sm category-card">
                                <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                                    <div className="display-4 mb-2">
                                        {category.name === 'Fast Food' && '🍔'}
                                        {category.name === 'Pizza' && '🍕'}
                                        {category.name === 'Drinks' && '🥤'}
                                        {category.name === 'Desserts' && '🍰'}
                                        {category.name === 'Salads' && '🥗'}
                                    </div>
                                    <Card.Title className="fs-6">{category.name}</Card.Title>
                                    <Button
                                        as={Link}
                                        to={`/menu?category=${category.id}`}
                                        variant="outline-primary"
                                        size="sm"
                                        className="mt-2 rounded-pill"
                                    >
                                        View
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* Featured Items */}
                <h2 className="mb-4 fw-bold">🔥 Featured Items</h2>
                <Row>
                    {featuredItems.map(item => (
                        <Col key={item.id} md={3} sm={6} className="mb-4">
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={item.imageUrl || 'https://placehold.co/300x200/ff6b00/white?text=Food'}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                                <Card.Body>
                                    <Card.Title className="fw-bold">{item.name}</Card.Title>
                                    <Card.Text className="text-muted small">
                                        {item.description || ''}
                                    </Card.Text>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold fs-5 text-primary">R{item.price}</span>
                                        <Button variant="primary" size="sm" className="rounded-pill px-3">
                                            Add to Cart
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* Call to Action */}
                <div className="text-center py-5 mt-4">
                    <h3 className="fw-bold">Hungry for more?</h3>
                    <Button as={Link} to="/menu" variant="primary" size="lg" className="rounded-pill px-5">
                        View Full Menu
                    </Button>
                </div>
            </Container>
        </>
    );
}

export default HomePage;