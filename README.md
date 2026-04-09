# 🍀 Healiary(힐리어리)
<img width="1280" height="560" alt="Image" src="https://github.com/user-attachments/assets/079d9af5-0f16-4893-8143-3dfe56cb586e" />

## 📍서비스 소개
>LLM 기반 감정 인식·분석·추론 기술을 기반으로 감정을 기록하고 돌아보며 자신을 이해하는 멘탈케어 다이어리 앱입니다.  
>
>사용자는 일기를 작성하면서 자신의 감정을 기록하고, 이를 기반으로 일간 및 월간 리포트를 통해 감정의 흐름을 시각적으로 확인할 수 있습니다.  
>
>더불어, LLM 기반 감정 분석과 실시간 상담 챗봇 서비스를 통해 정서적 지원과 마음의 균형 회복을 도우며, 사용자가 보다 건강하고 윤택한 삶을 살아갈 수 있도록 합니다.


<br>

## 📍기술 스택
#### Front End  
<img src="https://img.shields.io/badge/React Native-61DAFB?style=flat-square&logo=React&logoColor=black"/> <img src="https://img.shields.io/badge/Expo-000000?style=flat-square&logo=Expo&logoColor=white"/> <img src="https://img.shields.io/badge/Tailwind CSS-06B6D4?style=flat-square&logo=Tailwind CSS&logoColor=white"/>

#### Back End  
<img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=Node.js&logoColor=white"/> <img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=Express&logoColor=white"/> <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=MongoDB&logoColor=white"/> <img src="https://img.shields.io/badge/Amazon%20S3-569A31?logo=amazons3&logoColor=fff&style=flat-square"/> <img src="https://img.shields.io/badge/OpenAi-412991?style=flat-square&logo=OpenAi&logoColor=412991">

<br>

## 📍서비스 구성도

  1. <a href="https://www.figma.com/design/wQ8G3pRXevQQmAITuPY7yJ/Healiary?node-id=0-1&t=ph5tUz2S5MXBS9BY-1">와이어프레임</a> 
  <img width="1552" height="987" alt="Image" src="https://github.com/user-attachments/assets/e2aa66e2-3387-477d-ab22-ae329259610f" />
  
  <br>

  2. ERD  
  <img width="855" height="594" alt="Image" src="https://github.com/user-attachments/assets/6f9d3755-bcf7-41be-83a0-5c0c88353a1d" />

  <br>

  3. <a href="#">API 명세서</a>  

<br>

## 📍서비스 주요 기능
### 🔐 로그인
  - Google, Kakao 계정을 활용한 SNS 간편 로그인 지원

<br>

### 📅 캘린더
  - 로그인 후 최초 진입 화면
  - 작성된 일기의 감정을 이모티콘으로 달력에 표시
  - 새 일기 작성: 감정 이모티콘 선택 + 사진 첨부
  - 기존 일기 수정 및 삭제 기능 제공
  - 일기 작성 시 일일 리포트 자동 생성
  - 일기 수정 시 리포트 자동 재분석
  - 일기 삭제 시 리포트도 함께 삭제

<br>

### 📊 월간 통계
  - 해당 월의 감정 데이터를 기반으로 월간 리포트 자동 생성
  - 감정 이모티콘 비율 그래프
  - 전체 감정 흐름 분석 요약
  - 일기 수정/삭제 시, 통계 그래프 및 리포트 자동 업데이트

<br>

### 💬 챗봇
  - 실시간 감정 상담 챗봇 리아(RIA)와 대화
  - 감정 상태에 맞춘 공감 대화 

<br>

### ⚙️ 설정
  - 알림 설정 (ON/OFF)
  - 일기 잠금 기능 (화면 잠금 비밀번호 설정)
  - 월별 일기 pdf 변환
  - 로그아웃 / 계정 탈퇴

<br>

## 📍 팀원 소개

<div align="center">

| **양수빈** | **임채리** |
| :------: |  :------: |
| [<img src="https://avatars.githubusercontent.com/u/99191228?v=4" height=150 width=150> <br/> @irenesubin](https://github.com/irenesubin) | [<img src="https://avatars.githubusercontent.com/u/51882233?v=4" height=150 width=150> <br/> @chaeriIM](https://github.com/chaeriIM) | 

</div>

**멤버별 responsibility**

##### 1. 양수빈: 풀스택
- 화면 레이아웃: 로그인, 월간 리포트, 챗봇, 설정 각 기능
- 기능: 카카오 로그인, 일일&월간 통계, 실시간 챗봇, 알림

##### 2. 임채리: 풀스택
- 화면 레이아웃: 캘린더, 다이어리 / 달 선택 모달, 감정 이모티콘 모달
- 기능: 카카오/구글 로그인, 로그아웃, 탈퇴, 다이어리 CRUD, 알림, pdf 변환, 잠금 화면
