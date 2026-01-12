import React from "react";

const About = () => {
  return (
    <div className="container mt-5 p-4 bg-white shadow rounded">
      <h2 className="text-center text-primary mb-3">About EMSApp</h2>
      <p>
        <strong>Employee Management System (EMS)</strong> is a web-based
        application built using <b>ReactJS (frontend)</b> and
        <b>Spring Boot (backend)</b>.  
        It helps organizations manage employee records easily —
        including adding, updating, viewing, and deleting employees.
      </p>
      <h5 className="mt-4">💻 Technologies Used:</h5>
      <ul>
        <li>ReactJS – Frontend UI</li>
        <li>Bootstrap – Styling</li>
        <li>Spring Boot – REST API Backend</li>
        <li>MySQL – Database</li>
      </ul>
      <h5 className="mt-4">👩‍💻 Developed By:</h5>
      <p>
        <b>Shama Parwez </b>  
        B.Tech (CSE), IIMT College of Engineering, Greater Noida
      </p>
    </div>
  );
};

export default About;
