"use client"
import Image from "next/image";
import CountUp from "react-countup";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ModalVideo from 'react-modal-video';
import IMAGES from "../../component/theme";
import Index6UpdateSlider from "../../element/Index6UpdateSlider";
import Index6Subscribe from "../../element/Index6Subscribe";
import Header6 from "../../component/Header6";
import Index6Footer from "../../component/Index6Footer";
import WorkGalleryIndex6 from "../../element/WorkGalleryIndex6";

const CardDetails = [
    {title:'Interior Design', icon:'flaticon-blueprint-1'},
    {title:'Construction', icon:'flaticon-blueprint'},
    {title:'Architecture', icon:'flaticon-home'},
];
const creativeBlog = [
    {image: IMAGES.TeamPic9, name:'Jakob Bothman', post:'Developer'},
    {image: IMAGES.TeamPic10, name:'Lindsey Botosh', post:'Designer'},
    {image: IMAGES.TeamPic11, name:'Andrey Carol', post:'Programmer'},
    {image: IMAGES.TeamPic12, name:'Kaylynn Donin', post:'Manager'},
];

const Index6 = () => {
    const [activeCard, setActiveCard] = useState<string>("Interior Design");
    const [openModal, setOpenModal] = useState<boolean>(false);
    useEffect(() => {       
        const body = document.querySelector('body') as HTMLBodyElement;       
        const newColor = "color_3"
        body.setAttribute('data-color', newColor);       
        return () => {        
            body.removeAttribute('data-color');        
        }
    }, []);
    return (
        <div className="page-wraper">
            <Header6 />
            <div className="page-content bg-white">		
                <div className="banner-six position-relative">
                    <div className="container">
                        <div className="row  inner-content">
                            <div className="col-12">
                                <h1 className="title">We Create Your Dream<br /> Ideas 
                                    <span className="text-primary"> Creative Architecture</span>
                                </h1>
                            </div>
                            <div className="col-lg-5 col-md-12">
                                <div className="banner-content">
                                    <div className="inner-content">
                                        <p className="text m-b30">Lorem Ipsum is simply dummy text of the printing and typesettingindustry. Lorem Ipsum has been the industry's standard dummy text ever.</p>
                                        <div className="contant-box">
                                            <Link href="/about-us" className="btn shadow-primary btn-primary m-r30 btn-sm">READ MORE</Link>
                                            <Link href="#" scroll={false} className="video-btn style-1 popup-youtube"
                                                onClick={() => setOpenModal(true)}
                                            >
                                                <i className="fa fa-play" />
                                                <span className="text">Watch Video</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>                        
                            <div className="col-lg-7 col-md-12 ">
                                <div className="banner-media">
                                    <div className="dz-media overlay-black-light m-b30">
                                        <Image src={IMAGES.SliderPic7}  alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="style-2 position-relative " data-name="About Us">
                    <div className="container">
                        <div className="row about-bx5 align-items-end">
                            <div className="col-lg-5 col-md-12 col-sm-12">
                                <div className="dz-media ">
                                    <div className="img1  aos-item m-b30">
                                        <Image src={IMAGES.Aboutpic8} alt="" data-aos="fade-down" data-aos-duration="800" data-aos-delay="400" />
                                    </div>
                                </div>	
                            </div>
                            <motion.div className="col-lg-6  p-a0" data-aos="fade-in" data-aos-duration="800" data-aos-delay="400"
                                initial={{
                                    opacity: 0
                                }}
                                whileInView={{
                                    opacity: 1
                                }}
                                transition={{
                                    duration: 1
                                }}
                            >
                                <div className="about-content">	
                                    <div className="section-head style-1">
                                        <h2 className="title">WE PROVIDE YOU THE BEST EXPERIENCE</h2>
                                    </div>
                                    <div className="row m-b30 justify-content-center">
                                        <div className="col-lg-4 col-md-4 col-6">
                                            <h2 className="year">
                                                <CountUp className="counter" end={88} duration={5}/>K
                                            </h2>
                                            <span className="text">Complete Projects</span>
                                        </div>
                                        <div className="col-lg-4 col-md-4 col-6">
                                            <h2 className="awards">
                                                <CountUp className="counter" end={38} duration={5}/>K
                                            </h2>
                                            <span className="text">New Projects</span>
                                        </div>
                                        <div className="col-lg-4 col-md-4 col-6">
                                            <h2 className="sales">
                                                <CountUp className="counter" end={110} duration={5}/>K                                            
                                            </h2>
                                            <span className="text">Last Year Profite</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
                <section className="content-inner-3 overflow-hidden masonry-portfolio">
                    <WorkGalleryIndex6 />
                </section> 
                <section className="content-inner overflow-hidden bg-white">
                    <div className="container">
                        <div className="section-head style-2 text-center">
                            <h2 className="title">What We <span className="text-primary">Provide</span></h2>
                        </div>
                        <div className="row justify-content-center">
                            {CardDetails.map((item,ind)=>(
                                <motion.div className="col-lg-4 col-md-6" key={ind}
                                    initial={{                                         
                                        rotateX : 90
                                    }}
                                    whileInView={{ 
                                        rotateX: 0
                                    }}
                                    transition={{ duration: 1 }}                                    
                                >
                                    <div className={`icon-bx-wraper style-11 m-b30 p-a30 box-hover ${activeCard === item.title ? 'active' : ''}`}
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
                                        <p>Lorem Ipsum is simply Lorem Ipsum is simply  dum my text of the Lorem Ipsum is simply dummy text  dum.</p>
                                    </div>
                                </motion.div>
                            ))}                       
                            <div className="col-12 text-center">
                                <Link href="/contact-us" className="btn shadow-primary btn-primary center text-uppercase m-t20">View All Project</Link>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="clearfix">
                    <div className="container-fluid">
                        <div className="content-inner bg-gray overflow-hidden">	
                            <div className="section-head style-2 text-center">
                                <h2 className="title">Creative <span className="text-primary"> Experise</span></h2>
                                <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's </p>
                            </div>
                            <div className="container">
                                <div className="row">
                                    {creativeBlog.map((item,i)=>(
                                        <div className="col-lg-3 col-md-6" key={i}>
                                            <motion.div className="dz-team style-3 text-center m-b30 overlay-shine" 
                                                initial={{ rotateX : 90 }}
                                                whileInView={{ rotateX: 0}}
                                                transition={{ duration: 0.5}}                                                
                                            >
                                                <div className="dz-media">
                                                    <Link href="#" scroll={false}><Image src={item.image} alt="" /></Link>
                                                </div>
                                                <div className="dz-content">
                                                    <h5 className="dz-name"><Link href="#" scroll={false}>{item.name}</Link></h5>
                                                    <h6 className="dz-position">{item.post}</h6>
                                                </div>
                                                <ul className="team-social">
                                                    <li><Link href="https://www.facebook.com/dexignzone" target="blank"><i className="fab fa-facebook-f"></i></Link></li>
                                                    <li><Link href="https://www.instagram.com/dexignzone/" target="blank"><i className="fab fa-instagram"></i></Link></li>
                                                    <li><Link href="https://twitter.com/dexignzones" target="blank"><i className="fab fa-twitter"></i></Link></li>
                                                    <li><Link href="https://www.youtube.com/@dexignzone1723" target="blank"><i className="fab fa-youtube"></i></Link></li>
                                                </ul>
                                            </motion.div>	
                                        </div>
                                    ))}
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </section> 
                <section className="content-inner-1  bg-white overflow-hidden ">
                    <div className="container">
                        <div className="row section-head-bx align-items-end p-b10">
                            <div className="col-lg-7 col-md-6 col-sm-12">
                                <div className="section-head style-2">
                                    <h2 className="title">Stay Updated  <span className="text-primary">With us</span></h2>
                                    <p className="sub-title">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's</p>
                                </div>
                            </div>
                            <div className="col-lg-5 col-md-6 col-sm-12 text-end">
                                <Link href="/contact-us" className="btn shadow-primary btn-primary center m-tb10 text-uppercase">View All Post</Link>
                            </div>
                        </div>
                        <motion.div className="blog-area"
                            initial={{ opacity: 0, y: "30%" }}
                            whileInView={{ opacity: 1, y: "0%" }}
                            transition={{ duration: 1 }}
                        >
                            <Index6UpdateSlider />
                        </motion.div>
                    </div>
                </section>
                <Index6Subscribe />
            </div>
            <Index6Footer footerstyle="style-4"/> 
            <ModalVideo channel='youtube'             
                isOpen={openModal} videoId="4UdeL0kdMMs" onClose={() => setOpenModal(false)} 
            />
        </div>

    );
};

export default Index6;