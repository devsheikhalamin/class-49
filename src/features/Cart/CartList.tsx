
import type { ISetCartQuantity } from "../../Components/Layout/MainLayout";
import type { ICart } from "../search/interface/interface";
import CartItem from "./CartItem";

function CartList({ carts, setCarts }: { carts: ICart[], setCarts: ISetCartQuantity }) {
    return (
        <>
            {carts.map(cart => <CartItem setCarts={setCarts} key={cart.id} cart={cart} />)}


        </>
    );
}

export default CartList;