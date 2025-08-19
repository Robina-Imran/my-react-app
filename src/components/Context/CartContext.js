import { createContext, useState } from "react";

export const cartContext = createContext()

function CartContext({children}) {
    const [cart, setCart] = useState([]);
     
    const addToCart = (product) => {
        console.log("addToCart",product)
        setCart((prv) => {
            const existingProduct= prv.find(item=>item.id===product.id);
            if(existingProduct){
                return prv.map(prod => {
                    return {...prod, qty : prod.id === existingProduct.id ? prod.qty + 1: prod.qty}
                })
            }
            return [...prv, {...product, qty: 1}];
            
        })
    }
    //decrease or remove product from cart
    const removeFromCart =(productId)=>{
        setCart((prv)=>{
            const existingProduct= prv.find(item=>item.id === productId);
            if(existingProduct && existingProduct.qty > 1 ){
                return prv.map((prod) => 
                    prod.id === productId ?{...prod, qty:prod.qty - 1}
                : prod);

                
            } else {
                return prv.filter((prod)=>
                prod.id !== productId);
            }
        })
    }

    return <cartContext.Provider value={{cart,addToCart}}>
        {children}
    </cartContext.Provider>
}

export default CartContext;