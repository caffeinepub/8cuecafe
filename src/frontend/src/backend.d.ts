import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: string;
    name: string;
    description: string;
    category: string;
    price: bigint;
}
export interface ContactInput {
    name: string;
    email: string;
    message: string;
}
export interface Order {
    customerName: string;
    branch: string;
    email: string;
    orderId: string;
    itemNames: Array<string>;
    userPrincipal: string;
    totalAmount: bigint;
    itemPrices: Array<bigint>;
    timestamp: bigint;
    itemQtys: Array<bigint>;
}
export interface UserProfile {
    name: string;
}
export interface OrderInput {
    customerName: string;
    branch: string;
    email: string;
    itemNames: Array<string>;
    totalAmount: bigint;
    itemPrices: Array<bigint>;
    itemQtys: Array<bigint>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteOrder(orderId: string): Promise<boolean>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMenuItems(): Promise<Array<MenuItem>>;
    getMyOrders(): Promise<Array<Order>>;
    getOrderStats(): Promise<[bigint, bigint]>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(input: OrderInput): Promise<string>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitContact(input: ContactInput): Promise<boolean>;
    subscribeNewsletter(email: string): Promise<boolean>;
}
