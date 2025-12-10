import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import DailyMeals from '../Components/DailyMeals/DailyMeals'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function AboutPage() { // renamed component
    return (
        <>
        <Helmet>
    <title>
        Daily Meals in Coimbatore – Pure Veg, Homemade & Pre-Order Food | Tickling Tummy
    </title>

    <meta
        name="description"
        content="Looking for homemade daily meals in Coimbatore? Tickling Tummy offers pure veg, hygienic food with daily specials. Pre-order and pick up from R.S. Puram. Serving city-wide!"
    />

    <meta
        name="keywords"
        content="Daily meals Coimbatore, Homemade vegetarian food, Pure veg lunch Coimbatore, Hygienic daily food, Meal subscription Coimbatore, Veg food pre-order, Healthy lunch delivery, Homemade tiffin service, R.S. Puram meals, Tickling Tummy"
    />
</Helmet>

            <HeaderOne />
            <DailyMeals />
            <Footer />
        </>
    );
}

export default AboutPage;
