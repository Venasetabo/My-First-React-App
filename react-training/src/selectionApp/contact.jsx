import { MessageCircleIcon, Plus } from "lucide-react";

 function Contact(){
    return(
        <div className="absolute bottom-10 right-10 fixed">
            {/* <MessageCircleIcon  size={30} className=" transition-30 animate-pulse hover:cursor-pointer"/> */}
           <div className="bg-green-500 px-3 py-3 rounded-full animate-pulse hover:cursor-pointer"> 
             <Plus  size={30} className=" transition-30 animate-pulse "/>
           </div>
        </div>
        
    )
}
export default Contact;
