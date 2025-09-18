import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [result, setResult] = useState(""); // for showing success/error messages

  // Handle input change
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  // Handle form submit
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");

    const form = new FormData();
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("subject", formData.subject);
    form.append("message", formData.message);
    form.append("access_key", "d77a037c-78f9-474b-ab43-d4563c7b773b"); 
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: form
    });

    const data = await response.json();

    if (data.success) {
      setResult(" Form Submitted Successfully!");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } else {
      setResult("wrong" + data.message);
    }
  };

  return (
    <div className='contact'> 
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>I am currently available to take on new projects, so feel to send me anything that you want.</p>
        </div>
      </div>

      <div className='form'>
        <form onSubmit={onSubmit}>
          <div>
            <label htmlFor="name">Name</label>
            <input 
              type="text" 
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="subject">Subject</label>
            <input 
              type="text" 
              id="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="message">Message</label>
            <textarea 
              id="message"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Send Message</button>
        </form>

        {/* Show result */}
        <p>{result}</p>
      </div>
    </div>
  )
}

export default Contact
