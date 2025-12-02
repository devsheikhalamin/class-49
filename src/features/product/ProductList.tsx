import { useState } from "react";
import { Products as ProductsData } from "./data";
import ProductCart from "./ProductCart";

export type HandleSetProductCarts = (prop2: number) => void;

const ProductList = ({ setCarts }: { setCarts: any }) => {

    const manipulatedProducts = ProductsData.map(Product => {
        return {
            ...Product,
            isFavorite: false,
        }
    })

    const [Products, setProducts] = useState(manipulatedProducts)





    const handleSetProductCarts: HandleSetProductCarts = (prop2: number) => {

        const isProductExist = Products.find(Product => Product.id === prop2)
        if (!isProductExist) return;

        const updateProducts = Products.map(Product => {
            if (Product.id === isProductExist.id) {
                return {
                    ...Product,
                    // isFavorite: Product.isFavorite ? false : true
                    isFavorite: !Product.isFavorite
                }
            } else {
                return Product;
            }
        })
        setProducts(updateProducts);
    }

    return (
        <div className="grid grid-cols-4 gap-2 p-3 w-full overflow-y-scroll">

            {Products.map(product => <ProductCart setProducts={handleSetProductCarts} setCarts={setCarts} key={product.id} product={product} />)}



        </div>);
}

export default ProductList;