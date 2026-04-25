"use client"
import IMAGES from './theme';
import Image from 'next/image';
import Link from 'next/link';
import { Context, MenuList, MenuList2 } from './ThemContaxt';
import { useContext, useEffect, useReducer, useState } from 'react';
import { usePathname } from 'next/navigation';

const reducer = (previousState: Element, updatedState: any) => {
  return {
    ...previousState,
    ...updatedState,
  };
};

const initialState = {
  activeSubmenu: "",
};

const Header2 = () => {
    const [headerfix, setHeaderfix] = useState<number>(0);
    const [mobileSidebar, setMobileSidebar] = useState<boolean>(false);
    const [menuactive, setMenuactive] = useState("");
    const [state, setState] = useReducer(reducer, initialState);
    const menuHandler = (status: string) => {
        setState({ activeSubmenu: status });
        if (state.activeSubmenu === status) {
            setState({ activeSubmenu: "" });
        }
    };
    const { leftSidebar, setleftSidebar } = useContext(Context);
    const FixesHeader = () => {
        setHeaderfix(window.scrollY);
    };
    useEffect(() => {
        window.addEventListener("scroll", FixesHeader);
        return () => {
            window.removeEventListener("scroll", FixesHeader);
        };
    }, [headerfix]);

    //for active menu
    const pathName = usePathname();
    useEffect(() => {
        MenuList.map((item) => {
            item.child?.map((data) => {
                if (data.to === pathName) {
                setMenuactive(item.menu);
                }
            });
        });
        MenuList2.map((item) => {
            if (item?.to === pathName) {
                setMenuactive(item.menu);
            }
            item.child?.map((data) => {
                if (data?.to === pathName) {
                    setMenuactive(item.menu);
                }
            });
        });
    }, [pathName]);
    return (
        <>
            <header className="site-header mo-left header style-2">		
                <div className={`sticky-header main-bar-wraper navbar-expand-lg ${ headerfix > 50 ? "is-fixed" : ""}`}>
                    <div className="main-bar clearfix ">
                        <div className="container-fluid clearfix">                            
                            <div className="logo-header mostion logo-dark">
                                <Link href="/"><Image src={IMAGES.logo5} alt="" /></Link>
                            </div>                            
                            <button type="button"
                                onClick={() => {setMobileSidebar(!mobileSidebar);}}
                                className={`navbar-toggler collapsed navicon justify-content-end ${mobileSidebar ? "open" : ""}`}
                            >
                                <span></span>
                                <span></span>
                                <span></span>
                            </button>                            
                            <div className="extra-nav">
                                <div className="extra-cell">
                                    <Link href="#" scroll={false} data-bs-toggle="modal" data-bs-target="#exampleModal" className="btn shadow-primary btn-primary login-btn">
                                        <i className="flaticon-email scale3" />
                                        <span>SUBSCRIBE NOW</span>
                                    </Link>
                                </div>
                            </div>                            
                            <div className="dz-quik-search">
                                <form action="#">
                                    <input name="search" defaultValue="" type="text" className="form-control" placeholder="Enter Your Keyword ..." />
                                    <span  id="quik-search-remove"><i className="ti-close" /></span>
                                </form>
                            </div>
                            <div className="sidebar-menu">
                                <div className="menu-btn navicon"
                                    onClick={()=>setleftSidebar(true)}
                                >
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <div className={`header-nav navbar-collapse justify-content-center ${ mobileSidebar ? "show" : ""}`} id="navbarNavDropdown">
                                <div className="logo-header logo-dark">
                                    <Link href="/"><Image src={IMAGES.logo5} alt="" /></Link>
                                </div>
                               <ul className="nav navbar-nav navbar navbar-left">
                                    {MenuList.map((item, ind) => (
                                        <li className={`sub-menu-down ${menuactive == item.menu ? "active" : ""}
                                            ${state.activeSubmenu === item.menu ? "open" : ""}
                                        `}
                                            key={ind}
                                        >
                                            <Link href="#"
                                                onClick={() => {
                                                    menuHandler(item.menu);
                                                }}
                                            >
                                                {item.menu}
                                            </Link>
                                            <ul className="sub-menu">
                                                {item.child?.map((data, index) => (
                                                    <li key={index}>
                                                        <Link href={data.to}>{data.children}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    ))}
                                </ul>
                                <ul className="nav navbar-nav navbar navbar-right">
                                    {MenuList2.map((item, ind) => {
                                        const { menu, child, className } = item;
                                        if (className === "menu-down") {
                                            return (
                                                <li className={`sub-menu-down ${ menuactive == item.menu ? "active" : ""}
                                                    ${state.activeSubmenu === item.menu ? "open" : ""}`}
                                                    key={ind}
                                                >
                                                    <Link href="#" scroll={false} 
                                                        onClick={() => {
                                                            menuHandler(item.menu);
                                                        }}
                                                    >
                                                        {menu}
                                                    </Link>
                                                    <ul className="sub-menu">
                                                        {child?.map((data, index) => (
                                                            <li key={index}>
                                                                <Link href={data.to}>{data.children}</Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </li>
                                            );
                                        } else {
                                            return (
                                                <li key={ind}>
                                                    <Link href={`${item?.to}`}>{item.menu}</Link>
                                                </li>
                                            );
                                        }
                                    })}
                                </ul>
                                <div className="dz-social-icon">
                                    <ul>
                                        <li><Link href="#" scroll={false} className="fab fa-facebook-f"></Link></li>
                                        <li><Link href="#" scroll={false} className="fab fa-twitter"></Link></li>
                                        <li><Link href="#" scroll={false} className="fab fa-linkedin-in"></Link></li>
                                        <li><Link href="#" scroll={false} className="fab fa-instagram"></Link></li>
                                    </ul>
                                </div>	
                            </div>
                        </div>
                    </div>
                </div>                
            </header>
            <div className={`contact-sidebar ${leftSidebar ?'active' : ''}`}>
                <div className="contact-box">
                    <div className="logo-contact logo-dark">
                        <Link href="/"><Image src={IMAGES.logo5} alt="" /></Link>
                    </div>
                    
                    <div className="m-b50 contact-text">
                        <div className="dz-title">
                            <h4>About US</h4>
                            <div className="dz-separator style-1 text-primary mb-0"></div>	
                        </div>
                        <p>Aliquam erat volutpat. Nunc erat massa, porttitor vel egestas sit amet, tristique at massa. Donec posuere odio neque, in ultricies lorem aliquet eu. Donec venenatis libero a nulla placerat egestas.</p>
                        <Link href="about-us" className="btn btn-primary btn-sm">READ MORE</Link>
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
            <div className="menu-close" onClick={()=>setleftSidebar(false)}></div>
        </>
    );
};

export default Header2;