<template>
	<JkFormArea type="flow" title="档案原件借阅" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="借用人" required>
					<el-input type="text" clearable v-model="formData.borrower"></el-input>
				</JkFormItem>
				<JkFormItem label="借用部门" required>
					<el-select
						placeholder=""
						clearable
						filterable
						value-key="id"
						v-model="formData.dept"
						@change="
							(val) => {
								formData.dept = val.name
								formData.deptParentId = val.parentId
							}
						"
					>
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="借阅资料类型" required>
					<el-select placeholder="" filterable v-model="formData.type" @change="setItems">
						<el-option v-for="(item, index) in typeOptions" :key="index" :label="item.value" :value="item.value">
						</el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<!-- formData.deptParentId == '1666256671493107714' -->
			<tr v-if="(!isDisabled && userInfo.category != 'DEPT') || formData.areaManager">
				<JkFormItem label="区域经理" required>
					<el-select
						clearable
						filterable
						v-model="formData.areaManager"
						style="width: 100%"
						value-key="value"
						@change="
							(val) => {
								formData.areaManager = val.label
								formData.areaManagerId = val.value
							}
						"
					>
						<el-option
							v-for="(item, index) in regionalManagerOptions"
							:key="index"
							:label="item.label"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="借阅形式" required>
					<el-select v-model="formData.shape" clearable :disabled="formData.type == '印章'">
						<el-option label="电子扫描件" value="电子扫描件"></el-option>
						<el-option label="纸质档" value="纸质档"></el-option>
						<!-- <el-option value="电子扫描件+纸质档"></el-option> -->
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<jk-form-item label="用途证明材料">
					<XnNewUpload v-model="formData.attach"></XnNewUpload>
				</jk-form-item>
			</tr>
			<tr>
				<JkFormItem label="备注">
					<el-input type="textarea" rows="3" v-model="formData.memo"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>资料详情</h4>
		<JkNewTable
			v-if="formData?.type == '印章'"
			class="tableArea mb-4"
			size="small"
			v-model="formData.detail"
			:columns="sealColumns"
			isAddColumn
			:addConfig="{ isSaveOne: true }"
		></JkNewTable>

		<JkNewTable
			v-if="formData?.type != '印章'"
			class="tableArea mb-4"
			size="small"
			v-model="formData.detail"
			:columns="Columns"
			isAddColumn
			:addConfig="{ isSaveOne: true }"
		></JkNewTable>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import zichanApi from '@/api/xingz/zichanApi'
	import processApi from '@/api/flw/processApi'
	import { indexDetailOption, indexDetailOption2 } from './index'
	import hetongApi from '@/api/crm/hetongApi'

	const userInfo = tool.data.get('USER_INFO')
	const regionalManagerOptions = tool.dictList('SUBMANAGER')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))

	const typeOptions = [
		{ value: '营业执照' },
		{ value: '资质证照' },
		{ value: '荣誉奖项' },
		{ value: '合同原件' },

		{ value: '营业执照、资质、奖项、房产' },
		{ value: '其他' }
	]
	const formData = ref({})

	const licenseOption = ref([])
	const aptitudeOption = ref([])
	const honorOption = ref([])
	const contractOption = ref([])
	const computedOptions = computed(() => {
		let option = []
		if (formData.value.type == '营业执照') option = licenseOption.value
		if (formData.value.type == '资质证照') option = aptitudeOption.value
		if (formData.value.type == '荣誉奖项') option = honorOption.value
		if (formData.value.type == '合同原件') option = contractOption.value
		return option
	})
	const Columns = ref([
		{
			label: '序号',
			type: 'index',
			width: 50,
			align: 'center'
		},
		{
			label: '借阅资料名称',
			prop: 'name',
			render: (h, scope) => {
				if (formData.value.type == '其他' || formData.value.type == '营业执照、资质、奖项、房产') {
					return <el-input v-model={scope.row.name} placeholder="" />
				} else if (formData.value.type == '合同原件') {
					let item = computedOptions.value.map((item, index) => {
						return <el-option value={item.value} key={index}></el-option>
					})
					return (
						<el-select
							placeholder="请选择或输入"
							filterable
							clearable
							allow-create
							v-model={scope.row.name}
							remote
							remote-method={(query) => fetchHeTong(query)}>
							{item}
						</el-select>
					)
				} else {
					let item = computedOptions.value.map((item, index) => {
						return <el-option value={item.value} key={index}></el-option>
					})
					return (
						<el-select placeholder="请选择或输入" filterable clearable v-model={scope.row.name} allow-create>
							{item}
						</el-select>
					)
				}
			}
		},
		{
			label: '借阅用途',
			labelClassName: 'labelRequired',
			prop: 'purpose',
			render: (h, scope) => {
				return <ElInput type="textarea" rows="2" v-model={scope.row.purpose} placeholder="" />
			}
		},
		{
			label: '计划借阅时间',
			labelClassName: 'labelRequired',
			prop: 'planTime',
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="date"
						v-model={scope.row.planTime}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: `预计归还时间`,
			labelClassName: '',
			prop: 'predictTime',
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="date"
						v-model={scope.row.predictTime}
						placeholder="请选择日期"
						className="time-picker"
						disabled-date={(time) => disabledDate(time, scope.$index)}
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		}
	])
	const sealColumns = ref([
		{
			label: '序号',
			type: 'index',
			width: 50,
			align: 'center'
		},
		{
			label: '印章类别',
			labelClassName: 'labelRequired',
			prop: 'name',
			render: (h, scope) => {
				return (
					<el-select clearable v-model={scope.row.name}>
						<el-option value="公章"></el-option>
						<el-option value="合同章"></el-option>
						<el-option value="其他(请备注)"></el-option>
					</el-select>
				)
			}
		},
		{
			label: '印章主体',
			labelClassName: 'labelRequired',
			prop: 'subject',
			render: (h, scope) => {
				return (
					<el-select clearable v-model={scope.row.subject}>
						<el-option value="建科国际"></el-option>
						<el-option value="归属分公司"></el-option>
						<el-option value="个人"></el-option>
						<el-option value="其他请备注"></el-option>
					</el-select>
				)
			}
		},
		{
			label: '借阅用途',
			labelClassName: 'labelRequired',
			prop: 'purpose',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.purpose} placeholder="" />
			}
		},
		{
			label: '计划借阅时间',
			labelClassName: 'labelRequired',
			prop: 'planTime',
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="date"
						v-model={scope.row.planTime}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '预计归还时间',
			labelClassName: '',
			prop: 'predictTime',
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="date"
						v-model={scope.row.predictTime}
						disabled-date={(time) => disabledDate(time, scope.$index)}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		}
	])
	const disabledDate = (time, index) => {
		if (formData.value.detail[index]?.planTime)
			return time.getTime() < new Date(formData.value.detail[index]?.planTime).getTime()
	}
	async function fetchHeTong(query) {
		const ret = await hetongApi.limitPage({
			searchKey: query || '',
			size: 10,
			current: 1
		})
		contractOption.value = ret.data.records.map((item) => ({ value: item.contractNo + ' | ' + item.projectName }))
	}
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
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value?.detail?.length) formData.value.detail = [{}]
			if (!isDisabled.value) formData.value.category = userInfo.category
		},
		{ deep: true, immediate: true }
	)

	watch(
		() => formData.value.shape,
		(newVal, oldVal) => {
			Columns.value.forEach((column) => {
				if (column.prop == 'predictTime') {
					column.labelClassName = newVal == '纸质档' ? 'labelRequired' : ''
				}
			})
		}
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '借用人', prop: 'borrower' },
		{ label: '借用部门', prop: 'dept' },
		{ label: '借阅资料类型', prop: 'type' },
		{ label: '借阅形式', prop: 'shape' }
		// { label: '用途证明材料', prop: 'attach' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			let rulesDetail = [
				{ label: '借阅用途', prop: 'purpose' },
				{ label: '计划节约时间', prop: 'planTime' }
			]

			// 资料详情
			if (formData.value.shape == '纸质档') {
				rulesDetail = rulesDetail.concat({ label: '预计归还时间', prop: 'predictTime' })
			}
			for (const item of formData.value.detail) {
				tool.checkRequired(rulesDetail, item)
			}
			// formData.value.deptParentId == '1666256671493107714'
			if (!isDisabled.value && userInfo.category != 'DEPT') {
				tool.checkRequired([{ label: '区域经理', prop: 'areaManagerId' }], formData.value)
			}
			formData.value.indexDetailOption = formData.value.type == '印章' ? indexDetailOption2 : indexDetailOption
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	/*-------------流程代码结束-------------*/
	function setItems(item) {
		formData.value.detail = [{}]
		if (formData.value.type == '印章') formData.value.shape = '电子扫描件'
	}
	function getLoanOption() {
		zichanApi.pageAssetManage({ assetType: '营业执照' }).then((res) => {
			licenseOption.value = res.data.records.map((item) => ({ value: item.assetTitle }))
		})
		zichanApi.pageAssetManage({ assetType: '资质' }).then((res) => {
			aptitudeOption.value = res.data.records.map((item) => ({ value: item.assetTitle }))
		})

		zichanApi.pageAssetManage({ assetType: '荣誉奖项' }).then((res) => {
			honorOption.value = res.data.records.map((item) => ({ value: item.assetTitle }))
		})
		// processApi.processMonitorPage({ name: '项目合同审批' }).then((res) => {
		// 	contractOption.value = res.records.map((item) => ({ value: item.sn + ' ' + item.abstractTitle }))
		// })
	}
	onBeforeMount(() => {
		getLoanOption()
		fetchHeTong()
	})

	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.ant-input-number) {
		width: 100%;
	}
</style>
