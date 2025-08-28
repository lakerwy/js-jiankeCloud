<template>
	<div>
		<JkFormArea type="flow" title="需求发起" :sn="formData.sn" :disabled="isDisabled">
			<h4>本次申请类型 ActionType</h4>

			<jk-form>
				<tr>
					<jk-form-item label="申请人单位" required>
						<el-radio-group v-model="formData.applyUnit" size="small">
							<el-radio label="集团内部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
							<!-- <el-radio label="外部"> </el-radio> -->
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请人部门" :required="formData.applyUnit != '外部'">
						<el-select
							placeholder=""
							clearable
							filterable
							v-model="formData.applyDept"
							value-key="id"
							@change="setItems"
						>
							<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请人姓名" required>
						<el-input placeholder="请填写实际操作人姓名" v-model="formData.actionUser"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>需求基本信息 Invoicing Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="需求标题" required>
						<el-input placeholder="" v-model="formData.applyName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="需求描述">
						<el-input type="textarea" :autosize="{ minRows: 4 }" placeholder="" v-model="formData.applyDesc"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="需求附件">
						<XnNewUpload
							v-model="formData.applyAttach"
							placeholder="请提供原需求线下表单、需求说明等关键附件"
						></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="期望时间">
						<el-autocomplete
							style="width: 100%"
							v-model="formData.applyDate"
							:fetch-suggestions="querySearch"
							clearable
							class="inline-input w-50"
							placeholder="请选择或自定义时间"
						/>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>需求拆解</h4>
			<!-- labelClassName="labelRequired" -->
			<el-form :disabled="isDisabledObj.approve" size="large">
				<JkDynamicTable v-model="formData.formItemList">
					<el-table-column label="功能点" prop="point" width="250">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.point"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="功能描述" prop="pointDesc">
						<template #default="scope">
							<el-input
								placeholder=""
								type="textarea"
								:autosize="{ minRows: 3 }"
								v-model="scope.row.pointDesc"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column label="原型图" prop="attach" width="250">
						<template #default="scope">
							<!-- <el-input type="textarea" :autosize="{ minRows: 3 }" placeholder="" v-model="scope.row.memo"></el-input> -->
							<XnNewUpload v-model="scope.row.attach" placeholder=""></XnNewUpload>
						</template>
					</el-table-column>
				</JkDynamicTable>

				<h4>难度/耗时预估</h4>

				<jk-form>
					<!-- <tr>
						<jk-form-item label="研发人数">
							<el-input-number :controls="false" placeholder="" v-model="formData.uiNum"></el-input-number>
						</jk-form-item>
					</tr> -->
					<!-- <tr>
						<jk-form-item label="需求难度">
							<el-select v-model="formData.developType" placeholder="" clearable>
								<el-option value="小型日常型需求"></el-option>
								<el-option value="中型逻辑型需求"></el-option>
								<el-option value="大型复杂型需求"></el-option>
							</el-select>
						</jk-form-item>
					</tr> -->
					<!-- <tr>
						<jk-form-item label="预计开始时间">
							<el-date-picker
								type="date"
								v-model="formData.estimatedStartTime"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr> -->
					<tr>
						<jk-form-item label="预计天数">
							<el-input-number :controls="false" placeholder="" v-model="formData.daysNum"></el-input-number>
						</jk-form-item>
					</tr>
					<!-- <tr>
						<jk-form-item label="预计工时">
							<el-input-number :controls="false" placeholder="" v-model="formData.hourNum"></el-input-number>
						</jk-form-item>
					</tr> -->
					<!-- <tr>
						<jk-form-item label="第三方服务">
							<el-radio-group v-model="formData.isNeedThird" size="small" @change="formData.thirdCost = 0">
								<el-radio label="需要"> </el-radio>
								<el-radio label="不需要"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr> -->
					<!-- <template v-if="formData.isNeedThird == '需要'">
						<tr>
							<jk-form-item label="服务内容">
								<el-input placeholder="" v-model="formData.thirdContent"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="服务成本(元)">
								<el-input-number :controls="false" v-model="formData.thirdCost"></el-input-number>
							</jk-form-item>
						</tr>
					</template> -->

					<!-- <tr>
						<jk-form-item label="预估成本(元)">
							<el-input-number
								:controls="false"
								placeholder="根据人数自动计算"
								disabled
								v-model="formData.estimagedCost"
							></el-input-number>
						</jk-form-item>
					</tr> -->
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" :autosize="{ minRows: 4 }" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import developApplyApi from '@/api/info/developApplyApi'
	import tool from '@/utils/tool'
	import processApi from '@/api/flw/processApi'
	import { priceDict, costList, positionOptions } from '@/views/developManage/constant'
	import { indexRequirementInitiation } from './index'
	import { processCopy } from '@/utils/index'

	const deptOptions = ref(tool.data.get('alldeptDictionary'))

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
				if (!isDisabled.value && formData.value.formItemList && formData.value.formItemList.length > 0) {
					formData.value.formItemList.forEach((item) => (item.id = ''))
				}
			})
		},
		{ deep: true, immediate: true }
	)

	watchEffect(() => {
		const formDataValue = formData.value
		const applyUnit = formDataValue.applyUnit
		const { uiNum, daysNum, thirdCost } = formDataValue
		nextTick(() => {
			// 检查是否所有值都已经设置
			if (applyUnit && daysNum && uiNum) {
				formDataValue.estimagedCost = priceDict[applyUnit] * (uiNum || 0) * daysNum + (thirdCost || 0)
			} else {
				formDataValue.estimagedCost = 0
			}
		})
	})

	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	const formDataFmt = ref({})
	const rules = computed(() => {
		return [
			{
				label: '申请人单位',
				prop: 'applyUnit'
			},

			{
				label: '申请人部门',
				prop: 'applyDept',
				required: formDataFmt.value.applyUnit != '外部'
			},
			{
				label: '申请人姓名',
				prop: 'actionUser'
			},
			{
				label: '需求标题',
				prop: 'applyName'
			}
		]
	})

	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value = { ...formData.value }
			tool.checkRequired(rules.value, formDataFmt.value)
			resolve(tool.serializeOrDeserialize(formDataFmt.value))
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			const ret = isDisabled.value
				? await developApplyApi.edit(formData.value)
				: await developApplyApi.add(formData.value)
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
	function setItems(item) {
		nextTick(() => {
			formData.value.applyDeptId = item.id
			formData.value.applyDept = item.name
		})
	}
	const querySearch = (queryString, cb) => {
		let list = [
			{ label: '一周', value: '一周' },
			{ label: '两周', value: '两周' },
			{ label: '一个月', value: '一个月' }
		]
		const results = queryString
			? list.filter((v) => v.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0)
			: list
		cb(results)
	}
	onBeforeMount(() => {
		nextTick(() => {
			formData.value.indexDetailOption = indexRequirementInitiation
			if (!isDisabled.value) {
				formData.value.applyUnit = '集团内部'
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
