import Box from "@/svg/Box";
import Car from "@/svg/Car";
import Coupon from "@/svg/Coupon";
import UserProfile from "@/svg/UserProfile";
import Order from "@/svg/Order";
import Wallet from "@/svg/Wallet";
import Money from "@/svg/Money";
import Package from "@/svg/Package";
import Receipt from "@/svg/Receipt";

export const tabs = [
  { name: "Product", Icon: Box, path: "/product" },
  { name: "Order", Icon: Order, path: "/order" },
  { name: "User", Icon: UserProfile, path: "/user" },
  { name: "Wallet", Icon: Wallet, path: "/wallet" },
  { name: "Coupon", Icon: Coupon, path: "/coupon" },
  { name: "Delivery", Icon: Car, path: "/delivery" },
  { name: "Send-To-Us", Icon: Package, path: "/send-to-us" },
  { name: "Money Contract", Icon: Money, path: "/money-contract" },
  { name: "Payment Review", Icon: Receipt, path: "/payment-review" },
];
