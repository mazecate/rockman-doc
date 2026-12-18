export interface StyleChangeSubmenuConfig {
  intro?: boolean | string; // 說明 / 總覽連結
  counter?: boolean | string; // EXE 3 戰鬥次數
}

export interface NaviCustSubmenuConfig {
  intro?: boolean | string;
  programs?: boolean;          // 程式零件
  rotate?: boolean;          // 旋轉零件 deprecated
  custcode?: boolean;          // Custom Code
  errorcode?: boolean;          // Error Code
}

export interface ChipsSubmenuConfig {
  standard?: boolean; // 標準晶片
  mega?: boolean; // MEGA 晶片
  giga?: boolean; // GIGA 晶片
  dark?: boolean; // 暗黑晶片
  secret?: boolean; // 隱藏/秘密晶片
  activity?: boolean; // 活動/通訊晶片
  versions?: Record<string, {
    mega?: boolean;
    giga?: boolean;
    secret?: boolean; // 隱藏/秘密晶片
    activity?: boolean; // 活動/通訊晶片
  }>;
}

export interface ModCardsSubmenuConfig {
  part1?: boolean | string;     // 改造卡: Part 1
  part2?: boolean | string;     // 改造卡: Part 2
  part3?: boolean | string;     // 改造卡: Part 3
  part4?: boolean | string;     // 改造卡: Part 4
  soulUnison?: boolean | string;// 改造卡: 靈魂共鳴
  characterCard?: boolean | string; // 角色卡
  activityChip?: boolean | string;  // 通訊晶片
  specialCard?: boolean | string;   // 特別卡
  eventCard?: boolean | string;     // 事件卡
  itemCard?: boolean;   // 道具卡
}

export interface MenuConfig {
	walkthrough?: boolean; // 流程攻略(表關)
	underworld?: boolean; // 裏關
  trader?: boolean; // 數字交易機 / 號碼交易機
  naviloc?: boolean; // 機兵位置
  pa?: boolean; // 程式進化
  navicust?: boolean | NaviCustSubmenuConfig;
  modcards?: boolean | ModCardsSubmenuConfig; // 改造卡
  styleChange?: boolean | string | StyleChangeSubmenuConfig; // 型態轉換 (EXE 1-3) / 靈魂共鳴 (EXE 4-5)
  chips?: boolean | ChipsSubmenuConfig;
  powerups?: boolean; // 強化部件
  stars?: boolean; // 星之證
  shops?: boolean; // 商店
  sidequest?: boolean; // 支線任
  chiptrade?: boolean; // 晶片交換
  gameitem?: boolean; // 遊戲道具
  virusbreeding?: boolean; // 病毒飼育
  ta?: boolean; // exe3 TA
  bugfrags?: boolean; // exe2 bugfrags
  roundGuide?: boolean; // exe4 周目回注意事項
  freeTournament?: boolean; // exe4 日暮屋自由淘汰賽
  liberationMission?: boolean | string; // exe5 解放任務
}
