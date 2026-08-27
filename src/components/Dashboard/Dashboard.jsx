import React, { useEffect, useState } from "react";
import { AiOutlineAppstore } from "react-icons/ai";
import { BiBox } from "react-icons/bi";
import {
  FaAngleDown,
  FaArrowCircleLeft,
  FaArrowCircleRight,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import { FaEllipsisVertical, FaRegCircleUser } from "react-icons/fa6";
import { IoIosSettings } from "react-icons/io";
import { LuTicketPercent } from "react-icons/lu";
import { MdBarChart, MdOutlineSupervisedUserCircle } from "react-icons/md";
import tab from "../../assets/tab.png";
import { TfiReload } from "react-icons/tfi";
import logo from "../../assets/logo.png";

function Dashboard({ mode, setMode }) {
  const [open, setOpen] = useState(true);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [count1, setCount1] = useState(10);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes?limit=6")
      .then((res) => res.json())
      .then((data) => setUsers(data.recipes));
  }, []);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=3")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);
  return (
    <div className="flex ">
      <div
        className={`h-[689px] mt-[11px] grid grid-rows-9 ${open ? "w-[112px]" : "w-[250px]"} ${mode ? "bg-[white] border border-l-[#11142D] " : "bg-[#0F1117] border border-[white] "}`}
      >
        <div onClick={() => setOpen(!open)}>
          {open ? (
            <FaArrowRight
              className={` ml-[10px] p-[15px] w-[56px] h-[56px] active:bg-[#5541D7] rounded-[20px]  active:text-[white] flex justify-center items-center  ${
                mode
                  ? "text-[#9A9AB0] bg-[white]"
                  : " bg-[#0F1117] text-[white]"
              }`}
            />
          ) : (
            <FaArrowLeft
              className={`ml-[10px] p-[15px] w-[56px] h-[56px] active:bg-[#5541D7] rounded-[20px] active:text-[white] flex justify-center items-center ${
                mode
                  ? "text-[#9A9AB0] bg-[white]"
                  : " bg-[#0F1117] text-[white]"
              }`}
            />
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <AiOutlineAppstore
              className={` w-[56px] h-[56px] p-[15px] flex items-center justify-center active:bg-[#5541D7] active:text-[white] rounded-[20px] ${
                mode
                  ? "text-[#9A9AB0] bg-[white]"
                  : " bg-[#0F1117] text-[white]"
              }`}
            />
          ) : (
            <div className="w-[200px] flex items-center gap-[5px]  active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <AiOutlineAppstore className="w-[56px] h-[56px] p-[15px]" />{" "}
              <p className="text-[20px]">Dashboard</p>
            </div>
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <MdBarChart className="w-[56px] h-[56px] p-[15px] active:bg-[#5541D7] active:text-[white] rounded-[20px]" />
          ) : (
            <div className="w-[200px] flex items-center gap-[5px]   active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <MdBarChart className="w-[56px] h-[56px] p-[15px]" />
              <p className="text-[20px]">Statistic</p>
            </div>
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <MdOutlineSupervisedUserCircle className="w-[56px] h-[56px] p-[15px] active:bg-[#5541D7] active:text-[white] rounded-[20px]" />
          ) : (
            <div className="w-[200px] flex items-center gap-[5px]   active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <MdOutlineSupervisedUserCircle className="w-[56px] h-[56px] p-[15px]" />
              <p className="text-[20px]">Users</p>
            </div>
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <BiBox className="w-[56px] h-[56px] p-[15px] active:bg-[#5541D7] active:text-[white] rounded-[20px]" />
          ) : (
            <div className="w-[200px] flex items-center gap-[5px]   active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <BiBox className="w-[56px] h-[56px] p-[15px]" />
              <p className="text-[20px]">Products</p>
            </div>
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <LuTicketPercent className="w-[56px] h-[56px] p-[15px] active:bg-[#5541D7] active:text-[white] rounded-[20px]" />
          ) : (
            <div className="w-[200px] flex items-center gap-[5px]   active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <LuTicketPercent className="w-[56px] h-[56px] p-[15px]" />
              <p className="text-[20px]">Discounts</p>
            </div>
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <FaRegCircleUser className="w-[56px] h-[56px] p-[15px] active:bg-[#5541D7] active:text-[white] rounded-[20px]" />
          ) : (
            <div className="w-[200px] flex items-center gap-[5px]   active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <FaRegCircleUser className="w-[56px] h-[56px] p-[15px]" />
              <p className="text-[20px]">Profile</p>
            </div>
          )}
        </div>
        <div
          className={`px-[10px] w-[110px] h-[80px] ${
            mode
              ? "text-[#9A9AB0] text-[] bg-[white]"
              : " bg-[#0F1117] text-[white]"
          }`}
        >
          {open ? (
            <IoIosSettings className="mt-[80px] w-[56px] h-[56px] p-[15px] active:bg-[#5541D7] active:text-[white] rounded-[20px]" />
          ) : (
            <div className="w-[200px] mt-[80px] flex items-center gap-[5px]   active:bg-[#5541D7] active:text-[white] rounded-[20px] rounded-[20px]">
              <IoIosSettings className="w-[56px] h-[56px] p-[15px]" />
              <p className="text-[20px]">Settings</p>
            </div>
          )}
        </div>
      </div>
      <div
        className={`pt-[40px] pl-[30px] w-[100%] mt-[12px] h-[688px] overflow-y-auto  flex  gap-[32px] ${mode ? "bg-[#E2E2EA]" : "bg-[#121212]"}`}
      >
        <div
          className={`w-[832px] h-[1150px] rounded-[8px] mb-[10px] ${mode ? "bg-[white] border border-[#0F1117]" : "bg-[#0F1117] text-[white] border border-[white]"}`}
        >
          <div className="w-[800px] h-[40px] pl-[25px] pt-[24px] mb-[50px]">
            <input
              type="text"
              placeholder="Search Here..."
              className="w-[100%] h-[40px] rounded-[8px] indent-[50px] bg-[#F7F7FC]"
            />
          </div>
          <div>
            <div className="flex items-center">
              <p className="w-[166px] flex justify-center items-center pb-[15px]">
                All
              </p>
              <p className="w-[166px] flex justify-center items-center pb-[15px]">
                Food
              </p>
              <p className="w-[166px] flex justify-center items-center pb-[15px] ">
                Drinks
              </p>
              <p className="w-[166px] flex justify-center items-center pb-[15px] ">
                Snack
              </p>
              <p className="w-[166px] flex justify-center items-center pb-[15px] ">
                Packages
              </p>
            </div>
            <img src={tab} alt="" />
          </div>
          <div>
            <h3 className="pt-[40px] pl-[15px] text-[24px] pb-[25px]">Food</h3>
            <div className="flex flex-wrap pl-[16px] gap-[16px]">
              {users.map((user, index) => (
                <div
                  key={index}
                  className={`w-[256px] h-[252px] rounded-[8px] border border-[#DBD7F4] ${mode ? "text-[#11142D] bg-[white] " : "text-[white] bg-[#0F1117]"} `}
                >
                  <img
                    src={user.image}
                    alt="user"
                    className="w-[240px] h-[166px] rounded-[8px] mt-[8px] ml-[8px]"
                  />
                  <p className="pt-[16px] pl-[8px] text-[16px]">{user.name}</p>
                  <p
                    className={`pt-[4px] pl-[8px] ${mode ? "text-[#42BDA1]" : "text-[white]"}`}
                  >
                    ${user.reviewCount}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="pt-[40px] pl-[15px] text-[24px] pb-[25px]">
              Product
            </h3>
            <div className="flex flex-wrap pl-[16px] gap-[16px] pb-[35px]">
              {products.map((product, index) => (
                <div
                  key={index}
                  className={`w-[256px] h-[252px] rounded-[8px] border border-[#DBD7F4] ${mode ? "text-[#11142D] bg-[white] " : "text-[white] bg-[#0F1117]"} `}
                >
                  <img
                    src={product.images}
                    alt="product"
                    className={`w-[240px] h-[166px] rounded-[8px] mt-[8px] ml-[8px] border ${mode ? "bg-[white]" : "bg-[#0F1117]"}`}
                  />
                  <p className="pt-[16px] pl-[8px] text-[16px]">
                    {product.brand}
                  </p>
                  <p
                    className={`pt-[4px] pl-[8px] ${mode ? "text-[#42BDA1]" : "text-[white]"}`}
                  >
                    ${product.stock}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div
            className={`w-[400px] h-[370px] rounded-[8px] pt-[24px] pb-[16px]  px-[16px] ${mode ? "bg-[white] text-[#11142D] border border-[#0F1117]" : "bg-[#0F1117] text-[white] border border-[white]"}`}
          >
            <div className="flex items-center gap-[100px] pb-[25px]">
              <h2 className="text-[16px] pt-[4px]">Current Order</h2>
              <div className="flex items-center gap-[16px]">
                <h3 className="text-[16px] w-[114px] h-[40px] py-[11px] px-[24px]">
                  Clear All
                </h3>
                <TfiReload
                  className={`w-[37px] h-[37px] py-[8px] ${mode ? "text-[#9A9AB0]" : "text-[white]"}`}
                />
              </div>
            </div>
            <hr />
            <div>
              <div className="flex flex-wrap  gap-[16px] mt-[20px]">
                {products.map((product, index) => (
                  <div
                    key={index}
                    className={`w-[360px] h-[70px] rounded-[8px] border border-[#DBD7F4] flex  ${mode ? "text-[#11142D] bg-[white] " : "text-[white] bg-[#0F1117]"} `}
                  >
                    <div className="flex items-center gap-[25px] py-[10px]">
                      <img
                        src={product.images}
                        alt="product"
                        className="w-[63px] h-[63px] rounded-[8px] bg-[white]"
                      />
                      <div>
                        <p className=" text-[16px] w-[151px]">
                          {product.title}
                        </p>
                        <p
                          className={`text-[16px] ${mode ? "text-[#42BDA1]" : "text-[white]"}`}
                        >
                          ${product.stock * count1}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-[16px]">
                      <button
                        className="bg-[#5541D7] text-[white] w-[24px] h-[24px] rounded-[2px]"
                        onClick={() => setCount1(count1 - 1)}
                      >
                        -
                      </button>
                      <span>{count1}</span>
                      <button
                        className="bg-[#5541D7] text-[white] w-[24px] h-[24px] rounded-[2px]"
                        onClick={() => setCount1(count1 + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className={`w-[400px] h-[131px] rounded-[8px] mb-[10px] mt-[16px] ${mode ? "bg-[white] border border-[#0F1117]" : "bg-[#0F1117] text-[white] border border-[white]"}`}
          >
            <h3 className="text-[16px] pt-[24px] pl-[16px]">
              Select available promo to apply
            </h3>
            <div
              className={`flex items-center justify-between w-[368px] h-[40px] py-[8px] px-[24px] my-[24px] mx-[16px] text-[16px] rounded-[8px] ${mode ? "border-[2px] border-[#5541D7] text-[#5541D7]" : "border-[2px] border-[white] text-[white]"} `}
            >
              <p>20% Off Entire Order</p>
              <FaAngleDown />
            </div>
          </div>
          <div
            className={`w-[400px] h-[206px] rounded-[8px] mt-[16px] py-[24px] px-[16px] ${mode ? "bg-[white] border border-[#0F1117] text-[#11142D]" : "bg-[#0F1117] text-[white] border border-[white]"}`}
          >
            <div>
              <div className="flex items-center justify-between mb-[16px]">
                <p
                  className={`text-[16px]  font-bold ${mode ? "text-[#92929D]" : "text-[white]"}`}
                >
                  Sub Total
                </p>
                <p
                  className={`text-[16px]  font-bold ${mode ? "text-[#11142D]" : "text-[white]"}`}
                >
                  $88
                </p>
              </div>
              <div className="flex items-center justify-between mb-[16px]">
                <p
                  className={`text-[16px]  font-bold ${mode ? "text-[#92929D]" : "text-[white]"}`}
                >
                  Tax Total
                </p>
                <p
                  className={`text-[16px]  font-bold ${mode ? "text-[#11142D]" : "text-[white]"}`}
                >
                  $4
                </p>
              </div>
              <div className="flex items-center justify-between mb-[24px]">
                <p
                  className={`text-[16px]  font-bold ${mode ? "text-[#92929D]" : "text-[white]"}`}
                >
                  Discount
                </p>
                <p
                  className={`text-[16px]  font-bold ${mode ? "text-[#11142D]" : "text-[white]"}`}
                >
                  - 20%
                </p>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between mt-[16px]">
              <p
                className={`text-[16px]  font-bold ${mode ? "text-[#92929D]" : "text-[white]"}`}
              >
                Total
              </p>
              <p
                className={`text-[16px]  font-bold ${mode ? "text-[#11142D]" : "text-[white]"}`}
              >
                $32
              </p>
            </div>
          </div>
          <div    className={`w-[400px] h-[225px] rounded-[8px] mt-[16px] pt-[34px] pb-[24px] px-[16px] ${mode ? "bg-[white] border border-[#0F1117] text-[#11142D]" : "bg-[#0F1117] text-[white] border border-[white]"}`}>
            <div className="flex items-center justify-between">
              <p className="text-[16px] font-semibold">Payment Mode</p>
              <FaEllipsisVertical  className={`text-[16px]  font-bold ${mode ? "text-[#92929D]" : "text-[white]"}`}/>
            </div>
            <div className="flex gap-[8px] pt-[35px]">
              <div className="w-[87px] h-[40px] flex items-center justify-center border-[2px] border-[#DBD7F4] rounded-[8px]">
                <p className={`text-[16px]  font-bold ${mode ? "text-[#5541D7]" : "text-[white]"}`}>Cash</p>
              </div>
                <div className="w-[87px] h-[40px] flex items-center justify-center border-[2px] border-[#DBD7F4] rounded-[8px]">
                <p className={`text-[16px]  font-bold ${mode ? "text-[#5541D7]" : "text-[white]"}`}>Card</p>
              </div>
                <div className="w-[87px] h-[40px] flex items-center justify-center border-[2px] border-[#5541D7] rounded-[8px]">
                <p className={`text-[16px]  font-bold ${mode ? "text-[#5541D7]" : "text-[white]"}`}>Cash</p>
              </div>
            </div>
            <button className="text-[white] bg-[#5541D7] flex items-center justify-center w-[368px] h-[48px] rounded-[8px] mt-[24px]">Pay Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
