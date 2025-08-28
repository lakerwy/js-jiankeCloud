<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>信息登记</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">SN:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>基本信息 Basic Information</h4>
			<el-form
				ref="formRef"
				label-position="top"
				:inline-message="true"
				label-width="80px"
				size="large"
				:rules="rules"
				:model="formData"
				:disabled="isDisabled"
			>
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">客户名称</div>
								</td>
								<td colspan="7">
									<el-input type="text" clearable v-model="formData.customerName"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">重要程度</div>
								</td>
								<td colspan="7">
									<el-radio-group v-model="formData.impotence" size="small" disabled>
										<el-radio :label="1">一般信息</el-radio>
										<el-radio :label="2">重要信息</el-radio>
									</el-radio-group>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目名称</div>
								</td>
								<td colspan="5">
									<el-input type="text" clearable v-model="formData.entryName"></el-input>
								</td>
								<td class="table-cell required">
									<div class="static-content-item">项目类型</div>
								</td>
								<td>
									<el-select placeholder="" clearable filterable v-model="formData.projectMode">
										<el-option
											v-for="(item, index) in options"
											:key="index"
											:label="item.label"
											:value="item.label"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">建设地点</div>
								</td>
								<td colspan="7">
									<el-cascader
										clearable
										style="width: 100%"
										:options="pcTextArr"
										v-model="formData.location"
									></el-cascader>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目地址</div>
								</td>
								<td colspan="7">
									<el-input type="text" clearable v-model="formData.projectAddress"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">建设规模</div>
								</td>
								<td colspan="3">
									<el-input type="text" clearable v-model="formData.scale"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">投资额</div>
								</td>
								<td colspan="3">
									<el-input type="text" clearable v-model="formData.investment">
										<template #append> 万元 </template></el-input
									>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">是否联合体</div>
								</td>
								<td>
									<el-radio-group v-model="formData.isConsortium" size="small">
										<el-radio label="1">是</el-radio>
										<el-radio label="2">否</el-radio>
									</el-radio-group>
								</td>
								<td class="table-cell">
									<div class="static-content-item">是否协同</div>
								</td>
								<td>
									<el-radio-group v-model="formData.isCooperate" size="small">
										<el-radio label="1">是</el-radio>
										<el-radio label="2">否</el-radio>
									</el-radio-group>
								</td>
								<td class="table-cell">
									<div class="static-content-item">协同部门</div>
								</td>
								<td colspan="3">
									<el-input type="text" clearable v-model="formData.dept"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">是否分包</div>
								</td>
								<td>
									<el-radio-group v-model="formData.isSub" size="small">
										<el-radio label="1">是</el-radio>
										<el-radio label="2">否</el-radio>
									</el-radio-group>
								</td>
								<td class="table-cell">
									<div class="static-content-item">分包比例</div>
								</td>
								<td>
									<el-input type="text" clearable v-model="formData.subRate"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">分包单位</div>
								</td>
								<td colspan="3">
									<el-input type="text" clearable v-model="formData.unit"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">归属部门</div>
								</td>
								<td colspan="7">
									<el-input disabled type="text" clearable v-model="formData.belongDept"> </el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item pl-2">区域负责人</div>
								</td>
								<td colspan="3">
									<!-- <el-input type="text" clearable v-model="formData.businessStatus"></el-input> -->
									<el-select filterable v-model="formData.areaLeader" placeholder="" clearable>
										<el-option
											v-for="item in areaLeaderOptions"
											:key="item.id"
											:label="item.name"
											:value="item.id"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">经营状态</div>
								</td>
								<td colspan="3">
									<!-- <el-input type="text" clearable v-model="formData.businessStatus"></el-input> -->
									<el-select v-model="formData.businessStatus" placeholder="">
										<el-option
											v-for="item in businessStatusOptions"
											:key="item.value"
											:label="item.label"
											:value="item.label"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">信息成功率</div>
								</td>
								<td colspan="3">
									<el-select v-model="formData.successRate" placeholder="">
										<el-option
											v-for="item in successOptions"
											:key="item.value"
											:label="item.label"
											:value="item.label"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item required pl-2">预估合同额</div>
								</td>
								<td colspan="3">
									<!-- <el-input type="text" clearable v-model.number="formData.amount">
										<template #append> 万元 </template></el-input
									> -->
									<a-input-number
										v-model:value="formData.amount"
										:bordered="false"
										addon-after="万元"
										style="width: 100%"
										:controls="false"
										:precision="1"
									/>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div v-if="formData.isConsortium == 1">
					<h4>联合体1 Consortium</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">联合体单位</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.designUnit1"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">所属行业</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.industry1"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">客户联系人</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.contact1"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">职务</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.duties1"></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item">备注</div>
									</td>
									<td colspan="7">
										<el-input
											type="textarea"
											rows="2"
											clearable
											resize="none"
											v-model="formData.consortiumNote1"
										></el-input>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
					<h4>联合体2 Consortium</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">联合体单位</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.designUnit2"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">所属行业</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.industry2"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">客户联系人</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.contact2"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">职务</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.duties2"></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item">备注</div>
									</td>
									<td colspan="7">
										<el-input
											type="textarea"
											rows="2"
											clearable
											resize="none"
											v-model="formData.consortiumNote2"
										></el-input>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
					<h4>联合体3 Consortium</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">联合体单位</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.designUnit3"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">所属行业</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.industry3"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">客户联系人</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.contact3"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">职务</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="formData.duties3"></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item">备注</div>
									</td>
									<td colspan="7">
										<el-input
											type="textarea"
											rows="2"
											clearable
											resize="none"
											v-model="formData.consortiumNote3"
										></el-input>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				<h4>附件信息 Attachment information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<jk-form-item label="备注">
									<el-input type="textarea" rows="5" clearable resize="none" v-model="formData.brief"></el-input>
								</jk-form-item>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">附件</div>
								</td>
								<td colspan="7">
									<XnNewUpload v-model="formData.attachment"></XnNewUpload>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import { pcTextArr } from 'element-china-area-data'
	import tool from '@/utils/tool'
	import infoApi from '@/api/info/infoApi'

	// 用户字典
	const userInfo = ref()
	const businessStatusOptions = ref()
	userInfo.value = tool.data.get('USER_INFO')
	businessStatusOptions.value = tool.dictList('BusinessStatus')
	const areaLeaderOptions = ref(tool.data.get('allUserList'))
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: '',
		customerName: '',
		impotence: '',
		entryName: '',
		projectMode: '',
		location: [],
		scale: '',
		isConsortium: '1',
		isCooperate: '',
		dept: '',
		isSub: '',
		subRate: '',
		unit: '',
		belongDept: '',
		businessStatus: '',
		successRate: '',
		amount: '',
		designUnit1: '',
		designUnit2: '',
		designUnit3: '',
		industry1: '',
		industry2: '',
		industry3: '',
		contact1: '',
		contact2: '',
		contact3: '',
		duties1: '',
		duties2: '',
		duties3: '',
		consortiumNote1: '',
		consortiumNote2: '',
		consortiumNote3: ''
	})
	const rules = reactive({
		customerName: [{ required: true, message: '请输入', trigger: 'blur' }]
	})

	const options = ref([
		{
			label: '技术咨询',
			value: 1
		},
		{
			label: '工程勘察',
			value: 2
		},
		{
			label: '项目管理',
			value: 3
		},
		{
			label: '工程监理',
			value: 4
		},
		{
			label: '工程设计',
			value: 5
		},
		{
			label: '施工',
			value: 7
		},
		{
			label: '规划',
			value: 8
		},
		{
			label: '测绘',
			value: 9
		}
	])
	const successOptions = ref([
		{
			label: '有希望',
			value: 1
		},
		{
			label: '希望较大',
			value: 2
		},
		{
			label: '很有希望',
			value: 3
		}
	])
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: () => false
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

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const Upload = ref()
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = { ...newVal }
				formData.value.location =
					formData.value.location && formData.value.location.length > 0 ? formData.value?.location?.split(',') : null
			}
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => formData.value.amount,
		() => {
			if (!formData.value.projectMode) {
				return
			}
			if (['技术咨询', '工程勘察', '项目管理', '工程监理'].includes(formData.value.projectMode)) {
				if (formData.value.amount <= 300) {
					formData.value.impotence = 1
				} else {
					formData.value.impotence = 2
				}
			} else if (formData.value.projectMode == '工程设计') {
				if (formData.value.amount <= 600) {
					formData.value.impotence = 1
				} else {
					formData.value.impotence = 2
				}
			} else if (formData.value.projectMode == '全过程工程咨询') {
				if (formData.value.amount <= 1000) {
					formData.value.impotence = 1
				} else {
					formData.value.impotence = 2
				}
			}
		},
		{ deep: true, immediate: true }
	)

	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}
	const formDataFmt = ref()
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {

	}
	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的

			formDataFmt.value = { ...formData.value }
			formDataFmt.value.location = formData.value.location?.length > 0 ? formData.value.location?.join(',') : null
			resolve(formDataFmt.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(() => {
		nextTick(() => {
			formData.value.belongDept = formData.value.belongDept ?? userInfo.value.orgName
		})
	})
	onUnmounted(() => {})
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style>
	.ant-input-number-group-addon {
		border: none;
		color: #909399;
		background-color: rgba(0, 0, 0, 0);
	}
</style>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
</style>
