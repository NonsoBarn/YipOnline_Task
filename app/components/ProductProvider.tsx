import React, { createContext, ReactNode, useContext, useReducer } from "react";
import { AppState, ProductAction } from "../constants/types";

interface ProductContextType {
  state: AppState;
  dispatch: React.Dispatch<ProductAction>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const initialState: AppState = {
  products: [],
  notification: null,
};

const productReducer = (state: AppState, action: ProductAction): AppState => {
  switch (action.type) {
    case "ADD_PRODUCT":
      const newState = {
        ...state,
        products: [...state.products, action.payload],
      };
      if (newState.products.length === 5) {
        newState.notification = {
          type: "warning",
          message: "Product limit reached! Maximum 5 products.",
        };
      }
      return newState;

    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
        notification:
          state.products.length === 5
            ? {
                type: "info",
                message: "You can now add more products.",
              }
            : null,
      };

    case "CLEAR_NOTIFICATION":
      return {
        ...state,
        notification: null,
      };

    default:
      return state;
  }
};

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider = ({ children }: ProductProviderProps) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductProvider");
  }
  return context;
};
