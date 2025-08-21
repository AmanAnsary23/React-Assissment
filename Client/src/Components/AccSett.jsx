import React from "react";
import { Camera } from "lucide-react";

const AccSett = () => {
  return (
    <>
       <div className="max-w-md mx-auto mt-10 bg-gray-50 shadow rounded-lg border">
      <h2 className="px-6 pt-4 text-lg font-semibold">Account Settings</h2>

      <div className="flex items-center px-6 py-4 space-x-4 border-b">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden border">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <button className="absolute bottom-0 right-0 bg-purple-600 text-white p-1 rounded-full hover:bg-purple-700">
            <Camera size={14} />
          </button>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">Marry Doe</h3>
          <p className="text-sm text-gray-500">Marry@Gmail.Com</p>
        </div>
      </div>

      <div className="px-6 py-4 text-sm text-gray-600 leading-relaxed border-b">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>
      <div className="h-40 bg-gray-50"></div>
    </div>
    </>
  );
};

export default AccSett;
