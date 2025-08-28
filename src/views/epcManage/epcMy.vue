<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="项目编码" prop="systemSourceId"></el-table-column>
			<el-table-column label="项目名称" prop="systemSource" show-overflow-tooltip width="500"></el-table-column>
			<el-table-column label="行业分类" prop="industrySort"></el-table-column>
			<el-table-column label="项目类型" prop="projectType"></el-table-column>

			<el-table-column v-if="usercategory == 'DEPT'" label="操作" width="300">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 系统服务 -->
		<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true" @closed="resetInfo">
			<jk-form-area title="系统服务" v-model="actionType" type="flow">
				<el-form ref="serverForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="关联立项" required>
								<el-select
									value-key="id"
									placeholder="项目名称"
									clearable
									ref="mySelect"
									remote
									filterable
									:remote-method="getProjectList"
									v-model="formServer.systemSource"
									style="width: 100%"
									@change="setItems"
								>
									<el-option
										v-for="(item, index) in projectList"
										:key="index"
										:label="item.name"
										:value="item"
									></el-option>
								</el-select>
							</jk-form-item>

							<jk-form-item label="项目编码">
								<el-input disabled v-model="formServer.systemSourceId"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="行业分类">
								<el-input placeholder="" clearable v-model="formServer.industrySort"></el-input>
							</jk-form-item>
							<jk-form-item label="项目类型">
								<el-input placeholder="" clearable v-model="formServer.projectType"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import projectApi from '@/api/info/projectApi'
	import userRelationApi from '@/api/epc/userRelationApi'
	import { Swall } from '@/utils/common'
	import { epcServer, processStatus } from '@/utils/constants'

	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	import { useRoute } from 'vue-router'
	const route = useRoute()
	const curPath = ref('/epcManage/epcMy')

	// 系统类型
	const systemType = ref()
	const typeDict = {
		'/epcManage/epcMy': 'epc',
		'/supervisionManage/epcMy': 'superv'
	}

	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category

	const projectList = ref([])
	const drawer = ref(false)
	const drawerEPC = ref(false)
	const dbName = ref('')
	const formServer = ref({
		id: '',
		systemName: '',
		systemType: 0,
		systemSource: '',
		industrySort: '',
		projectType: '',
		sn: '',
		systemSourceTable: '',
		systemSourceId: '',
		systemUrl: '',
		systemDomain: '',
		remark: '',
		systemStatus: 0
	})
	const statusDict = {
		0: '系统创建中',
		1: '创建数据库',
		2: '上传配置文件',
		3: '生成配置文件',
		4: '服务启动'
	}
	// 1 创建数据库，2 上传配置文件，3 生成配置文件，4 服务启动
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})

	const actionType = ref()
	const tableList = ref()

	async function getTableList() {
		const ret = await userRelationApi.myServer({
			systemType: systemType.value,
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records.map((item) => {
			item.statusText = statusDict[item.systemStatus]
			return item
		})
		queryParms.total = ret.data.total
	}

	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}

	watch(
		() => actionType.value,
		(newVal, oldVal) => {}
	)
	//
	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		formServer.value = { ...row }
		// await getDetail(row.id)
	}

	async function toEPC(row, type) {
		drawerEPC.value = true
		actionType.value = type

		formServer.value = row
	}
	async function getDetail(id) {}

	async function query() {
		queryParms.page = 1
		getTableList()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	function resetInfo() {
		nextTick(() => {
			formServer.value = {}

			dbName.value = ''

			drawer.value = false
			drawerEPC.value = false
			getTableList()
		})
	}

	// epc
	async function getProjectList(query) {
		const ret = await projectApi.page({
			current: 1,
			size: 20,
			searchKey: query
		})
		if (ret.code == 200) {
			projectList.value = ret.data.records
				.filter((v) => v.status == processStatus.COMPLETED)
				.map((item) => {
					return item
				})
		}
	}
	function setItems(item) {
		console.log('item', item)
		formServer.value.systemSourceId = item.sn
		formServer.value.systemSource = item.name
		formServer.value.industrySort = item.industryClassification
		formServer.value.projectType = item.type
	}

	onMounted(async () => {
		curPath.value = route.path
		systemType.value = typeDict[curPath.value] || undefined
		await query()
		await getProjectList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
