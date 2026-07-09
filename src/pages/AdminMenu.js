import React, { useEffect, useState } from 'react';
import { Container, Card, Table, Button, Modal, Form, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AdminMenu() {
    const navigate = useNavigate();
    const [menuItems, setMenuItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        categoryId: ''
    });

    useEffect(() => {
        const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]');
        if (!userRoles.includes('ADMIN')) {
            navigate('/');
            return;
        }
        fetchData();
    }, [navigate]);

    const fetchData = () => {
        Promise.all([
            api.get('/api/menu?page=0&size=100'),
            api.get('/api/categories')
        ])
            .then(([menuRes, categoriesRes]) => {
                setMenuItems(menuRes.data.data?.content || []);
                setCategories(categoriesRes.data.data || []);
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to load data');
                setLoading(false);
            });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/api/menu/${id}`);
            fetchData();
        } catch (err) {
            alert('Failed to delete menu item');
        }
    };

    const handleSave = async () => {
        try {
            if (editingItem) {
                await api.put(`/api/menu/${editingItem.id}`, formData);
            } else {
                await api.post('/api/menu', formData);
            }
            setShowModal(false);
            setEditingItem(null);
            setFormData({ name: '', description: '', price: '', imageUrl: '', categoryId: '' });
            fetchData();
        } catch (err) {
            alert('Failed to save menu item');
        }
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            description: item.description || '',
            price: item.price,
            imageUrl: item.imageUrl || '',
            categoryId: item.categoryId || ''
        });
        setShowModal(true);
    };

    if (loading) return <Container className="py-5"><p>Loading...</p></Container>;

    return (
        <Container className="py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold">Manage Menu</h1>
                <Button onClick={() => { setEditingItem(null); setFormData({ name: '', description: '', price: '', imageUrl: '', categoryId: '' }); setShowModal(true); }}>
                    ➕ Add Menu Item
                </Button>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <Table striped hover responsive>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {menuItems.map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>
                                    {item.imageUrl && (
                                        <img src={item.imageUrl} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                                    )}
                                </td>
                                <td>{item.name}</td>
                                <td>R{item.price}</td>
                                <td>{item.categoryName || '-'}</td>
                                <td>
                                    <Button size="sm" variant="outline-primary" onClick={() => openEditModal(item)}>
                                        Edit
                                    </Button>
                                    {' '}
                                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(item.id)}>
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            {/* Add/Edit Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Name *</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Price *</Form.Label>
                                    <Form.Control
                                        type="number"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category *</Form.Label>
                                    <Form.Control
                                        as="select"
                                        value={formData.categoryId}
                                        onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Category...</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </Form.Control>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Image URL</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.imageUrl}
                                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                placeholder="https://images.unsplash.com/..."
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSave}>
                        {editingItem ? 'Update' : 'Create'}
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default AdminMenu;