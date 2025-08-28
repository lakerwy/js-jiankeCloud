<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea title="项目现场管理费用" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="费用归属项目合同" required colspan="5">
						<el-select
							value-key="id"
							placeholder=""
							remote
							size="large"
							clearable
							filterable
							:filter-method="fetchHeTong"
							v-model="formData.contractName"
							style="width: 100%"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in htOptions"
								:key="index"
								:label="item.projectName"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="合同编号">
						<el-input placeholder="" v-model="formData.contractNo" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="费用归属月份" required>
						<el-date-picker
							style="width: 100%"
							v-model="formData.feeMonth"
							type="month"
							placeholder="选择月份"
							value-format="YYYY-MM"
						/>
					</jk-form-item>
					<jk-form-item label="本月费用合计(元)" required>
						<el-input-number :controls="false" v-model="formData.feeMonthTotal"></el-input-number>
					</jk-form-item>
					<jk-form-item label="预算金额">
						<el-input-number :controls="false" v-model="formData.feePreAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="超支比例(%)">
						<el-input placeholder="" v-model="formData.feeOutRate" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件">
						<XnNewUpload v-model="formData.feeAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" rows="3" v-model="formData.feeMemo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="记录人">
						<el-input placeholder="" v-model="formData.feeOptName" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="记录时间">
						<el-input placeholder="" v-model="formData.feeOptTime" disabled></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>项目管理费分类明细</h4>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.itemList"
				:columns="ColumnA"
				isAddColumn
			></JkNewTable>
		</JkFormArea>
	</el-drawer>
</template>

<script setup lang="jsx">
	// -----------------------抽屉部分--------------------------
	import tool from '@/utils/tool'
	import siteExpensesApi from '@/api/projectLedger/siteExpensesApi'
	import { Swall } from '@/utils/common'
	import { costType } from '@/utils/constants'
	import hetongApi from '@/api/crm/hetongApi'

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	watch(
		() => formData.value.feePreAmount,
		(val) => {
			if (formData.value.feeMonthTotal && formData.value.feePreAmount) {
				formData.value.feeOutRate = tool.NumberFormat(
					((formData.value.feeMonthTotal - formData.value.feePreAmount) / formData.value.feePreAmount) * 100
				)
			}
		}
	)
	const rules = [
		{ label: '费用归属项目合同', prop: 'contractName' },
		{ label: '费用归属月份', prop: 'feeMonth' },
		{ label: '本月费用合计', prop: 'feeMonthTotal' },
	]
	const emit = defineEmits(['success'])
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
			actionType.value == 'edit' ? await siteExpensesApi.edit(formDataFmt) : await siteExpensesApi.add(formDataFmt)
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
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '归属月份',
			prop: 'feeMonth',
			render: (h, scope) => formData.value.feeMonth
		},
		{
			label: '费用类型',
			prop: 'feeType',
			render: (h, scope) => {
				return (
					<el-select v-model={scope.row.feeType} clearable>
						{costType.map((item, index) => {
							return <el-option label={item.label} value={item.value} key={index}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '金额',
			prop: 'feeAmount',
			render: (h, scope) => {
				return <el-input-number controls={false} v-model={scope.row.feeAmount}></el-input-number>
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <el-input type="textarea" rows="2" v-model={scope.row.memo}></el-input>
			}
		}
	])
	function open(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	defineExpose({
		open
	})
	// -----------------------抽屉部分结束--------------------------
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || '',
			size: 10,
			current: 1,
			status: 1
		})
		if (ret.code == 200) {
			htOptions.value = ret.data.records
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.hetongId = item.id
			formData.value.contractNo = item.contractNo
			formData.value.contractName = item.projectName
		})
	}
	onMounted(() => {
		fetchHeTong()
	})
</script>

<style scoped lang="scss"></style>
