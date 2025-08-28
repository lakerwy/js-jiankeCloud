<template>
	<div>
		<JkFormArea type="flow" title="分公司名片申请" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="姓名" required colspan="7">
						<el-input placeholder="" v-model="formData.name"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="分公司全称" required colspan="7">
						<el-select v-model="formData.dept" placeholder="" filterable value-key="id" @change="setDepartmentItems">
							<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="大区经理" colspan="7">
						<el-input disabled placeholder="选择分公司后自动带出" v-model="formData.regionalManagerName"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="职位全称" colspan="7">
						<el-input placeholder="" v-model="formData.duty"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="荣誉职称" colspan="7">
						<el-input placeholder="" v-model="formData.honor"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="邮箱" colspan="7">
						<el-input placeholder="" v-model="formData.email"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="公司地址" colspan="7">
						<el-input placeholder="" v-model="formData.address"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="电话" colspan="2">
						<el-input placeholder="" v-model="formData.phone"></el-input>
					</JkFormItem>
					<JkFormItem label="邮编" colspan="4">
						<el-input placeholder="" v-model="formData.code"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="二维码" colspan="7">
						<XnNewUpload  v-model="formData.qrCode" placeholder="黑色白底的个人微信二维码图片"></XnNewUpload >
					</JkFormItem>
				</tr>
				<tr>
					<jk-form-item label="备注" colspan="7">
						<el-input type="textarea" rows="4" clearable v-model="formData.memo"></el-input>
					</jk-form-item>
				</tr>
			</JkForm>
			<h4>结果反馈 Result information</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item label="名片附件" colspan="7">
							<XnNewUpload  v-model="formData.attachments" placeholder=""></XnNewUpload >
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import partnerApi from '@/api/info/partnerApi'
	import tool from '@/utils/tool'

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
			let checkArrary = ['name', 'dept', 'regionalManager']

			tool.checkRequired(checkArrary, formData.value)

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

	const parList = ref([])
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.dept = item.name
			formData.value.deptId = item.orgId
			formData.value.regionalManager = item.regionalManager
			formData.value.regionalManagerName = regionalManagerOptions.find((i) => i.value == item.regionalManager).label
		})
	}
	onBeforeMount(() => {
		nextTick(async () => {
			await getPartnerList()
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
