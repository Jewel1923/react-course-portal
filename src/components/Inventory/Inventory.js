import React from 'react';
import { Button, Form } from 'react-bootstrap';
import './Support.css'

const Inventory = () => {
    return (
        <div className=" support-form">
            <h1>What can we help you?</h1>
            <div className="w-50 mx-auto my-5">
                <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label className="fw-bold">Email address</Form.Label>
                        <Form.Control type="email" placeholder="Email Address" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                        <Form.Label className="fw-bold">Message</Form.Label>
                        <Form.Control as="textarea" placeholder="Message" rows={3} />
                    </Form.Group>
                    <Button variant="primary">Submit</Button>
                </Form>
            </div>
        </div>
    );
};

export default Inventory;