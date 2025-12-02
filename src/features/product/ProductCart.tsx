import { FaStarOfDavid } from "react-icons/fa6";
import { PiHeartbeat } from "react-icons/pi";
import ProductDetailsPopup from "./ProductDetailsPopup";
import { useState } from "react";
import type { IProduct } from "./data";
import type { HandleSetProductCarts } from "./ProductList";
import { PiHeartbeatDuotone } from "react-icons/pi";

const ProductCart = ({ product, setCarts, setProducts }: { product: IProduct; setCarts: any, setProducts: HandleSetProductCarts }) => {
    // console.log(product);



    const [isOpen, setIsOpen] = useState(false);


    return (
        <div className="border border-gray-300 p-2.5 rounded-md">
            <img onClick={() => setIsOpen(!isOpen)} className="w-full cursor-pointer" src={product.image} alt="image" />
            <h4 onClick={() => setIsOpen(!isOpen)} className="text-[18px] dark:text-white cursor-pointer hover:text-theme">{product.name}</h4>
            <span className="text-[14px] dark:text-white cursor-pointer hover:text-theme">{product.category}</span>
            <div className="flex gap-x-2.5 mt-1.5">


                {Array(product.rating).fill(null).map((_, i) => <FaStarOfDavid key={i} className="text-[18px] text-theme" />)}


            </div>
            <div className="flex justify-start gap-10 mt-2">
                <button onClick={() => setCarts(product)} className="bg-theme py-3 px-7 h-12 text-[18px]  rounded-md dark:text-white flex items-center cursor-pointer hover:text">
                    {product.price} | Add to cart
                </button>
                <button onClick={() => setProducts(product.id)} className="border-2 h-12 w-12 rounded-md text-theme flex items-center justify-center cursor-pointer">
                    {product.isFavorite ? <PiHeartbeatDuotone className="text-theme" /> : <PiHeartbeat className="text-gray-600" />}


                </button>
            </div>
            {isOpen && <ProductDetailsPopup setProducts={setProducts} setCarts={setCarts} product={product} onClose={() => setIsOpen(false)} />}

        </div>
    );
}

export default ProductCart;