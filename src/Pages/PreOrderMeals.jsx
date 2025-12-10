import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import PreOrderMeals from '../Components/PreOrderMeals/PreOrderMeals'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   

function PreOrderMealsPage() { // renamed component
    return (
        <>

        <Helmet>
        <title>Pre-order Meals in Coimbatore – Pure Veg Homemade Delights | Tickling Tummy</title>

        <meta
          name="description"
          content="Craving homemade pure-veg food in Coimbatore? Tickling Tummy’s wide pre-order menu offers your favorite dishes, cooked fresh just like Amma made them. Order today!"
        />

        <meta
          name="keywords"
          content="Pre-order veg meals Coimbatore, Homemade vegetarian food, Freshly cooked meals Coimbatore, Pure veg lunch Coimbatore, Dinner pre-order service, Amma style cooking Coimbatore, Healthy vegetarian food delivery, Tickling Tummy menu"
        />
      </Helmet>
            <HeaderOne />
            <PreOrderMeals />
            <Footer />
        </>
    );
}

export default PreOrderMealsPage;
