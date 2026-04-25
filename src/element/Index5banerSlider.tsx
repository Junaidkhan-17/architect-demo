"use client"
import Image  from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, FreeMode, Thumbs } from "swiper/modules";
import Link from "next/link";
import { useReducer, useState } from "react";
import ModalVideo from 'react-modal-video';
import IMAGES from "../component/theme";


const mainsliderData = [
    {
        name:'Creative Architecture',
        image: IMAGES.MainSlider6,
        content : [
            {title:'Sofa Come Bed',meszid:'1'},
            {title:'Sofa Come Bed',meszid:'2'},
            {title:'Sofa Come Bed',meszid:'3'},
        ]
    },
    {
        name:'Creative Architecture', image: IMAGES.MainSlider6,
        content : [
            { title:'Sofa Come Bed',meszid:'4'},
            { title:'Sofa Come Bed',meszid:'5'},
            { title:'Sofa Come Bed',meszid:'6'},
        ]
    },
    {
        name:'Creative Architecture', image: IMAGES.MainSlider6,
        content : [
            {title:'Sofa Come Bed',meszid:'7'},
            {title:'Sofa Come Bed',meszid:'8'},
            {title:'Sofa Come Bed',meszid:'9'},
        ]
    },
];


const reducer = (previousState: Element, updatedState: any) => {
  return {
    ...previousState,
    ...updatedState,
  };
};

const initialState = {
  meszPopup: "",
};


const Index5banerSlider = () => {
    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
    const [openModal, setOpenModal] = useState<boolean>(false);    

   const [state, setState] = useReducer(reducer, initialState);
    const meszHandler = (status: string) => {
        setState({ meszPopup: status });
        if (state.meszPopup === status) {
            setState({ meszPopup: "" });
        }
    };

    return (
        <>
            <div className="silder-five position-relative">
                <div className="container">
                    <div className="row  inner-content">
                        <div className="col-lg-7 col-md-12">
                            <Swiper                   
                                speed = {1500}
                                slidesPerView={1}
                                spaceBetween={0}                            
                                loop={true}
                                autoplay = {{
                                    delay: 2500,
                                }}                
                                className="swiper-container main-silder-05"
                                thumbs={{ swiper: thumbsSwiper }}
                                modules={[Autoplay,FreeMode, Navigation, Thumbs]}                                
                            >
                                {mainsliderData.map((item, index)=>(
                                    <SwiperSlide key={index}>
                                        <div className="silder-content ">
                                            <div className="inner-content">
                                                <h1 className="title">We Create Your Dream Ideas
                                                    <span className="text-primary">{item.name}</span>
                                                </h1>
                                                <p className="text m-b30">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.</p>
                                                <div className="contant-box">
                                                    <Link href="/about-us" className="btn shadow-primary btn-primary m-r40  btn-sm">READ MORE</Link>
                                                    <Link href="#" scroll={false} onClick={() => setOpenModal(true)} 
                                                        className="video-btn style-1 popup-youtube"
                                                    >
                                                        <i className="fa fa-play" />
                                                        <span className="text">Watch Video</span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}							
                            </Swiper>
                        </div>
                        <div className="col-lg-5 col-md-12 p-a0">
                            <Swiper        
                                onSwiper={setThumbsSwiper}           
                                speed = {1500}
                                slidesPerView={1}
                                spaceBetween={0}
                                freeMode={true}
                                watchSlidesProgress={true}
                                loop={true}
                                autoplay = {{
                                    delay: 2500,
                                }}                
                                className="swiper-container main-silder-thumb-05"
                                modules={[FreeMode, Navigation, Thumbs]}
                            >
                                {mainsliderData.map((item, index)=>(
                                    <SwiperSlide key={index}>
                                        <div className="silder-img overlay-black-light m-b30">
                                            <Image src={item.image}  alt="" />
                                            <ul className="point-list">
                                                {item.content && item.content.map((data, ind)=>(
                                                    <li className={`icon-dropdown ${state.meszPopup == data.meszid ? 'show' : ''}`} key={ind}
                                                        onClick={() => {
                                                            meszHandler(data.meszid);
                                                        }}
                                                    >
                                                        <i className="fas fa-plus" />
                                                        <div className="contant-box-inner">
                                                            <h6>{data.title}</h6>
                                                            <p>standard dummy text ever since the 1500s, when an unknown printer took a galley</p>
                                                        </div>
                                                    </li>
                                                ))}                                                
                                            </ul>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
                <div className="animation-btn">
                    <Link href="#" scroll={false} onClick={() => setOpenModal(true)}>
                        <Image src={IMAGES.BanerImg9} alt="" className="img1"/>
                        <Image src={IMAGES.BanerImg10} alt="" className="img2"/>
                        <i className="fa fa-play" />
                    </Link>
                </div>
                <div className="follow-info style-3 left">
                    <div className="inner-info">
                        <ul>
                            <li className="text-primary">FOLLOW  US  NOW:</li>
                            <li>
                                <ul>
                                    <li><Link href="https://twitter.com/" target="blank"><i className="fab fa-twitter" /></Link></li>
                                    <li><Link href="https://www.instagram.com/" target="blank"><i className="fab fa-instagram" /></Link></li>
                                    <li><Link href="https://www.facebook.com/" target="blank"><i className="fab fa-facebook-f" /></Link>	</li>
                                    <li><Link href="https://www.youtube.com//" target="blank"><i className="fab fab fa-youtube" /></Link></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <ModalVideo channel='youtube'             
                isOpen={openModal} videoId="4UdeL0kdMMs" onClose={() => setOpenModal(false)} 
            />
        </>
    );
};

export default Index5banerSlider;