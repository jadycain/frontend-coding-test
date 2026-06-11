# 帳號管理系統

使用 Vue 3、TypeScript 與 Tailwind CSS 開發的帳號管理前端，串接面試題提供的 REST API，支援帳號查詢、新增、編輯與刪除。

## 功能

- 假登入與登出流程
- Router 登入狀態驗證
- 帳號列表與狀態統計
- 姓名、Email、角色關鍵字搜尋
- 新增與編輯帳號 Modal
- 刪除帳號確認提示
- 響應式帳號卡片
- Axios 統一 API 設定與 request interceptor
- Iconify 圖示

## 技術棧

- Vue 3
- TypeScript
- Vite 8
- Vue Router
- Pinia
- Axios
- Tailwind CSS 4
- Iconify

> Pinia 已在應用程式入口註冊，目前帳號狀態仍由頁面元件管理，尚未抽成 store。

## 開始使用

### 環境需求

- Node.js `^20.19.0` 或 `>=22.12.0`
- npm

### 安裝套件

```bash
npm install
```

### 設定環境變數

複製範例檔建立本機 `.env`：

```bash
cp .env.example .env
```

再依需求修改內容：

```env
VITE_API_BASE_URL=https://api-frontend-interview-server.metcfire.com.tw
VITE_INTERVIEWER_NAME=YOUR_NAME
```

`.env` 已加入 `.gitignore`，不會提交至 Git；請只提交 `.env.example`。

`VITE_INTERVIEWER_NAME` 會透過 Axios interceptor 加入每一個 API request 的 `interviewerName` header。

### 啟動開發環境

```bash
npm run dev
```

### 建置正式版本

```bash
npm run build
```

### 預覽正式版本

```bash
npm run preview
```

## 登入方式

目前登入頁使用模擬驗證：

1. 輸入任意有效 Email。
2. 輸入任意非空密碼。
3. 登入成功後會在 `localStorage` 寫入 `mock-access-token`。
4. Axios 會自動加入 `Authorization: Bearer mock-access-token`。

未登入時進入 `/accounts` 會被導向 `/login`；已登入時進入 `/login` 會被導向 `/accounts`。

## API

API 文件：

https://api-frontend-interview-server.metcfire.com.tw/api-docs

| 功能 | Method | Endpoint |
| --- | --- | --- |
| 取得帳號列表 | GET | `/accounts` |
| 取得單一帳號 | GET | `/account/{id}` |
| 新增帳號 | POST | `/create-account` |
| 更新帳號 | PATCH | `/update-account/{id}` |
| 刪除帳號 | DELETE | `/delete-account/{id}` |

`GET /accounts` 支援以下 query：

| 參數 | 型別 | 說明 |
| --- | --- | --- |
| `name` | string | 依姓名搜尋 |
| `email` | string | 依 Email 搜尋 |

## 專案結構

```text
src/
├── api/              # Axios client 與帳號 API
├── components/       # Header、帳號表單 Modal
├── constants/        # 共用常數
├── router/           # 路由與登入守衛
├── types/            # Account TypeScript 型別
├── views/            # 登入頁與帳號管理頁
├── App.vue
├── main.ts
└── style.css
```

## 主要路由

| 路徑 | 頁面 | 權限 |
| --- | --- | --- |
| `/login` | 登入頁 | 僅未登入 |
| `/accounts` | 帳號管理頁 | 需要登入 |

## 帳號資料型別

```ts
type RoleLevel = "ADMIN" | "EDITOR" | "USER" | "CLIENT";
type AccountStatus = "ON" | "OFF";

type Account = {
  id: string;
  name: string;
  email: string;
  roleLevel: RoleLevel;
  status: AccountStatus;
  createdAt?: string;
};
```
