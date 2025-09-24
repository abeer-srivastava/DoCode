"use client";

import { NavBarComp } from "@/app/clientComponents/Navbar";
import { useUserStore } from "@/store/useUserStore";

export default function Home() {
  const user=useUserStore((state)=>state.user);
  console.log(user?.displayName,user?.email);
  return (

   <>
   <NavBarComp></NavBarComp>
   </>
  );
}
