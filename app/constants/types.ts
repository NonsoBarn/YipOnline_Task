export interface Product {
  id: string;
  name: string;
  price: string;
  photo: string;
}

export type NotificationType = "warning" | "info";

export interface Notification {
  type: NotificationType;
  message: string;
}

export interface AppState {
  products: Product[];
  notification: Notification | null;
}

export type ProductAction =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "CLEAR_NOTIFICATION" };
