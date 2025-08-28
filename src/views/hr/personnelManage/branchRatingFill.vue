<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker type="year" v-model="yearObj.year" value-format="YYYY"></el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-select v-model="yearObj.quarter" placeholder="季度" clearable>
					<el-option value="上半年"></el-option>
					<el-option value="下半年"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.area" placeholder="全部区域" clearable>
					<el-option
						v-for="(item, index) in subAreaList"
						:key="index"
						:label="item.label"
						:value="item.label"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.level" placeholder="全部级别" clearable>
					<el-option
						v-for="(item, index) in subRankList"
						:key="index"
						:label="item.label"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.fillStatus" placeholder="全部填报状态" clearable>
					<el-option
						v-for="(item, index) in fillOption"
						:key="index"
						:label="item.label"
						:value="item.label"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			v-model="tableList"
			:columns="Columuns"
			:queryApi="branchRatingApi.getBranchFillList"
			:queryParms="form"
			hasToExcel
			:span-method="objectSpanMethod"
		></JkNewTable>
		<startProcess ref="startProcessRef" @startSuccess="query()" />
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import branchRatingApi from '@/api/personnelManage/branchRatingApi'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { subRankList } from '@/utils/constants'
	import processMyApi from '@/api/flw/processMyApi'
	import { ElMessageBox } from 'element-plus'

	const subAreaList = tool.dictList('REGION')
	const fillOption = ref([
		{ label: '已填报', value: '已填报' },
		{ label: '未填报', value: '已填报' },
		{ label: '审核中', value: '审核中' }
	])
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: '',
		fillSeason: ''
	})
	const yearObj = reactive({
		year: moment().format('YYYY'),
		quarter: '上半年'
	})
	watchEffect(() => {
		form.fillSeason = yearObj.year + '年' + yearObj.quarter
	})
	const tableRef = ref()
	const isPublic = computed(() => {
		return tableList.value.length == tableList.value.filter((v) => v.isShow).length
	})
	const Columuns = ref([
		{
			label: '区域',
			prop: 'area',
			width: 100
		},
		{
			label: '序号',
			width: 55,
			align: 'center',
			notExport: true,
			render: (h, scope) => {
				return scope.$index + 1
			}
		},
		{
			label: '分公司名称/经营范围',
			prop: 'branchName',
			render: (h, scope) => {
				return `${scope.row.branchName}${scope.row.branchScope ? ' / ' + scope.row.branchScope : ''}`
			},
			excelFmt: (val, row) => {
				return `${row.branchName}${row.branchScope ? ' / ' + row.branchScope : ''}`
			}
		},
		{
			label: '区域经理',
			prop: 'areaManager'
		},
		{
			label: '总分',
			prop: 'totalScore'
		},
		{
			label: '级别',
			prop: 'level'
		},
		{
			label: '填报状态',
			prop: 'fillStatus',
			render: (h, scope) => (
				<el-text
					type={
						scope.row.fillStatus === '已填报' ? 'success' : scope.row.fillStatus == '审核中' ? 'warning' : 'danger'
					}>
					{scope.row.fillStatus}
				</el-text>
			)
		},
		{
			label: '操作',
			prop: 'controls',
			width: 140,
			notExport: true,
			render: (h, scope) => {
				let temp = null
				if (scope.row.fillStatus == '未填报') {
					temp = (
						<ElButton size="small" type="primary" onClick={() => toTask(scope.row, '分公司评级填报')}>
							填报
						</ElButton>
					)
				} else {
					temp = (
						<>
							<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
								查看
							</ElButton>
							{scope.row.fillStatus == '已填报' && (
								<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
									作废
								</ElButton>
							)}
						</>
					)
				}
				return temp
			}
		},
		{
			label: '全部公示',
			prop: 'isShow',
			align: 'center',
			notExport: true,
			renderHeader: () => {
				if (tableList.value.length == tableList.value.filter((v) => v.fillStatus == '已填报').length) {
					return (
						<>
							<el-switch
								class="mr-3"
								model-value={isPublic.value}
								onChange={(val) =>
									setFillShow({
										isAll: 1,
										isShow: val ? 1 : 0
									})
								}
							/>{' '}
							全部公示
						</>
					)
				} else {
					return '全部公示'
				}
			},
			render: (h, scope) => {
				return (
					scope.row.fillStatus == '已填报' && (
						<>
							<el-switch
								class="mr-3"
								model-value={scope.row.isShow}
								active-value={1}
								inactive-value={0}
								onChange={(val) => setRowShow(scope.row, val)}
							/>
							公示
						</>
					)
				)
			}
		}
	])
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (key !== 'fillSeason') form[key] = ''
		})
		yearObj.year = moment().format('YYYY')
		yearObj.quarter = '上半年'
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(branchRatingApi.delete, query)
	const tableList = ref([])
	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['area']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, tableList.value)
		}
	}
	// -----------------------检索部分结束--------------------------
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	const myModelList = ref([])
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
		})
	}
	const startProcessRef = ref()
	function toTask(row, modelName) {
		const model = myModelList.value.filter((v) => v.name == modelName)
		if (model && model.length > 0) {
			console.log(row, 'row')
			startProcessRef.value.onOpen(model[0], 'NEW', row, row)
		} else {
			Swall('error', '获取模型详情失败')
		}
	}
	function errorAlert(msg) {
		return ElMessageBox.confirm(
			`请确认公示的分公司评级信息！<br /><span style="color: red">如果公示季度与当前建科云公示不一致，</span><br /><span style="color: red">您确认的公示季度将替换当前建科云公示内容！</span><br /><br />公示季度：${form.fillSeason}<br />公示单位：${msg}`,
			'确认公示',
			{
				confirmButtonText: '确定',
				type: 'warning',
				dangerouslyUseHTMLString: true,
				customStyle: {
					'--el-messagebox-width': '550px'
				}
			}
		)
			.then(async () => {
				return true
			})
			.catch(() => {
				return false
			})
	}
	async function setRowShow(row, val) {
		if (row.id) {
			if (val) {
				let temp = `${row.branchName}${row.branchScope ? ' / ' + row.branchScope : ''}`
				let res = await errorAlert(temp)
				if (!res) return
			}
			setFillShow({
				isAll: 0,
				isShow: val ? 1 : 0,
				id: row.id
			})
		}
	}
	async function setFillShow(params) {
		if (params.isAll) {
			let res = await errorAlert('全部')
			if (!res) return
		}
		let res = await branchRatingApi.show({
			...params,
			fillSeason: form.fillSeason
		})
		if (res.code == 200) {
			Swall('success', '操作成功')
			query()
		} else {
			Swall('error', res.msg)
		}
	}
	onMounted(() => {
		getModelList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
