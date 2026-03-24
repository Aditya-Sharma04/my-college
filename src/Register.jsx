import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

const Register = () => {
  const navigate = useNavigate();

  const [colleges, setColleges] = useState([]);
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);

  const [filteredCourses, setFilteredCourses] = useState([]);
  const [filteredBranches, setFilteredBranches] = useState([]);

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fname: "",
    lname: "",
    enroll: "",
    college: "",
    course: "",
    branch: "",
    dob: "",
    gender: "",
    percentage: "",
    address: "",
    city: "",
    pincode: "",
    photo: "",
  });

  useEffect(() => {
    setColleges(JSON.parse(localStorage.getItem("College")) || []);
    setCourses(JSON.parse(localStorage.getItem("Course")) || []);
    setBranches(JSON.parse(localStorage.getItem("Branch")) || []);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    if (name === "college") {
      const selectedCollege = colleges.find((c) => c.collegeCode === value);

      if (selectedCollege) {
        const courseList = courses.filter(
          (c) => c.courseCode === selectedCollege.courseCode,
        );

        setFilteredCourses(courseList);
      }
    }

    if (name === "course") {
      const selectedCourse = courses.find((c) => c.courseCode === value);

      if (selectedCourse) {
        const branchList = branches.filter(
          (b) => b.code === selectedCourse.branchCode,
        );

        setFilteredBranches(branchList);
      }
    }
  };

  const handleFile = (e) => {
    let file = e.target.files[0];

    let reader = new FileReader();

    reader.onload = () => {
      setForm({ ...form, photo: reader.result });
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const city = /^[A-Za-z ]+$/;

    const address = /^[A-Za-z0-9 ,/]+$/;

    const pin = /^[0-9]{6}$/;

    if (!city.test(form.city)) {
      setError("City cannot contain special characters");
      return;
    }

    if (!address.test(form.address)) {
      setError("Address can only contain , and /");
      return;
    }

    if (!pin.test(form.pincode)) {
      setError("Pincode must be 6 digits");
      return;
    }

    let students = JSON.parse(localStorage.getItem("Students")) || [];

    students.push(form);

    localStorage.setItem("Students", JSON.stringify(students));

    navigate("/display");
  };

  return (
    <div className="reg-container">
      <h2 className="reg-title">Student Registration</h2>

      <form className="reg-form" onSubmit={handleSubmit}>
        <div className="reg-group">
          <label>First Name</label>
          <input type="text" name="fname" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input type="text" name="lname" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Enrollment Number</label>
          <input type="text" name="enroll" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input type="text" name="address" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>City</label>
          <input type="text" name="city" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Pincode</label>
          <input type="text" name="pincode" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>College</label>
          <select name="college" onChange={handleChange} required>
            <option>Select College</option>

            {colleges.map((c, i) => (
              <option key={i} value={c.collegeCode}>
                {c.collegeName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Course</label>

          <select name="course" onChange={handleChange} required>
            <option>Select Course</option>

            {filteredCourses.map((c, i) => (
              <option key={i} value={c.courseCode}>
                {c.courseName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Branch</label>

          <select name="branch" onChange={handleChange} required>
            <option>Select Branch</option>

            {filteredBranches.map((b, i) => (
              <option key={i} value={b.code}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" name="dob" onChange={handleChange} required />
        </div>

        <div className="reg-gender">
          <span>Gender</span>

          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
            />
            Female
          </label>
        </div>

        <div className="form-group">
          <label>Percentage</label>
          <input
            type="number"
            name="percentage"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Upload Photo</label>

          <input type="file" onChange={handleFile} />
        </div>

        <p style={{ color: "red" }}>{error}</p>

        <button className="reg-btn" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Register;
