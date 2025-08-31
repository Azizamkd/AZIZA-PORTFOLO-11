import Link from "next/link";

import React from 'react'

function Navbar() {
  return (
     <nav style={{ padding: "20px", background: "#333", color: "#fff" }}>
      <Link href="/" style={{ marginRight: 20 }}>Accueil</Link>
      <Link href="/about" style={{ marginRight: 20 }}>À propos</Link>
      <Link href="/projects" style={{ marginRight: 20 }}>Projets</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  )
}

export default Navbar