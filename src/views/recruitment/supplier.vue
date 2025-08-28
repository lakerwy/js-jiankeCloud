<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>

				<el-button
					v-if="curPath == '/recruitment/supplier/index'"
					type="primary"
					@click="toTask('1782957113420099585')"
					style="margin-left: 72px"
					>内推登记</el-button
				>
			</el-form-item>

			<br />
			<el-form-item>
				<el-cascader
					:collapse-tags="true"
					:max-collapse-tags="2"
					style="width: 800px"
					filterable
					collapse-tags-tooltip
					v-model="form.classifySearchParam"
					:options="formOptions"
					:props="{
						multiple: true,
						// checkStrictly: true,
						expandTrigger: 'hover',
						value: 'id',
						label: 'name'
					}"
					placeholder="请选择经营范围"
					clearable
				>
					<template #default="{ node, data }">
						<span>{{ data.name }}</span>
						<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
					</template>
				</el-cascader>
			</el-form-item>
		</el-form>

		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<!-- <el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		> -->

			<el-table-column label="经营范围" fixed="right" width="400">
				<template #default="scope">
					<el-cascader
						disabled
						:collapse-tags="true"
						:max-collapse-tags="1"
						style="width: 100%"
						filterable
						collapse-tags-tooltip
						v-model="scope.row.scopeArray"
						:options="formOptions"
						:props="{
							multiple: true,
							// checkStrictly: true,
							expandTrigger: 'hover',
							value: 'id',
							label: 'name'
						}"
						placeholder=""
						clearable
					>
						<template #default="{ node, data }">
							<span>{{ data.name }}</span>
							<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
						</template>
					</el-cascader></template
				>
			</el-table-column>

			<!-- v-if="curPath == '/recruitment/supplier/blacklist'" -->
			<el-table-column
				v-if="curPath == '/recruitment/supplier/blacklist'"
				fixed="right"
				label="加入黑名单原因"
				show-overflow-tooltip
				width="200"
			>
				<template #default="scope">
					<span @click="toBlackreason(scope.row)" style="cursor: pointer">
						<FormOutlined style="margin-right: 4px" /><span>{{ scope.row.blacklistReason }}</span></span
					>
				</template>
			</el-table-column>
			<el-table-column fixed="right" label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="info" @click="toFlow(scope.row, 'see')" class="op_button_css">
						流程图
					</el-button>

					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button
						v-if="curPath == '/recruitment/supplier/index'"
						size="small"
						type="danger"
						@click="del(scope.row.id)"
						class="op_button_css"
					>
						删除
					</el-button>

					<el-button
						v-if="curPath == '/recruitment/supplier/library'"
						size="small"
						type="warning"
						@click="toBlackreason(scope.row)"
						class="op_button_css"
					>
						加入黑名单
					</el-button>

					<el-button
						v-if="curPath == '/recruitment/supplier/blacklist'"
						size="small"
						type="primary"
						@click="toSupplier(scope.row)"
						class="op_button_css"
					>
						移出黑名单
					</el-button>
				</template>
			</el-table-column>
			<!-- </el-table> -->
		</JKTable>

		<!-- 表单 -->
		<supplierForm ref="supplierFormRef" @query="query" />

		<!-- 发起流程 -->
		<startProcess ref="startProcessRef" />

		<!-- 查看流程 -->
		<ProcessDetail ref="processDetailRef" />

		<!-- 编辑黑名单原因 -->
		<el-dialog title="加入黑名单原因" width="600px" v-model="dialogVisable" draggable class="dialog">
			<el-form label-width="0px">
				<el-form-item>
					<el-input
						v-model="formData.blacklistReason"
						type="textarea"
						placeholder="请填写"
						maxlength="100"
						show-word-limit
						:rows="6"
					></el-input>
				</el-form-item>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="dialogVisable = false">取消</el-button>
					<el-button type="primary" @click="blackEdit('add')">确定</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
	import dictApi from '@/api/dev/bizDictApi'
	import supplierApi from '@/api/recruitment/supplierApi'
	import processMyApi from '@/api/flw/processMyApi'
	import supplierForm from './components/supplierForm.vue'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import { pcTextArr, provinceAndCityData } from 'element-china-area-data'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	import { useRoute } from 'vue-router'
	const route = useRoute()
	// /recruitment/supplier/index
	// /recruitment/supplier/library
	// /recruitment/supplier/blacklist
	const curPath = ref('/recruitment/supplier/index')

	// -----------------------检索部分开始--------------------------
	const userDictionary = tool.data.get('userDictionary')
	const userInfo = ref(tool.data.get('USER_INFO'))
	const codeDict = ref({})
	const drawer = ref(false)
	const tableRef = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '供应商名称',
			prop: 'companyName'
		},
		{
			label: '业务负责人',
			prop: 'businessadminName',
			width: 120
		},
		{
			label: '手机号',
			prop: 'businessadminPhone',
			width: 120
		},
		{
			label: '入库日期',
			prop: 'createText',
			width: 120
		}
	])
	const dialogVisable = ref(false)
	// 经营范围
	const formOptions = ref()
	const keyDict = { 0: 'stairclassifyId', 1: 'accessclassifyId', 2: 'reclassifyId', 3: 'D', 4: 'E', 5: 'F' }

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: '',
		classifySearchParam: []
	})

	const actionType = ref()
	const tableList = ref()

	// table 数据
	async function loadData(parameter) {
		// let namedData = []
		// form.value.classifySearchParam.forEach((subArray, index) => {
		// 	let temp = {}

		// 	subArray.forEach((item, ii) => {
		// 		temp[keyDict[ii]] = item
		// 	})

		// 	namedData.push(temp)
		// })

		let isBlacklist = undefined
		if (curPath.value == '/recruitment/supplier/library') isBlacklist = 'NOT_BLACKLIST'
		if (curPath.value == '/recruitment/supplier/blacklist') isBlacklist = 'BLACKLIST'
		let data = {
			isBlacklist: isBlacklist,
			status: curPath.value == '/recruitment/supplier/index' ? '0' : '1',
			companyName: form.value.searchKey,
			classifySearchParam: form.value.classifySearchParam
		}

		return supplierApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				res.records.forEach((item) => {
					item.stairLabel = codeDict.value[item.stairclassifyId]?.label
					item.accessLabel = codeDict.value[item.accessclassifyId]?.label
					item.reLabel = codeDict.value[item.reclassifyId]?.label
					item.scopeArray = item.businessScope ? JSON.parse(item.businessScope) : []
					item.createText = moment(item.createTime).format('YYYY-MM-DD')
				})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------

	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await supplierApi.delete([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: '',
			classifySearchParam: []
		}
		tableRef.value.refresh()
	}

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'

		formData.value = {}
	}

	// -----------------------流程部分开始--------------------------
	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}

	const myModelList = ref([])
	const startProcessRef = ref()
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
			// 加入展开的
		})
	}

	function toTask(id) {
		const model = myModelList.value.filter((v) => v.id == id)

		if (model && model.length > 0) {
			startProcessRef.value.onOpen(model[0], 'NEW')
		} else {
			Swall('warning', '请先检查流程')
		}
	}

	// -----------------------流程部分结束--------------------------

	const supplierFormRef = ref()
	async function toEdit(row, type) {
		await getDetail(row.id, type)
	}

	async function getDetail(id, typeVal) {
		const ret = await supplierApi.detail({
			id: id
		})
		if (ret.code == 200) {
			formData.value = ret.data
			formData.value.opt = userDictionary[ret.data.createUser]?.name
			formData.value.optDate = moment(ret.data.createTime).format('YYYY-MM-DD')
			formData.value.homeArray = ret.data.home?.split(',')
			formData.value.officeArray = ret.data.officeAddress?.split(',')
			formData.value.scopeArray = ret.data.businessScope ? JSON.parse(ret.data.businessScope) : []
			formData.value.serviceArray = ret.data.serviceAreaCity ? JSON.parse(ret.data.serviceAreaCity) : []
			formData.value.relationObj = ret.data.relationAddParamList?.length ? ret.data.relationAddParamList[0] : {}

			supplierFormRef.value.openDrawer(formData.value)
		} else {
			Swall('error', ret.msg)
		}
	}

	// 加入黑名单
	async function toBlackreason(row) {
		formData.value = row
		dialogVisable.value = true
	}

	// 移出黑名单
	async function toSupplier(row) {
		formData.value = row
		blackEdit('remove')
	}
	async function blackEdit(type) {
		const confirmMsg = type == 'add' ? '确定该操作吗？' : '确定移出黑名单吗？'
		ElMessageBox.confirm(confirmMsg, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const data = {
				id: formData.value.id,
				isBlacklist: type == 'add' ? 'BLACKLIST' : 'NOT_BLACKLIST',
				blacklistReason: type == 'add' ? formData.value.blacklistReason : ''
			}
			const ret = await supplierApi.blackEdit(data)
			if (ret.code == 200) {
				Swall('success', '操作成功')
				dialogVisable.value = false
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}

	async function query() {
		queryParms.page = 1
		tableRef.value.refresh()
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	async function getCodeTree() {
		const param = {
			category: 'BP'
		}
		dictApi.dictTree(param).then((res) => {
			if (res.code == 200) {
				formOptions.value = res.data
			}
		})
	}
	async function getCode() {
		const ret = await dictApi.dictPage({
			category: 'BP'
		})
		if (ret.code == 200) {
			codeDict.value = _.keyBy(ret.data.records, 'id')
		}
	}
	onMounted(async () => {
		curPath.value = route.path

		await getModelList()
		await getCodeTree()
		await getCode()
		// await query()
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
