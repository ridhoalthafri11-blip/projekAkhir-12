import profileImg from "../assets/images/IMG_0273.jpg";
import "../styles/profile.css";

const ProfilePhoto = ({ size = 280, className = "", animate = false }) => {
  return (
    <div className={`profile-photo-wrapper ${className}`}>
      <div
        className={`profile-photo ${animate ? "profile-photo-float" : ""}`}
        style={{ width: size, height: size }}
      >
        <img src={profileImg} alt="Ridho Althafri" />
      </div>
    </div>
  );
};

export default ProfilePhoto;
