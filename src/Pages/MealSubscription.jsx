import React from 'react';
import HeaderOne from '../Components/Header/HeaderOne';
import MealSubscription from '../Components/MealSubscription/MealSubscription'; // renamed import
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";   // ✅ correct import

function MealSubscriptionPage() { // renamed component
    return (
        <>

        <Helmet>
        <title>Vegetarian Meal Subscription in Coimbatore – Weekly & Monthly Plans | Tickling Tummy</title>

        <meta
          name="description"
          content="Simplify meal planning in Coimbatore with Tickling Tummy’s vegetarian subscription service. Choose breakfast, lunch, dinner or any combo on weekly/monthly plans. Delivery or pickup options available!"
        />

        <meta
          name="keywords"
          content="Vegetarian meal subscription Coimbatore, Weekly veg meal plan, Monthly meal plan Coimbatore, Homemade veg food subscription, Lunch box service Coimbatore, Dinner subscription, Healthy meal delivery Coimbatore, Veg food pickup Coimbatore, Tickling Tummy meals"
        />
      </Helmet>
            <HeaderOne />
            <MealSubscription />
            <Footer />
        </>
    );
}

export default MealSubscriptionPage;
