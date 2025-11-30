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
          <button className="text-white text-3xl cursor-pointer hover:text-gray-400 transition">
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
      <div>
        <p className="text-gray-400 p-4">
          March 20, 2023
        </p>
        <div className="p-4">

            <h1 className="text-2xl font-bold">Meeting Notes</h1>

            <p className="text-gray-400 pt-4">
              The team meeting held on March 15, 2023, focused on reviewing ongoing projects, evaluating current progress, and setting priorities for the upcoming quarter. The meeting began with a brief overview of recent accomplishments, including the successful completion of several key milestones and positive feedback from clients.

              Following that, each department provided an update on their respective areas. The development team discussed recent software improvements, bug fixes, and upcoming feature rollouts scheduled for the next sprint. The design team presented new interface mockups aimed at improving user experience and enhancing visual consistency across platforms. Meanwhile, the marketing department shared data on the latest campaign performance, highlighting areas of strong engagement and identifying strategies for further outreach.

              The team also reviewed project timelines to ensure that all deliverables would be completed on schedule. Resource allocation was discussed, and it was agreed that additional support would be provided to high-priority tasks. Action items were assigned to various team members with clear deadlines and expectations for follow-up.

              Before concluding, the team set the date for the next meeting and encouraged everyone to continue communicating openly about challenges or ideas that could improve overall workflow and productivity. The meeting adjourned with a collective sense of progress and shared goals for the weeks ahead.
            </p>

        </div>
      </div>
    </div>
  );
}

export default CreateNote;
