<template>
	<div>
		<JkFormArea type="flow" title="建科云资源变更" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请人" required>
						<el-input placeholder="" v-model="formData.name"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请部门" required>
						<el-input placeholder="" v-model="formData.dept"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>资源详情 Resource Details</h4>
			<JkDynamicTable v-model="formData.resourceList">
				<el-table-column label="资源/流程名称" prop="name" width="220">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.name"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="变更说明" prop="usage" width="400">
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" placeholder="" v-model="scope.row.usage"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="备注" prop="memo">
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" placeholder="" v-model="scope.row.memo"></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<h3 class="text-red-500">自选审批人请覆盖该功能涉及到的相关人员及其主管</h3>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import { indexRequirementInitiation } from './index'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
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
			nextTick(() => {
				formData.value = tool.serializeOrDeserialize(
					{
						...newVal
					},
					false
				)
			})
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
				{
					label: '申请人',
					prop: 'name'
				},
				{
					label: '申请部门',
					prop: 'dept'
				},
				{
					label: '至少申请一个资源',
					prop: 'resourceList'
				}
			]
			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.indexDetailOption = indexRequirementInitiation
			resolve(tool.serializeOrDeserialize(formDataFmt.value))
		})
	}
	async function handelBusiness(value) {}
	// 开票信息

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	onBeforeMount(() => {
		nextTick(() => {})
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
