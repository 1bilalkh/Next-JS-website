export const metadata = {
  title: "Portfolio",
  description: "A simple Next.js",
};

export default function About() {
  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1>Portfolio Page</h1>
      <p>Portfolio paragraph</p>
      <a href="/about" style={{ color: "blue" }}>Go to About Us Page</a>
    </main>
  );
}
