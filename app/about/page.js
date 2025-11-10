export const metadata = {
  title: "About Us",
  description: "A simple Next.js",
};

export default function About() {
  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1>About Us</h1>
      <p>We build modern web experiences using Next.js.</p>
      <a href="/contact" style={{ color: "blue" }}>Go to Contact Page</a>
    </main>
  );
}
