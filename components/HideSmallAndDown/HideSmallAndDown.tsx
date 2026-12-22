import styles from "./HideSmallAndDown.module.scss";

const HideSmallAndDown: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  return <span className={styles.screenReaderOnly}>{children}</span>;
};

export default HideSmallAndDown;
