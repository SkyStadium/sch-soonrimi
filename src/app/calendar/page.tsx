"use client";

import { IconButton } from "@mui/material";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function CalendarPage() {
  const router = useRouter();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <IconButton size="small" onClick={() => router.back()}>
          <ArrowBackIosNewRoundedIcon fontSize="small" />
        </IconButton>
        <h1 className={styles.title}>달력</h1>
      </header>

      <div className={styles.empty}>
        <EventNoteOutlinedIcon className={styles.icon} />
        <p>선택한 학과/학년 공지가 달력으로 표시될 예정입니다.</p>
      </div>
    </div>
  );
}
