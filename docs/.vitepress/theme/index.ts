import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import CustomLayout from './components/CustomLayout.vue'
import NumberTrader from './components/NumberTrader.vue'
import PaTable from './components/PaTable.vue'
import NaviLocation from './components/NaviLocation.vue'
import ShopTable from './components/ShopTable.vue'
import PowerUpCycle from './components/PowerUpCycle.vue'
import ReferenceList from './components/ReferenceList.vue'
import StarChecklist from './components/StarChecklist.vue'
import SideQuest from './components/SideQuest.vue'
import ImagePopUp from './components/ImagePopUp.vue'
import ChipTable from './components/ChipTable.vue'
import ChipTradeTable from './components/ChipTradeTable.vue'
import EXE4SpecialQuest from './components/EXE4SpecialQuest.vue'
import PowerUp from './components/PowerUp.vue'
import NaviCustTable from './components/NaviCustTable.vue'
import NaviRotateItemTable from './components/NaviRotateItemTable.vue'
import VirusBreeding from './components/VirusBreeding.vue'
import TaCompetition from './components/TaCompetition.vue'
import BugFragList from './components/BugFragList.vue'
import GameItem from './components/GameItem.vue'
import MysteryTable from './components/MysteryTable.vue'
import NaviCustCodeTable from './components/NaviCustCodeTable.vue'
import ErrorCodeTable from './components/ErrorCodeTable.vue'
import Exe3StyleCounter from './components/Exe3StyleCounter.vue'
import ModCardTable from './components/ModCardTable.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app }) {
    app.component('NumberTrader', NumberTrader)
    app.component('PaTable', PaTable)
    app.component('NaviLocation', NaviLocation)
    app.component('ShopTable', ShopTable)
    app.component('PowerUpCycle', PowerUpCycle)
    app.component('ReferenceList', ReferenceList)
    app.component('StarChecklist', StarChecklist)
    app.component('SideQuest', SideQuest)
    app.component('ImagePopUp', ImagePopUp)
    app.component('ChipTable', ChipTable)
    app.component('ChipTradeTable', ChipTradeTable)
    app.component('EXE4SpecialQuest', EXE4SpecialQuest)
    app.component('PowerUp', PowerUp)
    app.component('NaviCustTable', NaviCustTable)
    app.component('NaviRotateItemTable', NaviRotateItemTable)
    app.component('VirusBreeding', VirusBreeding)
    app.component('TaCompetition', TaCompetition)
    app.component('BugFragList', BugFragList)
    app.component('GameItem', GameItem)
    app.component('MysteryTable', MysteryTable)
    app.component('NaviCustCodeTable', NaviCustCodeTable)
    app.component('ErrorCodeTable', ErrorCodeTable)
    app.component('Exe3StyleCounter', Exe3StyleCounter)
    app.component('ModCardTable', ModCardTable)
  }
} satisfies Theme