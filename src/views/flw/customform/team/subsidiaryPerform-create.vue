<template>
	<JkFormArea type="flow" title="子公司绩效评估（年度）" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<jk-form>
			<tr>
				<jk-form-item label="部门名称" required>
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
				<jk-form-item label="责任人">
					<el-select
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
				<jk-form-item label="考核类型" required>
					<el-input placeholder="" v-model="formData.assType" disabled></el-input>
				</jk-form-item>
				<jk-form-item label="考核周期" required>
					<el-date-picker v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" disabled />
				</jk-form-item>
			</tr>
		</jk-form>
		<h4>基本项目标（权重90%）</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.kpiCompList"
			:columns="ColumnA"
			show-summary
			:summary-method="(v) => tool.getSummaries(v, ['score'])"
		></JkNewTable>
		<h4>部门履职情况(10%)</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="formData.manageList" :columns="ColumnB"></JkNewTable>
		<h4>加减分项</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.bpiList"
			:columns="ColumnC"
			show-summary
			:summary-method="(v) => tool.getSummaries(v, ['addScore', 'minusScore'])"
		></JkNewTable>
		<h4>总结</h4>
		<jk-form>
			<tr>
				<jk-form-item label="总结">
					<el-input placeholder="" v-model="formData.summary" type="textarea" rows="3"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="附件">
					<XnNewUpload v-model="formData.attach"></XnNewUpload>
				</jk-form-item>
			</tr>
		</jk-form>
		<h4>上级评价</h4>
		<jk-form>
			<tr>
				<jk-form-item label="总分">
					<el-input placeholder="" v-model="formData.totalScore"></el-input>
				</jk-form-item>
				<jk-form-item label="评定等级" required>
					<el-input placeholder="" v-model="formData.assLevel"></el-input>
				</jk-form-item>
				<jk-form-item label="评定系数" required>
					<el-input placeholder="" v-model="formData.assFactor"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="评价">
					<el-input placeholder="" v-model="formData.superiorOpinion" type="textarea" rows="3"></el-input>
				</jk-form-item>
			</tr>
		</jk-form>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import troupeAssApi from '@/api/team/troupeAssApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { kpiCompList, manageList, bpiList, teamAssRecordVoList } from '@/views/team/troupe/useTroupe'
	import { cloneDeep, partition } from 'lodash-es'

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
			if (!formData.value.assType) formData.value.assType = '年度考核'
			if (!formData.value.kpiCompList?.length) formData.value.kpiCompList = cloneDeep(kpiCompList)
			if (!formData.value.manageList?.length) formData.value.manageList = cloneDeep(manageList)
			if (!formData.value.bpiList?.length) formData.value.bpiList = cloneDeep(bpiList)
			if (!formData.value.teamAssRecordVoList?.length) {
				formData.value.teamAssRecordVoList = cloneDeep(teamAssRecordVoList)
			}
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	let rules = []
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			formDataFmt.value = {
				...formData.value
			}
			if (formDataFmt.value.kpiCompList?.length) {
				let itemScoreTotal = 0
				formDataFmt.value.kpiCompList.forEach((item) => {
					if (item.score) itemScoreTotal += item.score
				})
				formDataFmt.value.itemScoreTotal = tool.NumberFormat(itemScoreTotal)
			}
			if (formDataFmt.value.bpiList?.length) {
				let addScoreTotal = 0,
					minusScoreTotal = 0
				formDataFmt.value.bpiList.forEach((item) => {
					if (item.addScore) addScoreTotal += item.addScore
					if (item.minusScore) minusScoreTotal += item.minusScore
				})
				formDataFmt.value.addScoreTotal = tool.NumberFormat(addScoreTotal)
				formDataFmt.value.minusScoreTotal = tool.NumberFormat(minusScoreTotal)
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
			const ret = isDisabled.value ? await troupeAssApi.edit(formTemp) : await troupeAssApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				await processApi.processEnd([{ id: value }])
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const ColumnA = ref([
		{
			label: '考核指标',
			prop: 'assName'
		},
		{
			label: '考核细则',
			prop: 'assRule',
			width: '300'
		},
		{
			label: '评分标准',
			prop: 'standard',
			width: '300'
		},
		{
			label: '权重(%)',
			prop: 'weight',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.weight} controls={false} />
			}
		},
		{
			label: '目标值(万元)',
			prop: 'goalValue',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.goalValue} controls={false} />
			}
		},
		{
			label: '数据提供部门',
			prop: 'score'
		},
		{
			label: '完成值',
			prop: 'actualCompAcc',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.actualCompAcc} controls={false} />
			}
		},
		{
			label: '得分',
			prop: 'score',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.score} controls={false} />
			}
		}
	])
	const ColumnB = ref([
		{
			label: '考核指标',
			prop: 'assName',
			width: '200'
		},
		{
			label: '考核细则',
			prop: 'assRule',
			width: '300'
		},
		{
			label: '评分标准',
			prop: 'standard',
			width: '300'
		},
		{
			label: '权重(%)',
			prop: 'weight',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.weight} controls={false} />
			}
		},
		{
			label: '目标值',
			prop: 'manageScore',
			render: (h, scope) => {
				return <ElInputNumber v-model={formData.value.manageScore} controls={false} />
			}
		},
		{
			label: '数据提供部门',
			prop: 'manageScore',
			render: (h, scope) => {
				return <ElInputNumber v-model={formData.value.manageScore} controls={false} />
			}
		},
		{
			label: '完成值',
			prop: 'manageScore',
			render: (h, scope) => {
				return <ElInputNumber v-model={formData.value.manageScore} controls={false} />
			}
		},
		{
			label: '得分',
			prop: 'manageScore',
			render: (h, scope) => {
				return <ElInputNumber v-model={formData.value.manageScore} controls={false} />
			}
		}
	])
	const ColumnC = ref([
		{
			label: '序号',
			type: 'index',
			width: 55
		},
		{
			label: '年度',
			prop: 'assYear'
		},
		{
			label: '考核类型',
			prop: 'dictType'
		},
		{
			label: '加分/减分类型',
			prop: 'dictName'
		},
		{
			label: '描述',
			prop: 'memo'
		},
		{
			label: '实际加分分值',
			prop: 'addScore',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.addScore} controls={false} />
			}
		},
		{
			label: '实际减分分值',
			prop: 'minusScore',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.minusScore} controls={false} />
			}
		}
	])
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
