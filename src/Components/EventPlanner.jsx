import React from "react";
import "./EventPlanner.css";

const EventPlanner = () => {
  return (
    <div className="event-planner-container">
      <header>
        <h1>Welcome to Event Planner</h1>
      </header>

      {/* Description Section */}
      <section className="description">
        <p>
          Plan and organize your events effortlessly with Event Planner. From 
          birthdays to corporate meetings, we've got you covered.
        </p>
        <button className="get-started-button">Get Started</button>
      </section>

      {/* Event Categories Section */}
      <section className="events_categories">
        {/* Social Event Types */}
        <ul>
          <h2>Social Events:</h2>
          <li>Birthday Parties</li>
          <li>Anniversary Celebrations</li>
          <li>Wedding Receptions</li>
          <li>Baby Showers</li>
          <li>Graduation Parties</li>
          <li>Family Reunions</li>
        </ul>
        {/* Entertainment-Based Event Types */}
        <ul>
          <h2>Entertainment Events:</h2>
          <li>Concerts</li>
          <li>Music Festivals</li>
          <li>Film Screenings</li>
          <li>Comedy Shows</li>
          <li>Art Exhibitions</li>
          <li>Cultural Events</li>
        </ul>
        {/* Community-Focused Event Types */}
        <ul>
          <h2>Community Events:</h2>
          <li>Fundraising Events</li>
          <li>Charity Galas</li>
          <li>Volunteer Drives</li>
          <li>Neighborhood Block Parties</li>
          <li>Community Festivals</li>
          <li>Cultural Celebrations</li>
        </ul>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Features</h2>
        <ul>
          <li>Easy Event Creation and Management</li>
          <li>Customizable Event Templates</li>
          <li>Guest List Management</li>
          <li>Real-Time Collaboration</li>
          <li>Reminders and Notifications</li>
        </ul>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>Testimonials</h2>
        <div className="testimonial">
          <p>
            "Event Planner made organizing my wedding a breeze. Highly
            recommended!"
          </p>
          <p classname="author">- Emily Johnson</p>
        </div>
        <div className="testimonial">
          <p>
            "I use Event Planner for all my corporate events. It saves me so much time
            and effort!"
          </p>
          <p classname="author">- John Smith</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" required />
          <button type="submit-button">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Event Planner. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default EventPlanner;
