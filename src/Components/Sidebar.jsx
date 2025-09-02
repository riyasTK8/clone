import React from "react";
import home from '../assets/Icons/home.png';
import short from '../assets/Icons/short.png';
import subscription from '../assets/Icons/subscription.png';
import user from '../assets/Icons/user.png';

const Sidebar = () => {

  const sidebarArr = [
    { name: "Home", imag: home },
    { name: "Shorts", imag: short },
    { name: "Subscription", imag: subscription },
    { name: "You", imag: user }
  ];

  return (
    <div className="w-[7%] h-[100%]  flex flex-col items-center py-4 gap-6">

      {sidebarArr.map(({ name, imag }) => (
        <div
          key={name}
          className="flex flex-col items-center cursor-pointer hover:text-white text-white"
        >
          <img src={imag} alt={name} className="h-[25px] mb-1" />
          <p className="text-[0.9rem]">{name}</p>
        </div>
      ))}

    </div>
  );
};

export default Sidebar;
