import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Branch = () => {
  const navigate = useNavigate();
  const [branch,setBranch] = useState({
    code:"",
    name:""
  });
 
  const [error,setError] = useState("");

  const handleChange = (e)=>{
    setBranch({...branch,[e.target.name]:e.target.value});
  }

  const handleSave = ()=>{

    if(!branch.code || !branch.name){
      setError("All fields required");
      return;
    }

    let branches = JSON.parse(localStorage.getItem("Branch")) || [];

    const duplicate = branches.find(
      b => b.code === branch.code
    );

    if(duplicate){
      setError("Branch code already exists");
      return;
    }

    branches.push(branch);

    localStorage.setItem("Branch",JSON.stringify(branches));

    setBranch({code:"",name:""});
    setError("Saved Successfully");
  }

  return(
    <div className="card">

      <h2>Branch Form</h2>

      <input name="code" placeholder="Branch Code" value={branch.code} onChange={handleChange}/>

      <input name="name" placeholder="Branch Name" value={branch.name} onChange={handleChange}/>

      <p className="error">{error}</p>

      <div className="btnGroup">
        <button onClick={handleSave}>Save</button>
        <button onClick={()=>navigate("/course")}>Next</button>
      </div>

    </div>
  )
}

export default Branch;