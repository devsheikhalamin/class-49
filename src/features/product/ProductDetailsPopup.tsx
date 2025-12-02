import { PiHeartbeat } from "react-icons/pi";
import type { IProduct } from "./data";
import { PiHeartbeatDuotone } from "react-icons/pi";
import type { HandleSetProductCarts } from "./ProductList";



function ProductDetailsPopup({ onClose, product, setCarts, setProducts }: { onClose: () => void; product: IProduct, setCarts: any, setProducts: HandleSetProductCarts }) {
    return (
        <div className="w-full h-screen fixed top-0 left-0 bg-white/30 backdrop-blur-md z-10 flex justify-center items-start ">
            <div className="w-[650px] overflow-hidden p-0.5 bg-white rounded-md mt-[60px] border border-theme flex">
                <div className="w-[calc(100%-175px)] p-3">
                    <h3 className="text-2xl font-bold">{product.name}</h3>
                    <span className="text-[13px]">{product.category}</span>
                    <p className="text-[16px] text-gray-600">{product.description}</p>
                    <div className="flex justify-start gap-6 mt-5">
                        <button onClick={() => setCarts(product)} className="bg-theme py-3 px-7 h-12 text-[18px] rounded-md dark:text-white flex items-center cursor-pointer">
                            {product.price} | Add to cart
                        </button>
                        <button onClick={() => setProducts(product.id)} className="border-2 h-12 w-12 rounded-md text-theme flex items-center justify-center cursor-pointer">
                            {product.isFavorite ? <PiHeartbeatDuotone className="text-theme" /> : <PiHeartbeat className="text-gray-600" />}


                        </button>
                        <button onClick={() => (onClose())} className="w-[120px] px-4 bg-purple-500 rounded-md text-[18px] cursor-p">
                            close
                        </button>
                    </div>
                </div>
                <div className="w-[175px]">
                    <img className="w-full" src={product.image} alt="image" />
                </div>
            </div>
        </div>
    );

}

export default ProductDetailsPopup;