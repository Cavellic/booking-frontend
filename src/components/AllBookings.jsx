import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Alert, Card } from 'react-bootstrap';
import './AllBookings.css'

const BeatLoader = () => (
    <div className="beat-loader-container">
        <div className="beat-loader">
            <div></div><div></div><div></div>
        </div>
    </div>
);

const AllBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const baseUrl = 'https://booking.burrayhr.com';

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await axios.get(`${baseUrl}/api/booking/`);
                setBookings(response.data);
                setLoading(false);
            } catch (err) {
                setError('There was an error fetching the registrations.');
                setLoading(false);
                console.error(err);
            }
        };

        fetchBookings();
    }, []);

    if (loading) {
        return <BeatLoader />;
    }

    if (error) {
        return (
            <div className="container mt-4">
                <Alert variant="danger">{error}</Alert>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <Card className="all-bookings-card">
                <Card.Header style={{marginLeft: 'auto', marginRight: 'auto'}} as="h2">All Registrations ({bookings.length})</Card.Header>
                <Card.Body>
                    {bookings.length === 0 ? (
                        <Alert variant="info">No registrations found.</Alert>
                    ) : (
                        <div className="table-responsive">
                            <Table striped bordered hover responsive className="mb-0">
                                <thead>
                                    <tr>
                                        
                                        <th>Full Name</th>
                                        <th>Email</th>
                                        <th>Phone Number</th>
                                        <th>Location</th>
                                        <th>Mode</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map((booking, index) => (
                                        <tr key={booking.id}>
                                            
                                            <td>{booking.full_name}</td>
                                            <td>{booking.email}</td>
                                            <td>{booking.phone_number}</td>
                                            <td>{booking.location}</td>
                                            <td>
                                                <span className={`badge bg-${booking.mode === 'physical' ? 'primary' : 'info'}`}>{booking.mode}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    )}
                </Card.Body>
            </Card>
        </div>
    );
};

export default AllBookings;
