"use client"
import Image from "next/image";
import IMAGES from "../../component/theme";
import Link from "next/link";
import { useEffect, useState } from "react";

const ComingSoon = () => {
    const [subscribeModel, setSubscribeModel] = useState<boolean>(false)
    const [contentSidebar, setContentSidebar] = useState<boolean>(false)
    const [timestate, setTimestate] = useState({
        day: 0,
        hour: 0,
        min: 0,
        sec: 0,
    });
    let WebsiteLaunchDate: Date = new Date();
    const monthNames: string[] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    WebsiteLaunchDate.setMonth(WebsiteLaunchDate.getMonth() + 1);
    let WebsiteLaunchDateFormatted: string =  WebsiteLaunchDate.getDate() + " " + monthNames[WebsiteLaunchDate.getMonth()] + " " + WebsiteLaunchDate.getFullYear();   

    const CountDown = () => {
        const distance = new Date(WebsiteLaunchDateFormatted +' 23:5').getTime();
        const intVal = setInterval(() => {
        const getValues = new Date().getTime();
        const data = distance - getValues;

        const d = Math.floor(data / (1000 * 60 * 60 * 24));
        const h = Math.floor((data % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((data % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((data % (1000 * 60)) / 1000);

        setTimestate({ day: d, hour: h, min: m, sec: s });
            if (distance < 0) {
                clearInterval(intVal);
            }
        }, 1000);
    };
    useEffect(() => {
        CountDown();
    }, []);
    return (
        <div className="page-wraper">
            <div className="dz-coming-soon style-4" >
                <div className="sidenav-menu">
                    <div className="logo">
                        <Link href={"/"}><Image src={IMAGES.LogoIcon} alt="" /></Link>
                    </div>
                    <ul className="dz-social-icon">
                        <li><Link target="_blank" href="https://www.facebook.com/dexignzone" scroll={false}><span>Facebook</span></Link></li>
                        <li><Link target="_blank" href="https://twitter.com/dexignzones" scroll={false}><span>Twitter</span></Link></li>
                        <li><Link target="_blank" href="https://www.linkedin.com/in/dexignzone" scroll={false}><span>Linkedin</span></Link></li>
                    </ul>
                </div>
                <div className="clearfix dz-coming-bx">
                    <div className="dz-content">
                        <h2 className="dz-title ml2" ><span>We Are Doing Great,</span><br/><span>Almost Done...</span></h2>
                        <div className="countdown">
                            <div className="date">
                                <span className="days time">{timestate.day}</span>
                                <span>Days</span>
                            </div>
                            <div className="date">
                                <span className="hours time">{timestate.hour}</span>
                                <span>Hours</span>
                            </div>
                            <div className="date">
                                <span className="mins time">{timestate.min}</span>
                                <span>Minutes</span>
                            </div>
                            <div className="date">
                                <span className="secs time">{timestate.sec}</span>
                                <span>Second</span>
                            </div>
                        </div>
                        <div className="dz-coming-btn">
                            <Link href="#" scroll={false} onClick={()=>setContentSidebar(true)}  className="btn btn-primary openbtn m-r10 black">GET IN TOUCH</Link>
                            <Link href="#" scroll={false} onClick={()=>setSubscribeModel(true)} className="btn btn-secondary">SUBSCRIBE NOW</Link>
                        </div>
                    </div>
                </div>
                <div className="slider-box">
                    <Image src={IMAGES.BackImg8} alt=""/>
                </div>
            </div>
            <div className={`contact-sidebar ${contentSidebar ? 'active' : ''}`}>
                <div className="contact-box">
                    <div className="logo-contact">
                        <Link href={"/"}><Image src={IMAGES.logo} alt="" /></Link>
                    </div>                    
                    <div className="m-b50 contact-text">
                        <div className="dz-title">
                            <h4>About US</h4>
                            <div className="dz-separator style-1 text-primary mb-0"></div>	
                        </div>
                        <p>Aliquam erat volutpat. Nunc erat massa, porttitor vel egestas sit amet, tristique at massa. Donec posuere odio neque, in ultricies lorem aliquet eu. Donec venenatis libero a nulla placerat egestas.</p>
                        <Link href="/about-us" className="btn btn-primary btn-sm">READ MORE</Link>
                    </div>
                    <div className="dz-title">
                        <h4>Contact Info</h4>
                        <div className="dz-separator style-1 text-primary mb-0"></div>	
                    </div>
                    <div className="icon-bx-wraper left">
                        <div className="icon-md m-r20">
                            <span className="icon-cell"><i className="las la-phone-volume" /></span> 
                        </div>
                        <div className="icon-content">
                            <h5 className="tilte">Call Now</h5>
                            <p className="m-b0">+91 123 456 7890,<br/> +91 987 654 3210</p>
                        </div>
                    </div>
                    <div className="icon-bx-wraper left">
                        <div className="icon-md m-r20">
                            <span className="icon-cell"><i className="las la-envelope-open" /></span> 
                        </div>
                        <div className="icon-content">
                            <h5 className="tilte">Location</h5>
                            <p className="m-b0">info@gmail.com, services@gmail.com</p>
                        </div>
                    </div>
                    <div className="icon-bx-wraper left">
                        <div className="icon-md m-r20">
                            <span className="icon-cell"><i className="las la-map-marker" /></span> 
                        </div>
                        <div className="icon-content">
                            <h5 className="tilte">Email Now</h5>
                            <p className="m-b0">15/B Miranda House, New York, US</p>
                        </div>
                    </div>
                </div>	
            </div>
            <div className="menu-close" onClick={()=>setContentSidebar(false)} ></div>            
            <div className={`modal fade inquiry-modal ${subscribeModel ? 'show': ''}`}
                style={{display : subscribeModel ? 'block' : 'none'}}
                id="exampleModal" tabIndex={-1} role="dialog"  aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered" style={{marginTop : '12%'}} >
                    <div className="inquiry-adv">
                        <Image src={IMAGES.ModalImage} alt=""/>
                    </div>
                    <div className="modal-content">
                        <div className="modal-header">
                            <i className="flaticon-email"></i>
                            <h5 className="modal-title" id="exampleModalLongTitle">SUBSCRIBE TO OUR NEWSLATTER</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={()=>setSubscribeModel(false)}>&times;</button>
                        </div>
                        <div className="modal-body">
                            <div className="dzSubscribeMsg"></div>
                            <form action="script/mailchamp.php" className="dzSubscribe" method="post">
                                <div className="form-group mb-3">
                                    <input type="text" name="dzName" required className="form-control" placeholder="YOUR NAME" />
                                </div>
                                <div className="form-group mb-3">
                                    <input type="email" name="dzEmail" required className="form-control" placeholder="YOUR EMAIL ADDRESS" />
                                </div>
                                <div className="form-group text-center">
                                    <button name="submit" type="submit" value="Submit" className="btn btn-primary">SUBSCRIBE NOW</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div className={` fade ${subscribeModel ? 'modal-backdrop show': ''}`}></div>
        </div>
    );
};

export default ComingSoon;