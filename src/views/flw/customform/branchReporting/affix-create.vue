<template>
	<div>
		<JkFormArea type="flow" title="分公司人事用印" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="用印单位" required colspan="2">
						<el-autocomplete
							style="width: 100%"
							value-key="id"
							placeholder=""
							:fetch-suggestions="fetchSuggestions"
							clearable
							v-model="formData.companyOrDepartment"
							@select="setDepartmentItems"
						>
							<template #default="{ item }">
								<div>{{ item.name }}</div>
							</template>
						</el-autocomplete>
					</jk-form-item>
					<jk-form-item label="用印事项" required colspan="2">
						<el-select v-model="formData.reason" placeholder="">
							<el-option value="劳动合同"></el-option>
							<el-option value="返聘协议"></el-option>
							<el-option value="实习协议"></el-option>
							<el-option value="离职证明"></el-option>
							<el-option value="其他"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="用印日期" required colspan="2">
						<el-input type="text" clearable v-model="formData.printDate"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="用印份数" required colspan="2">
						<el-input type="text" clearable v-model="formData.printNum"></el-input>
					</jk-form-item>
					<jk-form-item label="印章类别" required colspan="2">
						<el-select v-model="formData.printType" placeholder="" multiple>
							<el-option value="公章"></el-option>
							<el-option value="合同章"></el-option>
							<el-option value="法人章"></el-option>
							<el-option value="其他(请备注)"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="印章主体" required colspan="2">
						<el-select v-model="formData.printMain" placeholder="">
							<el-option value="建科国际"></el-option>
							<el-option value="归属分公司"></el-option>
							<el-option value="个人"></el-option>
							<el-option value="其他请备注"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="用印要求" required colspan="7">
						<el-input type="text" clearable v-model="formData.printAsk"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="具体事项" required colspan="7">
						<el-input type="textarea" rows="3" placeholder="" clearable v-model="formData.printMemo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件" colspan="7">
						<XnNewUpload v-model="formData.attachments"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h3 class="text-red-500">
				*上传附件：上传用印的电子版文件,劳动合同、返聘协议、实习协议需邮寄已签字的纸质版文件至总部，盖章后再寄回<br />
			</h3>
			<h4>物流信息 Logistics information</h4>
			<JkForm>
				<tr>
					<jk-form-item label="代发快递" colspan="7">
						<div>
							<el-radio-group v-model="formData.logisticsType" size="small">
								<el-radio label="到付至分公司">到付至分公司</el-radio>
								<el-radio label="到付至其他地址">到付至其他地址</el-radio>
								<el-radio label="寄付至其他地址">寄付至其他地址</el-radio>
							</el-radio-group>
						</div>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收件人地址" colspan="7" required>
						<el-input type="text" placeholder="请填写收件人地址" clearable v-model="formData.senderInfo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收件人信息" colspan="7" required>
						<el-input
							type="text"
							placeholder="请填写收件人姓名、联系方式"
							clearable
							v-model="formData.recipientInfo"
						></el-input>
					</jk-form-item>
				</tr>
			</JkForm>
			<h4>结果反馈 Result information</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item label="快递单号" colspan="7">
							<el-input type="text" clearable v-model="formData.trackingNo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="电子版文件" colspan="7">
							<XnNewUpload v-model="formData.onlineAttachments"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import partnerApi from '@/api/info/partnerApi'
	import moment from 'moment'
	import { indexPersonnelPrint } from './index'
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
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList = parList.value.filter((item) => {
			return item.name.toLowerCase().indexOf(queryString.toLowerCase()) > -1
		})
		callback(filteredList)
	}
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.companyOrDepartment = item.name
			formData.value.partnerType = item.partnerType
			formData.value.partnerId = item.id
			formData.value.owner = item.contact
		})
	}
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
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
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
					formData.value.printType =
						formData.value.printType && formData.value.printType.length > 0 ? formData.value.printType.split(',') : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	const formDataFmt = ref({})
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = [
				'companyOrDepartment',
				'reason',
				'printDate',
				'printNum',
				'printType',
				'printMain',
				'printAsk',
				'senderInfo',
				'recipientInfo',
				'printMemo'
			]
			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.printType = formData.value?.printType?.length > 0 ? formData.value.printType.join(',') : null
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexPersonnelPrint
			await getPartnerList()
			formData.value.printDate = formData.value.printDate ?? moment().format('YYYY-MM-DD')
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
</style>
