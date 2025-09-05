"use client";

import { auth, provider } from "@/lib/firebase";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { useEffect, useState } from "react";
import  {  GithubIcon } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
function Signin() {
    const [user,setUser]=useState<User|null>(null);

    useEffect(()=>{
        const unSubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
        });
        return ()=>unSubscribe();
    },[]);
    const handleSignOut= async ()=>{
        try {
            await signOut(auth);
        } catch (error) {
            console.log("error in Signing out");
        }

    }
    const handleGoogleSignUp=async ()=>{
    signInWithPopup(auth, provider)
    .then((result) => {
      // This gives you a Google Access Token. You can use it to access the Google API.
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if(!credential)return;
      const token = credential.accessToken;
      // The signed-in user info.
      const user = result.user;
      // IdP data available using getAdditionalUserInfo(result)
      console.log(user,token);
    }).catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
      console.log("ERROR in Google Auth"+errorCode+errorMessage+email+credential);
    });
}
    return (
     <div className="flex bg-black">

            <div className="w-full md:w-2/5 bg-black flex justify-center items-center h-screen max-sm:hidden max-md:hidden">
                <div>
                    <h1 className="text-4xl font-bold mb-4 text-white">DoCode</h1>
                    <div className="grid grid-cols-3 gap-4">
                        {[...Array(9)].map((_, index) => (
                            <div key={index} className="opacity-50">
                                <i className="fas fa-arrow-down fa-3x"></i>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="w-full h-screen md:w-3/5 bg-gray-900 flex justify-center items-center">
                <div className="w-full max-w-md">
                    <div className="p-5">
                        <h2 className="text-2xl font-semibold mb-2 text-white text-center">SignIn</h2>
                    </div>
                    <div className=' mb-4  justify-center py-1 sm:px-6 lg:px-8 '>
                        <div className='mt-8 sm:mx-auto sm:w-full sm:max-w-md'>
                            <div className='bg-white py-12 px-4 shadow sm:rounded-lg sm:px-10'>
                                <div className='flex flex-col items-center justify-center gap-4'>
                                    <p className='font-normal text-2xl text-gray-900'>Welcome</p>

                                    <p className='font-light text-sm text-gray-600'>
                                        Log in to continue to DoCode.
                                    </p>
                                    <button
                                        type='submit'
                                        className='w-full flex justify-center text-black items-center gap-2 py-3 px-4 border rounded font-light text-md hover:bg-gray-200 focus:outline-none focus:ring-2 '
                                        onClick={handleGoogleSignUp}
                                    >
                                        Continue with Google<FcGoogle className="w-5 h-5 mr-2"></FcGoogle>
                                    </button>
                                    <button
                                        className='w-full flex justify-center text-black items-center gap-2 py-3 px-4 border rounded font-light text-md hover:bg-gray-200 focus:outline-none focus:ring-2 -mt-2'
                                    >
                                        Continue with Github<GithubIcon className="text-2xl"/>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="p-2 text-center">
                            <p className="text-gray-400">New to Neon? <a href="#" className="text-blue-500">Sign up for an account</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signin;