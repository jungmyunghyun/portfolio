/* =========================================================
   사이트 정보 & 작업물 데이터
   - 이 파일만 고치면 이름, 소개, 연락처, 작업물이 모두 바뀝니다.
   - 이미지: 지금은 pentaworks.co.kr 원본 주소를 쓰고 있어요.
     원본 파일을 assets/images/ 폴더에 넣고 "assets/images/파일명.jpg"
     처럼 바꾸면 더 빠르고 안정적입니다.
   ========================================================= */

window.SITE = {
  name: "Your Name",                 // 이름 (로고·타이틀에 사용)
  role: "Graphic Designer",
  location: "Seoul, KR",
  email: "hello@yourname.com",
  phone: "010-0000-0000",
  instagram: "https://instagram.com/",
  behance: "https://www.behance.net/",
  intro: "제약·헬스케어 심포지엄부터 키비주얼, 에디토리얼, 패키지까지. 정보를 정확하게 전달하고 브랜드를 오래 기억되게 만드는 디자인을 합니다.",
  about: [
    "브랜드가 가진 이야기를 가장 명확한 형태로 정리하는 그래픽 디자이너입니다. 학술 심포지엄의 복잡한 정보 구조부터, 매대 위에서 한눈에 읽혀야 하는 패키지까지 매체에 맞는 언어로 풀어냅니다.",
    "작업마다 타이포그래피와 그리드를 먼저 세우고, 그 위에 색과 이미지를 올립니다. 그래서 결과물은 화려하기보다 단단하고, 오래 써도 흔들리지 않습니다."
  ],
  services: ["Symposium & Event Graphics", "Key Visual / Campaign", "Editorial · Annual Report", "Package Design", "Brand Application"],
  experience: [
    { year: "2024 —", title: "Graphic Designer", place: "Design Studio" },
    { year: "2020 — 2024", title: "Designer", place: "Agency" },
    { year: "2018 — 2020", title: "Junior Designer", place: "Studio" }
  ]
};

window.CATEGORIES = [
  { id: "symposium", label: "Symposium" },
  { id: "keyvisual", label: "Key Visual" },
  { id: "editorial", label: "Editorial" },
  { id: "package",   label: "Package" }
];

const P = "https://pentaworks.co.kr/media/fr/2048/";

window.WORKS = [
  // ---- Symposium
  { id: "value-up-symposium", title: "Value-Up Symposium", cat: "symposium", year: 2026,
    cover: P + "lBsH5dGjE7gs9MD4FXvjbgs210.webp",
    images: [P + "I9YOCpmMXM06TMdcRZ6hpodkpc.png", P + "HiOKCqJ5HcFmqs7mDcrUZ6Rw14.jpg", P + "7yeYBJol3hZqXTL3qCd1Lw3Nz5g.jpg", P + "olIgNLIo2KddwwNw0NsXbo1AE8.jpg", P + "jKipCEfoS5pPOCSkBoWhxRASd6o.jpg", P + "akDboOMYB81q4PiSJd7ZCIoT4Bs.jpg"] },
  { id: "my-bro-symposium", title: "MY-BRO Symposium", cat: "symposium", year: 2026,
    cover: P + "fd5Chx0cFRAX35faRayfIeejec.webp", images: [] },

  // ---- Key Visual
  { id: "hi-five", title: "HiFive", cat: "keyvisual", year: 2024,
    cover: P + "9pHbwoMPGvhqsjSBwYYYkIDHm30.jpg",
    images: [P + "u21nMLY8fy5z4oWwm0EPkTAJGQ.png", P + "hx7VaErczgVZhbBLgBCJiCUU70.png", P + "bnSgCknbDekGBql4LE3OCQIKCE.png", P + "A4WjPzjq0LPj8uCQC5RPd8cgjM.png"] },
  { id: "neurology", title: "Neurology", cat: "keyvisual", year: 2024,
    cover: P + "AeDZNz3WmkzXMO4gble6Of0N0.png", images: [] },
  { id: "menoctyl", title: "MENOCTYL", cat: "keyvisual", year: 2024,
    cover: P + "wdQpVz1SQ8oNX1xVUgqfqhyJB0.png", images: [] },
  { id: "immuncell-lc", title: "Immuncell LC", cat: "keyvisual", year: 2024,
    cover: P + "i8vUMkYEIHIFlGSZTBWI7p3Hi0.png", images: [] },
  { id: "gi-duet", title: "GI DUET", cat: "keyvisual", year: 2024,
    cover: P + "FQf1HPzu9EX6drqI8Mwtiao7Lu8.jpg", images: [] },

  // ---- Editorial
  { id: "capacity-building-roadmap-2030", title: "Capacity-Building Roadmap 2030", cat: "editorial", year: 2025,
    cover: P + "m37wjKp26FNbcIuYQxNYmR3z6H8.jpg",
    images: [P + "NFAlTtqDcvw4m2LifvFqM43g.jpg", P + "Orac8ebFT3qum63pShnUBRZEU.jpg", P + "bX6TKHIqmngGyVINZR7qPCwSZI.jpg", P + "q57B1jiEOX9HjzPKGeq23XxEU1M.jpg"] },
  { id: "scholarship", title: "Scholarship", cat: "editorial", year: 2024,
    cover: P + "J0snb3SLfCtsaGhlSX6U0LGvUA.png",
    images: [P + "IHoFIYUSXH3jM8jDz7J1rJqVvS4.png", P + "MahZrgnqnKybomrjptohXhiUGJA.png", P + "e2orgLMjtiIefwfN2VQo4i4cVsk.png", P + "7aUznxaaeZwzZAeuClwNHh8096w.png"] },
  { id: "2024-atw", title: "2024 ATW", cat: "editorial", year: 2024,
    cover: P + "vmgPcED9IhgueNwnStV815ljw.jpg", images: [] },
  { id: "annual-report", title: "Annual Report", cat: "editorial", year: 2020,
    cover: P + "AwANz2PstDH8o9YaL0Lo5R6m4.png",
    images: [P + "uG6b7BdtG0N0SY7t9nqEQcQuXBs.png", P + "fzw3fxL5tcl61kmWvIcWyy9cbNo.png", P + "URvAnM2qeqOSeo1pCf0igdMyYlA.png"] },
  { id: "aqua-planet", title: "아쿠아 플래닛", cat: "editorial", year: 2024,
    cover: P + "PPKsVKUvklDoBCHkUoQrje96Q1s.png",
    images: [P + "q09KJJTN8OOw0xvVxCopazaQUU.png", P + "m8TtKi5Goax5uOoi3G8GCb1Y4.png"] },

  // ---- Package
  { id: "nesina-tea-story", title: "Nesina Tea Story", cat: "package", year: 2024,
    cover: P + "8yDb6EO35B0wT9xy2yIOoxhFwU.png",
    images: [P + "uFWjcQINX6cXtuIXkrRhiDSAA.png", P + "cKpCG6bDyzbonEBk1wwjP5xo.png", P + "BbIHHzYu3B8OerBRHbuzLyYBFLA.png"] },
  { id: "tangerine-package", title: "귤 패키지", cat: "package", year: 2023,
    cover: P + "c5wDlcHbK2iQbV467A5Ubx5scXY.png",
    images: [P + "DrKNk4jJTJIDDdxNc4D5MU4oHTQ.png", P + "PTX4C3elsnsmCwhyDMUkIf8988.png"] },
  { id: "macaron-case", title: "Macaron Case", cat: "package", year: 2024,
    cover: P + "SnhYskqFnxsXA9rQNlUiXTzWg.png",
    images: [P + "gbUD719pskJtRWqt0m57vBb9v8.png"] },
  { id: "i900", title: "i900", cat: "package", year: 2024,
    cover: P + "QWEy8k66NpGftgTZPizEGI4LLiU.png",
    images: [P + "rBxn1UTIOvyzX39K0lzZAaO5Q.png", P + "T1XWG8bwytjY1q46CIWZUUK4.jpg"] },
  { id: "luminus-flex", title: "LUMINUS FLEX", cat: "package", year: 2024,
    cover: P + "RR81ii5q7VKpU1mBn9yd7H9YFs.jpg",
    images: [P + "MKdN0PIZ146fMrNGQptBJBJtD4.jpg", P + "SkdjBHLIcyspNQudvQSvK8yxYE.jpg"] }
];
