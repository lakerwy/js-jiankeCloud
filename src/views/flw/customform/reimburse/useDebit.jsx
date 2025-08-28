import { QuestionFilled } from '@element-plus/icons-vue'
import tool from '@/utils/tool'
import { getDictList } from '@/api/webapp'
import _ from 'lodash'
import hetongApi from '@/api/crm/hetongApi'

export const useDebit = ({ formData }) => {
	// 费用明细 - 科目
	const subjectDict = ref({})
	const subjectList = tool.dictTypeList('FINCATE')
	async function getSubjectList() {
		const ret = await getDictList({ type: 'FINCATE' })
		subjectDict.value = _.keyBy(ret.data, 'id')
	}
	function setKemu(item, formKey) {
		formData.value[formKey]?.map((ele) => {
			if (ele.expItemId == item.expItemId) {
				let itemName = subjectDict.value[item.expItemId?.[1]]
				ele.expItem = itemName?.parentDictLabel
				ele.secondExpItem = itemName?.dictLabel
				ele.expItemText = ele.expItem + '/' + ele.secondExpItem
			}
			return ele
		})
		console.log(formData.value, 'formData.value')
	}

	//获取合同编号
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || undefined,
			size: 10,
			current: 1,
			status: 1
		})
		htOptions.value = ret.data.records
	}
	function setContractItems(item, index) {
		nextTick(() => {
			formData.value.costList[index].htName = item.projectName
			formData.value.costList[index].htSn = item.contractNo
		})
	}

	const ExpenseCascader = ({ scope, onSetKemu }) => {
		return (
			<div style="display: flex">
				<el-cascader
					collapse-tags={true}
					max-collapse-tags={2}
					style="width: 800px"
					filterable
					collapse-tags-tooltip
					v-model={scope.row.expItemId}
					onChange={() => onSetKemu(scope.row)}
					options={subjectList}
					props={{
						multiple: false,
						expandTrigger: 'hover',
						value: 'id',
						label: 'name'
					}}
					placeholder="请选择"
					clearable
					size="small">
					{{
						default: ({ node, data }) => {
							return (
								<>
									<span>{data.name}</span>
									{!node?.isLeaf && <span> ({data.children.length}) </span>}
								</>
							)
						}
					}}
				</el-cascader>
				{scope.row?.expItemId?.[1] && (
					<el-popover
						placement="top-start"
						width={200}
						trigger="hover"
						content={subjectDict.value[scope.row?.expItemId[1]]?.extJson}>
						{{
							reference: () => {
								return (
									<el-icon style="align-self: center">
										<QuestionFilled />
									</el-icon>
								)
							}
						}}
					</el-popover>
				)}
			</div>
		)
	}

	const HeTongSelect = ({ scope }) => {
		return (
			<div style="display: flex">
				<el-select
					value-key="id"
					placeholder=""
					clearable
					filterable
					remote
					remote-method={fetchHeTong}
					model-value={scope.row.htName}
					onChange={(val) => setContractItems(val, scope.$index)}>
					{htOptions.value.map((item, index) => {
						return <el-option value={item} key={index} label={item.projectName}></el-option>
					})}
				</el-select>
				{scope.row.htName && (
					<el-popover placement="top-start" width="200" trigger="hover" content={scope.row.htName}>
						{{
							reference: () => {
								return (
									<el-icon style="align-self: center">
										<QuestionFilled />
									</el-icon>
								)
							}
						}}
					</el-popover>
				)}
			</div>
		)
	}

	onBeforeMount(async () => {
		nextTick(async () => {
			fetchHeTong()
			await getSubjectList()
		})
	})
	return {
		ExpenseCascader,
		HeTongSelect,
		setKemu
	}
}
