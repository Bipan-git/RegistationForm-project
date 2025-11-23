import { useState } from "react";

export default function RegistationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.taarget,
      value,
    });
  };
  const handdleSubmit =(e) =>{
    e.preventDefault();
      if(!formData.name || !formData.email || !formData.password) {
        SpeechSynthesisErrorEvent("All fields are required!");
        return;
      }
      if(!formData.email.includes("@")){
        SpeechSynthesisErrorEvent("enter a valid email");
        return;
      }
      if(formData.password.length< 0) {
        SpeechSynthesisErrorEvent("Password must be a characters long!");
        return;
      };
      return (

      )
  }
}
