<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="toAdd()">新增</el-button>
				<el-button type="primary" @click="ImpExpRef.onOpen()">数据导入</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="企业业绩编号" prop="perfNum"></el-table-column>
			<el-table-column label="个人业绩编号" prop="personPerfNum" show-overflow-tooltip width="500"></el-table-column>
			<el-table-column label="人员姓名" prop="personName"></el-table-column>
			<el-table-column label="审核部门" prop="deptNameText"></el-table-column>
			<el-table-column label="审核人" prop="personNameText"></el-table-column>
			<el-table-column label="数据等级" prop="dataLevel"></el-table-column>

			<el-table-column v-if="usercategory == 'DEPT'" label="操作">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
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

		<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true" @closed="resetInfo">
			<jk-form-area title="个人业绩信息" v-model="actionType" @save="save" :disabled="actionType == 'see'">
				<div flex="main:justify">
					<h4>基本信息 Basic Information</h4>
					<p>
						<el-button v-show="actionType == 'add'" type="primary" size="default" @click="addParamList">
							添加
						</el-button>
					</p>
				</div>
				<jk-form v-for="(elem, index) in formData" :key="index">
					<tr>
						<jk-form-item label="企业业绩编号" :labelWidth="'140'">
							<el-select
								value-key="id"
								placeholder=""
								clearable
								ref="mySelect"
								remote
								filterable
								:remote-method="getCompanyList"
								v-model="elem.perfNum"
								style="width: 100%"
								@change="setItems"
							>
								<el-option
									v-for="(item, index) in companyList"
									:key="index"
									:label="item.perfName"
									:value="item.perfNum"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="个人业绩编号" :labelWidth="'140'">
							<el-input v-model="elem.personPerfNum"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="人员姓名">
							<el-input placeholder="" clearable v-model="elem.personName"></el-input>
						</jk-form-item>
						<jk-form-item label="工程中所起作用">
							<el-select clearable filterable v-model="elem.prjDuty" style="width: 100%">
								<el-option
									v-for="(item, index) in dutyDict"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="证件类型">
							<el-select clearable filterable v-model="elem.idCardTypeNum" style="width: 100%">
								<el-option
									v-for="(item, index) in carTypeDict"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="人员证件号码号码">
							<el-input clearable v-model="elem.personIdCard"></el-input>
						</jk-form-item>
						<div class="delIcon">
							<delete-outlined v-if="actionType == 'add'" @click="delParamList(index)" />
						</div>
					</tr>

					<tr>
						<jk-form-item label="审核部门">
							<el-select clearable filterable v-model="elem.checkDepartName" style="width: 100%">
								<el-option
									v-for="(item, index) in alldeptDictionary"
									:key="index"
									:label="item.name"
									:value="item.id"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="审核人">
							<el-select clearable filterable v-model="elem.checkPersonName" style="width: 100%">
								<el-option
									v-for="(item, index) in allUserList"
									:key="index"
									:label="item.name"
									:value="item.id"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="数据等级" colspan="4">
							<el-select clearable filterable v-model="elem.dataLevel" style="width: 100%">
								<el-option
									v-for="(item, index) in dataLevelDict"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
				</jk-form>
			</jk-form-area>
		</el-drawer>

		<ImpExp ref="ImpExpRef" :excelType="excelType" @getTableList="getTableList" />
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import companyApi from '@/api/market/companyApi'
	import personApi from '@/api/market/personApi'
	import { Swall } from '@/utils/common'
	import ImpExp from './impExp.vue'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	const ImpExpRef = ref()
	const excelType = ref(2)
	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category
	const alldeptDictionary = tool.data.get('alldeptDictionary')
	const deptDictionary = tool.data.get('deptDictionary')

	const allUserList = tool.data.get('allUserList')
	const userDictionary = tool.data.get('userDictionary')

	const dutyDict = ref([
		{ label: '项目负责人', value: 1 },
		{ label: '技术负责人', value: 2 },
		{ label: '专业负责人', value: 3 },
		{ label: '主要设计人', value: 4 },
		{ label: '总监理工程师', value: 5 },
		{ label: '项目经理', value: 6 }
	])
	const carTypeDict = [
		{ label: '身份证', value: '1' },
		{ label: '护照', value: '2' }
	]

	const dataLevelDict = [
		{ label: '省级部门审核确认', value: 'A级' },
		{ label: '市级部门审核确认', value: 'B级' },
		{ label: '县级部门审核确认', value: 'C级' },
		{ label: '未经行政主管部门审核', value: 'D级' }
	]

	const drawer = ref(false)

	const formData = ref([
		{
			id: '',
			perfNum: '',
			personPerfNum: '',
			personName: '',
			prjDuty: '',
			idCardTypeNum: '1',
			personIdCard: '',
			checkDepartName: '',
			checkPersonName: '',
			dataLevel: ''
		}
	])

	function resetData() {
		formData.value = [
			{
				id: '',
				perfNum: '',
				personPerfNum: '',
				personName: '',
				prjDuty: '',
				idCardTypeNum: '1',
				personIdCard: '',
				checkDepartName: '',
				checkPersonName: '',
				dataLevel: ''
			}
		]
	}

	async function addParamList() {
		formData.value.push({
			id: '',
			perfNum: '',
			personPerfNum: '',
			personName: '',
			prjDuty: '',
			idCardTypeNum: '1',
			personIdCard: '',
			checkDepartName: '',
			checkPersonName: '',
			dataLevel: ''
		})
	}

	function delParamList(index) {
		if (formData.value.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.splice(index, 1)
	}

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
	const companyList = ref([])
	async function getTableList() {
		const ret = await personApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records.map((item) => {
			item.deptNameText = deptDictionary[item.checkDepartName]?.name

			item.personNameText = userDictionary[item.checkPersonName]?.name
			return item
		})
		queryParms.total = ret.data.total
	}

	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await personApi.delete([{ id: id }])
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
			timeRange: []
		}
		query()
	}

	watch(
		() => actionType.value,
		(newVal, oldVal) => {}
	)

	function toAdd() {
		resetData()
		drawer.value = true
		actionType.value = 'add'
	}

	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type

		formData.value = [row]
	}

	async function getDetail(id) {}

	// 保存
	async function save() {
		// 系统服务
		if (drawer.value) {
			let data
			if (actionType.value == 'add') {
				data = formData.value
			} else {
				data = formData.value[0]
			}

			const ret = actionType.value == 'edit' ? await personApi.edit(data) : await personApi.addBatch(data)
			if (ret.code == 200) {
				Swall('success', '操作成功')
				resetInfo()
			} else {
				Swall('error', ret.msg)
			}
		}
	}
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
			drawer.value = false
			resetData()
			getTableList()
		})
	}

	function setItems(item) {}

	async function getCompanyList() {
		const ret = await companyApi.page({ size: 20, current: 1 })
		if (ret.code == 200) {
			companyList.value = ret.data.records
		}
	}

	onMounted(async () => {
		await query()
		await getCompanyList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}

	.delIcon:hover {
		color: red;
	}
</style>
