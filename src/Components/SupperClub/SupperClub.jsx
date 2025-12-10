import React from 'react'
import { Link } from 'react-router-dom'

function SupperClub() {
 return (
    <>
      {/* Inner Banner Section */}
      <section className="inner-banner">
        <div
          className="image-layer"
          style={{ backgroundImage: "url(/assets/images/banner-image-1.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="inner">
            <h1>Supper Club</h1>
            <div className="sub_text">
              <p>
                Home - <a href="" className="primary-color">Supper Club</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section section-kt">
        <div className="auto-container">
          <div className="title-box">
            <div className="subtitle"><span>Tickling Tummy</span></div>
            <h2>
              <span className="theme_color"></span> Supper Club in Coimbatore
            </h2>
            <div className="subtitle">
              <span>
                This isn’t just a restaurant or café. The Second Dabba is Coimbatore’s exclusive supper club—an invitation to experience soulful, pure-vegetarian dining right inside our home.
              </span>
            </div>
          </div>
          <div className="row clearfix">
            <div className="text-col col-xl-12 col-lg-12 col-md-12 col-sm-12 text-center">
              <p>
                Open only on Sundays and holidays for lunches, The Second Dabba welcomes small groups (4–10 guests) seeking a cozy, home-cooked lunch in a private, authentic setting. Whether you want to trust us to craft a surprise menu or share your own cravings, every meal is cooked fresh—just as we do for our own family.
                <br /><br />
                Imagine the sunlight in a quiet Coimbatore home, the aroma of seasonal vegetarian dishes simmering, and genuine laughter echoing around a shared table. Here, you’re not just dining—you’re coming home for lunch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Supper Club Details Section */}
      <section className="fluid-section chef-bio">
        <div className="outer-container">
          <div className="row clearfix">
            {/* Image Left */}
            <div className="image-col col-xl-6 col-lg-6 col-md-12 col-sm-12">
              <div className="inner wow fadeInLeft">
                <div
                  className="image-layer"
                  style={{ backgroundImage: "url(/assets/images/dining-cover.jpg)" }}
                ></div>
                <div className="image">
                  <img src="/assets/images/dining-cover.jpg" alt="image" />
                </div>
              </div>
            </div>

            {/* Content Right */}
            <div className="content-col col-xl-6 col-lg-6 col-md-12 col-sm-12">
              <div className="inner clearfix wow fadeInRight">
                <div className="content-box">
                  <div className="chef-thumb">
                    <img src="/assets/images/dinning-thumb.jpg" alt="image" />
                  </div>

                  {/* Why The Second Dabba Is Coimbatore’s Favorite Supper Club */}
                  <div className="title-box centered">
                    <div className="subtitle">
                      <span>Why The Second Dabba Is Coimbatore’s Favorite Supper Club</span>
                    </div>
                    <div className="text">
                      <ul>
                        <li>◆ True home supper club vibe – No set menus, just pure connection, conversation, and exceptional food</li>
                        <li>◆ 100% vegetarian & freshly made – Every dish is home-cooked, right in our R.S. Puram kitchen</li>
                        <li>◆ Private, intimate dining – Only on Sundays and select holidays, exclusively by prior reservation for your group</li>
                        <li>◆ Flexible, seasonal menus – Choose your favorites or be surprised with our family’s best recipes</li>
                        <li>◆ No smoking, no alcohol, no non-veg – Just real warmth, laughter, and the feeling of belonging</li>
                      </ul>
                    </div>
                  </div>

                  {/* How Our Supper Club Works */}
                  <div className="title-box centered">
                    <div className="subtitle">
                      <span>How Our Supper Club Works</span>
                    </div>
                    <div className="text">
                      <ul>
                        <li>◆ Send your reservation request for a Sunday or holiday lunch, with your preferred date and group size (4–10 guests)</li>
                        <li>◆ Let us know if you’d like a custom menu, or simply leave the cooking to us</li>
                        <li>◆ We’ll confirm your booking, discuss menu suggestions, and share our address</li>
                        <li>◆ Arrive at our R.S. Puram home by 12:30 PM for a relaxed, 2–3 hour lunch experience—filled with conversation and home-cooked flavor</li>
                      </ul>
                    </div>
                  </div>

                  <p>Leave feeling truly satisfied, nourished, and a little more connected.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default SupperClub
