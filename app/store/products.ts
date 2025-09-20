import { Item } from "@radix-ui/react-accordion";
import axios from "axios";
import { string } from "zod";
import {create} from "zustand";


interface Item {
  id: string;
  name: string;
  price: number;
  details: string;
  textcolor: string;
  color: string;
  material: string;
  imageUrl: string;
  hoverImageUrl: string;
  available: string; 
}

interface CartItem {
  id:string;  
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  email:string;
}



interface AddressData {
  fullName: string;
  phone: string;
  pincode: string;
  city: string;
  address: string;
}

interface OrderItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

interface Order {
  id: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
}


interface ProductState {
    products : Item[];
    loading: boolean;
    error: string | null;

    fetchProducts: () => Promise<void>

    setSelectedProduct: (product: Item | null) => void;
    selectedProduct: Item | null;

    addCart: (item: CartItem) => Promise<void>;
    cart: CartItem[];

    
    fetchCart: (email: string) => Promise<void>;
    mycart:CartItem[];

    updateCart:(productId:string,quantity:number) => Promise<void>;

    deleteItem: (cartItemId: string) => Promise<void>;
    
    addAddress: (email: string, data: AddressData) => Promise<void>;

    fetchOrders: (email: string) => Promise<void>;
    orders: Order[];



};

export const useProductStore = create<ProductState>((set) =>({
   products : [],
   cart: [],
   mycart:[],
   orders: [],
   loading: false,
   error: null,
   selectedProduct: null,

   fetchProducts: async () => {
        set({ loading: true, error: null });
        try {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_Backend_URL}/products/products`,)
            set({ products: res.data, loading: false });
        
        } catch (error) {
            console.log("error fetching products", error);
            set({ error: "Failed to fetch products" });
        } 
   },

   setSelectedProduct:(product) => set({selectedProduct: product}),


   addCart: async (item) => {
      set({loading:true,error:null});
     try {
         const res = await axios.post(`${process.env.NEXT_PUBLIC_Backend_URL}/addcart/add`,item,{
            withCredentials:true
         })
         set({ cart: res.data.cartItem, loading: false });
     } catch (error) {
         console.log("error addding to cart",error);
          set({ error: "Failed to fetch products" });
        
    }
   },


   fetchCart: async (email) => {
    console.log(email);
    
    set({loading:true,error:null})
    try {
        const res = await axios.post(`${process.env.NEXT_PUBLIC_Backend_URL}/addcart/mycart`,{
           email
        });
        console.log("mycart:", res.data.cartItems);

        set({ mycart:res.data.cartItems, loading: false });
    } catch (error) {
        console.log(error);
        
    }
   },


   updateCart: async (productId, quantity) => {
    set({loading:true,error:null})
    try {
        console.log(productId);
        
        const res = await axios.patch(`${process.env.NEXT_PUBLIC_Backend_URL}/addcart/update`,{
            productId,
            quantity
        });

        set((state) => ({
            mycart: state.mycart.map((Item) =>
               Item.id == productId ? {...Item, quantity:res.data.item.quantity} : Item
            ),
             loading: false,
        }))
    } catch (error) {
        console.error("Error updating quantity:", error);
    }
   },


    deleteItem: async (cartItemId) => {
          set({loading:true,error:null})
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_Backend_URL}/addcart/${cartItemId}`);
      set((state) => ({
        mycart: state.mycart.filter((item) => item.id !== cartItemId),
          loading: false,
      }));
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  },




    addAddress: async (email, data) => {
    try {
      set({ loading: true, error: null });

      const res = await axios.post(`${process.env.NEXT_PUBLIC_Backend_URL}/addcart/address`,{
        email,
        ...data,
      });

    
      console.log("Address saved:", res.data);
      set({ loading: false });
    } catch (error: any) {
      console.error("Error adding address:", error);
      set({ loading: false, error: error.message || "Server error" });
    }
  },



   fetchOrders: async (email) => {
    set({ loading: true });
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_Backend_URL}/products/orders`,{
        email
        
      });
      if (res.data.success) {
        set({ orders: res.data.orders, loading: false });
      } else {
        set({ orders: [], loading: false });
      }
    } catch (error) {
      console.error("Fetch Orders Error:", error);
      set({ loading: false });
    }
  },
}))