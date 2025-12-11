"use client"

import { useEffect, useState } from "react";
import { authFeature } from "../core/firebaseApp"; 
import { onAuthStateChanged } from "firebase/auth";

export default function AccountPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(authFeature, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!user) return <p className="text-center mt-10 text-gray-600">Loading account details...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 p-6">
      <div className="bg-green-50 p-8 rounded-2xl shadow-lg w-full max-w-md border border-green-100">
        <h2 className="text-2xl font-semibold text-green-900 mb-6 text-center">
          Account Details
        </h2>

        <div className="flex flex-col gap-4 text-green-900">
          <div><span className="font-medium">UID:</span> {user.uid}</div>
          <div><span className="font-medium">Email:</span> {user.email}</div>
          {user.displayName && <div><span className="font-medium">Name:</span> {user.displayName}</div>}
        </div>
      </div>
    </div>
  );
}
