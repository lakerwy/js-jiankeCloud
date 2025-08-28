<template>
	<div>
		<JkFormArea type="flow" title="分公司承包合同用印" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="用印单位" required>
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
					<jk-form-item label="用印人" required>
						<el-input type="text" clearable v-model="formData.printPerson"></el-input>
					</jk-form-item>
					<jk-form-item label="用印日期" required>
						<el-input type="text" clearable v-model="formData.printDate"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="用印份数" required>
						<el-input type="text" clearable v-model="formData.printNum"></el-input>
					</jk-form-item>
					<jk-form-item label="印章类别" required>
						<el-select v-model="formData.printType" placeholder="" multiple>
							<el-option value="公章"></el-option>
							<el-option value="合同章"></el-option>
							<el-option value="法人章"></el-option>
							<el-option value="其他(请备注)"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="印章主体">
						<el-select v-model="formData.printMain" placeholder="">
							<el-option value="建科国际"></el-option>
							<el-option value="归属分公司"></el-option>
							<el-option value="个人"></el-option>
							<el-option value="其他请备注"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="所属区域" required>
						<el-select v-model="formData.region" placeholder="">
							<el-option
								v-for="item in subAreaList"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="用印事项" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 4, maxRows: 6 }"
							placeholder=""
							clearable
							v-model="formData.printMemo"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="内容摘要" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 4, maxRows: 6 }"
							clearable
							v-model="formData.contentAbstract"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="用印要求" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 4, maxRows: 6 }"
							clearable
							v-model="formData.printAsk"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input
							type="textarea"
							:autosize="{ minRows: 4, maxRows: 6 }"
							clearable
							v-model="formData.memo"
						></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="附件">
						<XnNewUpload v-model="formData.attachments"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>物流信息 Logistics information</h4>
			<JkForm>
				<tr>
					<jk-form-item label="代发快递">
						<div>
							<el-radio-group v-model="formData.logisticsType" size="small">
								<el-radio label="不代发">不代发</el-radio>
								<el-radio label="到付至其他地址">到付至其他地址</el-radio>
								<el-radio label="寄付至其他地址">寄付至其他地址</el-radio>
							</el-radio-group>
						</div>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收件人地址">
						<el-input type="text" placeholder="请填写收件人地址" clearable v-model="formData.senderInfo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收件人信息">
						<el-input
							type="text"
							placeholder="请填写收件人姓名、联系方式"
							clearable
							v-model="formData.recipientInfo"
						></el-input>
					</jk-form-item>
				</tr>
			</JkForm>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import partnerApi from '@/api/info/partnerApi'
	import moment from 'moment'
	import { indexContract, indexContractcheck } from './index'
	import { subAreaList } from '@/utils/constants'
	const formData = ref({})
	const personnelList = tool.dictTypeList('1671410400138702850')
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
			tool.checkRequired(indexContractcheck, formData.value)
			formDataFmt.value = { ...formData.value }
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
			formData.value.indexDetailOption = indexContract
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
