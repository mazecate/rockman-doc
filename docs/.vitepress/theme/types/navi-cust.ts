import type { LocalizedText } from './common'

export interface NaviPartItem {
  name: LocalizedText;         // 中文、英文、日文名稱
  color: LocalizedText;        // 顏色（中、英、日）
  method: LocalizedText;       // 取得方法（中、英、日）
  effect: LocalizedText;       // 影響／效果（中、英、日）
  programImage?: string | null; // 程式零件圖片
  obtainImage?: string | null;  // 程式零件獲得地方圖片
  compressionCommand?: string; // 壓縮指令 (EXE 4 會隱藏)
}

export interface NaviCustTableData {
  series: string;        // 系列判斷變數（例如 'exe3', 'exe4'）
  parts: NaviPartItem[]; // 程式部件列表
}

export interface NaviRotateItem {
  nameZh: string;
  nameEn: string;
  nameJp: string;
  color: string;
  method: string;
  effect: string;
  image?: string | null;
}

export interface NaviRotateItemTableData {
  series: string;
  items: NaviRotateItem[];
}

export interface CustCodeItem {
  code: string
  effect: LocalizedText
  demerit: LocalizedText
}

export interface ErrorCodeItem {
  errorNo: string
  code: string
}

export interface ErrorCodeData {
  data: ErrorCodeItem[]
}