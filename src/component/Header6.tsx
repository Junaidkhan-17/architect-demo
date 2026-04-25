import Image from "next/image";
import Link from "next/link";
import {  useEffect, useReducer, useState } from 'react';
import IMAGES from "./theme";
import { usePathname } from "next/navigation";


export const MenuList = [
    {
        menu: "Home",
        className: "menu-down",
        child: [
            { children: "Home 1", to: "/" },
            { children: "Home 2", to: "/index-2" },
            { children: "Home 3", to: "/index-3" },
            { children: "Home 4", to: "/index-4" },
            { children: "Home 5", to: "/index-5" },
            { children: "Home 6", to: "/index-6" },
        ],
    },
    {
        menu: "Pages",
        className: "menu-down",
        child: [
            { children: "About Us", to: "/about-us" },
            { children: "Team", to: "/team" },
            { children: "Coming Soon", to: "/coming-soon" },
            { children: "Under Construct", to: "/under-construct" },
            { children: "Error 404", to: "/error-404" },
        ],
    },
    {
        menu: "Portfolio",
        className: "menu-down",
        child: [
            { children: "Portfolio", to: "/portfolio" },
            { children: "Portfolio Details", to: "/portfolio-details" },
        ],
    },
    {
        menu: "Services",
        className: "menu-down",
        child: [
            { children: "Services", to: "/services" },
            { children: "Services Details ", to: "/services-details" },
        ],
    },

    {
        menu: "Blog",
        className: "menu-down",
        child: [
            { children: "Blog Grid", to: "/blog-grid" },
            { children: "Large Left Sidebar", to: "/blog-large-left-sidebar" },
            { children: "List Left Sidebar", to: "/blog-list-left-sidebar" },
            { children: "Blog Details", to: "/blog-details" },
        ],
    },
    { menu: "Contact Us", to: "/contact-us" },
];

const reducer = (previousState: Element, updatedState: any) => {
  return {
    ...previousState,
    ...updatedState,
  };
};

const initialState = {
  activeSubmenu: "",
};

const Header6 = () => {
    const [searchBar, setSearchBar] = useState<boolean>(false)
    const [mobileSidebar, setMobileSidebar] = useState<boolean>(false);
    const [headerfix, setHeaderfix] = useState<number>(0);
    const [state, setState] = useReducer(reducer, initialState);
     const [menuactive, setMenuactive] = useState("");
    const menuHandler = (status: string) => {
        setState({ activeSubmenu: status });
        if (state.activeSubmenu === status) {
            setState({ activeSubmenu: "" });
        }
    };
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
        // MenuList2.map((item) => {
        //     if (item?.to === pathName) {
        //         setMenuactive(item.menu);
        //     }
        //     item.child?.map((data) => {
        //         if (data?.to === pathName) {
        //             setMenuactive(item.menu);
        //         }
        //     });
        // });
    }, [pathName]);
    return (
        <header className="site-header mo-left header style-1">			
            <div className={`sticky-header main-bar-wraper navbar-expand-lg ${ headerfix > 50 ? "is-fixed" : ""}`}>
                <div className="main-bar clearfix ">
                    <div className="container clearfix">                            
                        <div className="logo-header mostion logo-dark">
                            <Link href="/"><Image src={IMAGES.logo4} alt="" /></Link>
                        </div>                           
                        <button 
                            className={`navbar-toggler collapsed navicon justify-content-end ${mobileSidebar ? "open" : ""}`}
                            type="button" 
                            onClick={() => {setMobileSidebar(!mobileSidebar);}}    
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>                            
                        <div className="extra-nav">
                            <div className="extra-cell">
                                <Link href="#" scroll={false} className="search-link m-l10" id="quik-search-btn"
                                    onClick={()=>setSearchBar(true)}
                                >
                                    <i className="flaticon-loupe" />
                                </Link>
                            </div>
                        </div>                            
                        <div className={`dz-quik-search ${searchBar ? 'On': ''}`} style={{display: 'block'}}>
                            <form action="#">
                                <input name="search" defaultValue="" type="text" className="form-control" placeholder="Enter Your Keyword ..." />
                                <span  id="quik-search-remove" onClick={()=>setSearchBar(false)}><i className="ti-close" /></span>
                            </form>
                        </div>
                        <div className={`header-nav navbar-collapse collapse justify-content-end ${ mobileSidebar ? "show" : ""}`} id="navbarNavDropdown">
                            <div className="logo-header logo-dark">
                                <Link href="/"><Image src={IMAGES.logo4} alt="" /></Link>
                            </div>
                            <ul className="nav navbar-nav navbar navbar-left">
                                {MenuList.map((item, ind) => {
                                    const {  className } = item;
                                    if (className === "menu-down") {
                                        return (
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
                                        )
                                    }
                                    else{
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
                                    <li><Link className="fab fa-facebook-f"  target="blank" href="https://www.facebook.com/dexignzone"></Link></li>{" "}
                                    <li><Link className="fab fa-twitter"  target="blank" href="https://twitter.com/dexignzones"></Link></li>{" "}
                                    <li><Link className="fab fa-linkedin-in"  target="blank" href="https://www.linkedin.com/in/dexignzone"></Link></li>{" "}
                                    <li><Link className="fab fa-instagram"  target="blank" href="https://www.instagram.com/dexignzone/"></Link></li>
                                </ul>
                            </div>	
                        </div>
                    </div>
                </div>                
            </div>	
        </header>
    );
};

export default Header6;