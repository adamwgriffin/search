"use client";

import { useState } from "react";
import { useSearchState } from "@/hooks/useSearchState";
import More from "@/containers/More/More";
import ContainedButton from "@/components/design_system/ContainedButton/ContainedButton";
import Footer from "@/components/design_system/Footer/Footer";
import MenuContainter from "@/components/design_system/MenuContainter/MenuContainter";
import TextButton from "@/components/design_system/TextButton/TextButton";
import ToggleOpenButton from "@/components/design_system/ToggleOpenButton/ToggleOpenButton";
import styles from "./MoreMenuButton.module.scss";

const MoreMenuButton: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { clearFilters } = useSearchState();

  return (
    <MenuContainter onClickAway={() => setOpen(false)}>
      <ToggleOpenButton
        label="More"
        role="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="moreMenuButtonMenu"
        open={open}
        onClick={() => setOpen(!open)}
      />
      <div
        id="moreMenuButtonMenu"
        role="menu"
        className={open ? styles.menuOpen : styles.menuClosed}
      >
        <div className={styles.content}>
          <More />
        </div>
        <Footer>
          <TextButton onClick={clearFilters}>Clear all</TextButton>
          <ContainedButton onClick={() => setOpen(false)}>Done</ContainedButton>
        </Footer>
      </div>
    </MenuContainter>
  );
};

export default MoreMenuButton;
