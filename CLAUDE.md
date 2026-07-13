# 專案說明：GRE 單字 Flashcard 網頁

## 專案目的
把手寫 GRE 單字筆記本（彩色分類、中英夾雜）數位化成可複習的 flashcard 網頁，
並可匯出成 Quizlet 可匯入的格式。

## 資料來源與處理流程
- 原始資料來源：手寫筆記本照片（OCR）、`.numbers` 檔案、JSON 檔案
- **OCR 流程規則：一次只處理一頁，處理完一定要先給我確認內容正確，才能繼續下一頁**
  - 不要因為想加快速度就一次跑多頁，寧可慢一點但每頁都正確
  - 遇到手寫字跡不確定的地方，標記出來問我，不要自己腦補猜測
  - 驗證階段用 Excel 工作表校對（欄位：頁碼、原始英文、OCR 辨識結果、中文解釋、校對狀態、備註），
    不要只用純文字檔案讓我逐行核對，Excel 表格才方便勾選跟篩選
- 輸出格式：Tab-delimited `.txt`（Quizlet 匯入格式），欄位為 `單字\t中文解釋`

## 目前資料狀態（如果不確定就先問，不要假設已完成）
- 已完成轉換：`.numbers` 檔（63 字）、JSON 檔（90 字）
- 進行中：645 張卡片的 OCR 輸出（來自 33 頁手寫筆記），**尚未完成正確性驗證**，
  驗證完成前不要拿這批資料做任何衍生處理（例如自動分類、去重、匯出）

## 技術偏好
- 前端偏好簡單直接的實作，不需要過度抽象化的元件架構（這是個人工具，不是要交付給團隊維護的產品）
- 批次查字典功能：注意 API rate limit，避免短時間內大量請求被擋
- 匯出檔案要先讓我看過內容格式再產生最終檔案，避免格式跟 Quizlet 不相容

## 溝通提醒
- 每完成一個階段（例如一頁 OCR、一批匯出）先停下來給我確認，不要連續自動做完好幾步
- 涉及單字的中文解釋如果字跡模糊、你不確定，直接列出來問，不要憑常見詞義猜測填入

## Agentic session protocol (blind-spot-first development)

Before starting any feature that will take more than a few turns:
1. **Blind spot pass** — search the codebase for unknown constraints, edge cases, and conflicts before touching code. Ask: "What haven't I considered?" **Proactively** report findings before writing any code: output a short blind spot report to the user (e.g. "This feature will affect X and Y — were you aware?"). Don't wait to be asked — surface the constraints the user likely doesn't know about.
2. **Implementation plan** — write a short plan (data model changes, UI changes, what files will change) and confirm before coding.
3. **Implementation notes** — create a temporary `implementation-notes.md` at the repo root. Log every decision that deviates from the plan under a "Deviations" heading. Delete the file after a clean commit.

When a session runs into a conflict mid-implementation: pick the conservative option, log it in implementation-notes.md, keep going. Do NOT spend turns re-analyzing — document and move forward.
