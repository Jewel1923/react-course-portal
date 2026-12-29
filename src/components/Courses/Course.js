import React from 'react';

import './Course.css';

import { Button } from 'react-bootstrap';
const Course = (props) => {
    // console.log(props);
    const { name, img, fee, rating, duration } = props.course;

    return (
        <div className="course col-4">
            <div>
                <div>
                    <img src={img} alt="" />
                </div>
                <div>
                    <h4 className="course-name">{name}</h4>
                    <p>Price: {fee}</p>
                    <p>Rating:{rating}</p>
                    <p>Duration:{duration}</p>
                    <br />
                    <Button
                        variant="primary"
                    > add to cart</Button>
                </div>
            </div>
        </div>
    );
};

export default Course;