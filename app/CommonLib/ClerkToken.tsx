'use client'
import { useAuth } from '@clerk/nextjs'
import { currentUser } from '@clerk/nextjs/server';
import { useEffect } from 'react'

const ClerkToken = () => {
  const { getToken } = useAuth();
  console.log('here');
  useEffect(() => {
    const run = async () => {
      const token = await getToken();
      console.log('token:', token);
    };

    run();
  }, []);

  // const getCurrentUser = async () => {
  //   const user = await currentUser();
  //   const userID = user ? user.id : "No user logged in";
  //   console.log("Current User ID:", userID);
  // };

  // useEffect(() => {
  //   getCurrentUser();
  // }, []);


  return (
    <>hi, here lib</>
  )
}

export default ClerkToken