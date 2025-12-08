import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to={"/"}>
      <img
        src="/logo-Photoroom.png"
        className="w-40 h-auto block mx-auto"
        alt="Logotipo Devtree"
      />
    </Link>
  );
}
