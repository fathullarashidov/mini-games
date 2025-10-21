import { SHeader } from "./Header.style";
interface IHeaderProps {
  title: string;
  // subTitle: string;
}
export const Header = ({ title }: IHeaderProps) => {
  return (
    <SHeader>
      <h2 className="title">{title}</h2>
      {/* <div className="subTitle">{subTitle}</div> */}
    </SHeader>
  );
};
