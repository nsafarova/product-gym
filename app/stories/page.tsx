import Stories from "./stories";

export const metadata = { title: "My stories" };

export default function Page() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 8 }}>
        <h1>My stories</h1>
        <p className="lead">Your own STAR stories, ready for behavioral questions. Write them once and reuse them in every interview.</p>
      </section>
      <Stories />
    </>
  );
}
