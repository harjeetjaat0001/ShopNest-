import { useContext } from "react";
import { ShopContext } from "./ShopContextInstance";

export const useShop = () => {
  return useContext(ShopContext);
};