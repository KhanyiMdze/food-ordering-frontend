import React, { useEffect, useState } from 'react';
import { Container, Card, Table, Button, Badge, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AdminUsers() {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        // Check if user is ADMIN
        const userRoles = JSON.parse(localStorage.getItem('userRoles') || '[]');
        if (!userRoles.includes('ADMIN')) {
            navigate('/');
            return;
        }
        fetchUsers();
    }, [navigate]);

    const fetchUsers = () => {
        setLoading(true);
        api.get('/api/admin/users')
            .then(res => {
                setUsers(res.data.data || []);
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to load users');
                setLoading(false);
            });
    };

    const toggleActive = (userId, currentActive) => {
        if (!window.confirm(`Are you sure you want to ${currentActive ? 'deactivate' : 'activate'} this user?`)) return;
        setUpdating(true);
        api.patch(`/api/admin/users/${userId}/toggle-active`)
            .then(res => {
                const updatedUser = res.data.data;
                setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
                setUpdating(false);
            })
            .catch(err => {
                alert('Failed to update user status');
                setUpdating(false);
            });
    };

    const promoteToAdmin = (userId) => {
        if (!window.confirm('Promote this user to ADMIN?')) return;
        setUpdating(true);
        api.patch(`/api/admin/users/${userId}/promote`)
            .then(res => {
                const updatedUser = res.data.data;
                setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
                setUpdating(false);
            })
            .catch(err => {
                alert('Failed to promote user');
                setUpdating(false);
            });
    };

    const demoteFromAdmin = (userId) => {
        if (!window.confirm('Demote this user from ADMIN?')) return;
        setUpdating(true);
        api.patch(`/api/admin/users/${userId}/demote`)
            .then(res => {
                const updatedUser = res.data.data;
                setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
                setUpdating(false);
            })
            .catch(err => {
                alert('Failed to demote user');
                setUpdating(false);
            });
    };

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading users...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert variant="danger">{error}</Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-4">Registered Users</h1>
            <p className="text-muted mb-4">Manage all registered users of the system</p>

            <Card className="border-0 shadow-sm">
                <Card.Body>
                    <Table striped hover responsive>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Roles</th>
                            <th>Status</th>
                            <th>Registered</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phoneNumber || '-'}</td>
                                <td>
                                    {user.roles.map(role => (
                                        <Badge key={role} bg={role === 'ADMIN' ? 'danger' : 'secondary'} className="me-1">
                                            {role}
                                        </Badge>
                                    ))}
                                </td>
                                <td>
                                    <Badge bg={user.active ? 'success' : 'danger'}>
                                        {user.active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </td>
                                <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</td>
                                <td>
                                    <Button
                                        size="sm"
                                        variant={user.active ? 'outline-danger' : 'outline-success'}
                                        className="me-1"
                                        onClick={() => toggleActive(user.id, user.active)}
                                        disabled={updating}
                                    >
                                        {user.active ? 'Deactivate' : 'Activate'}
                                    </Button>
                                    {user.roles.includes('ADMIN') ? (
                                        <Button
                                            size="sm"
                                            variant="outline-warning"
                                            onClick={() => demoteFromAdmin(user.id)}
                                            disabled={updating}
                                        >
                                            Demote
                                        </Button>
                                    ) : (
                                        <Button
                                            size="sm"
                                            variant="outline-primary"
                                            onClick={() => promoteToAdmin(user.id)}
                                            disabled={updating}
                                        >
                                            Make Admin
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </Table>
                    {users.length === 0 && (
                        <div className="text-center py-4">
                            <p className="text-muted">No users registered yet.</p>
                        </div>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
}

export default AdminUsers;