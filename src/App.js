


import ProfileCard from "./components/profilecard";

function App() {
  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // 4 cards per row
    gap: "20px",
    padding: "20px",
    backgroundColor: "#f5f5f5"
  };

  return (
    <div style={containerStyle}>
      <ProfileCard
        name="kavi"
        age={20}
        bio="Frontend Developer"
        image="https://rukminim2.flixcart.com/image/480/480/k612pow0/poster/d/h/z/medium-tom-and-jerry-cartoon-poster-high-resolution-p41915-original-imafzh3zzcymbyzk.jpeg?q=90"
      />
      <ProfileCard
        name="thuva"
        age={22}
        bio="UI/UX Designer"
        image="https://img.freepik.com/free-vector/asian-boy-wears-red-jacket-cartoon-character-sticker_1308-80831.jpg?semt=ais_hybrid&w=740&q=80"
      />
      <ProfileCard
        name="saran"
        age={24}
        bio="Backend Engineer"
        image="https://images.template.net/wp-content/uploads/2015/04/Cartoon-Love-Drawing-Template.jpg"
      />
      <ProfileCard
        name="abi"
        age={21}
        bio="React Developer"
        image="https://t4.ftcdn.net/jpg/06/14/84/89/360_F_614848923_t9ZRYwtZFtdpiBgCVtZIaYVcEgb4P2VR.jpg"
      />
      <ProfileCard
        name="sai"
        age={21}
        bio="Full Stack Dev"
        image="https://m.media-amazon.com/images/I/81ujA49MtHL._AC_UF894,1000_QL80_.jpg"
      />
      <ProfileCard
        name="roni"
        age={20}
        bio="CS Student"
        image="https://thumbs.dreamstime.com/b/cute-owl-cartoon-big-eyes-isolated-white-background-cute-panda-cartoon-big-eyes-sitting-bamboo-leaves-plant-320854154.jpg"
        
        
      />
      <ProfileCard
        name="jeru"
        age={20}
        bio="Mobile App Dev"
        image="https://m.media-amazon.com/images/I/71dX9JnTkwL._AC_UF894,1000_QL80_.jpg"
        
      />
      <ProfileCard
        name="thesha"
        age={21}
        bio="Product Designer"
        image="https://static.vecteezy.com/system/resources/thumbnails/033/161/655/small/ai-generated-cute-little-girl-holding-a-bouquet-of-flowers-in-mothers-day-international-womens-day-st-valentines-day-concept-copy-space-photo.jpg"
      />
      <ProfileCard
        name="rithi"
        age={21}
        bio="DevOps Engineer"
        image="https://static.vecteezy.com/system/resources/thumbnails/027/896/292/small/realistic-vector-a-young-girl-with-pet-cats-by-ai-generated-photo.jpg"
      />
      <ProfileCard
        name="arul"
        age={20}
        bio="Intern Developer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgxaKdRXBJ58FUdXV9rn1IMH4NdY_Eeh7Cxg&s"
      />
      <ProfileCard
        name="thivija"
        age={21}
        bio="Tech Lead"
        image="https://img.freepik.com/premium-vector/boy-thinking-cartoon-vector-illustration_1234575-1043.jpg?semt=ais_hybrid&w=740&q=80"
      />
      <ProfileCard
        name="renu"
        age={24}
        bio="Software Tester"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD2SjbB1y6Bw9FLPfhsqT3fXMuNJykXc1YZA&s"
      />
    </div>
  );
}

export default App;
