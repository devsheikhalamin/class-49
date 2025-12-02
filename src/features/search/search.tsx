/* eslint-disable @typescript-eslint/no-explicit-any */
import { IoMdSearch } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";


const SearchItem = () => {
    return (
        <div className="flex px-[20px] bg-theme py-3 mb-2.5">
            <div className="w-[50px]">
                <img className="w-[50px]" src="./images/ccc.jpg" alt="" />
            </div>
            <div className="ml-[30px]">
                <h4 className="text-[19px]">Lorem ipsum book name here</h4>
                <p className="text-[15px]">Lorem ipsum book name here</p>
                <strong>BDT: 200 TK</strong>
            </div>
        </div>
    )
}







function Search({ isSearch }: { isSearch: any }) {
    return (
        <div className="w-full h-screen fixed top-0 left-0 bg-white/30 backdrop-blur-md z-10 flex justify-center items-start ">
            <div className="w-[580px] p-0.5 bg-white rounded-md mt-[60px]">
                <div className="relative border-b border-b-gray-300 mt-5">
                    <IoMdSearch className="absolute top-1.5" />
                    <input className="w-full pl-6 focus:outline-0" type="search" placeholder="Type your favorite book name here ..." />
                    <IoCloseCircle onClick={() => isSearch()} className="absolute top-0.5 right-0" />
                </div>
                <div className="text-[14px] h-[120px] flex items-center justify-center">
                    <p>No item found</p>
                </div>
                <div className=" h-[260px] overflow-y-scroll">

                    <SearchItem />
                    <SearchItem />
                    <SearchItem />
                    <SearchItem />
                    <SearchItem />
                    <SearchItem />
                    {/* <div className="flex px-[20px] bg-theme py-2 mb-2.5">
                        <div className="w-[70px]">
                            <img className="w-[70px]" src="./images/ccc.jpg" alt="" />
                        </div>
                        <div className="ml-[30px]">
                            <h4 className="text-[19px]">Lorem ipsum book name here</h4>
                            <p className="text-[15px]">Lorem ipsum book name here</p>
                            <strong>BDT: 200 TK</strong>
                        </div>
                    </div> */}


                </div>
            </div>
        </div>);
}

export default Search;