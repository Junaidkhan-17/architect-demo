import Link from "next/link";
import IMAGES from "./theme";
import Image from "next/image";

const Index2Footer = () => {
    const current = new Date().getFullYear();
    return (
        <footer className="site-footer style-2 overflow-hidden" id="footer">
            <Image src={IMAGES.Pattern3} className="circle-bg" alt="" />
            <Image src={IMAGES.Pattern3} className="circle-bg-2" alt=""/>
            <div className="footer-top line-img">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 col-lg-3 m-b40 aos-item aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="1000">
                            <div className="widget widget_getintuch">
                                <div className="widget-title">
                                    <h4 className="title">Contact Us</h4>
                                </div>
                                <ul>
                                    <li><i className="flaticon-placeholder" />1247/Plot No. 39, 15th Phase,  Colony, Kukatpally, Hyderabad</li>
                                    <li><i className="flaticon-telephone" />1800-121-3637<br/>+91 555 234-8765</li>
                                    <li><i className="flaticon-email" />info@gmail.com<br/>services@gmail.com</li>
                                </ul>
                                <Link className="btn-link style-2" href="#" scroll={false}>GET DIRECTIONS <i className="m-l5 las la-plus"></i></Link>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 m-b40 aos-item aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                            <div className="widget widget_links">
                                <div className="widget-title">
                                    <h4 className="title">Our Links</h4>
                                </div>
                                <ul>
                                    <li><Link href="/">Home</Link></li>
                                    <li><Link href="about-us">About Us</Link></li>
                                    <li><Link href="portfolio">Portfolio</Link></li>
                                    <li><Link href="services">Services</Link></li>
                                    <li><Link href="team">Team</Link></li>
                                    <li><Link href="blog-grid">Blogs</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 m-b40 aos-item aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                            <div className="widget widget_links">
                                <div className="widget-title">
                                    <h4 className="title">Services</h4>
                                </div>
                                <ul>
                                    <li><Link scroll={false} href="#">Architecture & Interior</Link></li>
                                    <li><Link scroll={false} href="#">Project Planning</Link></li>
                                    <li><Link scroll={false} href="#">Product Design</Link></li>
                                    <li><Link scroll={false} href="#">Custom Design</Link></li>
                                    <li><Link scroll={false} href="#">24x7 Suppoer</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 m-b40 aos-item aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
                            <div className="widget-title">
                                <h4 className="title">About Company</h4>
                            </div>
                            <p>Suspendisse condimentum vel dolor ut pulvinar. Nullam ac magna lacus. Duis volutpat consectetur purus, a dictum eros mollis ut. Curabitur erat enim, tempus in </p>
                            <ul className="social-list style-2">
                                <li><Link href="#" scroll={false}><i className="fab fa-facebook-f" /></Link></li>
                                <li><Link href="#" scroll={false}><i className="fab fa-instagram" /></Link></li>
                                <li><Link href="#" scroll={false}><i className="fab fa-twitter" /></Link></li>
                                <li><Link href="#" scroll={false}><i className="fab fa-youtube" /></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 text-lg-start"> 
                            <ul className="footer-link d-inline-block">
                                <li><Link href="#" scroll={false}>Privacy Policy</Link></li>
                                <li><Link href="#" scroll={false}>Team &amp; Condition</Link></li>
                            </ul>
                        </div>
                        <div className="col-lg-6 text-lg-end"> 
                            <span className="copyright-text">Copyright © {current} <Link href="https://dexignzone.com/" className="text-primary" target="_blank">DexignZone</Link> All rights reserved.</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Index2Footer;