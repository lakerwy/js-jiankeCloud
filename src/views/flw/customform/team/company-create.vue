<template>
	<JkFormArea type="flow" title="公司绩效考核-基本项目标调整" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<jk-form>
			<tr>
				<jk-form-item label="考核类型" required>
					<el-input placeholder="" v-model="formData.assType" disabled></el-input>
				</jk-form-item>
				<jk-form-item label="考核周期" required>
					<el-date-picker v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" disabled />
				</jk-form-item>
			</tr>
		</jk-form>
		<h4>
			KPI指标（权重100%）
			<div class="float-right" flex="">
				<el-text
					size="default"
					type="primary"
					class="mr-1 cursor-pointer"
					@click="tool.exportTabelExcel(ColumnA, kpiList)"
				>
					下载模版
				</el-text>
				<upload-excel multipleHeader :on-success="handleSuccess" />
			</div>
		</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="formData.kpiList" :columns="ColumnA"></JkNewTable>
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
	import { kpiList, useCompany } from '@/views/team/company/useCompany'
	import { cloneDeep, partition } from 'lodash-es'
	import {Swall} from "@/utils/common";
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
	const { ColumnA, handleSuccess } = useCompany({ formData })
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
