<template>
	<JkFormArea type="flow" title="名片印制申请" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="申请人" required>
					<el-select v-model="formData.apply" clearable filterable value-key="id" @change="setDept">
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="名片类型" required>
					<el-select v-model="formData.cardType" clearable @change="setOption">
						<el-option value="子公司"></el-option>
						<el-option value="分公司"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="所属公司" required>
					<el-select placeholder="" filterable v-model="formData.company">
						<el-option v-for="(item, index) in companyOptions" :key="index" :label="item.value" :value="item.value">
						</el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr v-if="formData.cardType !== '分公司'">
				<JkFormItem label="所属院/部门">
					<el-input type="text" clearable v-model="formData.dept" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="申请时间">
					<el-input type="text" clearable v-model="formData.applayTime" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="入职时间">
					<el-input type="text" clearable v-model="formData.entryDate" disabled></el-input>
				</JkFormItem>
			</tr>
			<!--			<tr>-->
			<!--				<jk-form-item label="部门负责人" required>-->
			<!--					<JkUserSelect v-model="formData.ower"></JkUserSelect>-->
			<!--				</jk-form-item>-->
			<!--			</tr>-->
			<!--			<tr>-->
			<!--				<jk-form-item label="分管领导" required>-->
			<!--					<JkUserSelect v-model="formData.deputyAuditor" userType="副总"></JkUserSelect>-->
			<!--				</jk-form-item>-->
			<!--			</tr>-->
			<tr>
				<JkFormItem label="备注">
					<el-input type="textarea" rows="3" v-model="formData.memo"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>名片申请信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="职位名称" required>
					<el-input type="text" clearable v-model="formData.cateName"></el-input>
				</JkFormItem>
				<JkFormItem label="手机号码" required>
					<el-input type="text" clearable v-model="formData.phone"></el-input>
				</JkFormItem>
				<JkFormItem label="电子邮箱">
					<el-input type="text" clearable v-model="formData.email"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="荣誉职称">
					<el-input type="text" clearable v-model="formData.honor"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<jk-form-item label="个人微信二维码">
					<XnNewUpload v-model="formData.qrCode" placeholder="黑色白底的个人微信二维码图片"></XnNewUpload>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="公司地址">
					<el-input placeholder="" v-model="formData.address"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<JkFormItem label="申请理由" required>
					<el-input type="textarea" rows="3" v-model="formData.reason"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="是否需要电子名片" required>
					<div class="relative">
						<el-select v-model="formData.isNeedCard" clearable style="width: 200px !important">
							<el-option value="需要"></el-option>
							<el-option value="不需要"></el-option>
						</el-select>
						<div class="absolute right-1 top-1">
							<el-popover
								placement="left"
								title="电子名片案例如下（微信扫码查看）"
								:width="160"
								trigger="click"
								popper-style="text-align: center;"
							>
								<template #reference>
									<el-button size="default" type="primary">效果预览二维码</el-button>
								</template>
								<img class="w-[101px] h-[103px]" src="/img/u84.png" alt="" />
							</el-popover>
						</div>
					</div>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>结果反馈</h4>
		<el-form :disabled="!isGoal">
			<JkForm>
				<tr>
					<JkFormItem label="名片附件" required>
						<XnNewUpload v-model="formData.attach"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import { getUserDetail } from '@/api/webapp'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { cardOptions } from '@/utils/constants'
	import moment from 'moment'
	import partnerApi from '@/api/info/partnerApi'
	import { cardDetailOption, cardDetailOption2 } from './index'

	const allUserList = tool.data.get('allUserList')
	console.log(allUserList, 'allUserList')
	const isGoal = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled(val) {
		try {
			isGoal.value = isCurrentActivityName('企划部')
		} catch (error) {
			console.log(error)
		}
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
	const formData = ref({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.applayTime) formData.value.applayTime = moment(new Date()).format('YYYY-MM-DD')
			setIsDisabled()
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '申请人', prop: 'apply' },
		{ label: '名片类型', prop: 'cardType' },
		{ label: '所属公司', prop: 'company' },
		// { label: '部门负责人', prop: 'ower' },
		// { label: '分管领导', prop: 'deputyAuditor' },
		{ label: '职位名称', prop: 'cateName' },
		{ label: '手机号码', prop: 'phone' },
		{ label: '申请理由', prop: 'reason' },
		{ label: '是否需要电子名片', prop: 'isNeedCard' }
		// { label: '名片附件', prop: 'attach' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			if (isGoal.value) tool.checkRequired([{ label: '名片附件', prop: 'attach' }], formData.value)
			formData.value.indexDetailOption = formData.value.cardType == '子公司' ? cardDetailOption : cardDetailOption2
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	/*-------------流程代码结束-------------*/
	async function setDept(item) {
		formData.value.apply = item.name
		const ret = await getUserDetail({ id: item.id })
		if (ret.code == 200) {
			formData.value.entryDate = ret.data.entryDate
			formData.value.dept = ret.data.orgName
		}
	}
	const companyOptions = ref([])
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			let temp = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
			parList.value = temp.map((v) => ({ value: v.name }))
		}
	}
	function setOption() {
		formData.value.company = ''
		if (formData.value.cardType == '子公司') {
			companyOptions.value = cardOptions
		} else {
			companyOptions.value = parList.value
		}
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
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.ant-input-number) {
		width: 100%;
	}
</style>
