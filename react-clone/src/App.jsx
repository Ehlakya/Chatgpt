import "./App.css";
import chat from "./assets/chatgpt.jpg";
import homee from "./assets/home.jpg";
import addition from "./assets/add.png";
import pic from "./assets/command.png";
import sendd from "./assets/send.jpg";
import ques from "./assets/quess.jpg";
import sav from "./assets/save.png";
import chaa from "./assets/chatt.jpg";
import rock from "./assets/rocket.png";
import puter from '@heyputer/puter.js';
import { useState,useEffect, useRef } from 'react';



function App() {
const msgEnd=useRef(null)
const [data,setData]=useState('')
const [input,setInput]=useState('');
const [msg,setmsg]=useState([{
  text:"ASK anything and test me",
  isBot: true,
}]);
console.log(input);
console.log(data);
console.log(msg);



useEffect(()=>{
  msgEnd.current.scrollIntoView();
},[msg])

async function sendmsg(message) {
  try{
    const responce = await puter.ai.chat(message);
    setData(responce.message.content);
    return responce.message.content
  }catch(error){
    console.error('error:',error);
    return 'sorry, something went wrong.';
  }
}

    const handleSend = async() => {
       const userMessage =input.trim();
       if(!userMessage)return;
       setInput('');
       setmsg(prev=>[...prev, {text:userMessage , isBot:false}]);

       const res=await sendmsg(userMessage);
       setmsg(prev=>[...prev, {text:res , isBot:true}]);
       
};  

    const handleEnter=async(e)=>{
      if(e.key==='Enter')await handleSend();
    }
 
    const handleQuery=async(e)=>{
      const userMessage =e.target.value;
       if(!userMessage)return;
       setInput('');
       setmsg(prev=>[...prev, {text:userMessage , isBot:false}]);

       const res=await sendmsg(userMessage);
       setmsg(prev=>[...prev, {text:res , isBot:true}]);
       
    }

  return (
    <div className="App">
      <div className="sideBar">
        <div className="upperSide">
          <div className="upperSideTop">
            {" "}
            <img src={chat} alt="logo" className="logo" />
            <span className="brand">ChatGPT</span>
          </div>
          <button className="midBtn" onClick={()=>window.location.reload()}>
            <i class="bi bi-plus-lg"></i>
            <img src={addition} alt="query" className="addBtn" />
            New chat
          </button>
          <div className="upperSideBottom">
            <button className="query" onClick={handleQuery} value={"What is programing ?"} >
              <img src={pic} alt="query" />
              What is programing ?
            </button>
            <button className="query" onClick={handleQuery} value={" How to use an API ?"}>
              <img src={pic} alt="query" />
              How to use an API ?
            </button>
          </div>
          <div />
        </div>

        <div className="lowerside">
          <div className="listItems">
            <img src={homee} alt="query" className="listItemsImg" />
            Home
          </div>
          <div className="listItems">
            <img src={sav} alt="query" className="listItemsImg" />
            Saved
          </div>
          <div className="listItems">
            <img src={rock} alt="query" className="listItemsImg" />
            Update to Pro
          </div>
        </div>
      </div>

      <div className="main">
        <div className="chats">
          {msg.map((msg,i)=>
                <div key={i} className={msg.isBot?  "chat bot" :"chat"}>
            <img src={msg.isBot? chaa :ques }className="pic1"  alt="" />                                         
            <p className="txt">
              {msg.text}
            </p> 
          </div>  
          )}   
          <div ref={msgEnd}/>
        </div>
           
        <div className="chatFooter">
          <div className="inpu">
            <input
              type="text"
              placeholder="Send a Message"
              value={input}
              onKeyDown={handleEnter}
              onChange={(e) => {
                setInput(e.target.value)
              }}
            />
            <button className="send" onClick={handleSend}>
              <img className="pic2" src={sendd} alt="send" />
            </button>
          </div>
          <p>
            ChatGPT may produce inaccurate information about peoples,places, or
            facts. ChatGPT August 20 verion.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;



