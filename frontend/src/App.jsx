import React,{useState}from'react';
function App()
{
  const[form,setForm]=useState({name:'',age:'',password:''});
  const[msg,setMsg]=useState('');
  const handleChange=(e)=>{setForm({...form,[e.target.name]:e.target.value});}
  const handleSubmit=async(e)=>{e.preventDefault();
  try{
    const res=await fetch('http://localhost:5000/',
      { method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...form,age:Number(form.age)})});
    if(!res.ok){throw new Error('Failed to save data');}
    setMsg('Data saved successfully');
    setForm({name:'',age:'',password:''});
      }catch(err){setMsg(err.message);}};
  return(
    <div>
      <h1>MERN form</h1>
      <form onSubmit={handleSubmit}>
        Name: <input type='text' name='name' placeholder='Enter your name' value={form.name} onChange={handleChange} required/><br/>
        Age: <input type='number' name='age' placeholder='Enter your age' value={form.age} onChange={handleChange} min="1" required/><br/>
        Password: <input type='password' name='password' placeholder='Enter your password' value={form.password} onChange={handleChange} required/><br/><br/>
        <button type='submit'>Submit</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}export default App;
