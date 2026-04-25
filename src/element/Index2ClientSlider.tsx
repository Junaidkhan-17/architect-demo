"use client"

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import IMAGES from "../component/theme";
import Image from "next/image";

const sliderData = [
    {image: IMAGES.Testimonial1, name:'Andrey Carol'},
    {image: IMAGES.Testimonial2, name:'Johny Kochi'},
    {image: IMAGES.Testimonial3, name:'Andrey Carol'},
]

interface btnType  {
    prvBtn: string;
    nextBtn: string;
}
const Index2ClientSlider = ({prvBtn, nextBtn} : btnType) => {
    return (        
        <div className="col-lg-12 m-b20">
            <Swiper                
                speed = {1500}
                slidesPerView={2}
                parallax= {true}
                spaceBetween={30}
                loop={true}
                autoplay = {{
                    delay: 2500,
                }}                
                className="swiper-container testimonial-swiper-2"
                pagination={{
                    clickable: true,
                    el: ".swiper-pagination",
                    // renderBullet( className) {
                    //   return '<span class="' + className + '">' +  + "</span>";
                    // },
                }}
                modules={[Autoplay, Navigation, Pagination]}
                navigation={{
                    prevEl: `.${prvBtn}`,
                    nextEl: `.${nextBtn}`,
                }}
                breakpoints={{
                    1191: {
                        slidesPerView: 2,
                    },
                    691: {
                        slidesPerView: 1,
                    },
                    320: {
                        slidesPerView: 1,
                    },
                }}
            >   
            
                {sliderData.map((item, i)=>(
                    <SwiperSlide key={i}>
                        <div className="testimonial-2 aos-item">
                            <div className="testimonial-info m-b20">
                                <div className="testimonial-text">
                                    <ul className="star-rating text-primary m-b15">
                                        <li><i className="fa fa-star"/></li>
                                        <li><i className="fa fa-star"/></li>
                                        <li><i className="fa fa-star"/></li>
                                        <li><i className="fa fa-star"/></li>
                                        <li><i className="fa fa-star"/></li>
                                    </ul>
                                    <p>“ Proin quis gravida diam. Donec pretium eu libero eget pharetra congue. Suspendisse in ipsum felis. Proin sit amet elit lorem venenatis . Vivamus porttitor elit nisi, ut placerat libero efficitur vitae ”. </p>
                                </div>
                            </div>
                            <div className="testimonial-detail">
                                <div className="testimonial-pic m-r20">
                                    <Image src={item.image} alt="" />
                                </div>
                                <div>
                                    <h5 className="testimonial-name">{item.name}</h5> 
                                    <span className="testimonial-position text-primary">Designer</span> 
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
                <div className="swiper-pagination d-block"></div>
            </Swiper>
        </div>            
    );
};

export default Index2ClientSlider;