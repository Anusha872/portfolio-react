import React from "react";
import './Services.css'

const Services = () => {
   
 let services_data = [
  {
    s_no: "01",
    s_name: "Web design",
    s_desc: "Web development is the process of building ,programming..."
  },
  {
    s_no: "02",
    s_name: "Graphics design",
    s_desc: "Web development is the process of building ,programming..."
  },
  {
    s_no: "03",
    s_name: "Social Media",
    s_desc: "Web development is the process of building ,programming..."
  },
  {
    s_no: "04",
    s_name: "App design",
    s_desc: "Web development is the process of building ,programming..."
  },
  {
    s_no: "05",
    s_name: "Web design",
    s_desc: "Web development is the process of building ,programming..."
  }
];

  return (
    <div className="services">
      {/* Title Section */}
      <div className="services-title">
        <h1>My Services</h1>
      </div>

      {/* Container for all services */}
      <div className="services-container">
        {services_data.map((value, index) => (
          <div key={index} className="services-format">
            <h3 className="services-no">{value.s_no}</h3>
            <h2 className="services-name">{value.s_name}</h2>
            <p className="services-desc">{value.s_desc}</p>
            <div className="services-readmore">
                <p>Read More</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;



