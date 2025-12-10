import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import SupperClubSection from '../Components/SupperClub/SupperClub'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   

function SupperClubPage() { // renamed component
    return (
        <>

        <Helmet>
        <title>
          The Second Dabba – Exclusive Veg Dine-In Experience in Coimbatore | Tickling Tummy
        </title>

        <meta
          name="description"
          content="The Second Dabba by Tickling Tummy is a cozy Sunday-only pure-veg dine-in in Coimbatore. Join friends or family for a soulful, homemade meal in our home—strictly by reservation."
        />

        <meta
          name="keywords"
          content="The Second Dabba Coimbatore, Veg dine-in Coimbatore, Sunday only restaurant, Homemade vegetarian meals, Private dining Coimbatore, Reservation only dining, Cozy veg restaurant, Tickling Tummy dine-in"
        />
      </Helmet>
            <HeaderOne />
            <SupperClubSection />
            <Footer />
        </>
    );
}

export default SupperClubPage;
