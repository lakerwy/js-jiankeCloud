<template>
	<JkFormArea type="flow" title="工商信息新增/变更/注销" :sn="formData.sn" :disabled="isDisabled">
		<h4>本次申请类型 ActionType</h4>
		<JkForm>
			<tr>
				<JkFormItem label="事项类别" required>
					<el-radio-group v-model="formData.applyType" size="small">
						<el-radio label="新增"> </el-radio>
						<el-radio label="变更"> </el-radio>
						<el-radio label="注销"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="公司类别" required>
					<el-radio-group v-model="formData.companyType" size="small" @change="getCompany">
						<el-radio label="总公司"> </el-radio>
						<el-radio label="子公司"> </el-radio>
						<el-radio label="分公司"> </el-radio>
						<el-radio label="合资公司"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="经办部门" required>
					<el-select placeholder="" clearable filterable v-model="formData.applyDeptName">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="经办人" required>
					<el-select v-model="formData.applyName" clearable filterable>
						<el-option
							v-for="item in allUserList"
							:key="item.id"
							:label="`${item.name} - ${item.firstOrgName}`"
							:value="item.name"
						>
						</el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr v-if="formData.applyType === '变更'">
				<JkFormItem label="变更的公司" required>
					<el-select
						placeholder=""
						value-key="id"
						clearable
						filterable
						v-model="formData.icManageCompanyName"
						@change="setItems"
					>
						<el-option
							v-for="item in companyOptions"
							:key="item.id"
							:label="item.companyName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr v-if="formData.applyType === '注销'">
				<JkFormItem label="注销的公司" required>
					<el-select
						placeholder=""
						value-key="id"
						clearable
						filterable
						v-model="formData.icManageCompanyName"
						@change="setItems"
					>
						<el-option
							v-for="item in companyOptions"
							:key="item.id"
							:label="item.companyName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
			</tr>
		</JkForm>
		<template v-if="formData.applyType !== '注销'">
			<h4>基本信息</h4>
			<JkForm>
				<tr>
					<JkFormItem label="公司名称" required colspan="5">
						<el-input v-model="formData.companyName" placeholder="请填写"></el-input>
					</JkFormItem>
					<JkFormItem label="统一社会信用代码" required>
						<el-input v-model="formData.corpCode" placeholder="仅填写18位数字"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="类别">
						<el-select
							:disabled="formData.applyType == '新增'"
							style="width: 100%"
							placeholder="请选择"
							clearable
							v-model="formData.type"
						>
							<el-option
								v-for="(item, index) in typeOptions"
								:key="index"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="注册资本（万元）" required>
						<el-input v-model="formData.registeredCapital" placeholder="请填写"></el-input>
					</JkFormItem>
					<JkFormItem label="实缴资本（万元）" required>
						<el-input v-model="formData.paidinCapital" placeholder="请填写"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="法定代表人" required>
						<el-input v-model="formData.legalRepresentative" placeholder="请填写"></el-input>
					</JkFormItem>
					<JkFormItem label="法人身份信息" required>
						<el-input v-model="formData.legalRepresentativeId" placeholder="请填写"></el-input>
					</JkFormItem>
					<JkFormItem label="成立日期" required>
						<el-date-picker
							type="date"
							v-model="formData.establishTime"
							placeholder="选择日期"
							size="large"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="经营期限类型" required>
						<el-select placeholder="请选择" v-model="formData.businessTermType">
							<el-option label="长期" value="长期"></el-option>
							<el-option label="有期限时间" value="有期限时间"></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="经营期限开始日期" required>
						<el-date-picker
							type="date"
							v-model="formData.businessTermStart"
							placeholder="选择日期"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
					<JkFormItem label="经营期限结束日期" :required="formData.businessTermType == '有期限时间'">
						<el-date-picker
							type="date"
							v-model="formData.businessTermEnd"
							placeholder="选择日期"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="住所" required>
						<el-input v-model="formData.address" placeholder="请填写"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<jk-form-item label="经营范围" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							v-model="formData.businessScope"
							placeholder="请填写"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							v-model="formData.memo"
							placeholder="请填写"
						></el-input>
					</jk-form-item>
				</tr>
			</JkForm>
			<h4>股东信息</h4>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.shareholderInfoJson"
				:columns="ColumnA"
				isAddColumn
			></JkNewTable>
			<h4>主要人员</h4>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.mainPersonnelJson"
				:columns="ColumnB"
				isAddColumn
			></JkNewTable>
		</template>
		<template v-if="formData.applyType === '变更'">
			<h4>附件与备注</h4>
			<JkForm>
				<tr>
					<JkFormItem label="附件上传">
						<XnNewUpload v-model="formData.applyAttach"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="备注">
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							v-model="formData.applyMemo"
							placeholder="请填写"
						></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</template>
		<template v-if="formData.applyType === '注销'">
			<h4>注销说明</h4>
			<JkForm>
				<tr>
					<JkFormItem label="注销时间" required>
						<el-date-picker
							type="date"
							v-model="formData.applyDate"
							placeholder="选择日期"
							size="large"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="注销说明" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							v-model="formData.applyMemo"
							placeholder="请填写"
						></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="附件">
						<XnNewUpload v-model="formData.attachments"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
		</template>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import icManageApi from '@/api/xingz/icManageApi'
	import businessManageApi from '@/api/xingz/businessManageApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { indexCompanyChange, indexCompanyChange2, indexCompanyChange3 } from './index'
	import processApi from '@/api/flw/processApi'
	import { typeOptions } from '@/views/xingz/icManage/index.js'
	import { processCopy } from '@/utils/index'

	const userInfo = tool.data.get('USER_INFO')
	const allUserList = tool.data.get('allUserList')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const formData = ref({})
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
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '事项类别', prop: 'applyType' },
		{ label: '公司类别', prop: 'companyType' },
		{ label: '经办部门', prop: 'applyDeptName' },
		{ label: '经办人', prop: 'applyName' }
	]
	let basicRules = [
		{ label: '公司名称', prop: 'companyName' },
		{ label: '统一社会信用代码', prop: 'corpCode' },
		{ label: '注册资本', prop: 'registeredCapital' },
		{ label: '实缴资本', prop: 'paidinCapital' },
		{ label: '法定代表人', prop: 'legalRepresentative' },
		{ label: '法人身份信息', prop: 'legalRepresentativeId' },
		{ label: '成立日期', prop: 'establishTime' },
		{ label: '经营期限类型', prop: 'businessTermType' },
		{ label: '经营期限开始日期', prop: 'businessTermStart' },
		{ label: '住所', prop: 'address' },
		{ label: '经营范围', prop: 'businessScope' }
	]
	const insRules = [
		{ label: '股东名称', prop: 'name' },
		{ label: '统一社会信用代码', prop: 'corpCode' },
		{ label: '持股比例', prop: 'percent' },
		{ label: '认缴出资额', prop: 'subMoney' },
		{ label: '认缴出资日期', prop: 'subDate' },
		{ label: '实缴出资额', prop: 'paidMoney' },
		{ label: '实缴出资日期', prop: 'paidDate' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			if (formData.value.applyType !== '注销') {
				if (formData.value.applyType === '变更') {
					tool.checkRequired(['icManageCompanyName'], formData.value)
				}
				tool.checkRequired(basicRules, formData.value)
				if (formData.value.businessTermType === '有期限时间') {
					tool.checkRequired([{ label: '经营期限结束日期', prop: 'businessTermEnd' }], formData.value)
				}
				// for (const item of formData.value.shareholderInfoJson) {
				// 	tool.checkRequired(insRules, item)
				// }
				// for (const item of formData.value.mainPersonnelJson) {
				// 	tool.checkRequired(['name', 'position'], item)
				// }
			} else {
				tool.checkRequired(['icManageCompanyName', 'applyDate', 'applyMemo'], formData.value)
			}
			if (formData.value.applyType === '变更') {
				formData.value.indexDetailOption = indexCompanyChange2
			} else if (formData.value.applyType === '注销') {
				formData.value.indexDetailOption = indexCompanyChange3
			} else {
				formData.value.indexDetailOption = indexCompanyChange
			}
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			if (formTemp.shareholderInfoJson)
				formTemp.shareholderInfoJson = JSON.stringify(formData.value.shareholderInfoJson)
			if (formTemp.mainPersonnelJson) formTemp.mainPersonnelJson = JSON.stringify(formData.value.mainPersonnelJson)
			if (formTemp.icUpdateRecordJson) formTemp.icUpdateRecordJson = JSON.stringify(formData.value.icUpdateRecordJson)
			const ret = isDisabled.value ? await businessManageApi.edit(formTemp) : await businessManageApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const positionOptions = [
		{ label: '董事' },
		{ label: '执行董事' },
		{ label: '监事' },
		{ label: '经理' },
		{ label: '财务负责人' },
		{ label: '联络员' },
		{ label: '其他人员' }
	]
	const ColumnA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '股东名称',
			prop: 'name',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.name} placeholder="" />
			}
		},
		{
			label: '统一社会信用代码',
			prop: 'corpCode',
			width: 150,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.corpCode} placeholder="" />
			}
		},
		{
			label: '持股比例(%)',
			prop: 'percent',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.percent}></ElInputNumber>
			}
		},
		{
			label: '认缴出资额(万元)',
			prop: 'subMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInputNumber controls={false} v-model={scope.row.subMoney} />
		},
		{
			label: '认缴出资日期',
			prop: 'subDate',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-date-picker
						type="date"
						v-model={scope.row.subDate}
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"></el-date-picker>
				)
			}
		},
		{
			label: '实缴出资额(万元)',
			prop: 'paidMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.paidMoney} />
			}
		},
		{
			label: '实缴出资日期',
			prop: 'paidDate',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-date-picker
						type="date"
						v-model={scope.row.paidDate}
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"></el-date-picker>
				)
			}
		}
	])
	const ColumnB = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '姓名',
			prop: 'name',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.name} placeholder="" />
			}
		},
		{
			label: '职务',
			prop: 'position',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select
						style="width: 100%"
						placeholder="请选择或输入"
						clearable
						filterable
						allow-create
						v-model={scope.row.position}>
						{positionOptions.map((item, index) => {
							return <el-option value={item.label} key={index}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.memo} placeholder="" />
			}
		}
	])
	// 获取变更或注销的公司
	const companyOptions = ref([])
	async function getCompany() {
		if (!isDisabled.value) formData.value.type = formData.value.companyType
		const ret = await icManageApi.page({
			type: formData.value.companyType || ''
		})
		if (ret.code == 200) {
			companyOptions.value = ret.data.records
		}
	}
	function setItems(item) {
		if (formData.value.applyType === '注销') {
			formData.value = {
				...formData.value,
				icManageCompanyName: item.companyName,
				icManageId: item.id
			}
		} else {
			let temp = {
				...item,
				icManageCompanyName: item.companyName,
				icManageId: item.id,
				shareholderInfoJson: item.shareholderInfoJson ? JSON.parse(item.shareholderInfoJson) : [],
				mainPersonnelJson: item.mainPersonnelJson ? JSON.parse(item.mainPersonnelJson) : []
			}
			delete temp.id
			formData.value = {
				...formData.value,
				...temp
			}
		}
	}

	onBeforeMount(() => {
		if (formData.value.companyType) getCompany()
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
	:deep(.ant-input-number) {
		width: 100%;
	}
</style>
