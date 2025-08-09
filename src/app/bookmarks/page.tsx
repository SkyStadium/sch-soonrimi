"use client";

import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";

type Post = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  createdAt: string;
  period?: string;
};

const BOOKMARKS_KEY = "bookmarks";

export default function BookmarksPage() {
  const router = useRouter();
  const [items, setItems] = useState<Post[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      setItems(raw ? (JSON.parse(raw) as Post[]) : []);
    } catch {
      setItems([]);
    }
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <IconButton size="small" onClick={() => router.back()}>
          <ArrowBackIosNewRoundedIcon fontSize="small" />
        </IconButton>
        <h1 className={styles.title}>북마크</h1>
      </header>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <BookmarkIcon className={styles.emptyIcon} />
          <p>저장한 게시글이 없습니다.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {items.map((p) => (
            <article key={p.id} className={styles.card}>
              <div className={styles.rowTop}>
                <span className={styles.badge}>{p.category}</span>
                <span className={styles.meta}>
                  {p.createdAt} {p.period ? "· 신청: " + p.period : ""}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardExcerpt}>{p.excerpt}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
