import React from "react";
import { alumni } from "../data/siteData";
import "./AlumniCarousel.css";

export default function AlumniCarousel() {
  return (
    <section className="alumni section">
      <div className="container">
        <h2
          className="section-title"
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          Where Our <span>Alumni Work</span>
        </h2>
        <div className="alumni__track-wrapper">
          <div className="alumni__track">
            {[...alumni, ...alumni].map((a, i) => (
              <div key={i} className="alumni__logo">
                <img src={a.img} alt={a.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
