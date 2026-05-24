import Searchbox from "./searchBox";

export default function Fetch(){
    return(
        <>
         <div className="bg-white grid w-full h-50">
            <div className="flex m-5 ml-10 gap-5 text-center items-center">
               <button className="bg-blue-500 w-1/10 h-1/2 p-4 rounded text-white font-bold cursor-pointer hover:bg-blue-400">Tous</button>
               <button className="bg-green-400 w-1/10 h-1/2 p-4 rounded text-white font-bold cursor-pointer hover:bg-blue-400">Nouveaux</button>
               <button className="bg-green-400 w-1/10 h-1/2 p-4 rounded text-white font-bold cursor-pointer hover:bg-blue-400">Recents</button>
               <button className="bg-green-400 w-1/10 h-1/2 p-4 rounded text-white font-bold cursor-pointer hover:bg-blue-400">Anciens</button>
            </div>
            <div className="w-full h-0.5 bg-slate-100"></div>
        </div>
            <div  className="bg-white w-1/2 h-40">
                <div className="flex -mt-5 ml-10  text-center items-center">
                    <Searchbox />
                </div>
            </div>
        </>
    )
}