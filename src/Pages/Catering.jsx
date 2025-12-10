import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import CateringSection from '../Components/Catering/Catering'; 
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function CateringPage() {
    return (
        <>


                        <Helmet>
    <title>
        Event Catering in Coimbatore – Homemade Veg Meals for Parties & Meetings | Tickling Tummy
    </title>

    <meta
        name="description"
        content="Celebrating a birthday, anniversary, or corporate event in Coimbatore? Tickling Tummy offers homemade vegetarian catering—snacks, full meals, and customizable menus delivered fresh for any occasion!"
    />

    <meta
        name="keywords"
        content="Event catering Coimbatore, Homemade vegetarian catering, Party food Coimbatore, Corporate catering Coimbatore, Birthday catering Coimbatore, Anniversary catering Coimbatore, Veg snacks delivery, Full veg meals Coimbatore, Customized catering menus"
    />
</Helmet>



                    
            <HeaderOne />
            <CateringSection />
            <Footer />
        </>
    );
}

export default CateringPage;
