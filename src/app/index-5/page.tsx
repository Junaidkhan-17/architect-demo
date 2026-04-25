"use client"
import Image from 'next/image';
import { motion } from "framer-motion";
import IMAGES from '../../component/theme';
import CountUp from 'react-countup';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Index5LatestGallery from '../../element/Index5LatestGallery';
import Index5Testimonial from '../../element/Index5Testimonial';
import Index5BlogSlider from '../../element/Index5BlogSlider';
import Index6Footer from '../../component/Index6Footer';
import Index5banerSlider from '../../element/Index5banerSlider';
import Header6 from '../../component/Header6';

const CardDetails = [
    {title:'Interior Design', icon:'flaticon-blueprint-1'},
    {title:'Construction', icon:'flaticon-blueprint'},
    {title:'Architecture', icon:'flaticon-home'},
    {title:'24X7 Support', icon:'flaticon-interior-design'},
];

const teamdataBlog = [
    { title:'Jakob Bothman', post:'Software Developer', image:IMAGES.TeamPic9},
    { title:'Lindsey Botosh', post:'Designer', image:IMAGES.TeamPic10},
    { title:'Andrey Carol', post:'Programmer', image:IMAGES.TeamPic11},
    { title:'Kaylynn Donin', post:'Developer', image:IMAGES.TeamPic12},
];

const Index5 = () => {
    const [activeCard, setActiveCard] = useState<string>("Interior Design");
    useEffect(() => {       
        const body = document.querySelector('body') as HTMLBodyElement;       
        const newColor = "color_3"
        body.setAttribute('data-color', newColor);       
        return () => {        
            body.removeAttribute('data-color');        
        }
    }, []);
    return (
        <>
            <div className="page-wraper">
                <Header6 />
                <div className="page-content bg-white">
                    <Index5banerSlider />
                    <section className="style-2 position-relative " data-name="About Us">
                        <div className="container">
                            <div className="row about-bx4 align-items-center">
                                <div className="col-lg-5">
                                    <div className="row align-items-end">
                                        <div className="col-6 m-b30">
                                            <div className="dz-media style-1">
                                                <div className="img1  aos-item ">
                                                    <Image src={IMAGES.AboutPic6} alt="" data-aos="fade-down" data-aos-duration="800" data-aos-delay="400" />
                                                </div>
                                            </div>	
                                        </div>
                                        <div className="col-6 m-b30">
                                            <div className="dz-media">
                                                <div className="img2  aos-item ">
                                                    <Image src={IMAGES.AboutPic7} alt="" data-aos="fade-down" data-aos-duration="800" data-aos-delay="400" />
                                                </div>
                                            </div>	
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7  aos-item" data-aos="fade-in" data-aos-duration="800" data-aos-delay="400">
                                    <h4 className="title">We Design & Create Best Architect Around The World With Inspiration</h4>
                                    <Link href="/contact-us" className="btn shadow-primary btn-primary btn-sm">CONTACT  US</Link>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="content-inner">
                        <div className="container">
                            <div className="row about-bx3">
                                <div className="col-lg-6 m-b30 aos-item" data-aos="fade-in" data-aos-duration="800" data-aos-delay="400">
                                    <div className="section-head style-2">
                                        <h2 className="title">We Provide You The Best<span className="text-primary">Experience </span></h2>
                                        <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>	
                                    </div>
                                    <Link href="/blog-details" className="view-more-btn">
                                        <span className="text">View More Product</span>
                                        <span className="line"></span>
                                        <span className="btn-icon bg-primary"><i className="las la-long-arrow-alt-right" /></span>
                                    </Link>
                                </div>
                                <div className="col-lg-6 m-b30">
                                    <div className="dz-media">
                                        <Image src={IMAGES.AboutPic5} alt=""  data-aos="fade-down" data-aos-duration="800" data-aos-delay="400" />
                                        <div className="dz-info">
                                            <h2 className="Product text-primary">
                                                <CountUp end={180} duration={5} className='counter'/>+
                                            </h2>
                                            <h6 className="text">New Arrival  Product</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="content-inner-3 overflow-hidden bg-gray">
                        <div className="container">
                            <div className="section-head style-2 text-center">
                                <h2 className="title">What We <span className="text-primary">Provide</span></h2>
                                <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's </p>
                            </div>
                            <div className="row">
                                {CardDetails.map((item,ind)=>(
                                    <motion.div className="col-lg-3 col-md-6" key={ind}
                                        initial={{                                         
                                            rotateX : 90
                                        }}
                                        whileInView={{ 
                                            rotateX: 0
                                        }}
                                        transition={{ duration: 1 }} 
                                    >
                                        <div className={`icon-bx-wraper style-10 m-b30 p-a30 box-hover ${activeCard === item.title ? 'active' : ''}`}
                                            onMouseEnter={()=>setActiveCard(item.title)}
                                        >
                                            <div className="icon-bx-sm m-b20"> 
                                                <Link href="#" scroll={false} className="icon-cell">
                                                    <div className="icon-lg">
                                                        <span className="icon-cell text-primary"><i className={item.icon}></i></span> 
                                                    </div>
                                                </Link> 
                                            </div>
                                            <h4 className="title m-b10"><Link href="/services-details">{item.title}</Link></h4>
                                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                    <section className="content-inner-2  overflow-hidden masonry-portfolio">
                        <Index5LatestGallery />
                    </section>
                    <section className="content-inner-2 bg-gray" >
                        <div className="container">
                            <div className="row section-head-bx align-items-center ">
                                <div className="col-lg-7 col-md-6 col-sm-12">
                                    <div className="section-head style-2">
                                        <h2 className="title">What Our <span className="text-primary">Client Says</span></h2>
                                        <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's </p>
                                    </div>
                                </div>
                                <div className="col-lg-5 col-md-6 col-sm-12 ">
                                    <Link href="/blog-details" className="view-more-btn ms-auto">
                                        <span className="text">View More Product</span>
                                        <span className="line"></span>
                                        <span className="btn-icon bg-primary"><i className="las la-long-arrow-alt-right"/></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12 m-b20">
                                    <Index5Testimonial />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="content-inner-3 bg-gray overflow-hidden">
                        <div className="container">
                            <div className="section-head style-2 text-center">
                                <h2 className="title">Creative <span className="text-primary"> Experise</span></h2>
                                <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's </p>
                            </div>
                            <div className="row">
                                {teamdataBlog.map((item, ind)=>(
                                    <div className="col-lg-3 col-md-6" key={ind}>
                                        <div className="dz-team style-3 text-center m-b30 overlay-shine">
                                            <div className="dz-media">
                                                <Link href="#" scroll={false}><Image src={item.image} alt="" /></Link>
                                            </div>
                                            <div className="dz-content">
                                                <h5 className="dz-name"><Link href="#" scroll={false}>{item.title}</Link></h5>
                                                <h6 className="dz-position ">{item.post}</h6>
                                            </div>
                                            <ul className="team-social">
                                                <li><Link href="https://www.facebook.com/" target="blank"><i className="fab fa-facebook-f" /></Link></li>
                                                <li><Link href="https://www.instagram.com/" target="blank"><i className="fab fa-instagram" /></Link></li>
                                                <li><Link href="https://twitter.com/" target="blank"><i className="fab fa-twitter" /></Link></li>
                                                <li><Link href="https://www.youtube.com//" target="blank"><i className="fab fa-youtube" /></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                                
                            </div>
                        </div>
                    </section> 
                    <section className="content-inner-1  bg-white overflow-hidden ">
                        <div className="container">
                            <div className="row section-head-bx align-items-center p-b10">
                                <div className="col-lg-7 col-md-12 col-sm-12">
                                    <div className="section-head style-2">
                                        <h2 className="title">Stay Updated  <span className="text-primary">With us</span></h2>
                                        <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's</p>
                                    </div>
                                </div>
                                <div className="col-lg-5 col-md-6 col-sm-12">
                                    <Link href="/blog-details" className="view-more-btn ms-auto">
                                        <span className="text">View More Product</span>
                                        <span className="line"></span>
                                        <span className="btn-icon bg-primary"><i className="las la-long-arrow-alt-right" /></span>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-area">
                                <Index5BlogSlider />
                            </div>
                        </div>
                    </section>
                </div>
                <Index6Footer footerstyle="style-3"/>
            </div>
        </>
    );
};

export default Index5;