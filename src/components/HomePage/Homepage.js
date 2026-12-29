import React, { useEffect, useState } from 'react';

import './HomePage.css';

import Course from '../Courses/Course';
import { Button } from 'react-bootstrap';

const Homepage = () => {
    const [newCourses, setNewCourses] = useState([]);

    // courses to be rendered on the UI.
    const [displayNewCourses, setDisplayNewCourses] = useState([]);

    useEffect(() => {
        fetch('./courses.json')
            .then(res => res.json())
            .then(data => {
                setNewCourses(data);
                setDisplayNewCourses(data);
            });
    }, []);

    return (
        <>
            <article className="container">
                <h1 className="text-start text-dark m-5 fw-bold">Popular Courses:</h1>
                <div className="courses m-5">

                    {
                        displayNewCourses.map(course => {
                            if (course.key < 5) {
                                return (
                                    <div className="course col-4">
                                        <div>
                                            <div>
                                                <img src={course.img} alt="" />
                                            </div>
                                            <div>
                                                <h4 className="course-name">{course.name}</h4>
                                                <p>Price: {course.fee}</p>
                                                <p>Rating:{course.rating}</p>
                                                <p>Duration:{course.duration}</p>
                                                <br />
                                                <Button
                                                    variant="primary"
                                                > add to cart</Button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                        })
                    }
                </div>

            </article>
            <article className="container">
                <h1 className="my-5">Why will you choose our courses</h1>
                <div className="reasons">
                    <div className="col-4">
                        <h3>Make progress quickly</h3>
                        <p>Research shows our courses effectively and efficiently teach reading, listening, and speaking skills.</p>
                        <br />
                        <br />
                        <h3>Personalized learning</h3>
                        <p>Combining the best of AI and language science, lessons are tailored to help you learn at just the right level and pace.</p>


                    </div>
                    <div className="col-4 text-center">
                        <img src="https://static.vecteezy.com/system/resources/previews/001/879/546/non_2x/metaphors-of-burden-of-education-costs-students-carry-heavy-books-looking-for-education-funding-free-school-scholarship-program-illustration-graphic-design-card-banner-brochure-flyer-free-vector.jpg" className="img-fluid" alt="" />
                    </div>
                    <div className="col-4">
                        <h3>Stay motivated</h3>
                        <p>We make it easy to form a habit of language learning, with game-like features, fun challenges, and reminders from our friendly mascot, Duo the owl.</p>
                        <br />
                        <br />
                        <h3>Have fun with it!</h3>
                        <p>Effective learning doesn’t have to be boring! Build your skills each day with engaging exercises and playful characters.
                        </p>
                    </div>
                </div>
            </article>
        </>
    );
};

export default Homepage;