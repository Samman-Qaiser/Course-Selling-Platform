import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignIn from './SignIn.jsx';
import SignUp from './SignUp';
import { LogIn, UserPlus, GraduationCap } from 'lucide-react';

const Auth = () => {
  return (
    <div className="min-h-screen   flex items-center justify-center bg-gradient-to-br from-blue-50 to-white ">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl border border-gray-200">
        
        {/* Brand Header */}
        <div className="flex items-center justify-center mb-6">
          <GraduationCap className="w-8 h-8 text-[#733AFF] mr-2" />
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Learnify</h1>
        </div>

        {/* Tabs with Icons */}
        <Tabs defaultValue="signin" className=" items-center justify-between">
          <TabsList className="w-[100%] ">
            <TabsTrigger
              value="signin"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#733AFF] text-gray-600 rounded-lg py-2 text-sm font-medium flex items-center justify-center gap-1 transition"
            >
              <LogIn size={16} /> Sign In
            </TabsTrigger>
            <TabsTrigger
              value="signup"
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#733AFF] text-gray-600 rounded-lg py-2 text-sm font-medium flex items-center justify-center gap-1 transition w-[100%]"
            >
              <UserPlus size={16} /> Sign Up
            </TabsTrigger>
          </TabsList>

          {/* Tab Contents */}
          <TabsContent value="signin" className="w-[100%]">
            <SignIn />
          </TabsContent>
          <TabsContent value="signup" className="w-[100%]">
            <SignUp />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Auth;
