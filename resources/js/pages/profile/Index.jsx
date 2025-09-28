import React from "react";
import UserProfileData from "../../components/profile/UserProfileData";
import DeleteAccountOption from "../../components/profile/DeleteAccountOption";

function Index({ user }) {
  return (
    <div className="profile-page user-profile-data grid grid-cols-2 md:gap-4 my-10">

      <UserProfileData user={user} />

      <DeleteAccountOption />
      
    </div>
  );
}

export default Index;
