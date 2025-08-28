<template>
	<div>
		<JkFormArea type="flow" title="合约规划" :sn="formData.sn" :disabled="isDisabled">
			<h4>项目概况 Overview Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称" colspan="5" required>
						<el-select
							remote
							filterable
							clearable
							:remote-method="remoteMethod"
							v-model="formData.prjName"
							value-key="id"
							@change="setItems"
						>
							<el-option
								v-for="item in selsetList"
								:key="item.value.id"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="立项申请信息" colspan="1">
						<div class="text-blue-400 cursor-pointer text-center" @click="toDetail(formData.prProcessInstanceId)">
							{{ formData.prjSn }}
						</div>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目对接人" required>
						<el-input v-model="formData.auditor"></el-input>
					</jk-form-item>
					<jk-form-item label="立项申请人">
						<el-input v-model="formData.prjContact"></el-input>
					</jk-form-item>
					<jk-form-item label="经营费经手人" required>
						<el-input placeholder="" v-model="formData.expenseHandler"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目承包范围">
						<el-input placeholder="" v-model="formData.bidScopeRange"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目管理模式" required>
						<el-select v-model="formData.prjManageType" clearable>
							<el-option v-for="(item, index) in prjManageTypeOption" :value="item" :key="index"></el-option>
						</el-select>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="战略类型" colspan="2" required>
						<el-select v-model="formData.isSpecial" placeholder="是否针对集团业绩/发展需要" clearable>
							<el-option value="是"></el-option>
							<el-option value="否"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="针对项目" colspan="4">
						<el-input placeholder="" v-model="formData.specialProject"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>项目生产分工</h4>

			<el-table
				:data="formData.bidList1"
				border
				class="mb-4"
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				size="small"
				:span-method="objectSpanMethod"
			>
				<el-table-column label="单位类型" prop="name"></el-table-column>
				<el-table-column label="承包类型" prop="type"></el-table-column>
				<el-table-column label="单位名称" prop="sex"></el-table-column>
				<el-table-column label="工作内容" prop="age"></el-table-column>
				<el-table-column label="备注" prop="memo"></el-table-column>
				<el-table-column align="center" width="140" fixed="right">
					<template #header="scope">
						<el-button type="primary" @click="handleAdd" size="small">添加</el-button>
					</template>
					<template #default="scope">
						<el-button type="warning" size="small" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
						<el-button type="danger" size="small" @click="handleDelete(scope.$index, scope.row)">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
			<el-dialog
				title="添加/编辑生产单位"
				width="600px"
				v-model="visible"
				@closed="() => ((lonelyObj = {}), (handelType = ''))"
			>
				<a-form :labelCol="{ style: { width: '80px' } }">
					<a-form-item label="单位类型">
						<a-select v-model:value="lonelyObj.name" @change="handleTypeChange" :disabled="handelType == 'edit'">
							<a-select-option
								:value="i"
								:key="index"
								v-for="(i, index) in ['项目牵头方', '项目成员方', '内部牵头生产部门', '内部协同生产部门', '合作单位']"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="承包类型">
						<a-select v-model:value="lonelyObj.type">
							<a-select-option
								:value="i"
								:key="index"
								v-for="(i, index) in ['勘察', '设计', '测量', '采购', '施工', '其他']"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="单位名称">
						<a-input v-model:value="lonelyObj.sex"></a-input>
					</a-form-item>
					<a-form-item label="工作内容">
						<a-textarea v-model:value="lonelyObj.age" :autoSize="{ minRows: 3 }" :maxlength="300"></a-textarea>
					</a-form-item>
					<a-form-item label="备注">
						<a-textarea v-model:value="lonelyObj.memo" :autoSize="{ minRows: 3 }" :maxlength="300"></a-textarea>
					</a-form-item>
				</a-form>
				<template #footer>
					<div class="dialog-footer">
						<el-button size="default" @click="visible = false">取 消</el-button>
						<el-button size="default" type="primary" @click="saveLonelyObj()">确 定</el-button>
					</div>
				</template>
			</el-dialog>
			<h4>成本规划</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合同收入(￥)" required>
						<el-input placeholder="" v-model="formData.contractIncome"></el-input>
					</jk-form-item>
					<jk-form-item label="总成本(￥)" required>
						<el-input placeholder="" v-model="formData.totalIncome"></el-input>
					</jk-form-item>
					<jk-form-item label="总效益(￥)" required>
						<el-input placeholder="" v-model="formData.totalBenefits"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="自营收入(￥)" required>
						<el-input placeholder="" v-model="formData.selfIncome"></el-input>
					</jk-form-item>
					<jk-form-item label="自营成本(￥)" required>
						<el-input placeholder="" v-model="formData.selfCost"></el-input>
					</jk-form-item>
					<jk-form-item label="自营效益(￥)" required>
						<el-input placeholder="" v-model="formData.selfBenefits"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="责任上缴比例（%）" required colspan="2">
						<el-input placeholder="" v-model="formData.responsibilityRatio"></el-input>
					</jk-form-item>
					<jk-form-item label="责任上缴金额(￥)" required colspan="4">
						<el-input placeholder="" v-model="formData.responsibilityAmount"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件" required>
						<XnNewUpload v-model="formData.costAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>进度及招采计划</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称">
						<el-input placeholder="" v-model="formData.planName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="工期" required>
						<el-date-picker
							style="width: 100%"
							v-model="formData.planTime"
							type="daterange"
							range-separator="至"
							value-format="YYYY-MM-DD"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</jk-form-item>
					<jk-form-item label="项目经理" required>
						<el-input style="width: 500px" placeholder="" v-model="formData.planLeader"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="计划附件" required>
						<XnNewUpload v-model="formData.planAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>现金流量计划</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目合同收款条款" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							show-word-limit
							maxlength="300"
							placeholder=""
							v-model="formData.cashTerm"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收款条件分析" required>
						<el-input
							placeholder=""
							type="textarea"
							:autosize="{ minRows: 3 }"
							show-word-limit
							maxlength="300"
							v-model="formData.cashAnalysis"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收款风险" required>
						<el-radio-group v-model="formData.cashRisk" size="small">
							<el-radio label="存在收款风险"> </el-radio>
							<el-radio label="不存在收款风险"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="预计首次回款时间" required>
						<el-date-picker
							style="width: 100%"
							placeholder="选择日期"
							v-model="formData.cashStartTime"
							type="date"
							value-format="YYYY-MM-DD"
						/>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="预计末次回款时间" required>
						<el-date-picker
							style="width: 100%"
							placeholder="选择日期"
							v-model="formData.cashEndTime"
							type="date"
							value-format="YYYY-MM-DD"
						/>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="垫资需求" required>
						<el-radio-group v-model="formData.cashNeed" size="small">
							<el-radio label="需要垫资"> </el-radio>
							<el-radio label="不需要垫资"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="垫资金额最高峰时间" required colWidth="100">
						<el-date-picker
							v-model="formData.cashHighTime"
							type="daterange"
							value-format="YYYY-MM-DD"
							range-separator="至"
							start-placeholder="开始时间"
							end-placeholder="结束时间"
						/>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计需要垫资金额(万)" required>
						<el-input placeholder="垫资金额含税" v-model="formData.totalCashNeed"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="现金流量附件" required>
						<XnNewUpload v-model="formData.cashAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import projectApi from '@/api/info/projectApi'
	import tool from '@/utils/tool'
	import { nextTick } from 'vue'
	import { processStatus } from '@/utils/constants'
	import { ElMessage } from 'element-plus'
	import { rules, prjManageTypeOption } from './contract'
	import moment from 'moment'
	import _ from 'lodash'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { Swall } from '@/utils/common'
	const formData = ref({})
	const lonelyObj = ref({})
	const processDetailRef = ref()
	const visible = ref(false)
	const userDictionary = ref(tool.data.get('userDictionary'))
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
				if (!formData.value.bidList1 || formData.value.bidList1?.length == 0) {
					formData.value.bidList1 = [
						{
							name: '项目牵头方',
							weight: '1'
						},
						{
							name: '项目成员方',
							weight: '2'
						},
						{ name: '内部牵头生产部门', weight: '3' },
						{
							name: '内部协同生产部门',
							weight: '4'
						},
						{
							name: '合作单位',
							weight: '5'
						}
					]
				}
			})
		},
		{ deep: true, immediate: true }
	)

	// 项目生产单位Table处理开始
	const handelType = ref('')
	function saveLonelyObj() {
		nextTick(() => {
			if (handelType.value === 'add') {
				formData.value.bidList1.push(lonelyObj.value)
			} else if (handelType.value === 'edit') {
				formData.value.bidList1[lonelyObj.value.index] = lonelyObj.value
			}
			formData.value.bidList1 = _.orderBy(formData.value.bidList1, ['weight'], ['asc'])
			lonelyObj.value = {}
			visible.value = false

			console.log('formData.value.bidList1', formData.value.bidList1)
		})
	}
	function handleTypeChange(value, option) {
		lonelyObj.value.weight = option.key
	}
	function handleAdd() {
		handelType.value = 'add'
		visible.value = true
	}
	function handleEdit(index, row) {
		nextTick(() => {
			handelType.value = 'edit'
			lonelyObj.value = { ...row }
			lonelyObj.value.index = index
			visible.value = true
		})
	}
	function handleDelete(index, row) {
		nextTick(() => {
			formData.value.bidList1.splice(index, 1)
		})
	}
	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['name']
		// 当前行的数据
		const cellValue = row[column.property]
		// 判断只合并定义字段的列数据
		if (cellValue && fields.includes(column.property)) {
			const prevRow = formData.value.bidList1[rowIndex - 1] //上一行数据
			let nextRow = formData.value.bidList1[rowIndex + 1] //下一行数据
			// 当上一行的数据等于当前行数据时，当前行单元格隐藏
			if (prevRow && prevRow[column.property] === cellValue) {
				return { rowspan: 0, colspan: 0 }
			} else {
				// 反之，则循环判断若下一行数据等于当前行数据，则当前行开始进行合并单元格
				let countRowspan = 1 //用于合并计数多少单元格
				while (nextRow && nextRow[column.property] === cellValue) {
					nextRow = formData.value.bidList1[++countRowspan + rowIndex]
				}
				if (countRowspan > 1) {
					return { rowspan: countRowspan, colspan: 1 }
				}
			}
		}
	}
	// 项目生产单位Table处理结束
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	const formDataFmt = ref({})

	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			formDataFmt.value = {
				...formData.value
			}
			resolve(tool.serializeOrDeserialize({ ...formDataFmt.value }))
		})
	}

	async function handelBusiness(value) {
		// return new Promise(async (resolve, reject) => {
		// 	formData.value.processInstanceId = value
		// 	let formTemp = { ...formData.value }
		// 	formTemp.prjContent = formTemp.prjContent.join(',')
		// 	const ret = isDisabled.value ? await contractApi.edit(formTemp) : await contractApi.add(formTemp)
		// 	if (ret.code == 200) {
		// 		resolve()
		// 	} else {
		// 		await processApi.processEnd([{ id: value }])
		// 	}
		// })
	}

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	function toDetail(id) {
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('该立项为旧数据未经过流程，无详细信息')
		}
	}

	// 获取立项项目列表
	const selsetList = ref()
	async function remoteMethod(query) {
		const ret = await projectApi.page({
			searchKey: query,
			size: 20,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.name,
						value: item
					}))
			})
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.prjName = item.name
			formData.value.planName = item.name
			formData.value.prjId = item.id
			formData.value.prjSn = item.sn
			formData.value.prjContact = item.applyUser
			formData.value.prProcessInstanceId = item.processInstanceId
		})
	}

	onBeforeMount(() => {
		nextTick(async () => {
			remoteMethod()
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
