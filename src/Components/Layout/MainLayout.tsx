import { useState } from "react";
import ProductList from "../../features/product/ProductList";
import Footer from "./Footer";
import Header from "./Header";
import LeftSidebar from "./LeftSidebar";
import type { ICart } from "../../features/search/interface/interface";


export type ISetCartQuantity = (prop1: Number, id: number) => void;



function MainLayOut() {


  // const [carts, setCarts] = useState<IProduct[]>([]);
  const [carts, setCarts] = useState<ICart[]>([]);




  const quantityHandler = (prop1: number, id: number) => {

    const isCartExist = carts.find(cart => cart.id === id)

    if (!isCartExist) return;

    if (prop1 < 1) return;

    const updateCarts = carts.map(cart => {
      if (cart.id === isCartExist.id) {
        return {
          ...cart,
          quantity: prop1
        }
      } else {
        return cart;
      }
    })
    setCarts(updateCarts);
  }

  const handleSetCart = (cart: ICart) => {


    const newCart: ICart = {
      id: cart.id,
      name: cart.name,
      price: cart.price,
      quantity: 1,
      total() {
        return this.price * this.quantity
      }
    }

    const isCartExist = carts.find(c => c.id === cart.id);
    if (!isCartExist) {
      setCarts([
        ...carts,
        newCart
      ]);
    }


  }



  return (
    <>
      <Header setCarts={quantityHandler} carts={carts} />
      <div className="">
        <div className="flex relative h-[calc(100vh-100px)]">
          <LeftSidebar />
          <ProductList setCarts={handleSetCart} />

        </div>
      </div>
      <Footer />

    </>
  );
}

export default MainLayOut;
