import Image from "next/image";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h1>Bienvenue sur mon Portfolio 👩‍💻</h1>
        <Image src="/profile.jpg" alt="Photo de profil" width={200} height={200} />
        <p>Je suis développeur débutant en React & Next.js 🚀</p>
      </div>
    </>
  );
}
