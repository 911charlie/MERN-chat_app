import React from "react";

const UserListItem = ({ user, handleFunction }) => {
  return (
    <>
      <div
        onClick={handleFunction}
        className="flex items-center p-2 hover:bg-gray-200 rounded-lg cursor-pointer mt-2"
      >
        <img
          src={user.pic}
          alt={user.name}
          className="w-10 h-10 rounded-full mr-2"
        />
        <div>
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      </div>
    </>
  );
};

export default UserListItem;
