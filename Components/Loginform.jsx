
import ChatBot from "./Chatbot";
import { useState } from "react";

 function Loginform() {

    const  [joined , setJoined] = useState(false)
    const [name , setName] = useState("")
    const [id , setId ] = useState("")


    const handleSubmit =(e) => {
        e.preventDefault();
    if(name && id) {
        setJoined(true);
    }
    };
    if(joined) {

        return <ChatBot name={name} id= {id}/>

    }


    return (
    <div>

  {/*Header  */}
    <div><h2 className="text-4xl font-semibold flex justify-center bg-yellow-500">Login Form </h2></div>




{/* form */}
    <form onSubmit={handleSubmit} className="flex  flex-col items-center justify-center min-h-screen px-60 py-10 border-20">
        
    <div className="mb-4">

        <label className="font-bold flex "> Name: </label>

        <input type ="text" placeholder="write your name here" className="border-2 rounded-sm" onChange={(e)=> setName(e.target.value)}/>
        
    </div> 

    <div className="mb-5">

    <label className="font-bold  flex "> ID: </label>
    <input type="id" placeholder="write your id here" className="border-2 rounded-sm" onChange={(e)=> setId(e.target.value)}/>

</div>

        <div>
            <button type="submit" className="px-7 py-2 bg-orange-600 text-white font-semibold rounded-lg shadow-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 transition "> Login </button>
            
        </div>
        </form>

        
    </div> 
    )
}
export default Loginform;