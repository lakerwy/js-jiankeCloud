<template>
	<div>
		<JkFormArea type="flow" title="测绘设备借用" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="借用人" required>
						<el-input placeholder="" v-model="formData.name"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="借用部门" required>
						<el-input placeholder="" v-model="formData.dept"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="是否需要飞手">
						<el-radio-group v-model="formData.isNeed" size="small">
							<el-radio label="是"> </el-radio>
							<el-radio label="否"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>设备详情 Buy Details</h4>
			<JkDynamicTable v-model="formData.equipmentList">
				<el-table-column label="借用设备名称" prop="equipmentName" width="220">
					<template #default="scope">
						<el-select v-model="scope.row.equipmentName" placeholder="" clearable>
							<el-option
								v-for="item in equipmentOptions"
								:key="item.id"
								:label="item.name"
								:value="item.name"
							></el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="设备用途" prop="usage" width="250">
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" placeholder="" v-model="scope.row.usage"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="计划借用时间" prop="startTime" width="150">
					<template #default="scope">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="scope.row.startTime"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</template>
				</el-table-column>
				<el-table-column label="预计归还时间" prop="endTime" width="150">
					<template #default="scope">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="scope.row.endTime"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</template>
				</el-table-column>
				<el-table-column label="时长" prop="duration">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.duration"></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import processApi from '@/api/flw/processApi'
	import { processStatus } from '@/utils/constants'
	const equipmentOptions = tool.dictTypeList('EQUIPMENT')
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
				formData.value = { ...newVal }
				for (const listKey of ['equipmentList']) {
					formData.value[listKey] = formData.value[listKey] ? JSON.parse(formData.value[listKey]) : []
					if (!isDisabled.value) {
						formData.value[listKey] = formData.value[listKey].map((item) => ({ ...item, id: snowflake.generate() }))
					}
				}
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
			let checkArrary = ['name', 'dept', 'equipmentList']
			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.equipmentList =
				formData.value.equipmentList.length > 0 ? JSON.stringify(formData.value.equipmentList) : ''
			resolve(formDataFmt.value)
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
