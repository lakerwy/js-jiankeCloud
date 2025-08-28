<template>
	<h2>暂不开发</h2>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-select v-model="form.area" placeholder="全部区域" clearable>
					<el-option
						v-for="(item, index) in subAreaList"
						:key="index"
						:label="item.label"
						:value="item.value"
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
			:queryApi="branchRatingApi.list"
			:queryParms="form"
			:span-method="objectSpanMethod"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				width="500"
				title="分公司经营信息"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="分公司名称/经营范围" required>
							<el-select v-model="formData.area" placeholder="请选择" clearable>
								<el-option
									v-for="(item, index) in subAreaList"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="区域经理">
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="承包合同期限">
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>已完成的承包年数</h4>
				<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnA"></JkNewTable>
				<h4>当年应缴承包保底额</h4>
				<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnB"></JkNewTable>
				<h4>所在区域当期应考核标准</h4>
				<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnC"></JkNewTable>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import branchRatingApi from '@/api/hr/branchRatingApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { subAreaList, subRankList, subBranchObj } from '@/utils/constants'
	// -----------------------检索部分--------------------------
	const subManager = ['严驰', '刘瑞东', '宋光', '刘进军', '吴佳', '李黎']
	// const subManager = tool.dictList('REGIONALLEADER')
	const form = reactive({
		searchKey: '',
		year: moment().format('YYYY')
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '区域',
			prop: 'area',
			width: 100
		},
		{
			label: '序号',
			type: 'index',
			width: 55,
			align: 'center',
			notExport: true
		},
		{
			label: '分公司名称/经营范围',
			prop: 'name'
		},
		{
			label: '区域经理',
			prop: 'areaManager'
		},
		{
			label: '承包合同期限',
			prop: 'totalScore'
		},
		{
			label: '当年应缴承包保底额（万元）',
			prop: 'level'
		},
		{
			label: '已完成的承包年数',
			prop: 'level'
		},
		{
			label: '所在区域当期应考核标准（万元）',
			prop: 'level'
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
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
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
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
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
	const rules = ['area', 'name', 'areaManager', 'year', 'quarter', 'totalScore', 'level']
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await branchRatingApi.edit(formDataFmt) : await branchRatingApi.add(formDataFmt)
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
	const tableData = [{}]
	const ColumnA = ref([
		{
			label: '开始承包年月',
			prop: 'contractName',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="text" />
		},
		{
			label: '计算方式说明',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '备注',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		}
	])
	const ColumnB = ref([
		{
			label: '计算方式',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="text" />
		},
		{
			label: '计算方式说明',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '计算值',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '备注',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '当年应缴承包保底额（万元）',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		}
	])
	const ColumnC = ref([
		{
			label: '合同额计算方式',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="text" />
		},
		{
			label: '计算方式说明',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '合同额计算值（万元）',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '备注',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '所在区域当期应考核标准（计算结果：万元）',
			prop: 'contractName',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		}
	])
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
