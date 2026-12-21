"use client";
import { Fancybox } from "@fancyapps/ui";
import { Fragment, useEffect, ReactNode } from "react";
import { trueManUtility } from "../utility";
import VideoPopup from "../components/VideoPopup";
import ContactPopup from "../components/ContactPopup";
import TopBar from "../components/TopBar";
import Banner from "../components/Banner";
import SideBar from "../components/SideBar";
import Footer from "../components/Footer";

interface TrueManLayoutProps {
  children: ReactNode;
  noSidebar?: boolean;
  onePage?: any;
}

const TrueManLayout: React.FC<TrueManLayoutProps> = ({ children, noSidebar, onePage }) => {
  useEffect(() => {
    trueManUtility.scrollAnimation();
  }, []);

  useEffect(() => {
    Fancybox.bind("[data-fancybox]", {
      animationEffect: "zoom-in-out", // Add only if supported
      animationDuration: 600,
      transitionDuration: 1200,
      buttons: ["zoom", "slideshow", "thumbs", "close"],
    } as any); // Cast to any to suppress TypeScript errors
  
    return () => {
      Fancybox.unbind("[data-fancybox]");
    };
  }, []);

  return (
    <Fragment>
      <VideoPopup />
      <ContactPopup />
      {/* scroll container */}
      <div data-scroll-section="" id="content" className="trm-scroll-section">
        {/* top bar */}
        <TopBar onePage={onePage} />
        {/* top bar end */}
        <div className="trm-content-start">
          {/* banner */}
          <Banner centerTitle={noSidebar} />
          {/* banner end */}
          <div className="container">
            <div className="row">
              {!noSidebar && <SideBar />}
              <div className={!noSidebar ? "col-lg-8" : "col-lg-12"}>
                {/* content */}
                <div className="trm-content" id="trm-content">
                  <div
                    data-scroll
                    data-scroll-repeat
                    data-scroll-offset={500}
                    id="about-triger"
                  />
                  {children}
                  <div className="trm-divider trm-mb-40" />
                  {/* footer */}
                  <Footer />
                  {/* footer end */}
                </div>
                {/* content end */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* scroll container end */}
    </Fragment>
  );
};

export default TrueManLayout;