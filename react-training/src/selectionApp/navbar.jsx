
export default function Navbar(){
    return(
        <>
        <div className="flex justify-between items-center text-center w-1/1 h-20 bg-blue-500">
          {/* <h1 className="text-white font-bold m-5 ml-10">PAWEB-C</h1> */}
          <div className="flex text-center items-center"><img 
          className="w-10 h-10 rounded-full m-5 ml-10"
          src="./public/logo-paweb-c.jpg"
          alt="logo de paweb-c" /><span className="-ml-3 font-bold ">PAWEB-C</span></div>
           <ul className="flex gap-4 mr-13 ">
              <li className="text-white cursor-pointer hover:text-blue-950">Tech.</li>
              <li className="text-white cursor-pointer hover:text-blue-950">Services</li>
              <li className="text-white cursor-pointer hover:text-blue-950">Community</li>
              <li className="text-white cursor-pointer hover:text-blue-950">PAWEB-C</li>
           </ul>
          </div>
        </>
    )
}