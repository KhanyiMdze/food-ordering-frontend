import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { GiHamburger } from 'react-icons/gi';

function HomePage() {
    const [categories, setCategories] = useState([]);
    const [featuredItems, setFeaturedItems] = useState([]);
    const { addToCart } = useCart();

    useEffect(() => {
        fetchCategories();
        fetchFeaturedItems();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:8085/api/categories');
            const data = await response.json();
            setCategories(data.data || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchFeaturedItems = async () => {
        try {
            const response = await fetch('http://localhost:8085/api/menu?page=0&size=4');
            const data = await response.json();
            setFeaturedItems(data.data?.content || []);
        } catch (error) {
            console.error('Error fetching menu:', error);
        }
    };

    const handleAddToCart = (item) => {
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            imageUrl: item.imageUrl
        });
        alert(`${item.name} added to cart!`);
    };

    const categoryImages = {
        'Fast Food': 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop',
        'Pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        'Drinks': 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&h=300&fit=crop',
        'Desserts': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
        'Salads': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop'
    };

    const getImageUrl = (item) => {
        if (item.imageUrl && item.imageUrl !== 'https://placehold.co/300') {
            return item.imageUrl;
        }
        return `https://via.placeholder.com/300x200/ff6b00/white?text=${item.name}`;
    };

    return (
        <>
            {/* Hero Section */}
            <div
                className="py-5 text-white position-relative"
                style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1600&h=500&fit=crop)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    minHeight: '350px'
                }}
            >
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{ background: 'rgba(0,0,0,0.55)' }}
                ></div>
                <Container className="position-relative py-5 text-center">
                    <h1 className="display-2 fw-bold d-flex align-items-center justify-content-center gap-3">
                        <GiHamburger size={56} /> Craving Something?
                    </h1>
                    <p className="lead fs-3">Order your favorite food and get it delivered fast!</p>
                    <Button as={Link} to="/menu" variant="light" size="lg" className="mt-3 rounded-pill px-5">
                        Browse Menu
                    </Button>
                </Container>
            </div>

            <Container className="py-5">
                {/* Categories */}
                <h2 className="mb-4 fw-bold">Explore Categories</h2>
                <Row className="mb-5 g-4">
                    {categories.map(category => {
                        const imageUrl = categoryImages[category.name] || 'https://via.placeholder.com/400x300/ff6b00/white?text=' + category.name;
                        return (
                            <Col key={category.id} md={2} sm={4} xs={6}>
                                <Card
                                    className="text-center h-100 border-0 shadow-sm category-card overflow-hidden"
                                    style={{ cursor: 'pointer' }}
                                    as={Link}
                                    to={`/menu?category=${category.id}`}
                                >
                                    <div style={{ position: 'relative', height: '120px', overflow: 'hidden' }}>
                                        <Card.Img
                                            src={imageUrl}
                                            alt={category.name}
                                            style={{
                                                height: '100%',
                                                width: '100%',
                                                objectFit: 'cover',
                                                transition: 'transform 0.3s ease'
                                            }}
                                            className="hover-scale"
                                            onError={(e) => {
                                                e.target.src = `https://via.placeholder.com/400x300/ff6b00/white?text=${category.name}`;
                                            }}
                                        />
                                        <div
                                            style={{
                                                position: 'absolute',
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                padding: '8px',
                                                background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                                                color: 'white',
                                                fontWeight: 'bold',
                                                fontSize: '14px'
                                            }}
                                        >
                                            {category.name}
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>

                {/* Featured Items */}
                <h2 className="mb-4 fw-bold">🔥 Featured Items</h2>
                <Row>
                    {featuredItems.map(item => (
                        <Col key={item.id} md={3} sm={6} className="mb-4">
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={getImageUrl(item)}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/300x200/ff6b00/white?text=' + item.name;
                                    }}
                                />
                                <Card.Body>
                                    <Card.Title className="fw-bold">{item.name}</Card.Title>
                                    <Card.Text className="text-muted small">
                                        {item.description || ''}
                                    </Card.Text>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold fs-5 text-primary">R{item.price}</span>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            className="rounded-pill px-3"
                                            onClick={() => handleAddToCart(item)}
                                        >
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