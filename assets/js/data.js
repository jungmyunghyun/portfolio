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

  // ---- Key Visual
  { id: "neurology", title: "Neurology", cat: "keyvisual", year: 2024, cover: P + "AeDZNz3WmkzXMO4gble6Of0N0.png", images: [] },
  { id: "prapexol", title: "프라펙솔", cat: "keyvisual", year: 2024, cover: P + "8GA5jLsCI5w1QfMlsWCbBmWT6E.png", images: [] },
  { id: "nesina", title: "네시나", cat: "keyvisual", year: 2024, cover: P + "MpCx9aqgDb5G03403pVl4Wg6Nek.png", images: [] },
  { id: "teriptin", title: "테립틴", cat: "keyvisual", year: 2024, cover: P + "BrknaDZaWIlPMHzNXGMsr16rC8Y.png", images: [] },
  { id: "godex", title: "고덱스", cat: "keyvisual", year: 2024, cover: P + "qaKpchMzpDTvEvoYBvdN2kAuk.png", images: [] },
  { id: "sandoz", title: "산도스", cat: "keyvisual", year: 2024, cover: P + "Zpfq7XbNBtMggswi5aWC6Uz5E.png", images: [] },
  { id: "rezotron", title: "레조트론", cat: "keyvisual", year: 2024, cover: P + "c30Nb3hcYmdlWovlY9U9gcJab4.png", images: [] },
  { id: "sandoz-zolpidem", title: "산도스 졸피뎀정", cat: "keyvisual", year: 2024, cover: P + "sSKb5yaayD0MubF2cm3kmIT8SQ.jpg", images: [] },
  { id: "immuncell-lc", title: "Immuncell LC", cat: "keyvisual", year: 2024, cover: P + "i8vUMkYEIHIFlGSZTBWI7p3Hi0.png", images: [] },
  { id: "codipin", title: "코디핀", cat: "keyvisual", year: 2024, cover: P + "4XUX43ahU9cwSsJRj3GDQlFc8.png", images: [] },
  { id: "donerion", title: "도네리온", cat: "keyvisual", year: 2024, cover: P + "TSaUNKxKuI1UWGyOy5rZXMFkmI.jpg", images: [] },
  { id: "raseca", title: "라세카", cat: "keyvisual", year: 2024, cover: P + "I2IU5axdtVj2NkJbyRJ7hbD6UJI.png", images: [] },
  { id: "neurok", title: "뉴로케이", cat: "keyvisual", year: 2024, cover: P + "VAaYDRq9BarRXvwK5mjAHjI1j4.png", images: [] },
  { id: "raveduet", title: "라베듀엣", cat: "keyvisual", year: 2024, cover: P + "untdIYVkzGW8WZKffa2v7nvI.png", images: [] },

  // ---- Editorial
  { id: "hydrogen-energy", title: "수소에너지", cat: "editorial", year: 2024,
    cover: P + "OZcJwnDj5NcyX5lq8Z3NSj2YOd0.png",
    images: [P + "s1ThjB8VrO4dJ1IteZlgTOn5Rzc.png", P + "cyFe4mY4RfHCXYXozyFFMKC3R8.png", P + "LxE6uuVtfg7mn9FauVp5U2yeRQ.png"] },
  { id: "energy-ceo", title: "에너지CEO", cat: "editorial", year: 2024,
    cover: P + "H8liUJkFU6oNawwt8iAoGvImj0.jpg",
    images: [P + "wcVxgdrORi3LSitvtbAP3I2M.jpg", P + "wTwbVF7LkFfyn7gUw9c1jCNWus.png", P + "7pmP89t9PhnQQmfQgzI4T5Tzec.png", P + "rJ0yv7pSq44CiZKQWiwWvdJj6zU.png", P + "vzz4fSjyIl61VtfJ89HygRDYEE.png"] },

  // ---- Package
  { id: "nesina-tea-story", title: "Nesina Tea Story", cat: "package", year: 2024,
    cover: P + "8yDb6EO35B0wT9xy2yIOoxhFwU.png",
    images: [P + "uFWjcQINX6cXtuIXkrRhiDSAA.png", P + "cKpCG6bDyzbonEBk1wwjP5xo.png", P + "BbIHHzYu3B8OerBRHbuzLyYBFLA.png"] },
  { id: "tangerine-package", title: "귤 패키지", cat: "package", year: 2023,
    cover: P + "c5wDlcHbK2iQbV467A5Ubx5scXY.png",
    images: [P + "DrKNk4jJTJIDDdxNc4D5MU4oHTQ.png", P + "PTX4C3elsnsmCwhyDMUkIf8988.png"] },
  { id: "alina-rev1", title: "ALINA Rev.1", cat: "package", year: 2023,
    cover: P + "WDkLSKNlQWFEsskT3s6KmYYxMoU.png",
    images: [P + "I4171UuEvW7qfGuNBir2IhckEYI.jpg", P + "jMz9EbUcy2451PSpswD19x1oufU.jpg"] },
  { id: "alina-rev2", title: "ALINA Rev.2", cat: "package", year: 2022,
    cover: P + "1yuCTsuMzbUzzvkfbetsEuTtYMI.png",
    images: [P + "wTK9Mf64rdl4xnUA9CVkGXBzCJE.jpg", P + "wEKiZcZ9Mui4uzUEz31a5m5P6w.jpg"] },
  { id: "macaron-case", title: "Macaron Case", cat: "package", year: 2024,
    cover: P + "SnhYskqFnxsXA9rQNlUiXTzWg.png",
    images: [P + "gbUD719pskJtRWqt0m57vBb9v8.png"] },
  { id: "i900", title: "i900", cat: "package", year: 2024,
    cover: P + "QWEy8k66NpGftgTZPizEGI4LLiU.png",
    images: [P + "rBxn1UTIOvyzX39K0lzZAaO5Q.png", P + "T1XWG8bwytjY1q46CIWZUUK4.jpg"] }
];
