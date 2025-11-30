import { IoSettingsOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router";
import { CiGrid41 } from "react-icons/ci";
import { LuArrowDownUp } from "react-icons/lu";
import { NotesContext } from "../contexts/NotesContext";
import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";


function Home() {
  const { getUserNotes } = useContext(NotesContext);
  

  const navigate = useNavigate();

  const {data, isFetching} = useQuery(
    {
    queryKey: ['notes'],
    queryFn: getUserNotes,
    }
  )

  //console.log(query)



  
  return (
    <div className="bg-black text-white min-h-screen w-full relative">
      <nav className="flex flex-wrap items-center justify-between border-b border-gray-700 px-4 py-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img
              src="/images/man.jpg"
              alt="Profile"
              className="object-cover w-full h-full"
            />
          </div>
          <h1 className="text-lg sm:text-2xl font-bold">
            <span className="font-light text-gray-400">morning, </span>Emmanuel
          </h1>
        </div>

        <div className="flex items-center gap-4 mt-3 sm:mt-0">
          <button className="text-white text-2xl sm:text-3xl cursor-pointer hover:text-gray-400 transition">
            <IoSettingsOutline />
          </button>
          <button className="text-white text-2xl sm:text-3xl cursor-pointer hover:text-gray-400 transition">
            <IoIosSearch />
          </button>
        </div>
      </nav>

      <div className="flex flex-wrap justify-center sm:justify-start mt-6 px-4 gap-3 sm:gap-4">
        <button className="flex items-center justify-center gap-2 px-4 py-2 border border-white rounded-full bg-transparent text-white text-sm sm:text-base hover:bg-white/10 transition w-[90px]">
          Name 
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2 border border-white rounded-full bg-orange-500 text-white text-sm sm:text-base hover:bg-orange-700 transition w-[90px]">
          Date <LuArrowDownUp />
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2 border border-white rounded-full bg-transparent text-white text-sm sm:text-base hover:bg-white/10 transition w-[90px]">
          Grid <CiGrid41 />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6">
        {/*list of notes */}
        {isFetching ? <p>Loading...</p> : data.map((note) => (
          <div key={note.id} className="bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transition cursor-pointer" onClick={() => navigate(`/notes/${note.id}`)}>
            <h2 className="text-lg font-semibold mb-2">{note.title}</h2>
            <p className="text-gray-400">{note.content}</p>
            <p className="text-gray-400 pt-2">{note.date}</p>
          </div>
        ))}

      </div>

    
      <div className="bg-orange-500 text-white p-4 m-4 rounded-full w-[50px] h-[50px] flex items-center justify-center cursor-pointer hover:bg-orange-700 transition absolute bottom-4 right-4" onClick={() => navigate('/create')}>
        <FaPlus />
      </div>
    </div>
  );
}

export default Home;
