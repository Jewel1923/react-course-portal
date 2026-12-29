import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'

const Footer = () => {
    return (
        <div class="footer-dark">
            <footer>
                <h1 className="company-name fs-1">Learn language Fluently</h1>
                <div class="container">
                    <div class="row">
                        <div class="col-sm-6 col-md-3 item">
                            <h3 className="text-warning">Services</h3>
                            <nav>
                                <Link to="/show">Learn Languages</Link> <br />
                                <Link to="/">Spoken English</Link> <br />
                                <Link to="/">Writing Skills</Link>
                            </nav>
                        </div>
                        <div class="col-sm-6 col-md-3 item">
                            <h3 className="text-warning">About</h3>
                            <nav>
                                <Link to="/show">Website</Link> <br />
                                <Link to="/">Tutors</Link> <br />
                                <Link to="/">Support</Link>
                            </nav>


                        </div>
                        <div class="col-md-6 item text">
                            {/* <h2>Fluent</h2>
                            <p>Learning with Fluent is fun, and research shows that it works! With quick, bite-sized lessons, you’ll earn points and unlock new levels while gaining real-world communication skills.</p> */}
                            <h3 className="text-warning" >Contact</h3>
                            <p>Phone:01772929***</p>
                            <p>Email: fluent@yahoo.com</p>
                            <address>Diabari,Uttara,Dhaka-1230</address>
                        </div>

                        <div class="col item social mt-5"><a href="#"><i class="icon ion-social-facebook"></i></a><a href="#"><i class="icon ion-social-twitter"></i></a><a href="#"><i class="icon ion-social-snapchat"></i></a><a href="#"><i class="icon ion-social-instagram"></i></a></div>
                    </div>
                    <p class="copyright">Fluent Language Learning © 2021</p>
                </div>
            </footer>
        </div>
    );
};

export default Footer;