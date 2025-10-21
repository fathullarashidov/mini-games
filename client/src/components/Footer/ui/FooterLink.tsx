import { Link, useLocation } from "react-router-dom";

interface IFooterLinkProps {
  path: string;
  text: string;
  src: string;
  activeSrc: string;
}

export const FooterLink = ({
  path,
  text,
  src,
  activeSrc,
}: IFooterLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === path;

  return (
    <li>
      <Link to={path} className={isActive ? "_active" : ""}>
        <img src={`${isActive ? activeSrc : src}`} alt="" />
        {text}
      </Link>
    </li>
  );
};
