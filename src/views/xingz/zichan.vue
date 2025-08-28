<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model.trim="form.assetTitle" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<!-- <el-form-item label="">
				<el-select
					value-key="id"
					placeholder="请选择类别"
					clearable
					ref="typeSelect"
					filterable
					v-model="form.assetType"
					@change="handleChange"
					style="width: 100%"
				>
					<el-option
						v-for="(item, index) in zichanOptions"
						:key="index"
						:label="item.label"
						:value="item.label"
					></el-option>
				</el-select>
			</el-form-item> -->

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button v-if="hasPerm('ZICHAN_ADD')" type="primary" @click="toAdd()">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<!-- 列表 -->
		<div id="images-container" class="images-container" v-loading="loading" element-loading-text="数据加载中...">
			<Waterfall :list="tableList" :gutter="20" :width="150" align="left" style="margin-left: -20px">
				<template #default="{ item }">
					<div
						:class="{ pointer: hasPerm('ZICHAN_ADD') }"
						@contextmenu.prevent="rightClick($event, item)"
						@click="previewImage(item)"
					>
						<LazyImg :url="item.url" />
						<p class="text" style="text-align: center">{{ item.assetTitle }}</p>
					</div>
				</template>
			</Waterfall>
		</div>

		<div class="no-more">~~ 到底了 ~~</div>

		<!-- 图片预览 -->
		<el-dialog v-model="dialogVisible">
			<el-carousel trigger="click" :height="clientHeight">
				<el-carousel-item
					v-for="(item, index) in previewArray"
					:key="index"
					style="text-align: center"
					@contextmenu.prevent="rightClick"
				>
					<el-image :src="item" alt="Preview Image" fit="contain" style="height: 100%" />
					<div class="preview-index">{{ index + 1 }} / {{ previewArray.length }}</div>
				</el-carousel-item>
			</el-carousel>
		</el-dialog>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo" :destroy-on-close="true">
			<jk-form-area type="work" title="资产信息" v-model="actionType" @save="save" :disabled="actionType == 'see'">
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="资产标题" required>
							<el-input v-model="formData.assetTitle"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="资产类别" required>
							<el-select
								value-key="id"
								placeholder="请选择"
								clearable
								ref="mySelect"
								remote
								filterable
								v-model="formData.assetType"
								disabled
								style="width: 100%"
							>
								<el-option
									v-for="(item, index) in zichanOptions"
									:key="index"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="图片" required>
							<!-- <XnImageUpload v-model="formData.assetFileIds" :sizeMax="100"></XnImageUpload> -->
							<XnBigImage v-model="formData.assetFileIds"></XnBigImage>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="资产简介">
							<el-input v-model="formData.assetIntroduce" type="textarea" :autosize="{ minRows: 3 }"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input v-model="formData.remark" type="textarea" :autosize="{ minRows: 3 }"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import zichanApi from '@/api/xingz/zichanApi'
	import { LazyImg, Waterfall } from 'vue-waterfall-plugin-next'
	import _ from 'lodash'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	import { useRoute } from 'vue-router'
	const route = useRoute()
	const curPath = ref('/xingz/zichan/zhizhao')

	const userInfo = ref(tool.data.get('USER_INFO'))
	const rightData = ref({})

	const loading = ref(false)
	const hasMore = ref(true)

	const clientHeight = ref()

	const zichanOptions = tool.dictList('ZICHAN_TYPE')
	const zichanDict = {
		'/xingz/zichan/zhizhao': '营业执照',
		'/xingz/zichan/fangchan': '房产',
		'/xingz/zichan/zhuanli': '专利',
		'/xingz/zichan/zhuzuo': '著作权',
		'/xingz/zichan/rongyu': '荣誉奖项',
		'/xingz/zichan/zizhi': '资质'
	}
	const drawer = ref(false)
	const formData = ref({})

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: '',
		assetTitle: '',
		assetType: ''
	})

	const baseUrl = import.meta.env.VITE_API_BASEURL

	const actionType = ref()
	const tableList = ref()

	async function getTableList() {
		const ret = await zichanApi.pageAssetManage({
			assetType: form.value.assetType || '营业执照',
			assetTitle: form.value.assetTitle || undefined,
			size: queryParms.size,
			current: queryParms.page
		})

		loading.value = false
		hasMore.value = ret.data.records.length == queryParms.size
		let retList = ret.data.records.map((item) => {
			let fileidsArray = item.assetFileIds ? item.assetFileIds.split(';') : []
			fileidsArray = _.compact(fileidsArray)
			// 20240501 之后文件上传到网盘，之前在附件
			item.urlArray = fileidsArray.map((ele) => {
				if (moment(item.createTime).format('YYYYMMDD') > 20240501) {
					return `${baseUrl}/api/webapp/pan/file/downloadFile?fileIds=${ele}`
				} else {
					return `${baseUrl}/api/webapp/dev/file/download?id=${ele}`
				}
			})

			item.url = item.urlArray[0]

			return item
		})

		tableList.value = tableList.value.concat(retList)

		// 首次进来，延迟加载第二页
		if (queryParms.page <= 3) {
			setTimeout(async () => {
				queryParms.page += 1
				await getTableList()
			}, 2000)
		}

		queryParms.total = ret.data.total
	}

	async function handleChange() {
		query()
	}
	// -----------------------检索部分结束--------------------------

	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await zichanApi.deleteAssetManage([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value.assetTitle = ''
		query()
	}

	function toAdd() {
		drawer.value = true
		actionType.value = ''

		formData.value = {
			assetType: form.value.assetType
		}
	}
	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		formData.value = row

		// await getDetail(row.id)
	}

	async function getDetail(id) {}

	// 保存
	async function save() {
		let data = { ...formData.value }

		tool.checkRequired(['assetTitle', 'assetType', 'assetFileIds'], formData.value)
		const ret =
			actionType.value == 'edit' ? await zichanApi.editAssetManage(data) : await zichanApi.addAssetManage(data)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			resetInfo()
		} else {
			Swall('error', ret.msg)
		}
	}
	async function query() {
		queryParms.page = 1
		tableList.value = []
		getTableList()
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	async function listenScroll(e) {
		let dom = document.querySelector('.images-container')
		//文档内容实际高度（包括超出视窗的溢出部分）
		let scrollHeight = Math.max(dom.scrollHeight, dom.scrollHeight)
		//滚动条滚动距离
		let scrollTop = e.target.scrollTop
		//窗口可视范围高度
		let clientHeight = dom.innerHeight || Math.min(dom.clientHeight, dom.clientHeight)

		if (clientHeight + scrollTop >= scrollHeight && hasMore.value) {
			if (!loading.value) {
				queryParms.page += 1
				getTableList()
			}
			loading.value = true
		}
	}

	// 右键
	const ContextMenu = function (options) {
		// 唯一实例
		let instance

		// 创建实例方法
		function createMenu() {
			const ul = document.createElement('ul')
			ul.classList.add('custom-context-menu')
			const { menus } = options
			if (menus && menus.length > 0) {
				for (let menu of menus) {
					const li = document.createElement('li')
					li.textContent = menu.name
					li.onclick = menu.onClick
					ul.appendChild(li)
				}
			}
			const body = document.querySelector('body')
			body.appendChild(ul)
			return ul
		}

		return {
			// 获取实例的唯一方式
			getInstance: function () {
				if (!instance) {
					instance = createMenu()
				}
				return instance
			}
		}
	}

	const menuSinglton = ContextMenu({
		menus: [
			{
				name: '查看',
				onClick: function (e) {
					toEdit(rightData.value, 'see')
				}
			},
			{
				name: '编辑',
				onClick: function (e) {
					console.log('edit', rightData.value)
					toEdit(rightData.value, 'edit')
				}
			},
			{
				name: '删除',
				onClick: function (e) {
					console.log('delete', rightData.value.id, rightData.value)
					del(rightData.value.id)
				}
			}
		]
	})

	// 图片预览
	const dialogVisible = ref(false)
	const previewArray = ref([])
	function previewImage(row) {
		if (hasPerm('ZICHAN_ADD')) {
			dialogVisible.value = true
			previewArray.value = row.urlArray
		}
	}

	// 右键
	function rightClick(e, item) {
		const menus = menuSinglton.getInstance()
		rightData.value = item
		console.log('click', item, rightData.value)
		if (hasPerm('ZICHAN_ADD')) {
			menus.style.top = `${e.clientY}px`
			menus.style.left = `${e.clientX}px`
			menus.style.display = 'block'
			menus.style.position = 'fixed'
		} else {
			menus.style.display = 'none'
		}
	}

	function hideMenu(e) {
		const menus = menuSinglton.getInstance()
		menus.style.display = 'none'

		rightData.value = {}
	}

	onMounted(async () => {
		curPath.value = route.path
		form.value.assetType = zichanDict[curPath.value]
		console.log('curPath.value', curPath.value, form.value.assetType)
		await query()
		// 图片预览高度
		clientHeight.value = Math.ceil(document.documentElement.clientHeight) * 0.7 + 'px'

		// 滚动
		window.addEventListener('scroll', listenScroll, true)

		// 右键菜单
		document.addEventListener('contextmenu', (e) => {
			// e.preventDefault()
		})

		document.addEventListener('click', hideMenu)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.images-container {
		display: flex;
		flex-wrap: wrap;

		.item {
			margin: 10px 10px;
		}
		.name-text {
			text-align: center;
		}
	}

	.preview-index {
		font-size: 22px;
		position: absolute;
		bottom: 0px;
		text-align: right;
		width: 100%;
	}
	.no-more {
		text-align: center;
		font-size: 22px;
		border-top: 1px dashed gray;
		margin: 32px;
		padding-top: 32px;
	}
	.pointer:hover {
		cursor: pointer;
	}
</style>
