import React from "react";

function UserProfileData({ user }) {
    return (
        <div className="bg-white shadow-md border border-gray-800 rounded-md p-3">
            <p className="mb-3">
                <span className="block md:inline-block">Name:</span>
                <span className="font-semibold">{user?.name}</span>
            </p>

            <p>
                <span className="block md:inline-block">Email:</span>
                <span className="font-semibold">{user?.email}</span>
            </p>
        </div>
    );
}

export default UserProfileData;
