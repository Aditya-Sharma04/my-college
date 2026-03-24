import React,{useState,useEffect} from "react";
import { useNavigate } from "react-router-dom";

const Course = ()=>{

const navigate = useNavigate();

const [branches, setBranches] = useState([]);

const [course,setCourse] = useState({
  courseCode:"",
  courseName:"",
  branchCode:""
});

const [error,setError] = useState("");

useEffect(()=>{

  const data = JSON.parse(localStorage.getItem("Branch")) || [];
  setBranches(data);

},[]);

const handleChange = (e)=>{
  setCourse({...course,[e.target.name]:e.target.value});
}

const handleSave = ()=>{

  let courses = JSON.parse(localStorage.getItem("Course")) || [];

  const duplicate = courses.find(
    c => c.branchCode === course.branchCode
  );

  if(duplicate){
    setError("Branch already assigned to course");
    return;
  }

  courses.push(course);
  localStorage.setItem("Course",JSON.stringify(courses));

  setError("Saved Successfully");

}

return(

<div className="card">

<h2>Course Form</h2>

<input name="courseCode" placeholder="Course Code" onChange={handleChange}/>

<input name="courseName" placeholder="Course Name" onChange={handleChange}/>

<select name="branchCode" onChange={handleChange}>

<option>Select Branch</option>

{branches.map((b,i)=>(<option key={i} value={b.code}>{b.name}</option>
))}

</select>

<p className="error">{error}</p>

<div className="btnGroup">

<button onClick={handleSave}>Save</button>

<button onClick={()=>navigate("/college")}>Next</button>

</div>

</div>

)

}

export default Course;