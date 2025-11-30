import { IoSettingsOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { FaArrowLeft } from "react-icons/fa";
import { FaDotCircle } from "react-icons/fa";
import { GiPin } from "react-icons/gi";
import { MdLockOutline } from "react-icons/md";
import { FaRegCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router";




function CreateNote() {
    const navigate = useNavigate();
  return (
    <div className="bg-black text-white h-screen w-full relative">
      <nav className="flex justify-between items-center pt-4 pb-4 border-b border-gray-700 px-4">
        
        <div className="flex items-center gap-4">
            <button className="text-white text-3xl cursor-pointer hover:text-gray-400 transition" onClick={() => navigate('/')}>
              <FaArrowLeft />
            </button>
        </div>

        
        <div className="flex items-center gap-7">
          <button className="text-yellow-500 text-3xl cursor-pointer hover:text-gray-400 transition">
            <FaDotCircle />
          </button>
          <button className="text-white text-3xl cursor-pointer hover:text-gray-400 transition">
            <GiPin />
          </button>
            <button className="text-white text-3xl cursor-pointer hover:text-gray-400 transition">
            <MdLockOutline />
          </button>
          <button className="text-white text-3xl cursor-pointer hover:text-gray-400 transition">
            <FaRegCheckCircle />
          </button>
        </div>
      </nav>
        <div className="p-4">
          <h1 className="text-2xl font-bold">Create a New Note</h1>
          <form className="mt-4">
            <input
              type="text"
              className="w-full p-2 border border-gray-700 rounded-md bg-gray-800 text-white mb-4"
              placeholder="Note Title"
            />
            <textarea
              className="w-full h-48 p-2 border border-gray-700 rounded-md bg-gray-800 text-white"
              placeholder="Write your note here..."
            ></textarea>
            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">
              Save Note
            </button>
          </form>
          </div>
        </div>
  );
}

export default CreateNote;
