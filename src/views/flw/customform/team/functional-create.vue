<template>
	<JkFormArea type="flow" title="职能部门绩效考核-KPI目标调整" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<jk-form>
			<tr>
				<jk-form-item label="子公司名称" required>
					<el-select
						disabled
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
				<jk-form-item label="责任人">
					<el-select
						disabled
						v-model="formData.owner"
						clearable
						filterable
						value-key="id"
						@change="
							(val) => {
								formData.owner = val.name
								formData.ownerId = val.id
							}
						"
					>
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="考核维度" required>
					<el-select v-model="formData.assType" disabled>
						<el-option
							v-for="(item, index) in assTypeOption"
							:key="index"
							:label="item.label"
							:value="item.value"
						></el-option>
					</el-select>
				</jk-form-item>
				<jk-form-item label="考核周期" required>
					<el-date-picker disabled v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" />
				</jk-form-item>
			</tr>
		</jk-form>
		<h4>
			KPI指标（权重50%）
			<div class="float-right" flex="">
				<el-text
					size="default"
					type="primary"
					class="mr-1 cursor-pointer"
					@click="tool.exportTabelExcel(ColumnA, kpiList)"
					>下载模版</el-text
				>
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
	import { kpiList, useFunctional } from '@/views/team/organization/useFunctional.jsx'
	import { cloneDeep, partition } from 'lodash-es'
	import { assTypeOption } from '@/utils/constants'
	import {Swall} from "@/utils/common";

	const allUserList = tool.data.get('allUserList')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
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
	const { ColumnA, handleSuccess } = useFunctional({ formData })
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
