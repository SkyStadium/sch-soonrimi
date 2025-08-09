"use client";

import { IconButton } from "@mui/material";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function NotificationsPage() {
  const router = useRouter();
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <IconButton size="small" onClick={() => router.back()}>
          <ArrowBackIosNewRoundedIcon fontSize="small" />
        </IconButton>
        <h1 className={styles.title}>알림</h1>
      </header>

      <div className={styles.empty}>
        <NotificationsNoneOutlinedIcon className={styles.icon} />
        <p>새로운 알림이 없습니다.</p>
      </div>
    </div>
  );
}
