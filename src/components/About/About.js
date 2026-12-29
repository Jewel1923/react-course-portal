import React from 'react';
import './About.css'

const About = () => {
    return (
        <div className="container">
            <div className="about-section d-flex justify-content-center flex-row  mx-auto">
                <div>
                    <h3 className="text-success headings">Our Mission</h3>
                    <p>We’re here to develop the best education in the world and make it universally available. Our global team works together to make language learning fun, free, and effective for anyone who wants to learn, wherever they are.</p>
                </div>
                <div>
                    <img src="https://static.vecteezy.com/system/resources/previews/001/925/925/non_2x/educational-web-seminar-concept-free-vector.jpg" width="300px" height="200px" alt="" />
                </div>
            </div>
            <div className="about-section d-flex justify-content-center flex-row  mx-auto">
                <div>
                    <h3 className="text-success headings">our offices</h3>
                    <p>We’re headquartered in Pittsburgh, Pennsylvania. Called the City of Bridges, it’s where we’re making language learning a bridge to opportunity for millions around the world. We also have offices in New York, Seattle, Beijing, and Berlin.</p>
                </div>
                <div>
                    <img src="https://careers.duolingo.com/fb69d395d43f01b3d929.svg" width="300px" height="200px" alt="" />
                </div>
            </div>
            <div className="about-section d-flex justify-content-center flex-row  mx-auto">
                <div>
                    <h3 className="text-success headings">our teams</h3>
                    <p>From engineering to animation, data science to design, we collaborate cross-functionally to make learning fun.</p>
                </div>
                <div>
                    <img src="https://d35aaqx5ub95lt.cloudfront.net/images/about/5657b85e0f1ef9223dd7ba0c0578d9e5.svg" width="300px" height="200px" alt="" />
                </div>
                <div>
                    <ul class="_2TR3t"><li class="_18GH9 tGFGO">Business Development : 8%</li><li class="V-CVJ tGFGO">Marketing: 8%</li><li class="_1_9UO tGFGO">Learning : 8%</li><li class="_1RAFC tGFGO">Design : 10%</li><li class="_17yjt tGFGO">Product Management : 10%</li><li class="_15-jW tGFGO">People &amp; Finance : 11%</li><li class="_2PPL9 tGFGO">Engineering : 45%</li></ul>
                </div>

            </div>
            <hr />
            <div>
                <h1 className="my-5 fw-bold fs-1">We empathize with all our learners <br /> no matter how they are learning.</h1>
                <p>We offer podcasts, stories, and live events around the world across devices old and new.</p></div>
            <div className="container mx-auto"><img src="https://d35aaqx5ub95lt.cloudfront.net/images/about/f5f0a91f3e2bcbba912f3a0bf4d8f666.svg" alt="" /></div>

        </div>
    );
};

export default About;