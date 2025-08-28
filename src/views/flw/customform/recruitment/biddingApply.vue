<template>
	<div>
		<JkFormArea type="flow" title="招采申请发起" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="已审批招采计划" required>
						<el-input placeholder="" clearable v-model="formData.planName"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="采购主体" required>
						<el-select v-model="formData.purchaseSubject" placeholder="">
							<el-option value="公司招采中心"></el-option>
							<el-option value="项目部"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="采购方式" required>
						<el-select v-model="formData.purchaseWay" placeholder="">
							<el-option value="公开招标"></el-option>
							<el-option value="邀请招标"></el-option>
							<el-option value="询价采购"></el-option>
							<el-option value="竞价采购"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="定价方式" required>
						<el-select v-model="formData.pricingWay" placeholder="">
							<el-option value="锁定单价"></el-option>
							<el-option value="浮动单价"></el-option>
							<el-option value="其他"></el-option>
						</el-select>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="采购日期" required>
						<el-date-picker
							type="date"
							v-model="formData.purchaseTime"
							placeholder="选择日期"
							format="YYYY-MM-DD"
							class="time-picker"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="采购预算总额（万）" labelWidth="160" required>
						<a-input-number
							disabled
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							v-model:value="formData.purchaseMoney"
							style="width: 100%"
						/>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="推荐物资供方及联系方式" labelWidth="200">
						<el-input placeholder="" clearable v-model="formData.phone"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>招采计划详情</h4>
			<jk-form>
				<tr>
					<jk-form-item label="采购计划">
						<!-- v-model="formData.attachment" -->
						<!-- {{formData.attachmentJson}} -->
						<XnUploadNio engine="MINIO" v-model:attachmentJson="formData.attachmentJson"></XnUploadNio>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="招标文件" required>
						<!-- v-model="formData.biddingDocument" -->
						<!-- {{formData.attachmentJson}} -->
						<XnUploadNio engine="MINIO" v-model:attachmentJson="formData.biddingDocumentJson"></XnUploadNio>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="合同文本" required>
						<!-- v-model="formData.contractText" -->
						<!-- {{formData.contractTextJson}} -->
						<XnUploadNio engine="MINIO" v-model:attachmentJson="formData.contractTextJson"></XnUploadNio>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import processApi from '@/api/flw/processApi'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'

	const formData = ref({})
	const userInfo = ref(tool.data.get('USER_INFO'))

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
					console.log('aa', formData.value)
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
	const namedData = ref([])
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			console.log('formDataFmt.value', formDataFmt.value)
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			resolve()
			// if (ret && ret.code != 200) {
			// 	await processApi.processEnd([{ id: value }])
			// 	Swall('error', ret.msg)
			// 	reject()
			// } else {
			// 	resolve()
			// }
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	onBeforeMount(async () => {
		nextTick(async () => {})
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
