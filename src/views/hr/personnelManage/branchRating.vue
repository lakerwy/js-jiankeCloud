<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker type="year" placeholder="请选择日期" v-model="form.year" value-format="YYYY"></el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.quarter" placeholder="季度" clearable>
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
						:value="item.value"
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
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('BRANCH_REDIT')">新增</el-button>
				<el-button type="primary" @click="pubDrawer = true" v-if="hasPerm('BRANCH_REDIT')">设置公示内容</el-button>
				<BranchImport :mapInfo="subBranchObj" @toSucess="query" ref="importRef" v-if="hasPerm('BRANCH_REDIT')"
					>开始导入</BranchImport
				>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			v-model="tableList"
			:columns="Columuns"
			:queryApi="branchRatingApi.list"
			:queryParms="form"
			hasToExcel
			:span-method="objectSpanMethod"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="600" @closed="resetInfo">
			<JkFormArea
				width="500"
				:title="`${actionType == 'add' ? '新增' : '编辑'}分公司评级`"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<jk-form>
					<tr>
						<jk-form-item label="区域" required>
							<el-select v-model="formData.area" placeholder="请选择" clearable>
								<el-option
									v-for="(item, index) in subAreaList"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="分公司名称/经营范围" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="区域经理" required>
							<el-select v-model="formData.areaManager" placeholder="" clearable>
								<el-option v-for="(item, index) in subManager" :key="index" :label="item" :value="item"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="年份" required>
							<el-date-picker
								type="year"
								placeholder="请选择日期"
								v-model="formData.year"
								value-format="YYYY"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="季度" required>
							<el-select v-model="formData.quarter" placeholder="" clearable>
								<el-option value="上半年"></el-option>
								<el-option value="下半年"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="总分" required>
							<el-input-number
								:precision="2"
								:min="0"
								:controls="false"
								v-model="formData.totalScore"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="级别" required>
							<el-select v-model="formData.level" placeholder="" clearable>
								<el-option
									v-for="(item, index) in subRankList"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<el-drawer v-model="pubDrawer" :with-header="false" :destroy-on-close="true" :size="400" @closed="resetPub">
			<div style="margin-left: 20px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" class="el-icon-circle-check" @click="savePub"> 确定</el-button>
					<el-button type="warning" @click="pubDrawer = false"> 取消</el-button>
				</div>
				<h2 class="text-[20px] font-[700]">设置公示内容</h2>
				<el-divider class="mt-2" />
				<el-form :model="formPub">
					<el-form-item label="年份" required>
						<el-date-picker
							style="width: 100%"
							type="year"
							placeholder="请选择日期"
							v-model="formPub.year"
							value-format="YYYY"
						></el-date-picker>
					</el-form-item>
					<el-form-item label="季度" required>
						<el-select v-model="formPub.quarter" placeholder="季度" clearable style="width: 100%">
							<el-option value="上半年"></el-option>
							<el-option value="下半年"></el-option>
						</el-select>
					</el-form-item>
				</el-form>
			</div>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import BranchImport from '../components/branchImport.vue'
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
			label: '总分',
			prop: 'totalScore'
		},
		{
			label: '级别',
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
					hasPerm('BRANCH_REDIT') && (
						<div>
							<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
								编辑
							</ElButton>
							<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
								删除
							</ElButton>
						</div>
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
	const pubDrawer = ref(false)
	const formPub = ref({})
	async function savePub() {
		tool.checkRequired(['year', 'quarter'], formPub.value)
		const ret = await branchRatingApi.setStatus({
			...formPub.value
		})
		if (ret.code == 200) {
			Swall('success', '设置公示内容成功')
			pubDrawer.value = false
		}
	}
	function resetPub() {
		formPub.value = {}
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
