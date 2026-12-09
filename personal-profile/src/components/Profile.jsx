import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Banner */}
        <div className="banner">
          <div className="banner-placeholder"></div>
        </div>

        {/* Avatar */}
        <div className="avatar-container">
          <div className="avatar"></div>
        </div>
      </div>
    </div>
  );
}