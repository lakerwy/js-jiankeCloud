<template>
	<JkFormArea type="flow" title="物资领用申请" :formData="formData" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem label="领用部门" required>
					<el-select
						value-key="id"
						clearable
						filterable
						v-model="formData.deptName"
						@change="setItems"
						placeholder="请选择部门"
					>
						<el-option v-for="item in alldeptDictionary" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="领用人" required>
					<el-select
						v-model="formData.optName"
						clearable
						filterable
						value-key="id"
						@change="
							(v) => {
								formData.optName = v.name
								formData.optId = v.id
							}
						"
					>
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</JkFormItem>
			</tr>
		</JkForm>

		<h4>物资清单</h4>
		<el-form :disabled="isDisabled && !isGoal">
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.goodsApplyList"
				:columns="Column"
				isAddColumn
				show-summary
				:summary-method="(v) => tool.getSummaries(v, ['goodTotal'])"
			></JkNewTable>
		</el-form>
		<h4>审批人</h4>
		<JkForm>
			<tr>
				<JkFormItem label="分管领导" required>
					<JkUserSelect v-model="formData.charge" userType="副总"></JkUserSelect>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>领用单下载 download</h4>
		<JkForm>
			<tr>
				<JkFormItem label="打印单据电子版">
					<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
						<!-- stateCode !== 'COMPLETED' -->
						<el-form :disabled="stateCode !== 'COMPLETED'">
							<el-button type="primary" size="default" @click="printNote()">下载</el-button>
						</el-form>
					</div>
				</JkFormItem>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import goodsApplayApi from '@/api/hr/goodsApplayApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { Swall } from '@/utils/common'
	import { indexGoodsApplay } from './appraisal.js'
	import downloadUtil from '@/utils/downloadUtil'
	import { processCopy } from '@/utils/index'

	// 流程状态
	const stateCode = inject('stateCode', null)
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const allUserList = tool.data.get('allUserList')
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const formData = ref({})
	/*--isGoal,isShowAttach验证是否该节点审批人--*/
	const isGoal = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled(val) {
		try {
			isGoal.value = isCurrentActivityName('行政')
		} catch (error) {
			console.log(error)
		}
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				formData.value = { ...newVal }
			})
			setIsDisabled()
		},
		{ deep: true, immediate: true }
	)
	const formDataFmt = ref({})
	/*-------------业务代码开始-------------*/
	const rules = [
		{ label: '领用部门', prop: 'deptName' },
		{ label: '领用人', prop: 'optName' },
		{ label: '分管领导', prop: 'charge' }
	]
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			let totalPrice = 0
			for (const item of formData.value.goodsApplyList) {
				tool.checkRequired(['goodName', 'goodNum'], item)
				if (isGoal.value) {
					tool.checkRequired(['goodPrice', 'goodTotal'], item)
				}
				if (item.goodTotal) totalPrice += tool.NumberFormat(item.goodTotal)
			}
			formDataFmt.value = {
				...formData.value,
				totalPrice: tool.NumberFormat(totalPrice)
			}
			if (formDataFmt.value.charge.length > 0) {
				formDataFmt.value.chargeId = formData.value.charge.map((v) => v.id).join(',')
				formDataFmt.value.charge = JSON.stringify(formData.value.charge)
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			let formTemp = {
				...formDataFmt.value
			}
			const ret = isDisabled.value ? await goodsApplayApi.edit(formTemp) : await goodsApplayApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------业务代码结束-------------*/
	const Column = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '物资名称',
			prop: 'goodName',
			labelClassName: 'labelRequired',
			width: 200,
			render: (h, scope) => {
				return (
					<el-autocomplete
						style="width: 100%"
						v-model={scope.row.goodName}
						fetch-suggestions={querySearch}
						class="inline-input w-50"
						placeholder="请输入"></el-autocomplete>
				)
			}
		},
		{
			label: '数量',
			prop: 'goodNum',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInputNumber min={0} precision={0} v-model={scope.row.goodNum} controls={false} />
		},
		{
			label: '单价（元）',
			prop: 'goodPrice',
			labelClassName: isGoal.value ? 'labelRequired' : '',
			render: (h, scope) => (
				<el-form disabled={!isGoal.value}>
					<ElInputNumber min={0} precision={2} v-model={scope.row.goodPrice} controls={false} />
				</el-form>
			)
		},
		{
			label: '总价（元）',
			prop: 'goodTotal',
			labelClassName: isGoal.value ? 'labelRequired' : '',
			render: (h, scope) => (
				<el-form disabled={!isGoal.value}>
					<ElInputNumber min={0} precision={2} v-model={scope.row.goodTotal} controls={false} />
				</el-form>
			)
		},
		{
			label: '备注',
			prop: 'goodMemo',
			render: (h, scope) => <ElInput v-model={scope.row.goodMemo} type="textarea" autosize={{ minRows: 2 }} />
		}
	])
	const querySearch = (queryString, cb) => {
		let list = [{ label: '购物卡', value: '购物卡' }]
		const results = queryString
			? list.filter((v) => v.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0)
			: list
		cb(results)
	}
	function setItems(items) {
		formData.value.deptId = items.id
		formData.value.deptName = items.name
		formData.value.deptLeader = allUserList.filter((item) => item.id == items.directorId)[0]?.name
		console.log(formData.value, 'formData.value')
	}
	const userInfo = tool.data.get('USER_INFO')
	const commentList = inject('tableList')
	function printNote() {
		let params = {
			...formData.value,
			optTime: formData.value.applyTime,
			commentList: commentList.value
		}
		goodsApplayApi.download(params).then((resp) => {
			downloadUtil.resultDownload(resp)
			Swall('success', '下载成功')
		})
	}
	onBeforeMount(() => {
		nextTick(async () => {
			if (!isDisabled.value) {
				formData.value.indexDetailOption = indexGoodsApplay
				formData.value.optName = userInfo.name
				formData.value.optId = userInfo.id
				if (formData.value.goodsApplyList.length) {
					formData.value.goodsApplyList = formData.value.goodsApplyList.map((item) => {
						delete item.goodPrice
						delete item.goodTotal
						return item
					})
				}
			}
		})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.table-ly {
		:deep().el-table {
			border-top: 0;
		}
	}
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
</style>
