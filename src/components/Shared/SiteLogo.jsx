import { Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { ROUTES } from "../../constants";

const SiteLogo = () => {
  return (
    <Link to={ROUTES.home} className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-primary)] text-[var(--color-textt-add-tocart)]">
        <IoHome aria-hidden="true" className="text-2xl" />
      </span>
      <span className="leading-tight">
        <span className="block text-base text-[var(--color-textt-logo)]">Maison</span>
        <span className="block text-sm text-[var(--color-accent)]">Elite</span>
      </span>
    </Link>
  );
};

export default SiteLogo;