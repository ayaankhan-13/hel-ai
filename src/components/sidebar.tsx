import React from "react";
import MenuItems from "./MenuItems";
import { UserButton, useClerk } from "@clerk/react";
import { LogOut } from "lucide-react";


type Props = {
    sidebaropen: boolean,
    setsidebaropen: React.Dispatch<React.SetStateAction<boolean>>
    setConnectionOpen:React.Dispatch<React.SetStateAction<boolean>>
    
}


export default function Sidebar ({sidebaropen , setsidebaropen , setConnectionOpen}: Props) {

const {signOut} = useClerk()

    return (
    <>
    
    <div className={`w-60 xl:w:72 bg-white  border-r border-gray-200 flex flex-col
        justify-between items-center max-sm:absolute top-0 bottom-0 z-20
         ${sidebaropen ? "translate-x-0": "max-sm:-translate-x-full"}
         transition-all duration-300 ease-in-out`}>
            <div className="w-full">

                
                <hr className="border-gray-200 "/>
                <MenuItems setsidebaropen={setsidebaropen}setConnectionOpen={setConnectionOpen} />


            </div>
                

                <div className="w-full border-t border-gray-300 flex items-center justify-between">
                    <div className="flex gap-2 items-center cursor-pointer">
                        <UserButton />
    
    
                    
                </div>
                <LogOut onClick={() =>signOut()
                    
                 }
                 className="text-gray-400 hover:text-gray-300 cursor-pointer"/>
                </div>

                
                </div>




    
    
    </>
    )
}




