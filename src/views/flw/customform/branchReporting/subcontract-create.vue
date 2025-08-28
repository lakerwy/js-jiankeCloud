<template>
	<div>
		<JkFormArea type="flow" title="分公司分包单位备案" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="用印部门" required>
						<el-select value-key="id" placeholder="请选择" filterable v-model="formData.sealDept" @change="setDept">
							<el-option v-for="(item, index) in parList" :key="index" :label="item.name" :value="item"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="区域经理" required>
						<el-input type="text" clearable v-model="formData.manager" disabled placeholder="自动带出"></el-input>
						<!-- <el-select
							value-key="id"
							placeholder="请选择"
							clearable
							filterable
							v-model="formData.managerId"
							style="width: 100%"
						>
							<el-option
								v-for="(item, index) in regionalManagerOptions"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select> -->
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="用印人" required>
						<el-input type="text" clearable v-model="formData.sealUser" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="用印事项" required>
						<el-input type="text" clearable v-model="formData.sealItem" disabled placeholder="自动带出"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="内容摘要">
						<el-input type="textarea" rows="2" placeholder="" clearable v-model="formData.content"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件" required>
						<XnNewUpload v-model="formData.attachments"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>分包单位备案</h4>
			<JkDynamicTable v-model="formData.subFilingItemList" :idFlag="false" isDeleteConfirm>
				<el-table-column label="分包单位名称" prop="unitName" width="300" labelClassName="labelRequired">
					<template #default="scope">
						<el-input
							v-model="scope.row.unitName"
							size="small"
							placeholder="请填写公司名称的全称，例如：深圳华玺工程设计有限公司"
						></el-input>
					</template>
				</el-table-column>

				<el-table-column label="备注" prop="memo">
					<template #default="scope">
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							placeholder="请填写"
							v-model="scope.row.memo"
							size="small"
						></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<h3 class="text-red-500">
				注意：<br />
				1.每次申请分包单位备案，单据列表将自动带出该分公司下所有已通过审核的分包单位，可对该分公司添加分包单位，也可修改、删除已有分包单位；<br />
				2.分公司的具体分包单位列表，以最新通过的分包单位备案内容为准；<br />
				3.分公司下已有在审核中的分包单位备案，必须审核完成后才能发起新的分包单位备案流程；<br />
			</h3>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import partnerApi from '@/api/info/partnerApi'
	import subfilingApi from '@/api/crm/subfilingApi'
	import { Swall } from '@/utils/common'
	import { processCopy } from '@/utils/index'

	const userInfo = tool.data.get('USER_INFO')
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

	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	const parList = ref([])

	// subFilingItemList
	async function getItemList() {
		const ret = await subfilingApi.listAll({ sealDeptId: formData.value.sealDeptId })
		if (ret.code == 200) {
			formData.value.subFilingItemList =
				ret.data?.map((item) => {
					item.id = item.subFilingItemId
					return item
				}) || []
		}
	}

	function setDept(item) {
		nextTick(() => {
			formData.value.sealDept = item.name
			formData.value.sealDeptId = item.id
			formData.value.orgId = item.orgId
			formData.value.sealItem = item.name + ' —— 分包备案单位'
			formData.value.managerId = item.regionalManager
			formData.value.manager = regionalManagerOptions.find((i) => i.value == item.regionalManager)?.label
			getItemList()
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
			let checkArrary = [
				{ prop: 'sealDept', label: '用印部门' },
				{ prop: 'managerId', label: '区域经理' },
				{ prop: 'attachments', label: '附件' }
			]
			if (!formData.value.subFilingItemList?.length) {
				Swall('error', '请添加分包单位')
				return
			}

			formData.value.subFilingItemList?.map((item) => {
				tool.checkRequired([{ prop: 'unitName', label: '分包单位名称' }], item)
			})
			tool.checkRequired(checkArrary, formData.value)

			// 分包单位名称校验
			if (!isDisabled.value) {
				const ret = await subfilingApi.check({
					sealDeptId: formData.value.sealDeptId,
					subFilingItemList: formData.value.subFilingItemList
				})
				console.log('ret', ret)
				if (ret.code != 200) {
					Swall('error', ret.msg)
					return
				}
			}

			formDataFmt.value = { ...formData.value }

			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value

			const ret = isDisabled.value ? await subfilingApi.edit(formData.value) : await subfilingApi.add(formData.value)

			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}

	onBeforeMount(() => {
		nextTick(async () => {
			// 新增
			if (!isDisabled.value) {
				formData.value.sealUser = userInfo.name
				formData.value.sealUserId = userInfo.id
			}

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
