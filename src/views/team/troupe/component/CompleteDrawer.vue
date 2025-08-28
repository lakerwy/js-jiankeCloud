<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea
			title="班子绩效-KPI完成值导入"
			type="work"
			:disabled="actionType == 'see'"
			@save="save"
			v-model="actionType"
		>
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="被考核人" required>
						<el-input placeholder="" v-model="formData.assessorName" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="绩效评估类别" required>
						<el-input placeholder="" v-model="formData.perfAssType" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="考核类型" required>
						<el-input placeholder="" v-model="formData.assType" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="考核周期" required>
						<el-date-picker v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" disabled />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="月份" required>
						<el-select v-model="formData.month" filterable placeholder="请选择月份" clearable @change="setList">
							<el-option v-for="item in monthEnum" :key="item" :label="item + '月'" :value="item" />
						</el-select>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>
				KPI指标（权重60%）
				<div class="float-right" flex="">
					<el-text
						size="default"
						type="primary"
						class="mr-1 cursor-pointer"
						@click="tool.exportTabelExcel(ColumnA, kpiCompList)"
						>下载模版</el-text
					>
					<upload-excel multipleHeader :on-success="handleSuccess" />
				</div>
			</h4>
			<JkNewTable class="tableArea mb-4" size="small" v-model="formData.kpiCompList" :columns="ColumnA"></JkNewTable>
		</JkFormArea>
	</el-drawer>
</template>

<script setup lang="jsx">
	import { cloneDeep } from 'lodash-es'
	import { kpiCompList } from '@/views/team/troupe/useTroupe'
	import troupeApi from '@/api/team/troupeApi'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { monthEnum } from '@/utils/constants'

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function open(row) {
		formData.value = { ...row }
		formData.value.kpiCompList = cloneDeep(kpiCompList)
		actionType.value = 'edit'
		drawer.value = true
	}
	async function setList(val) {
		console.log(val, 'val')
		let res = await troupeApi.getComp({
			month: val,
			assYear: formData.value.assYear,
			id: formData.value.goalId
		})
		if (res.code == 200 && res.data?.length) {
			formData.value.kpiCompList = res.data
		}
	}
	const emit = defineEmits(['success'])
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
		const ret = await troupeApi.importComp(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			emit('success')
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	const ColumnA = ref([
		{
			label: '考核指标',
			prop: 'assName'
		},
		{
			label: '考核内容及目标',
			prop: 'assRule',
			width: '200'
		},
		{
			label: '计分规则',
			prop: 'standard',
			width: '250'
		},
		{
			label: '权重(%)',
			prop: 'weight'
		},
		{
			label: '目标值(万元)',
			prop: 'goalValue'
		},
		{
			label: '成果附件',
			prop: 'attach',
			width: '180',
			render: (h, scope) => {
				return <XnNewUpload v-model={scope.row.attach}></XnNewUpload>
			}
		},
		{
			label: '实际完成值(累计)',
			prop: 'actualCompAcc',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.actualCompAcc} controls={false} />
			}
		},
		{
			label: '数据提供部门',
			prop: 'fromDept',
			width: '100'
		}
	])
	const tempObj = {
		考核指标: 'assName',
		考核内容及目标: 'assRule',
		计分规则: 'standard',
		'权重(%)': 'weight',
		'目标值(万元)': 'goalValue',
		'实际完成值(累计)': 'actualCompAcc',
		数据提供部门: 'fromDept'
	}
	async function handleSuccess({ results }) {
		let data = tool.parsedExcelData(results, 1)
		let tableData = tool.transferExcelData(tempObj, data)
		formData.value.kpiCompList = tableData
	}
	defineExpose({
		open
	})
</script>

<style scoped lang="scss">
	@import '@/style/printArea.scss';
</style>
