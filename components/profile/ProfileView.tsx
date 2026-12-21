"use client";

import ProfileForm from "./ProfileForm";
import ProfileLayout from "./ProfileLayout";

export default function ProfileView() {
  return (
    <ProfileLayout active="profile" title="Profil">
      {/* key remounts the form when the account changes */}
      {(user) => <ProfileForm key={user.email} user={user} />}
    </ProfileLayout>
  );
}
