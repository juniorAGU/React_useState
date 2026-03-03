import { useState } from "react"

function DataInput() {
    const [input, setInput] = useState("");
    const [email, setEmail] = useState("");
    const [data, setData] = useState([])
    function SubmitForm(){
      if(input.trim() === "" || email.trim() === ""){
        alert("put in your details")
      }
      setData([...data,{
        Name: input,
        Email: email
      }])
      setInput("")
      setEmail("")
    }
    console.log(`name:${input} email:${email}`)
  return (
    <aside className="mqnch w-full h-full  py-[2%] px-[7%]">
        <label className="block">
            NAME:
            <input type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="px-[10px] w-[320px] h-[40px]"
            />
        </label>
        <label className="block my-[20px]" >
            EMAIL:
            <input type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-[320px] h-[40px] px-[10px]"
             />
        </label>
        <div className="btn-const w-full h-[40px]  flex justify-center items-center" >
          <button className="bg-indigo-700" onClick={SubmitForm}>submit</button>
        </div>
        <div className="show-place  w-full h-[150px]  my-[10px] p-7" >
          {data.map((item,index) => (
            <ul key={index}>
              <p>{item.Name}</p>
              <p>{item.Email}</p>
            </ul>
          ))}
        </div>
    </aside>
  )
}

export default DataInput