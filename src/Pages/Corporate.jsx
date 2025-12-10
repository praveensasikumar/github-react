import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import CorporateSection from '../Components/Corporate/Corporate'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function CorporatePage() { // renamed component
    return (
        <>
        <Helmet>
    <title>
        Corporate Catering in Coimbatore – Homemade Veg Meals for Offices | Tickling Tummy
    </title>

    <meta
        name="description"
        content="Looking for healthy homemade vegetarian meals for your corporate office in Coimbatore? Tickling Tummy delivers wholesome daily meals, snack boxes, and event catering—fresh, hygienic, and tasty!"
    />

    <meta
        name="keywords"
        content="Corporate catering Coimbatore, Office lunch Coimbatore, Homemade vegetarian meals, Healthy office meals Coimbatore, Veg snack boxes, Office party catering Coimbatore, Tickling Tummy catering, Lunch delivery for offices, Fresh veg meals Coimbatore, Corporate event food"
    />
</Helmet>

            <HeaderOne />
            <CorporateSection />
            <Footer />
        </>
    );
}

export default CorporatePage;
