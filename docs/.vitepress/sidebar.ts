import type { DefaultTheme } from 'vitepress';
import type { MenuConfig, ChipsSubmenuConfig, NaviCustSubmenuConfig, StyleChangeSubmenuConfig, ModCardsSubmenuConfig } from '@/theme/types';

// Ref: https://vitepress.dev/reference/default-theme-config#sidebar

type SidebarItem = DefaultTheme.SidebarItem;

// 1. 各版本顯示名稱對照表
const VERSION_NAME_MAP: Record<string, string> = {
  white: '⚪ 白版',
  black: '⚫ 黑版',
  redSun: '☀️ 紅太陽',
  blueMoon: '🌙 藍月亮',
  teamBlues: '🔵 布魯士版',
  teamColonel: '🟠 卡尼爾版',
  gregar: '🔥 庫雷卡版',
  falzar: '⚡ 法爾沙版',
};

function getVersionDisplayName(key: string): string {
  return VERSION_NAME_MAP[key] || `${key} 版`;
}

function getStyleChangeMenuItems(folderPath: string, config: boolean | string | StyleChangeSubmenuConfig): SidebarItem[] {
  if (typeof config === 'string') {
    return [];
  }

  const subConfig = typeof config === 'object' ? config : { counter: true };
  const { intro = false, counter = false } = subConfig;
  const subItems: SidebarItem[] = [];

  if (intro) {
    const introLink = typeof intro === 'string' ? intro : `${folderPath}/style-change/intro`;
    subItems.push({ text: '官方簡介', link: introLink });
  }

  if (counter) {
    const counterLink = typeof counter === 'string' ? counter : `${folderPath}/style-change/counter`;
    subItems.push({ text: '計算戰鬥次數', link: counterLink });
  }

  return subItems;
}

function getChipsMenuItems(folderPath: string, config: ChipsSubmenuConfig): SidebarItem[] {
  const {
    standard = false,
    mega = false,
    giga = false,
    dark = false,
    secret = false,
    activity = false,
    versions
  } = config;

  const subItems: SidebarItem[] = [];

  if (standard) subItems.push({ text: '標準晶片', link: `${folderPath}/chips/standard` });
  if (mega)     subItems.push({ text: 'MEGA 晶片', link: `${folderPath}/chips/mega` });
  if (giga)     subItems.push({ text: 'GIGA 晶片', link: `${folderPath}/chips/giga` });
  if (dark)     subItems.push({ text: '黑暗晶片', link: `${folderPath}/chips/dark` });
  if (secret)   subItems.push({ text: '秘密晶片', link: `${folderPath}/chips/secret` });
  if (activity)   subItems.push({ text: '通訊晶片', link: `${folderPath}/chips/activity` });

  // 2. 不分版本（EXE 1、2），共用的 Mega / Giga
  // if (!versions || Object.keys(versions).length === 0) {}

  // === 情況 A：如果有傳入 versions（代表有分雙版本） ===
  if (versions && Object.keys(versions).length > 0) {
    // 動態遍歷各個版本的專屬選單
    for (const [verKey, verConfig] of Object.entries(versions)) {
      const verItems: SidebarItem[] = [];
      
      // if (verConfig.standard) verItems.push({ text: '標準晶片', link: `${folderPath}/chips/${verKey}/standard` });
      if (verConfig.mega)     verItems.push({ text: 'MEGA 晶片', link: `${folderPath}/chips/${verKey}/mega` });
      if (verConfig.giga)     verItems.push({ text: 'GIGA 晶片', link: `${folderPath}/chips/${verKey}/giga` });
      if (verConfig.secret)     verItems.push({ text: '秘密晶片', link: `${folderPath}/chips/${verKey}/secret` });

      if (verItems.length > 0) {
        subItems.push({
          text: getVersionDisplayName(verKey),
          collapsed: false,
          items: verItems
        });
      }
    }
  }

  return subItems;
}

function getNaviCustMenuItems(folderPath: string, config: boolean | NaviCustSubmenuConfig): SidebarItem[] {
  const subConfig = typeof config === 'object' ? config : { intro: true, programs: true, rotate: false, custcode: false, errorcode: false };
  const { intro = true, programs = true, rotate = false, custcode = false, errorcode = false } = subConfig;

  const subItems: SidebarItem[] = [];

  if (intro) {
    const introLink = typeof intro === 'string' ? intro : `${folderPath}/navicust/intro`;
    const isExternal = introLink.startsWith('http');
    // subItems.push({ text: '官方簡介', link: introLink, target: isExternal ? '_blank' : undefined, rel: isExternal ? 'noopener noreferrer' : undefined, });
    subItems.push({ text: '官方簡介', link: introLink, });
  }

  if (programs) subItems.push({ text: '程式零件', link: `${folderPath}/navicust/programs` });
  // if (rotate) subItems.push({ text: '旋轉道具', link: `${folderPath}/navicust/rotate` });
  if (custcode) subItems.push({ text: '改造密碼', link: `${folderPath}/navicust/custcode` });
  if (errorcode) subItems.push({ text: '改造錯誤碼', link: `${folderPath}/navicust/errorcode` });

  return subItems;
}

function getModCardsMenuItems(folderPath: string, config: boolean | ModCardsSubmenuConfig): SidebarItem[] {
  const subConfig: ModCardsSubmenuConfig = typeof config === 'object'
    ? config
    : {
        part1: true,
        part2: true,
        part3: true,
        part4: true,
        soulUnison: true,
        characterCard: true,
        activityChip: true,
        specialCard: true,
        eventCard: true,
        itemCard: true,
      };

  const subItems: SidebarItem[] = [];

  if (subConfig.part1)      subItems.push({ text: '改造卡: Part 1', link: `${folderPath}/mod-cards/part1` });
  if (subConfig.part2)      subItems.push({ text: '改造卡: Part 2', link: `${folderPath}/mod-cards/part2` });
  if (subConfig.part3)      subItems.push({ text: '改造卡: Part 3', link: `${folderPath}/mod-cards/part3` });
  if (subConfig.part4)      subItems.push({ text: '改造卡: Part 4', link: `${folderPath}/mod-cards/part4` });
  if (subConfig.soulUnison) subItems.push({ text: '改造卡: 靈魂共鳴', link: `${folderPath}/mod-cards/soul-unison` });
  if (subConfig.characterCard)  subItems.push({ text: '角色卡', link: `${folderPath}/mod-cards/character-card` });
  if (subConfig.activityChip)   subItems.push({ text: '通訊晶片', link: `${folderPath}/mod-cards/activity-chip` });
  if (subConfig.specialCard)    subItems.push({ text: '特別卡', link: `${folderPath}/mod-cards/special-card` });
  if (subConfig.eventCard)      subItems.push({ text: '事件卡', link: `${folderPath}/mod-cards/event-card` });
  if (subConfig.itemCard)   subItems.push({ text: '道具卡', link: `${folderPath}/mod-cards/item-card` });

  return subItems;
}

function getSubMenuItems(folderPath: string, config: MenuConfig = {}): SidebarItem[] {
  const {
    walkthrough = true,
    underworld = true,
    trader = true,
    naviloc = true,
    navicust = false,
    modcards = true,
    styleChange = false,
    pa = true,
    chips = true,
    powerups = true,
    stars = true,
    shops = true,
    sidequest = true,
    chiptrade = true,
    gameitem = true,
    virusbreeding = false,
    ta = false,
    bugfrags = false,
    roundGuide = false,
    freeTournament = false,
    liberationMission = false
  } = config;

  const items: SidebarItem[] = [];

  if (walkthrough) items.push({ text: '表關攻略', link: `${folderPath}/walkthrough` });
  if (underworld) items.push({ text: '裏關要素', link: `${folderPath}/underworld` });

  // === 晶片圖鑑 Submenu 邏輯 ===
  if (chips) {
    if (typeof chips === 'object') {
      items.push({
        text: '晶片圖鑑',
        collapsed: true,
        items: getChipsMenuItems(folderPath, chips)
      });
    } else {
      items.push({ text: '晶片圖鑑', link: `${folderPath}/chips` });
    }
  }

  // === 領航員個人化裝置 Submenu 邏輯 ===
  if (navicust) {
    if (typeof navicust === 'object') {
      items.push({
        text: '領航員個人化裝置',
        collapsed: true,
        items: getNaviCustMenuItems(folderPath, navicust)
      });
    } else {
      items.push({ text: '領航員個人化裝置', link: `${folderPath}/navicust` });
    }
  }

  // === 型態轉換 / 靈魂共鳴 Submenu 邏輯 ===
  if (styleChange) {
    const isSoulUnison = folderPath.endsWith('/exe4') || folderPath.endsWith('/exe5');
    const menuTitle = isSoulUnison ? '靈魂共鳴' : '型態轉換';

    if (typeof styleChange === 'string') {
      items.push({ text: menuTitle, link: styleChange });
    } else if (typeof styleChange === 'object') {
      const subItems = getStyleChangeMenuItems(folderPath, styleChange);
      if (subItems.length > 0) {
        items.push({
          text: menuTitle,
          collapsed: true,
          items: subItems,
        });
      } else {
        items.push({ text: menuTitle, link: `${folderPath}/style-change` });
      }
    } else {
      items.push({ text: menuTitle, link: `${folderPath}/style-change` });
    }
  }
  
  // exe5 解放任務
  if (typeof liberationMission === 'string') { 
    items.push({ text: '解放任務', link: liberationMission });
  }

  // modCards
  if (modcards) {
    if (typeof modcards === 'object') {
      const subItems = getModCardsMenuItems(folderPath, modcards);
      if (subItems.length > 0) {
        items.push({
          text: '改造卡',
          collapsed: true,
          items: subItems,
        });
      }
    } else {
      items.push({
        text: '改造卡',
        collapsed: true,
        items: getModCardsMenuItems(folderPath, true),
      });
    }
  }

  if (pa)        items.push({ text: '程式進化 (PA)', link: `${folderPath}/program-advances` });
  if (trader)    items.push({ text: '數字交易機', link: `${folderPath}/trader` });
  if (naviloc)   items.push({ text: '領航員位置', link: `${folderPath}/navi-locations` });
  if (powerups)  items.push({ text: '強化部件', link: `${folderPath}/powerups` });
  if (stars)     items.push({ text: '星之證', link: `${folderPath}/stars` });
  if (shops)     items.push({ text: '商店', link: `${folderPath}/shops` });
  if (sidequest) items.push({ text: '支線任務', link: `${folderPath}/side-quest` });
  if (chiptrade) items.push({ text: '晶片交換', link: `${folderPath}/chip-trade` });
  if (gameitem) items.push({ text: '遊戲道具', link: `${folderPath}/game-item` });
  if (virusbreeding) items.push({ text: '飼養病毒', link: `${folderPath}/virus-breeding` });
  if (ta) items.push({ text: 'TA挑戰', link: `${folderPath}/ta` });
  if (bugfrags) items.push({ text: 'BUG碎片', link: `${folderPath}/bugfrags` });
  if (roundGuide) items.push({ text: '多周目注意事項', link: `${folderPath}/roundguide` });
  if (freeTournament) items.push({ text: '日暮屋自由淘汰賽', link: `${folderPath}/free-tournament` });

  return items;
}

export const sidebar: DefaultTheme.Sidebar = {
  // === 洛克人 EXE 系列 Sidebar ===
  '/exe/': [
    { text: '📌 系列簡介', link: '/exe/overview' },
    {
      text: '洛克人 EXE 1',
      collapsed: true,
      items: getSubMenuItems('/exe/exe1', {
        trader: false,
        chips: true,
        modcards: {
          activityChip: true,
        }
      })
    },
    {
      text: '洛克人 EXE 2',
      collapsed: true,
      items: getSubMenuItems('/exe/exe2', {
        styleChange: 'https://game.capcom.com/manual/REXEAC/vol1/zh-hant/switch/page/2/3',
        trader: false,
        chips: true, 
        bugfrags: true,
        modcards: {
          activityChip: true,
        }
      })
    },
    {
      text: '洛克人 EXE 3',
      collapsed: true,
      items: getSubMenuItems('/exe/exe3', {
        navicust: {
          intro: 'https://game.capcom.com/manual/REXEAC/vol1/zh-hant/switch/page/3/4',
          programs: true,
          rotate: false,
          custcode: true,
          errorcode: true
        },
        styleChange: {
          intro: 'https://game.capcom.com/manual/REXEAC/vol1/zh-hant/switch/page/3/3',
          counter: true,
        },
        virusbreeding: true,
        ta: true,
        chips: { 
          standard: true,
          mega: true,
          activity: true,
          versions: {
            white: { giga: true },
            black: { giga: true }
          }
        },
        modcards: {
          activityChip: true,
        }
      })
    },
    {
      text: '洛克人 EXE 4',
      collapsed: true,
      items: getSubMenuItems('/exe/exe4', {
        navicust: {
          intro: 'https://game.capcom.com/manual/REXEAC/vol2/zh-hant/switch/page/1/4',
          programs: true
        },
        styleChange: 'https://game.capcom.com/manual/REXEAC/vol2/zh-hant/switch/page/1/3',
        chiptrade: false,
        roundGuide: true,
        freeTournament: true,
        chips: {
          standard: true,
          dark: true,
          activity: true,
          versions: {
            redSun: { mega: true, giga: true, secret: true, },
            blueMoon: { mega: true, giga: true, secret: true, }
          }
        },
        modcards: {
          part1: true,
          part2: true,
          part3: true,
          part4: true,
          soulUnison: true,
          activityChip: true,
          specialCard: true,
          characterCard: true
        }
      })
    },
    {
      text: '洛克人 EXE 5',
      collapsed: true,
      items: getSubMenuItems('/exe/exe5', {
        navicust: {
          intro: 'https://game.capcom.com/manual/REXEAC/vol2/zh-hant/switch/page/2/5',
          programs: true
        },
        liberationMission: 'https://game.capcom.com/manual/REXEAC/vol2/zh-hant/switch/page/2/4',
        styleChange: 'https://game.capcom.com/manual/REXEAC/vol2/zh-hant/switch/page/2/3',
        chips: {
          standard: true,
          dark: true,
          activity: true,
          versions: {
            teamBlues: { mega: true, giga: true, secret: true, },
            teamColonel: { mega: true, giga: true, secret: true, }
          }
        },
        modcards: {
          part1: true,
          part2: true,
          itemCard: true,
          activityChip: true,
          characterCard: true,
          specialCard: true
        }
      })
    },
    {
      text: '洛克人 EXE 6',
      collapsed: true,
      items: getSubMenuItems('/exe/exe6', {
        navicust: {
          intro: 'https://game.capcom.com/manual/REXEAC/vol2/zh-hant/switch/page/3/5',
          programs: true
        },        
        chips: {
          standard: true,
          dark: true,
          versions: {
            gregar: { mega: true, giga: true },
            falzar: { mega: true, giga: true }
          }
        }
      })
    }
  ],

  // === 流星洛克人系列 Sidebar ===
  '/starforce/': [
    { text: '📌 系列簡介', link: '/starforce/overview' },
    {
      text: '流星洛克人 1',
      collapsed: false,
      items: getSubMenuItems('/starforce/sf1', { trader: false, naviloc: false, pa: false, chips: true })
    },
    {
      text: '流星洛克人 2',
      collapsed: true,
      items: getSubMenuItems('/starforce/sf2', { trader: false, naviloc: false, pa: false, chips: true })
    },
    {
      text: '流星洛克人 3',
      collapsed: true,
      items: getSubMenuItems('/starforce/sf3', { trader: false, naviloc: false, pa: false, chips: true })
    }
  ]
};