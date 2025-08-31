import Navbar from "../components/Navbar";
import Image from "next/image";

export default function Projects() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "40px" }}>
        <h1>Mes Projets</h1>
        <div style={{ display: "flex", gap: "20px" }}>
          <div>
            <Image src="/project1.png" alt="Projet 1" width={200} height={120} />
            <p>Projet 1 : Application React simple</p>
          </div>
          <div>
            <Image src="/project2.png" alt="Projet 2" width={200} height={120} />
            <p>Projet 2 : Site Portfolio</p>
          </div>
        </div>
      </div>
    </>
  );
}
