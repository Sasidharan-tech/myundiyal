export default function Header({ title = "MyCart" }) {
  return (
    <header className="top-header home-header">
      <h1>{title}</h1>
    </header>
  );
}