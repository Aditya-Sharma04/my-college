import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css" ;
const Display = () => {
   const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [courseName, setCourseName] = useState("");
  const [branchName, setBranchName] = useState("");
  const [collegeName, setCollegeName] = useState("");

  useEffect(() => {
    const students = JSON.parse(localStorage.getItem("Students")) || [];
    const courses = JSON.parse(localStorage.getItem("Course")) || [];
    const branches = JSON.parse(localStorage.getItem("Branch")) || [];
    const colleges = JSON.parse(localStorage.getItem("College")) || [];

    const latestStudent = students[students.length - 1];
    setStudent(latestStudent);
    if (latestStudent) {
      const course = courses.find(
        (c) => String(c.courseCode) === String(latestStudent.course)
      );

      const branch = branches.find(
        (b) => String(b.code) === String(latestStudent.branch)
      );

      const college = colleges.find(
        (c) => String(c.collegeCode) === String(latestStudent.college)
      );

      setCourseName(course ? course.courseName : "");
      setBranchName(branch ? branch.name : "");
      setCollegeName(college ? college.collegeName : "");
    }

  }, []);

  if (!student) {
    return <h2 style={{ textAlign:"center" }}>No Student Data Found</h2>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">

        <img
          src={student.photo || "https://via.placeholder.com/120"}
          alt="student"
          className="profile-img"
        />

        <h2>{student.fname} {student.lname}</h2>
        <p><b>College:</b> {collegeName}</p>
        <p><b>Course:</b> {courseName}</p>
        <p><b>Branch:</b> {branchName}</p>

        {Object.entries(student).map(([key, value]) => {
          if (
            key === "photo" ||
            key === "fname" ||
            key === "lname" ||
            key === "college" ||
            key === "course" ||
            key === "branch"
          ) return null;

          return (
            <p key={key}>
              <b>{key}:</b> {value}
            </p>
          );
        })}
        <button onClick={() => navigate("/")}>Add Student</button>
        <button onClick={()=>navigate("/search")}>Search Student</button>

      </div>
    </div>
  );
};

export default Display;