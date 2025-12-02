import { RiDeleteBin6Line } from "react-icons/ri";

import type { ICart } from "../search/interface/interface";
import type { ISetCartQuantity } from "../../Components/Layout/MainLayout";


const CartItem = ({ cart, setCarts }: { cart: ICart, setCarts: ISetCartQuantity }) => {
    return (
        <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <td scope="row" className="px-6 py-4  text-gray-900 whitespace-nowrap dark:text-white">
                {cart.name}
            </td>
            <td className="px-6 py-4">
                {cart.price}
            </td>
            <td className="px-6 py-4">
                <button onClick={() => setCarts(cart.quantity - 1, cart.id)} className="relative inline-flex items-center justify-center px-2 py-1 cursor-pointer mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                    -
                </button>
                {cart.quantity}
                <button onClick={() => setCarts(cart.quantity + 1, cart.id)} className="relative inline-flex items-center justify-center ml-1.5 cursor-pointer px-2 py-1 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                    +
                </button>
            </td>
            <td className="px-6 py-4 text-[15px]">
                {cart.total()}
            </td>
            <td className="px-6 py-4 text-[20px]">
                <button type="button" className="text-white cursor-pointer bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-2.5 py-2.5 text-center me-2 mb-2">
                    <RiDeleteBin6Line />
                </button>

            </td>
        </tr>
    );
}

export default CartItem;