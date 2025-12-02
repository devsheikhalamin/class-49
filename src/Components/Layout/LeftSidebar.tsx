
import { GoSearch } from "react-icons/go";
import { FaGripfire } from "react-icons/fa";
import React, { useState } from "react";
import { AiFillFolderOpen } from "react-icons/ai";
import { FaMicrophoneLines } from "react-icons/fa6";
import { IoHeartCircleSharp } from "react-icons/io5";
import Search from "../../features/search/search";



const ListItem = ({ title, icon }: {
    title: string,
    icon: React.ReactElement,
}) => {

    return (
        <li>
            <button className="px-3 mb-1.5 py-2 border border-gray-300 flex w-full items-center rounded-md cursor-pointer hover:bg-theme hover:text-white dark:text-gray-400">
                {icon}
                <span className="ml-4 text-[18px]">{title}</span>
            </button>
        </li>
    )


}


function LeftSidebar() {

    const [isSearchShow, setIsSearchShow] = useState(false);

    // const handleClick = () => {
    //         setIsSearchShow((prev) => {
    //             if (prev == true) {
    //                 return false;
    //             }
    //             return true;
    //         } );

    //     setIsSearchShow(!isSearchShow);

    // }

    const isSearchHandler = () => {
        setIsSearchShow(!isSearchShow);
    }

    return (
        <div className="p-2 border-r border-r-gray-300 w-[230px] h-[100%] ">
            <div onClick={() => setIsSearchShow(!isSearchShow)} className="border-2 border-theme rounded-md p-2.5 relative">
                <GoSearch className="absolute top-1/2 left-[37px] -translate-1/2 dark:text-white" />
                <span className="pl-[40px] dark:text-white cursor-pointer">Quick search.....</span>
            </div>
            <div className="mt-2">
                <ul>
                    <ListItem title="Trending" icon={<FaGripfire />} />
                    <ListItem title="New Releases" icon={<AiFillFolderOpen />} />
                    <ListItem title="Coming Soon" icon={<FaMicrophoneLines />} />
                    <ListItem title="Favorites" icon={<IoHeartCircleSharp />} />
                </ul>

            </div>
            {/* {isSearchShow ? <Search /> : ""} */}
            {isSearchShow && <Search isSearch={isSearchHandler} />}
        </div>
    );
}

export default LeftSidebar;