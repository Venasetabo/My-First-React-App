import { Search } from "lucide-react"
export default function Searchbox(){
    return(
        <>
         <div className="bg-white flex border border-slate-900 w-145 h-15 rounded shadow-6">

         <input 
         className="w-130 h-15 ml-2 font-light"
         type="text"
         placeholder="Tapez un mot pour la recherche..."
          />
          <Search size={32} className="mt-3 font-light cursor-pointer"/>
         </div>
        </>
    )
}