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
			<el-table-column label="项目编号" prop="prinum"></el-table-column>
			<el-table-column label="投资平台项目编号" prop="prjnumFg"></el-table-column>
			<el-table-column label="投资平台项目名称" prop="prjnameFg"></el-table-column>
			<el-table-column label="工程建设项目编号" prop="prjnumGg"></el-table-column>
			<el-table-column label="工程建设项目名称" prop="prjnameGg"></el-table-column>

			<el-table-column label="建筑工人项目编号" prop="prjnumSmz"></el-table-column>
			<el-table-column label="建筑工人项目名称" prop="prjnameSmz"></el-table-column>
			<el-table-column label="工程质量项目编号" prop="prinumZlaq"></el-table-column>
			<el-table-column label="工程质量项目名称" prop="prjnameZlaq"></el-table-column>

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
			<jk-form-area title="其他系统项目关联信息" v-model="actionType" @save="save" :disabled="actionType == 'see'">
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
						<jk-form-item label="项目编号" colspan="4">
							<el-select
								value-key="id"
								placeholder=""
								clearable
								ref="mySelect"
								remote
								filterable
								:remote-method="getCompanyList"
								v-model="elem.prinum"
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
					</tr>

					<tr>
						<jk-form-item label="投资平台项目编号" :labelWidth="'160'">
							<el-input placeholder="" clearable v-model="elem.prjnumFg"></el-input>
						</jk-form-item>
						<jk-form-item label="投资平台项目名称" :labelWidth="'160'">
							<el-input placeholder="" clearable v-model="elem.prjnameFg"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="工程建设项目编号">
							<el-input placeholder="" clearable v-model="elem.prjnumGg"></el-input>
						</jk-form-item>
						<jk-form-item label="工程建设项目名称">
							<el-input placeholder="" clearable v-model="elem.prjnameGg"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="建筑工人项目编号">
							<el-input placeholder="" clearable v-model="elem.prjnumSmz"></el-input>
						</jk-form-item>
						<jk-form-item label="建筑工人项目名称">
							<el-input placeholder="" clearable v-model="elem.prjnameSmz"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="工程质量项目编号">
							<el-input placeholder="" clearable v-model="elem.prinumZlaq"></el-input>
						</jk-form-item>
						<jk-form-item label="工程质量项目名称">
							<el-input placeholder="" clearable v-model="elem.prjnameZlaq"></el-input>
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
	import guanlianApi from '@/api/market/guanlianApi'
	import { Swall } from '@/utils/common'
	import ImpExp from './impExp.vue'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	const ImpExpRef = ref()
	const excelType = ref(3)
	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category

	const drawer = ref(false)

	const formData = ref([
		{
			id: '',
			prinum: '',
			prjnumFg: '',
			prjnameFg: '',
			prjnumGg: '',
			prjnameGg: '',
			prjnumSmz: '',
			prjnameSmz: '',
			prinumZlaq: '',
			prjnameZlaq: ''
		}
	])

	function resetData() {
		formData.value = [
			{
				id: '',
				prinum: '',
				prjnumFg: '',
				prjnameFg: '',
				prjnumGg: '',
				prjnameGg: '',
				prjnumSmz: '',
				prjnameSmz: '',
				prinumZlaq: '',
				prjnameZlaq: ''
			}
		]
	}

	async function addParamList() {
		formData.value.push({
			id: '',
			prinum: '',
			prjnumFg: '',
			prjnameFg: '',
			prjnumGg: '',
			prjnameGg: '',
			prjnumSmz: '',
			prjnameSmz: '',
			prinumZlaq: '',
			prjnameZlaq: ''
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
		const ret = await guanlianApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records.map((item) => {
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
			const ret = await guanlianApi.delete([{ id: id }])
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

			const ret = actionType.value == 'edit' ? await guanlianApi.edit(data) : await guanlianApi.addBatch(data)
			if (ret.code == 200) {
				Swall('success', '服务创建中...')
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
			companyList.value = ret.data.records.map((item) => {
				return item
			})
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
