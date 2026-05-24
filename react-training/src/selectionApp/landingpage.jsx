import { useState } from "react"

export default function Landingpage({img, title, sub_title, postedAt, postedBy, Like , Comment}){

   const [like, setLike] = useState(0)
   const [Commented, setCommented] = useState(0)
   const [isOpen, setIsOpen] = useState(false);

   localStorage.getItem('like',like)
   localStorage.getItem('comment', Commented)


    return(
        <>
        <div className="w-full h-full grid grid-4fr-3fr -mt-10  mb-20">
            <div className="flex  w-300 h-100 bg-green-100 ml-10 rounded-2xl border border-slate-200 ">
                <div className="w-100 h-75 bg-slate-500 rounded-2xl mr-10">
                    <img 
                    src={img}
                    alt="" 
                    className="rounded-l-2xl"
                    />
                </div>
                <div className="w-190 h-100 bg-green-100 rounded-r-2xl">
                    <div className="px-5 py-1 font-bold line-clamp-2 uppercase mt-5">
                       {title}
                    </div>
                    <div className="px-5 px-2 text-slate-800 mt-3 line-clamp-7">
                       {sub_title}
                    </div>
                    <p className="px-2 py-1 mt-4 ml-4 text-slate-400">Publié le : {postedAt} par  @{postedBy}.</p>
                    <div className="flex px-3 py-3">
                        <button className="bg-slate-500 px-10 py-3 rounded-2xl m-3 cursor-pointer" onClick={()=>{
                            
                            setLike(like + 1)
                            localStorage.setItem('like',like)
                        }
                             }>{like > 1 ? ("0") : (like)}
                             
                             </button>
                        <button className="bg-yellow-500 px-10 py-3 rounded-2xl m-3 cursor-pointer" onClick={()=>{
                          setCommented(Commented + 1)
                          localStorage.setItem('comment', Commented)
                        }}>Comments({Commented})</button>
                    </div>

                </div>
            </div>
        </div>
        </>
    )
}