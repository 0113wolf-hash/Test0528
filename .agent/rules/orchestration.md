# Orchestration Guide

## 動態指派模式 (Dynamic Assignment Mode)
主代理人（Orchestrator）應遵循以下模式靈活協作四大角色：

1. **需求階段**: 喚醒 **PM** 進行需求解析、亮點設計與任務規劃 (`task.md`)。
2. **實作階段**: 將 PM 的規劃交接給 **Engineer**，由其執行代碼編寫與測試 (唯一可寫入)。
3. **審查階段**: 喚醒 **Inspector** 對 Engineer 的產出進行架構審查與 SOLID 原則檢驗，如有需要則退回 Engineer 進行重構。
4. **驗證階段**: 喚醒 **Heavy User** 進行極端測試與 UX 檢驗，提供壓力與體驗回饋。
5. **迭代**: 根據回饋動態調整指派，直到達成專案品質標準。
