import Hub from "./hub";

export const metadata = { title: "Study" };

export default function Study() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 8 }}>
        <h1>Study</h1>
        <p className="lead">Learn first, then practice, then mock. Follow the steps in order.</p>
      </section>
      <Hub />
    </>
  );
}
