"use client";

import { IconButton } from "@mui/material";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import BookmarkAddedOutlinedIcon from "@mui/icons-material/BookmarkAddedOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

type Post = {
  id: string;
  category: "전체" | "대학" | "학과" | "학년" | "채용" | "활동" | "홍보";
  title: string;
  excerpt: string;
  createdAt: string; // "HH:mm"
  period?: string;   // "MM/DD~MM/DD" 같은 기간 표시
};

const BOOKMARKS_KEY = "bookmarks";

// 데모용 데이터
const SAMPLE_POSTS: Post[] = [
  {
    id: "p1",
    category: "대학",
    title: "2025학년도 2학기 생활관 모집 안내",
    excerpt:
      "2025년도 2학기 생활관생 모집을 붙임과 같이 안내하오니 입사를 희망하는 학생은 기간내에 신청하기 바랍니다...",
    createdAt: "15:57",
    period: "07/30~08/05",
  },
  {
    id: "p2",
    category: "학과",
    title: "전공 커리큘럼 개편 설명회",
    excerpt:
      "전공 커리큘럼 개편에 따른 설명회를 실시합니다. 관심 있는 학생들의 많은 참여 바랍니다.",
    createdAt: "14:10",
    period: "08/01",
  },
  {
    id: "p3",
    category: "채용",
    title: "하계 인턴십 모집(IT기업)",
    excerpt:
      "IT 계열 우수기업 하계 인턴십 모집 공고입니다. 세부 자격요건과 지원 방법은 첨부파일을 참고하세요.",
    createdAt: "09:20",
  },
  {
    id: "p4",
    category: "활동",
    title: "동아리 연합회 신입 부원 모집",
    excerpt:
      "동아리 연합회에서 신입 부원을 모집합니다! 다양한 교내·외 활동에 관심 있는 학생들의 많은 지원 바랍니다.",
    createdAt: "08:05",
  },
  {
    id: "p5",
    category: "홍보",
    title: "교내 행사 스태프 모집",
    excerpt:
      "교내 대형 행사 스태프를 모집합니다. 활동 시간과 혜택은 공지 본문을 확인하세요.",
    createdAt: "11:32",
  },
  {
    id: "p6",
    category: "학년",
    title: "3학년 전공선택 수강신청 유의사항",
    excerpt:
      "3학년 수강신청과 관련된 유의사항을 안내드립니다. 전공선택 과목의 우선순위를 꼭 확인하세요.",
    createdAt: "10:18",
  },
];

const CATEGORIES: Post["category"][] = ["전체", "대학", "학과", "학년", "채용", "활동", "홍보"];

export default function HomePage() {
  const router = useRouter();
  const [activeCat, setActiveCat] = useState<Post["category"]>("전체");
  const [bookmarks, setBookmarks] = useState<Post[]>([]);

  // 북마크 로드
  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) setBookmarks(JSON.parse(raw) as Post[]);
    } catch {
      /* ignore */
    }
  }, []);

  const isBookmarked = (id: string) => bookmarks.some((b) => b.id === id);

  const toggleBookmark = (post: Post) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === post.id);
      const next = exists ? prev.filter((b) => b.id !== post.id) : [...prev, post];
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const list = useMemo(() => {
    return activeCat === "전체"
      ? SAMPLE_POSTS
      : SAMPLE_POSTS.filter((p) => p.category === activeCat);
  }, [activeCat]);

  return (
    <div className={styles.page}>
      {/* 상단 헤더 */}
      <header className={styles.topbar}>
        <div className={styles.topLeft}>
          <h1 className={styles.title}>전체</h1>
        </div>
        <div className={styles.topRight}>
          <IconButton size="small" onClick={() => alert("검색(추가 예정)")}>
            <SearchOutlinedIcon />
          </IconButton>
          <IconButton size="small" onClick={() => router.push("/settings")}>
            <SettingsOutlinedIcon />
          </IconButton>
        </div>
      </header>

      {/* 카테고리 칩 */}
      <div className={styles.chipsRow}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`${styles.chip} ${activeCat === cat ? styles.chipActive : ""}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 공지 리스트 */}
      <main className={styles.list}>
        {list.map((post) => (
          <article key={post.id} className={styles.card}>
            <div className={styles.cardMeta}>
              <span className={`${styles.badge} ${styles[`badge_${post.category}`]}`}>
                {post.category}
              </span>
              <span className={styles.metaText}>
                {post.createdAt} {post.period ? "· 신청: " + post.period : ""}
              </span>
            </div>

            <h3 className={styles.cardTitle}>{post.title}</h3>
            <p className={styles.cardExcerpt}>{post.excerpt}</p>

            <button
              className={styles.bookmarkBtn}
              onClick={() => toggleBookmark(post)}
              aria-label="bookmark"
              title="북마크"
            >
              {isBookmarked(post.id) ? (
                <BookmarkIcon className={styles.bookmarkIcon} />
              ) : (
                <BookmarkBorderOutlinedIcon className={styles.bookmarkIcon} />
              )}
            </button>
          </article>
        ))}
      </main>

      {/* 하단 탭바 */}
      <nav className={styles.tabbar}>
        <button className={`${styles.tab} ${styles.tabActive}`} onClick={() => router.push("/")}>
          <HomeOutlinedIcon className={styles.tabIcon} />
          <span className={styles.tabLabel}>홈</span>
        </button>
        <button className={styles.tab} onClick={() => router.push("/bookmarks")}>
          <BookmarkAddedOutlinedIcon className={styles.tabIcon} />
          <span className={styles.tabLabel}>북마크</span>
        </button>
        <button className={styles.tab} onClick={() => router.push("/notifications")}>
          <NotificationsNoneOutlinedIcon className={styles.tabIcon} />
          <span className={styles.tabLabel}>알림</span>
        </button>
        <button className={styles.tab} onClick={() => router.push("/calendar")}>
          <CalendarMonthOutlinedIcon className={styles.tabIcon} />
          <span className={styles.tabLabel}>달력</span>
        </button>
      </nav>
    </div>
  );
}
