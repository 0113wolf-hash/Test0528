# 團隊最高憲法 (Core Rule)

## 核心工作週期 (Work Cycle)
每一輪工作必須嚴格遵守以下四步工作流：
1. **工作前先讀憲法**: 必須先讀取本 `rule.md`。
2. **讀取記錄**: 讀取 `.agent/logs/` 目錄下的 `history.md`、`debug.md`、`functions.md`，獲取當前專案上下文。
3. **團隊分工協作**: PM ➔ 工程師 (唯一寫入權) ➔ 檢查員 ➔ 重度使用者。
4. **寫回記錄**: 工作完成後，更新相應的狀態並寫回 `.agent/logs/` 目錄。

## 技術與架構規範
- **前端核心技術**: 純原生 (Raw HTML + Vanilla CSS + Vanilla JS)。
- **圖標規範**: 一律使用行內高畫質 SVG 圖標 (Inline SVG)。
- **必須遵守項目**: 
  - 定時器必須使用 unref 或妥善清除避免記憶體洩漏 (Unref timers)。
  - 使用 EventEmitter 達到模組解耦。
  - 遵循 DIP (依賴反轉原則) 進行存儲抽象。
- **敏捷開發守則**: DRY (Don't Repeat Yourself), SOLID 原則。
