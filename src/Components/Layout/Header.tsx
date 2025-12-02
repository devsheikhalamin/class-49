import { MdOutlineLightMode } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import { HiMiniBell } from "react-icons/hi2";
import { useEffect, useState } from "react";
import { themeMOdeHandler } from "../../Utils/themeModeHandler";
import CartPopup from "../../features/Cart/CartPopup";
import type { ICart } from "../../features/search/interface/interface";
import type { ISetCartQuantity } from "./MainLayout";




function Header({ carts, setCarts }: { carts: ICart[], setCarts: ISetCartQuantity }) {

    const [isOpen, setIsOpen] = useState(false);

    const [theme, setTheme] = useState("light-theme");

    const clickHandler = () => {
        // themeModeHandler("dark-mode");
        setTheme((prev) => {
            if (prev == "dark-theme") {
                return "light-theme";
            } else {
                return "dark-theme"
            }
        })
    }

    useEffect(() => {
        themeMOdeHandler(theme);
    }, [theme])



    return (
        <>
            <header className="py-3 border-b border-b-gray-300 px-2 bg-gray-400">
                <div className="container mx-auto flex justify-between items-center">
                    <span className="font-bold text-2xl dark:text-white text-theme">DivineBook</span>
                    <div className="flex gap-x-2.5">
                        <button className="p-2 border border-gray-300 cursor-pointer rounded-md"><HiMiniBell className="dark:text-white" /></button>
                        <button onClick={clickHandler} className="p-2 border border-gray-300 cursor-pointer rounded-md"><MdOutlineLightMode className="dark:text-white" /></button>
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2 border border-gray-300 cursor-pointer rounded-md"><MdOutlineShoppingCart className="dark:text-white" /></button>
                    </div>
                </div>
            </header>
            {isOpen && <CartPopup setCarts={setCarts} carts={carts} isOpen={() => setIsOpen(false)} />}
        </>
    );
}

export default Header;