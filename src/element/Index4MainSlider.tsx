"use client"

import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { Autoplay, Navigation, Pagination, Parallax }  from "swiper/modules";
import IMAGES from "../component/theme";

// import media1 from "../../assets/media/video.mp4";
// import { useEffect, useRef } from "react";

import VideoComponent from '../element/VideoComponent';

const Index4MainSlider = () => {

    // const videoRef = useRef(null)

    // useEffect(() => {
    //         const { current: videoElement } = videoRef
    //          videoElement.setAttribute('muted', '')
    // }, [])
    
    return (
        <Swiper                
            speed = {2000}
            slidesPerView={1}
            spaceBetween={0}
            parallax= {true}
            loop={true}
            autoplay = {{
                delay: 2500,
            }} 
            pagination={{
                clickable: true,
                el: ".swiper-pagination",               
            }}
            className="swiper-container main-silder-swiper-04 swiper-container-horizontal"
            modules={[Autoplay, Navigation, Pagination, Parallax]}           
        >
            
            <SwiperSlide>
                <div className="silder-img overlay-black-middle">                    
                    <VideoComponent />
                     {/* <Image src={IMAGES.MainSlider5} data-swiper-parallax="30%" alt="" /> */}
                </div>
                <div className="silder-content">
                    <div className="inner-content">
                        <h1 className="title">
                            <span>New Homes</span><br/>
                            <strong>Ready To</strong><br/>
                            <span className="extext">Move Into</span>
                        </h1>
                        <p className="m-b30">We Prepare home with furniture and decorations so you can move in right away.</p>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="silder-img overlay-black-middle">
                    <Image src={IMAGES.MainSlider5} data-swiper-parallax="30%" alt="" />
                </div>
                <div className="silder-content">
                    <div className="inner-content">
                        <h1 className="title">
                            <span>New Homes</span><br/>
                            <strong>Ready To</strong><br/>
                            <span className="extext">Move Into</span>
                        </h1>
                        <p className="m-b30">We Prepare home with furniture and decorations so you can move in right away.</p>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="silder-img overlay-black-middle">
                    <Image src={IMAGES.MainSlider1} data-swiper-parallax="30%" alt="" />
                </div>
                <div className="silder-content">
                    <div className="inner-content">
                        <h1 className="title">
                            <span>New Homes</span><br/>
                            <strong>Ready To</strong><br/>
                            <span className="extext">Move Into</span>
                        </h1>
                        <p className="m-b30">We Prepare home with furniture and decorations so you can move in right away.</p>
                    </div>
                </div>
            </SwiperSlide>            
            <div className="swiper-pagination"></div>
        </Swiper>
    );
};

export default Index4MainSlider;