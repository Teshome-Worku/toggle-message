import {useState} from "react";

const MessageToggle=()=>{
    const[visible,setVisible]=useState(true);
    const toggleMessage=()=>{
        setVisible(!visible);
    };
    return(
        <div className="message-toggle">
        <h1>Hide or Show message App</h1>
        <button onClick={toggleMessage}>
            {visible?"Hide Message":"Show Message"}
        </button>
        {visible && <p>Hey 🖐,Am toggled message!
            What can I help you?</p>}
        </div>
    )
}

export default MessageToggle;