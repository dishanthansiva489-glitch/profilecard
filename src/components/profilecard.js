import { useState } from "react";

function ProfileCard({ name, age, bio, image }) {
  const [likes, setLikes] = useState(0);

  const cardStyle = {
    width: "220px",
    border: "1px solid #ccc",
    borderRadius: "12px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#fff"
  };

  const imageStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px"
  };

  const buttonStyle = {
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "20px",
    backgroundColor: "#ff4d6d",
    color: "#fff",
    cursor: "pointer"
  };

  return (
    <div style={cardStyle}>
      <img src={image} alt={name} style={imageStyle} />
      <h3>{name}</h3>
      <p><strong>Age:</strong> {age}</p>
      <p>{bio}</p>

      <button style={buttonStyle} onClick={() => setLikes(likes + 1)}>
        ❤️ Like ({likes})
      </button>
    </div>
  );
}

export default ProfileCard;
