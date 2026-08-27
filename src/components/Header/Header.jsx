import React, { useState } from "react";
import logo from "../../assets/logo.png";
import user from "../../assets/user.png";
import { IoIosNotificationsOutline } from "react-icons/io";
import { MdDarkMode, MdLightMode } from "react-icons/md";

function Header({mode , setMode}) {

  return (
    <div className={`w-[100%] h-[80px]`}>
      <header className={`flex items-center justify-between py-[20px] px-[35px]  ${mode ? "bg-[white] border border-b-[#11142D]" : "bg-[#0F1117] border border-b-[white]"}`}>
        <div
          className={`flex items-center justify-center  text-[24px]  ${mode ? "text-[#11142D]" : "text-[white]"}`}
        >
          <img src={logo} alt="" />
          <h1 className="pl-[10px]">Dazzie</h1>
        </div>
        <div className={`flex items-center justify-center gap-2`}>
          <IoIosNotificationsOutline  className={`w-[48px] h-[48px] p-[10px] ${mode ? "text-[#9A9AB0]" : "text-[white]"}`} />
          <button onClick={() => setMode(!mode)} >
          {console.log(mode)}
            {mode ? (<MdLightMode className={`w-[48px] h-[48px] p-[10px] text-[#9A9AB0]`} />) : (<MdDarkMode className={`w-[48px] h-[48px] p-[10px] text-white`} />)}
          </button>
          <div className="flex gap-4 items-center">
            <img className="w-[40px] h-[45px]" src={user} alt="" />
            <div className="">
              <h1 className={`text-[21px] ${mode ? "text-[#11142D]" : "text-[white]"}`}>Sumonto</h1>
              <p className={`text-[12px] ${mode ? "text-[#9A9AB0]" : "text-[white]"}`}>Cashier</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
