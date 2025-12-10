import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import HomeOne from './HomeOne'
import About from './About'
import DailyMeals from './DailyMeals'
import CateringPage from './Catering'

// ✔ Updated names
import SupperClubPage from './SupperClub'
import CorporatePage from './Corporate'
import FoodDeliveryInTrainPage from './FoodDeliveryInTrain'
import MealSubscriptionPage from './MealSubscription'
import PreOrderMealsPage from './PreOrderMeals'
import GiftingPage from './Gifting'
import BlogList from "../Blog/Blogs";
import BlogDetails from "./BlogDetails";
import Contact from './Contact'
import LoadTop from '../Components/LoadTop'

function RouterPage() {
  return (
    <Router>
      <LoadTop />
      <Routes>
        <Route path="/" element={<HomeOne />} />
        <Route path="/about" element={<About />} />
        <Route path="/daily-meals" element={<DailyMeals />} />
        <Route path="/catering" element={<CateringPage />} />

        {/* ✔ FIXED — use the renamed components */}
        <Route path="/supper-club" element={<SupperClubPage />} />
        <Route path="/corporate" element={<CorporatePage />} />
        <Route path="/food-delivery-in-train" element={<FoodDeliveryInTrainPage />} />
        <Route path="/meal-subscription" element={<MealSubscriptionPage />} />
        <Route path="/pre-order-meals" element={<PreOrderMealsPage />} />
        <Route path="/gifting" element={<GiftingPage />} />

        <Route path="/blogs" element={<BlogList />} />

        <Route path="/:id" element={<BlogDetails />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default RouterPage
