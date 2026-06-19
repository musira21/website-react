# PRD (Product Requirements Document)

# Executive One-Page Portfolio Website

### Kim Jang Hwan | IT Project Manager & Smart Factory Consultant

---

## 1. 프로젝트 개요

### 목적

35년 이상의 제조 IT 경험과 프로젝트 수행 역량을 간결하게 전달하여, 잠재 고객과 의사결정권자에게 신뢰를 제공하는 임원급 포트폴리오를 구축한다.

### 대상 사용자

- 제조기업 CEO
- CIO 및 IT 임원
- 프로젝트 발주 담당자
- 협력사 및 고객사 의사결정자

### 제품 정보


| 항목     | 내용                          |
| ------ | --------------------------- |
| 제품명    | Executive Portfolio Website |
| 형태     | React/Vite 기반 원페이지 웹사이트     |
| 디자인 컨셉 | Apple 스타일의 심플하고 고급스러운 인터페이스 |
| 플랫폼    | Desktop 중심 / Mobile 대응      |
| 배포     | Vercel                      |


---

## 2. 핵심 목표

방문자가 1분 이내에 다음 내용을 이해할 수 있어야 한다.

> "김장환은 제조IT 분야에서 35년 이상의 경험을 보유한 프로젝트 전문가이며, MES·ERP·스마트팩토리 구축을 수행할 수 있는 신뢰할 만한 컨설턴트다."

---

## 3. 페이지 구성

### SECTION 1. HERO

첫 화면에서 "누구인지"를 설명한다.

#### 구성 요소

- 프로필 사진
- 이름
- 직함
- 핵심 소개 문구
- CTA 버튼

#### 표시 문구

Kim Jang Hwan

IT Project Manager  
Smart Factory Consultant

35 Years of Experience in MES, ERP and Enterprise Transformation.

#### CTA

- View Projects
- Contact Me

---

### SECTION 2. EXPERTISE

"무엇을 잘하는지"를 보여준다.

#### 전문 영역

- MES
- ERP
- EAI Integration
- PM / PMO
- Smart Factory
- Digital Transformation

#### 표현 방식

아이콘과 키워드 중심의 6개 카드

예시)

MES  
Manufacturing Execution Systems

ERP  
Enterprise Process Innovation

PM/PMO  
Large Scale Project Leadership

---

### SECTION 3. SELECTED PROJECTS

"무엇을 해왔는지"를 보여준다.

#### 대표 프로젝트 3건

---

### 효성TNS MES 구축

- 역할 : PM / Analysis Leader
- 수행 내용 : MES 구축 및 현장 적용
- 성과 : 생산 가시성 향상

---

### ERP–MES–PLM 통합 구축

- 역할 : PMO
- 수행 내용 : 전사 시스템 통합 및 Cut-over 수행
- 성과 : 안정적인 전환 완료

---

### MES 개선 및 EAI 전환

- 역할 : Lead Consultant
- 수행 내용 : DBLink 기반 인터페이스의 EAI 전환
- 성과 : 인터페이스 안정성 확보

---

### SECTION 4. SNAPSHOT

숫자로 신뢰를 전달한다.


| 항목         | 수치        |
| ---------- | --------- |
| Experience | 35+ Years |
| Projects   | 50+       |
| Industries | 10+       |
| Interfaces | 100+      |


※ Count-up Animation 적용

---

### SECTION 5. CONTACT

"어떻게 연락할 수 있는지"를 안내한다.

#### 메시지

Let's Build Better Manufacturing Together.

#### 연락처

Email  
[jwkim@k-loadrunner.com](mailto:jwkim@k-loadrunner.com)

GitHub

LinkedIn

#### CTA

Send Email

---

## 4. 디자인 원칙

### 디자인 키워드

- Minimal
- Executive
- Professional
- Elegant

### 색상


| 구분         | 색상      |
| ---------- | ------- |
| Primary    | #111111 |
| Background | #FFFFFF |
| Accent     | #F5F5F7 |
| CTA        | #0071E3 |


### 스타일 가이드

- 넓은 여백
- 큰 타이포그래피
- 최소한의 애니메이션
- 카드 수 최소화
- 스크롤 중심 UX

---

## 5. 기술 스택


| 항목              | 기술            |
| --------------- | ------------- |
| Framework       | React         |
| Build Tool      | Vite          |
| Styling         | Tailwind CSS  |
| Animation       | Framer Motion |
| Icons           | Lucide React  |
| Deployment      | Vercel        |
| Version Control | GitHub        |


---

## 6. 폴더 구조

src/  
├─ components/  
│ ├─ Hero.jsx  
│ ├─ Expertise.jsx  
│ ├─ Projects.jsx  
│ ├─ Snapshot.jsx  
│ └─ Contact.jsx  
│  
├─ data/  
│ └─ projects.js  
│  
├─ assets/  
│ └─ images/  
│  
├─ App.jsx  
└─ main.jsx

---

## 7. 성공 기준

방문자가 사이트를 모두 본 후 다음과 같이 인식하면 성공이다.

> "이 사람은 제조IT 분야의 경험이 풍부하며, 우리 회사의 스마트팩토리 및 시스템 구축 프로젝트를 맡길 수 있는 검증된 전문가다."

---

## 최종 사용자 흐름

Hero  
↓  
Expertise  
↓  
Selected Projects  
↓  
Snapshot  
↓  
Contact

(약 4~5회 스크롤 이내 완료)

---

## 한 줄 컨셉

> Less Information. More Trust.
>
> 필요한 정보만으로 전문성을 증명하는 임원급 포트폴리오.

