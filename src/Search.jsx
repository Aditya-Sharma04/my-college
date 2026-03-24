import React, { useState } from "react";

const Search = () => {

  const [enroll, setEnroll] = useState("");
  const [student, setStudent] = useState(null);

  const [courseName, setCourseName] = useState("");
  const [branchName, setBranchName] = useState("");
  const [collegeName, setCollegeName] = useState("");

  const handleSearch = () => {

    const students = JSON.parse(localStorage.getItem("Students")) || [];
    const courses = JSON.parse(localStorage.getItem("Course")) || [];
    const branches = JSON.parse(localStorage.getItem("Branch")) || [];
    const colleges = JSON.parse(localStorage.getItem("College")) || [];

    const found = students.find(
      (s) => String(s.enroll) === String(enroll)
    );

    if (!found) {
      alert("Student Not Found");
      setStudent(null);
      return;
    }

    setStudent(found);

    const course = courses.find(
      (c) => String(c.courseCode) === String(found.course)
    );

    const branch = branches.find(
      (b) => String(b.code) === String(found.branch)
    );

    const college = colleges.find(
      (c) => String(c.collegeCode) === String(found.college)
    );

    setCourseName(course ? course.courseName : "");
    setBranchName(branch ? branch.name : "");
    setCollegeName(college ? college.collegeName : "");
  };

  return (
    <div className="card">

      <h2>Search Student</h2>

      <input
        placeholder="Enter Enroll Number"
        value={enroll}
        onChange={(e) => setEnroll(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {student && (
        <div className="profile-card">
            <img
  src={student.photo || "https://via.placeholder.com/120"}
  alt="student"
  className="profile-img"
/>

          <h3>{student.fname} {student.lname}</h3>

          <p><b>College:</b> {collegeName}</p>
          <p><b>Course:</b> {courseName}</p>
          <p><b>Branch:</b> {branchName}</p>

          {Object.entries(student).map(([key, value]) => {
            if (
              key === "fname" ||
              key === "lname" ||
              key === "college" ||
              key === "course" ||
              key === "branch" ||
              key === "photo"
            ) return null;

            return (
              <p key={key}>
                <b>{key}:</b> {value}
              </p>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default Search;