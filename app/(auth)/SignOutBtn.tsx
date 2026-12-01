import { Button } from '@/components/ui/button';
import { signOut } from '@/lib/auth-client';
import { LogOut } from 'lucide-react';
import { redirect } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';

const signOutBtn = () => {
     async function handleSignOUt() {
       await signOut()
       toast.success("You sign out your account!")
       redirect("/")
     }
    return (
        <Button
          variant="outline"
          className="cursor-pointer gap-2"
          style={{
            borderColor: "var(--color-primary)",
            color: "var(--color-primary)",
          }}
          onClick={() => {
            handleSignOUt()
          }}
        >
          <LogOut size={16} />
          Sign Out
        </Button>
    )
};

export default signOutBtn;