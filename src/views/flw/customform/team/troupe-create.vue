<template>
	<JkFormArea type="flow" title="班子绩效考核-KPI目标调整" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<jk-form>
			<tr>
				<jk-form-item label="被考核人" required>
					<el-select
						v-model="formData.assessorName"
						clearable
						filterable
						value-key="id"
						@change="
							(val) => {
								formData.assessorName = val.name
								formData.assessorId = val.id
							}
						"
					>
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</jk-form-item>
				<jk-form-item label="绩效评估类别" required>
					<el-select v-model="formData.perfAssType" disabled>
						<el-option value="职能类"></el-option>
						<el-option value="业务类"></el-option>
					</el-select>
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
		</jk-form>
		<h4>KPI指标（权重60%）</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.kpiList"
			:columns="ColumnA"
			:isAddColumn="formData.perfAssType !== '业务类'"
		></JkNewTable>
		<h4>相关材料</h4>
		<jk-form>
			<tr>
				<jk-form-item label="附件">
					<XnNewUpload v-model="formData.attach"></XnNewUpload>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="备注">
					<el-input type="textarea" rows="2" v-model="formData.memo"></el-input>
				</jk-form-item>
			</tr>
		</jk-form>
	</JkFormArea>
</template>

<script setup>
	import teamComApi from '@/api/team/teamComApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { kpiList, useTroupe } from '@/views/team/troupe/useTroupe'
	import { cloneDeep, partition } from 'lodash-es'
	import { Swall } from '@/utils/common'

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
	const formData = ref({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.assType) formData.value.assType = '年度考核'
			if (!formData.value.kpiList?.length) formData.value.kpiList = cloneDeep(kpiList)
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	let rules = []
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			if (!isDisabled.value) {
				let formTemp = setGoalData(formData.value)
				const ret = await teamComApi.check(formTemp)
				if (ret.code != 200) {
					Swall('error', ret.msg)
					return
				}
			}
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	const selectedFields = ['assYear', 'kpiList', 'attach', 'memo']
	function setGoalData(data) {
		const [selectedEntries, remainingEntries] = partition(Object.entries(data), ([key, value]) =>
			selectedFields.includes(key)
		).map(Object.fromEntries)
		return {
			...remainingEntries,
			dataJson: JSON.stringify(selectedEntries)
		}
	}
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			let formTemp = setGoalData(formDataFmt.value)
			const ret = isDisabled.value ? await teamComApi.edit(formTemp) : await teamComApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				await processApi.processEnd([{ id: value }])
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const { ColumnA, handleSuccess } = useTroupe({ formData })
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
</style>
