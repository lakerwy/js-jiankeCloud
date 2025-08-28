<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker v-model="form.year" type="year" value-format="YYYY" placeholder="年份" />
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.month" filterable placeholder="请选择月份">
					<el-option v-for="item in monthEnum" :key="item" :label="item + '月'" :value="item" />
				</el-select>
			</el-form-item>
			<el-form-item label="">
				<el-select
					value-key="id"
					placeholder=""
					clearable
					filterable
					v-model="form.orgName"
					@change="
						(v) => {
							form.orgId = v.id
							form.orgName = v.name
						}
					"
				>
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain @click="() => tableRef.toExcel()">导出Excel</el-button>
				<el-dropdown placement="bottom">
					<el-button class="ml-3" type="primary" plain>批量导入</el-button>
					<template #dropdown>
						<el-dropdown-menu>
							<el-dropdown-item @click="tool.DownloadTemplate(Columuns, '产值情况')">下载模版</el-dropdown-item>
							<el-dropdown-item>
								<upload-excel style="margin-top: -2px" :on-success="handleSuccess">导入数据</upload-excel>
							</el-dropdown-item>
						</el-dropdown-menu>
					</template>
				</el-dropdown>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="pecuniaryApi.page"
			:queryParms="form"
			hasPage
			pagePosition="right"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="子公司/部门财务情况"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="部门" required>
							<el-select
								value-key="id"
								placeholder=""
								clearable
								filterable
								v-model="formData.orgName"
								@change="
									(v) => {
										formData.orgId = v.id
										formData.orgName = v.name
									}
								"
							>
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="月份" required>
							<el-date-picker v-model="formData.yearMonth" type="month" value-format="YYYY-MM" placeholder="" />
						</jk-form-item>
						<jk-form-item label="累计回款额(万元)">
							<el-input-number :controls="false" v-model="formData.recAmountAcc"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="累计净利润(万元)" required>
							<el-input-number :controls="false" v-model="formData.profitAmountAcc"></el-input-number>
						</jk-form-item>
						<jk-form-item label="预算执行率(万元)" required>
							<el-input-number :controls="false" v-model="formData.budgetExecRate"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件">
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { seasonFmt, seasonOptions, monthEnum } from '@/utils/constants'
	import moment from 'moment'
	import pecuniaryApi from '@/api/team/orgOperation/pecuniaryApi'

	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const userDictionary = tool.data.get('userDictionary')
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '组织名称',
			prop: 'orgName'
		},
		{
			label: '月份',
			prop: 'yearMonth'
		},
		{
			label: '累计回款额（万元）',
			prop: 'recAmountAcc'
		},
		{
			label: '累计净利润（万元）',
			prop: 'profitAmountAcc'
		},
		{
			label: '预算执行率（成本）',
			prop: 'budgetExecRate'
		},
		{
			label: '备注',
			prop: 'memo'
		},
		{
			label: '更新时间',
			prop: 'updateTime',
			render: (h, scope) => scope.row.updateTime || scope.row.createTime
		},
		{
			label: '更新人',
			prop: 'updateUser',
			render: (h, scope) => {
				return userDictionary[scope.row.updateUser || scope.row.createUser]?.name
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							详情
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(pecuniaryApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await pecuniaryApi.edit(formDataFmt) : await pecuniaryApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	// -----------------------抽屉部分结束--------------------------
	// excel导入
	const mapObj = {
		组织名称: 'orgName',
		月份: 'yearMonth',
		'累计回款额（万元）': 'recAmountAcc',
		'累计净利润（万元）': 'profitAmountAcc',
		'预算执行率（成本）': 'budgetExecRate',
		备注: 'memo'
	}
	async function handleSuccess({ header, results }) {
		await tool.doImport(results, pecuniaryApi, mapObj)
		query()
	}
</script>

<style lang="scss" scoped></style>
