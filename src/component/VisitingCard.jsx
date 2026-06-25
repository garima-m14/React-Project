import React from 'react'
import '../assets/VisitingCard.css'
export default function VisitingCard() {
    const student = {
    name: "Garima",
    course: "MCA",
    college: "Geeta University",
    email: "garima@gmail.com",
    phone: "+91 9876543210",
    image:
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  };

  return (
    <>
     <div className="container">
      <div className="card">
        <img src={student.image} alt="Student" className="profile-img" />

        <h2>{student.name}</h2>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>College:</strong> {student.college}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Phone:</strong> {student.phone}</p>

        <button>Contact Me</button>
      </div>
    </div>
    </>


  )
}
