import Navbar from "../../app/components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "40px" }}>
        <h1>À propos de moi</h1>
        <p>
          Salut 👋, je suis un développeur passionné par le web. 
          J’apprends Next.js pour créer des sites modernes et rapides.
        </p>
      </div>
    </>
  );
}
