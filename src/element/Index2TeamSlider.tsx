"use client"

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import IMAGES from "../component/theme";
import Image from "next/image";
import Link from "next/link";

const sliderData = [
    {image : IMAGES.Team1, name:""},
    {image : IMAGES.Team2, name:""},
    {image : IMAGES.Team3, name:""},
    {image : IMAGES.Team4, name:""},
    {image : IMAGES.Team3, name:""},
];

const Index2TeamSlider = () => {
    return (
        <Swiper                
            speed = {1500}
            slidesPerView={4}
            parallax= {true}
            spaceBetween={30}
            loop={true}
            autoplay = {{
                delay: 2500,
            }}                
            className="swiper-container team-swiper-2"                
            modules={[Autoplay]}                
            breakpoints={{
                1191: {
                    slidesPerView: 4,
                },
                991: {
                    slidesPerView: 3,
                },
                591: {
                    slidesPerView: 2,
                },
                320: {
                    slidesPerView: 1,
                },
            }}
        > 
            {sliderData.map((item, i)=>(
                <SwiperSlide key={i}>
                    <div className="dz-team style-2 text-center m-b30 overlay-shine">
                        <div className="dz-media">
                            <Link href="#" scroll={false}><Image src={item.image} alt="" /></Link>
                            <ul className="team-social">
                                <li><Link href="#" scroll={false}><i className="fab fa-facebook-f"/></Link></li>
                                <li><Link href="#" scroll={false}><i className="fab fa-instagram"/></Link></li>
                                <li><Link href="#" scroll={false}><i className="fab fa-twitter"/></Link></li>
                            </ul>
                        </div>
                        <div className="dz-content m-t20">
                            <h6 className="dz-position line text-primary">Director</h6>
                            <h5 className="dz-name"><Link href="#" scroll={false}>Andrey Carol</Link></h5>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default Index2TeamSlider;