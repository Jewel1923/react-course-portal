import React, { useEffect, useState } from 'react';

import './ShowCourses.css';

import Course from '../Courses/Course';

const ShowCourses = () => {
    const [courses, setcourses] = useState([]);

    // courses to be rendered on the UI.
    const [displayCourses, setDisplayCourses] = useState([]);

    useEffect(() => {
        fetch('./courses.json')
            .then(res => res.json())
            .then(data => {
                setcourses(data);
                setDisplayCourses(data);
            });
    }, []);

    return (
        <>
            <h3 className="fw-bold fs-1 my-5">Available Courses:</h3>

            <div className="product-container">
                {
                    displayCourses.map(course => <Course
                        key={course.key}
                        course={course}

                    >
                    </Course>)
                }
            </div>

        </>
    );
};

export default ShowCourses;