import Logo from "@/components/header/Logo/Logo";
import UserMenu from "@/containers/UserMenu/UserMenu";
import styles from "./MinimalHeader.module.scss";

const MinimalHeader: React.FC = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <UserMenu />
    </header>
  );
};

export default MinimalHeader;
