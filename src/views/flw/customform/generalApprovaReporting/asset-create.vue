<template>
	<div>
		<JkFormArea title="固资申请" :sn="formData.sn" :disabled="isDisabled" type="flow">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="使用人" required>
						<el-input placeholder="" v-model="formData.userName"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="使用部门" required>
						<el-select
							value-key="id"
							clearable
							filterable
							v-model="formData.orgName"
							@change="setItems"
							placeholder="请选择部门"
						>
							<el-option v-for="item in alldeptDictionary" :key="item.id" :label="item.name" :value="item"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>申购详情 Buy Details</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申购类别" required>
						<el-select v-model="formData.type" clearable>
							<el-option
								v-for="item in assetTypes"
								placeholder="请选择类别"
								:key="item"
								:label="item"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申购事项" required>
						<el-input placeholder="" :autosize="{ minRows: 4 }" type="textarea" v-model="formData.items"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件">
						<XnNewUpload v-model="formData.attach"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>结果反馈 Result information</h4>
			<el-form size="large" :disabled="isDisabledObj.approve">
				<jk-form size="large">
					<tr>
						<jk-form-item label="申购处理" required>
							<el-radio-group v-model="formData.handle" size="small">
								<el-radio :label="1">调拨</el-radio>
								<el-radio :label="2">购买</el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
				</jk-form>
				<JkDynamicTable v-model="formData.billList" show-summary :summary-method="handleSummary">
					<el-table-column label="名称" prop="name" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.name"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="规格型号" prop="model" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.model"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="单位" prop="unit" labelClassName="labelRequired">
						<template #default="scope">
							<el-input v-model="scope.row.unit"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="数量" prop="nums" labelClassName="labelRequired">
						<template #default="scope">
							<el-input-number :controls="false" :precision="0" v-model="scope.row.nums"></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="单价" prop="price" labelClassName="labelRequired">
						<template #default="scope">
							<el-input-number :controls="false" v-model="scope.row.price"></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="总价" prop="total">
						<template #default="scope">
							<el-input disabled :controls="false" v-model="scope.row.totalRef"></el-input>
						</template>
					</el-table-column>
				</JkDynamicTable>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import processApi from '@/api/flw/processApi'
	import capitalApplicationApi from '@/api/capitalApplication'
	import { processCopy } from '@/utils/index'
	
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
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
	const assetTypes = ['电脑设备', '家具家电', '工具物料', '测绘设备', '其它']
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
	const handleSummary = (v) => {
		const result = tool.getSummaries(v, ['total'])
		formData.value.totalAmount = result[result.length - 1]
		return result
	}
	const createComputed = (item) => {
		return computed({
			get: () => {
				const result = item?.nums * item?.price
				const totalResult = result ? result : 0
				item.total = totalResult
				if (item.unit) {
					return `${totalResult}`
				} else {
					return totalResult
				}
			}
		})
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				if (!newVal) return
				if (Object.keys(newVal).length <= 0) return
				formData.value = { ...newVal }
				console.log(formData.value, 'formData.value')
			})
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => formData.value?.billList?.length,
		(n, o) => {
			if (!n) return
			nextTick(() => {
				if (typeof o == 'undefined' && n > 0) {
					for (let i = 0; i < n; i++) {
						const item = formData.value.billList[i]
						item.totalRef = createComputed(item)
					}
					return
				}
				const length = formData.value?.billList.length
				const lastItem = formData.value?.billList[length - 1]
				lastItem.totalRef = createComputed(lastItem)
			})
		}
	)
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	function setItems(items) {
		formData.value.orgId = items.id
		formData.value.orgName = items.name
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = ['userName', 'orgName', 'type', 'items']
			// if (isDisabledObj.approve) {
			// 	checkArrary.push('handle', 'billList')
			// }
			tool.checkRequired(checkArrary, formData.value)
			resolve(formData.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			const ret = isDisabled.value
				? await capitalApplicationApi.edit(formData.value)
				: await capitalApplicationApi.add(formData.value)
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
	onBeforeMount(() => {
		nextTick(() => {
			if (!isDisabled.value && formData.value.billList?.length > 0) {
				formData.value.billList = []
			}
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
