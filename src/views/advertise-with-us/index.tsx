import React from "react";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import HeroSection from "./hero-section";
import AboutUsSection from "./about-us";
import CoinStatistics from "./coin-statistics";
import OurTopClients from "./our-top-clients";
import ThrivingCommunity from "./thriving-community";
import OurAdService from "./our-ad-service";
import MediaKit from "./media-kit";
import UserForm from "./user-form";

export default function AdvertiseWithUsView() {
  return (
    <div className="flex flex-col gap-24">
        <HeroSection />
      
        <MaxWidthWrapper>
          <AboutUsSection />
        </MaxWidthWrapper>

         <MaxWidthWrapper>
          <CoinStatistics />
         </MaxWidthWrapper>

         <OurTopClients />
       
         <ThrivingCommunity />

         <MaxWidthWrapper>
          <OurAdService />
         </MaxWidthWrapper>
        
         
          <MediaKit />
         

         <MaxWidthWrapper>
          <UserForm />
         </MaxWidthWrapper>
    </div>
  );
}
