"use client";

import {
  Box,
  Container,
  Typography,
  IconButton,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Stack,
} from "@mui/material";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Major = { name: string; grade: string };
type Profile = { majors: Major[]; appVersion: string };

const STORAGE_KEY = "userProfile";

// 순천향대학교 학과 목록
const DEPARTMENT_LIST = [
  "AI빅데이터학과","IT금융경영학과","간호학과","건축학과","경영학과","경제금융학과","경찰행정학과",
  "공연영상학과","관광경영학과","국제통상학과","글로벌문화산업학과","기계공학과","나노화학공학과",
  "디스플레이신소재공학과","디지털애니메이션학과","메타버스&게임학과","미디어커뮤니케이션학과",
  "법학과","보건행정경영학과","사물인터넷학과","사회복지학과","사회체육학과","생명과학과",
  "스마트모빌리티공학과","스마트자동차학과","스마트팩토리공학과","스포츠과학과","스포츠의학과",
  "식품영양학과","에너지공학과","에너지환경공학과","영미학과","유아교육과","융합바이오화학공학과",
  "의공학과","의료IT공학과","의료생명공학과","의생명융합학부 바이오의약전공",
  "의생명융합학부 헬스케어융합전공","의약공학과","의예과","임상병리학과","작업치료학과",
  "전기공학과","전자공학과","전자정보공학과","정보보호학과","정보통신공학과","중국학과",
  "청소년교육상담학과","컴퓨터공학과","컴퓨터소프트웨어공학과","탄소중립학과","특수교육과",
  "한국문화콘텐츠학과","행정학과","화학과","환경보건학과","회계학과",
];

// ✅ 학년 목록(요청대로 1~4학년만)
const GRADE_LIST = ["1학년", "2학년", "3학년", "4학년"];

// ✅ 정렬 함수: 학과(가나다, 한글 locale) → 학년(1→4)
const gradeRank: Record<string, number> = { "1학년": 1, "2학년": 2, "3학년": 3, "4학년": 4 };
const sortMajors = (arr: Major[]) =>
  [...arr].sort(
    (a, b) =>
      a.name.localeCompare(b.name, "ko") ||
      (gradeRank[a.grade] ?? 99) - (gradeRank[b.grade] ?? 99)
  );

export default function EditUserInfoPage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile>({
    majors: [
      { name: "컴퓨터소프트웨어공학과", grade: "3학년" },
      { name: "사물인터넷학과", grade: "4학년" },
    ],
    appVersion: "11.1.1",
  });

  // 초기 로드: localStorage → 상태 반영
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Profile;
        if (Array.isArray(parsed.majors) && parsed.majors.length > 0) {
          setProfile(parsed);
        }
      }
    } catch {}
  }, []);

  const updateMajorName = (idx: number, value: string) => {
    setProfile((prev) => {
      const majors = [...prev.majors];
      majors[idx] = { ...majors[idx], name: value };
      return { ...prev, majors };
    });
  };

  const updateMajorGrade = (idx: number, value: string) => {
    setProfile((prev) => {
      const majors = [...prev.majors];
      majors[idx] = { ...majors[idx], grade: value };
      return { ...prev, majors };
    });
  };

  const addRow = () =>
    setProfile((prev) => ({
      ...prev,
      majors: [...prev.majors, { name: "", grade: "" }],
    }));

  const removeRow = (idx: number) =>
    setProfile((prev) => ({
      ...prev,
      majors: prev.majors.filter((_, i) => i !== idx),
    }));

  // ✅ 저장: 공백 정리 → 정렬 → 저장 → /settings
  const onSave = () => {
    const cleaned = profile.majors
      .map((m) => ({ name: m.name.trim(), grade: m.grade.trim() }))
      .filter((m) => m.name && m.grade);

    const sorted = sortMajors(cleaned);

    const next: Profile = { ...profile, majors: sorted };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    router.push("/settings");
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 10 }}>
      {/* 헤더 */}
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <IconButton size="small" onClick={() => router.back()}>
          <ArrowBackIosNewRoundedIcon fontSize="small" />
        </IconButton>
        <Typography variant="h6" component="h1">
          사용자 정보 수정
        </Typography>
      </Box>

      <Stack spacing={1.5}>
        {profile.majors.map((m, idx) => (
          <Paper
            key={`row-${idx}`}
            variant="outlined"
            sx={{ p: 1, display: "flex", gap: 1, alignItems: "center" }}
          >
            {/* 학과(좌) */}
            <FormControl size="small" sx={{ flex: 2 }}>
              <InputLabel sx={{ fontSize: "0.95rem" }}>학과</InputLabel>
              <Select
                value={m.name}
                label="학과"
                onChange={(e) => updateMajorName(idx, e.target.value)}
                MenuProps={{ PaperProps: { style: { maxHeight: 320 } } }}
                sx={{ fontSize: "1rem", fontWeight: 500 }}
              >
                {DEPARTMENT_LIST.map((dept) => (
                  <MenuItem key={dept} value={dept} sx={{ fontSize: "0.95rem" }}>
                    {dept}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* 학년(우) */}
            <FormControl size="small" sx={{ flex: 1 }}>
              <InputLabel sx={{ fontSize: "0.95rem" }}>학년</InputLabel>
              <Select
                value={m.grade}
                label="학년"
                onChange={(e) => updateMajorGrade(idx, e.target.value)}
                sx={{ fontSize: "1rem", fontWeight: 600 }}
              >
                {GRADE_LIST.map((g) => (
                  <MenuItem key={g} value={g} sx={{ fontSize: "0.95rem" }}>
                    {g}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <IconButton
              aria-label="row-delete"
              onClick={() => removeRow(idx)}
              color="error"
              size="small"
              sx={{ ml: 0.5 }}
            >
              <DeleteOutlineIcon />
            </IconButton>
          </Paper>
        ))}

        <Button
          startIcon={<AddIcon />}
          variant="outlined"
          onClick={addRow}
          sx={{ alignSelf: "flex-start", mt: 0.5 }}
        >
          행 추가
        </Button>
      </Stack>

      {/* 하단 고정 버튼 */}
      <Box
        sx={{
          position: "fixed",
          left: 0, right: 0, bottom: 0,
          bgcolor: "background.paper",
          borderTop: "1px solid", borderColor: "divider",
        }}
      >
        <Container maxWidth="sm">
          <Stack direction="row" gap={1} py={1.5}>
            <Button fullWidth variant="outlined" onClick={() => router.back()}>
              취소
            </Button>
            <Button fullWidth variant="contained" onClick={onSave}>
              저장
            </Button>
          </Stack>
        </Container>
      </Box>
    </Container>
  );
}
