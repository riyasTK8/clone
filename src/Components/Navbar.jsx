import React from "react";
import menu from "../assets/Icons/menu.png";
import youtube from "../assets/Icons/yt.png";
import search from "../assets/Icons/search.png";
import mic from "../assets/Icons/mic.png";
import bell from "../assets/Icons/bell.png";
import channel from '../assets/Icons/channel.png'



const Navbar = () => {
  return (
    <div className="w-full h-[12vh] bg-black flex items-center px-4">

   
      <div className="w-1/4 flex items-center gap-6">
        <img src={menu} alt="Menu" className="h-[20px]" />
        <div className="flex items-center gap-2">
          <img src={youtube} alt="YouTube logo" className="h-[40px]" />
          <h1 className="text-white text-[1.7rem] font-semibold">YouTube</h1>
        </div>
      </div>

      <div className="w-1/2 flex items-center justify-center gap-4">
        <div className="flex w-[80%] h-[40px] bg-white rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="w-full px-4 text-black outline-none"
          />
          <button className="px-4 bg-gray-200 hover:bg-gray-300">
            <img src={search} alt="Search" className="h-[25px]" />
          </button>
        </div>
        <div className="bg-gray-800 p-2 rounded-full cursor-pointer hover:bg-gray-700">
          <img src={mic} alt="Mic" className="h-[25px]" />
        </div>
      </div>

     
      <div className="w-1/4 flex items-center justify-end gap-4 pr-4">
        <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full cursor-pointer hover:bg-gray-700">
          <img src={bell} alt="Notifications" className="h-[25px]" />
        </div>
        <img
          src={channel}
          alt="User Profile"
          className="w-[30px] h-[30px] rounded-full object-cover"
        />
      </div>

    </div>
  );
};

export default Navbar;

