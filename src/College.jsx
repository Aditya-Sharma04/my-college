import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const College = () => {
    const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
 const [college, setCollege] = useState({
    collegeCode: "",
   collegeName: "",
    courseCode: "",
    branchCode: "",});
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setCourses(JSON.parse(localStorage.getItem("Course")) || []);
    setBranches(JSON.parse(localStorage.getItem("Branch")) || []);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCollege({...college, [name]: value });

    if (name === "courseCode") {
    const courseBranch = courses.find((c) => c.courseCode === value);
      if (courseBranch){
        const branch = branches.filter((b) => b.code === courseBranch.branchCode,);
    setFilteredBranches(branch);
      }
    }
  };

 const handleSave = () => {
    let colleges = JSON.parse(localStorage.getItem("College")) || [];

    const duplicate = colleges.find(
      (c) =>
        c.collegeCode === college.collegeCode &&
        c.courseCode === college.courseCode &&
        c.branchCode === college.branchCode,
    );

    if (duplicate) {
      setError("Combination already exists");
      return;
    }

    colleges.push(college);

    localStorage.setItem("College", JSON.stringify(colleges));
    setError("Saved Successfully");
  };

  return (
    <div className="card">
      <h2>College Form</h2>

      <input name="collegeCode" placeholder="College Code" onChange={handleChange}/>

      <input name="collegeName" placeholder="College Name" onChange={handleChange}/>

      <select name="courseCode" onChange={handleChange}>
        <option  value="">Select Course</option>

        {courses.map((c, i) => (
          <option key={i} value={c.courseCode}>
            {c.courseName}
          </option>
        ))}
      </select>

      <select
        name="branchCode"
        onChange={handleChange}
        disabled={!college.courseCode}
      >
        <option>Select Branch</option>

        {filteredBranches.map((b, i) => (
          <option key={i} value={b.code}>
            {b.name}
          </option>))}</select>

      <p className="error">{error}</p>

      <button onClick={handleSave}>Save</button>

<button onClick={()=>navigate("/register")}>
Next
</button>
    </div>
  );
};

export default College;
