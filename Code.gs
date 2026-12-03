/**
 * 臺北市稅捐稽徵處信義分處 同仁團體訂餐系統
 * Google Apps Script 後端
 * 
 * 完整程式碼請至本機 artifacts/xinyi-order-system/Code.gs 複製
 * 或使用下方說明部署
 *
 * 主要函式：
 * - setupSpreadsheet() 初始化試算表
 * - updateMenuPricesFromOfficial() 更新官方價格
 * - doGet() Web App 進入點
 * - createOrder / getOrders / generateStoreOrderText 等
 *
 * 預設管理員密碼：xinyi2026
 */

// 此為佔位說明檔。完整 1000+ 行 Code.gs 因傳輸限制，
// 請從對話產生的 artifacts 目錄下載完整檔案後貼上。

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('信義分處團體訂餐系統')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

function setupSpreadsheet() {
  // 完整實作請使用 artifacts 中的 Code.gs
  return '請使用完整版 Code.gs';
}
