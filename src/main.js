import { createApp } from 'vue'
import Antd from 'ant-design-vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/theme-chalk/index.css'
import locale from 'element-plus/es/locale/lang/zh-cn'
import './style/index.less'
import snowy from './snowy'
import i18n from './locales'
import router from './router'
import App from './App.vue'
import { Base64 } from 'js-base64'
import Print from 'vue3-print-nb'
import './tailwind.css'
import moment from 'moment'
import './style/flex.css'
import './style/dark.scss'
import _ from 'lodash'
import svgIcon from './plugins/svg-icon'
import VueCropper from 'vue-cropper'
import 'vue-cropper/dist/index.css'
import uploader from '../node_modules/vue-simple-uploader'
import '../node_modules/vue-simple-uploader/dist/style.css'
import axios from 'axios'
import VueQrcode from 'vue-qrcode'
// import 'default-passive-events'

// editor
import '@wangeditor/editor/dist/css/style.css'
import Avatar from '../node_modules/vue3-avatar'

// 瀑布流
import 'vue-waterfall-plugin-next/dist/style.css'

// vue3
import WujieVue from 'wujie-vue3'
import DataVVue3 from '@kjgl77/datav-vue3'
const app = createApp(App)
// 千分位
app.config.globalProperties.$Base64 = Base64
app.use(ElementPlus, { locale })
app.use(svgIcon)
app.component('vue-qrcode', VueQrcode)
app.config.globalProperties.$moment = moment
app.config.unwrapInjectedRef = true
// app.config.globalProperties._ = _
app.use(createPinia())
app.use(router)
app.use(Print)
app.use(Antd)
app.use(i18n)
app.use(snowy)
app.use(VueCropper)
app.use(uploader)
app.use(WujieVue)
app.use(DataVVue3)
app.use(Avatar)
// 挂载app
app.mount('#app')
