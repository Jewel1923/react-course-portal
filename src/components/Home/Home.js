import React from 'react';
import './Home.css'

const Home = () => {
    return (
        <div className="header pt-5">
            {/* header section  */}

            <article className="d-flex flex-row">
                <div className="text-start margin w-75">
                    <h4>The free, fun, and effective way </h4>
                    <h1 className="display-1"> To learn a language!</h1>
                    <p className="my-5">Combining the best of AI and language science, lessons are tailored to help you learn at just the right level and pace.e make it easy to form a habit of language learning, with game-like features, fun challenges, and reminders from our friendly mascot, Duo the owl.</p>
                </div>
                <div>
                    <img className="img-fluid w-75" src="https://static.vecteezy.com/system/resources/previews/001/925/933/non_2x/university-education-concept-free-vector.jpg" alt="" />
                </div>

            </article >
        </div>
    );
};

export default Home;