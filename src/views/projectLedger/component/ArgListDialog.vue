<template>
	<a-drawer
		v-model:visible="drawer"
		:with-header="false"
		width="1100"
		@close="resetArgInfo"
		:destroyOnClose="true"
		:closable="false"
	>
		<JkFormArea
			noBtns
			title="收入合同详情"
			type="work"
			:disabled="actionType == 'see'"
			@save="save"
			v-model="actionType"
		>
			<h4>基本信息 Basic Information</h4>
			<jk-form style="border-top: 1px solid #a52a2a">
				<tr>
					<jk-form-item label="项目名称">
						<el-input clearable v-model="argInfo.projectName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="甲方">
						<el-input type="text" clearable v-model="argInfo.counterparty"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="乙方">
						<el-input type="text" clearable v-model="argInfo.secondparty"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="行业分类">
						<el-input disabled type="text" clearable v-model="projectInfo.industryClassification"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目类型">
						<el-input disabled type="text" clearable v-model="projectInfo.type"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="责任单位">
						<el-autocomplete
							value-key="id"
							placeholder=""
							:fetch-suggestions="fetchSuggestions"
							clearable
							v-model="argInfo.companyOrDepartment"
							@select="setItems"
						>
							<template #default="{ item }">
								<div>{{ item.name }}</div>
							</template>
						</el-autocomplete>
					</jk-form-item>
					<jk-form-item label="单位负责人">
						<el-input placeholder="" v-model="argInfo.owner"></el-input>
					</jk-form-item>
					<jk-form-item label="合同签订人">
						<template v-if="argInfo.register && !Array.isArray(argInfo.register)">
							<el-input v-model="argInfo.register"></el-input>
						</template>
						<template v-else>
							<JkUserSelect v-model="argInfo.register"></JkUserSelect>
						</template>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="建科所占金额">
						<el-input placeholder="" v-model.number="argInfo.contractAmount"
							><template #append> 元 </template></el-input
						>
					</jk-form-item>
					<jk-form-item label="合同类型">
						<el-select v-model="argInfo.contractType" placeholder="请选择">
							<el-option value="固定总价合同"></el-option>
							<el-option value="固定单价合同"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="质量保证金">
						<el-input placeholder="" v-model.number="argInfo.qualityBondAmount"
							><template #append> 元 </template></el-input
						>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同总额">
						<el-input placeholder="" v-model="argInfo.sumAmount"><template #append> 元 </template></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同盖章日期">
						<el-date-picker
							class="time-picker"
							type="date"
							v-model="argInfo.sealDate"
							placeholder="选择日期"
							format="YYYY-MM-DD"
							style="width: 100%"
							size="default"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="是否归档">
						<el-select value-key="" placeholder="" clearable filterable v-model="argInfo.isFiling">
							<el-option
								v-for="(item, index) in isFileOptions"
								:key="index"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="归档日期">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="argInfo.filingDate"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="合同生效日期">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="argInfo.effectiveDate"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目备忘日期">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="argInfo.memoDate"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="委托书日期">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="argInfo.designDate"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="投资规模">
						<el-input placeholder="" v-model="argInfo.investScale"><template #append> 万元 </template></el-input>
					</jk-form-item>
					<jk-form-item label="项目负责人">
						<el-input placeholder="" v-model="argInfo.projectLeader"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目规模描述">
						<el-input placeholder="" v-model="argInfo.description" type="textarea" :rows="6" resize="none"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>关联立项信息 Related Project Information</h4>
			<el-form size="large">
				<jk-form style="border-top: 1px solid #a52a2a">
					<tr>
						<jk-form-item label="立项名称" colspan="4">
							<el-input disabled type="text" clearable v-model="projectInfo.name"></el-input>
						</jk-form-item>
						<jk-form-item label="项目编号" colspan="2">
							<el-input disabled type="text" clearable v-model="projectInfo.sn"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="行业分类" colspan="7">
							<el-input disabled type="text" clearable v-model="projectInfo.industryClassification"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目类型" colspan="7">
							<el-input disabled type="text" clearable v-model="projectInfo.type"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="经营部门" colspan="7">
							<el-input disabled type="text" clearable v-model="projectInfo.manageDept"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="是否联合体">
							<el-input disabled type="text" clearable v-model="projectInfo.isConsortium"></el-input>
						</jk-form-item>
						<jk-form-item label="是否EPC">
							<el-input disabled type="text" clearable v-model="projectInfo.isEpc"></el-input>
						</jk-form-item>
						<jk-form-item label="是否牵头">
							<el-input disabled type="text" clearable v-model="projectInfo.isLead"></el-input>
						</jk-form-item>
						<jk-form-item label="是否EPC+F">
							<el-input disabled type="text" clearable v-model="projectInfo.isEpcf"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="建设地点" colspan="7">
							<el-input disabled type="text" clearable v-model="projectInfo.location"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="所属大区" colspan="7">
							<el-input disabled type="text" clearable v-model="projectInfo.region"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="相关附件" colspan="7">
							<el-form :disabled="true">
								<XnNewUpload :disabled="true" v-model="projectInfo.attachment" ref="XnNewUploadRef"></XnNewUpload>
							</el-form>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目承接备忘录审批信息" colspan="7">
							<div class="h-[40px] leading-10 text-blue-400 cursor-pointer">
								<template v-for="(item, index) in prjMouList" :key="index">
									<span class="ml-3" v-if="item.sn" @click="toSeal(item.processInstanceId)">
										{{ item.sn }}
									</span>
								</template>
							</div>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
			<h4>附件信息 Attachment information{{ argInfo.id }}</h4>
			<el-form :disabled="actionType == 'see'">
				<jk-form style="border-top: 1px solid #a52a2a">
					<tr>
						<jk-form-item label="中标通知书">
							<XnNewUpload :key="argInfo.id" downloadAll v-model="argInfo.attachments"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合同扫描件">
							<XnNewUpload :key="`${argInfo.id}a`" v-model="argInfo.bidAttaches"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="图审合格证">
							<XnNewUpload :key="`${argInfo.id}b`" v-model="argInfo.certificate"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="竣工资料">
							<XnNewUpload :key="`${argInfo.id}c`" v-model="argInfo.compleData"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
			<h4>状态信息 Status information</h4>
			<jk-form style="border-top: 1px solid #a52a2a">
				<tr>
					<jk-form-item label="项目状态">
						<el-select value-key="" placeholder="" clearable filterable v-model="argInfo.htstatus" style="width: 100%">
							<el-option
								v-for="(item, index) in statusOptions"
								:key="index"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>财务信息 Financial information</h4>
			<jk-form style="border-top: 1px solid #a52a2a">
				<tr>
					<jk-form-item label="核定应收金额">
						<el-input type="text" clearable v-model="argInfo.shouldAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="已收金额">
						<el-input type="text" clearable v-model="argInfo.haveAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="未收金额">
						<el-input
							disabled
							type="text"
							clearable
							:value="argInfo.shouldAmount - argInfo.haveAmount || null"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="已开票金额">
						<el-input type="text" clearable v-model="argInfo.invoiceAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="未开票金额">
						<el-input
							type="text"
							clearable
							disabled
							:value="argInfo.shouldAmount - argInfo.invoiceAmount || null"
						></el-input>
					</jk-form-item>
					<jk-form-item label="管理费">
						<el-input type="text" clearable v-model="argInfo.manageFee"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>归档信息 Other information</h4>
			<jk-form style="border-top: 1px solid #a52a2a">
				<tr>
					<jk-form-item label="原件份数">
						<el-input type="text" clearable v-model="argInfo.copys"></el-input>
					</jk-form-item>
					<jk-form-item label="页次">
						<el-input type="text" clearable v-model="argInfo.page"></el-input>
					</jk-form-item>
					<jk-form-item label="原件存放位置">
						<el-input type="text" clearable v-model="argInfo.location"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" rows="3" clearable v-model="argInfo.note"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="其他附件">
						<XnNewUpload :key="`${argInfo.id}qt`" v-model="argInfo.attachmentsNote"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
		<ProcessDetail ref="prjMouProcessRef" />
	</a-drawer>
</template>

<script setup name="argListDialog">
	import { isFileOptions, statusOptions } from '@/utils/argConstants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import hetongApi from '@/api/crm/hetongApi'
	import projectApi from '@/api/info/projectApi'
	import prjMouApi from '@/api/info/prjMouApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = []
	const emit = defineEmits(['success'])
	const save = async () => {
		if (actionType.value !== 'edit') {
			argInfo.value.contractNo = 'HT'
		}
		if (!argInfo.value.projectName) {
			Swall('error', '请补全必填信息')
			return
		}
		if (Array.isArray(argInfo.value.register)) {
			argInfo.value.registerIds = argInfo.value.register.map((v) => v.id).join(',')
			argInfo.value.register = JSON.stringify(argInfo.value.register)
		}
		const ret = actionType.value == 'edit' ? await hetongApi.edit(argInfo.value) : await hetongApi.add(argInfo.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			emit('success')
			drawer.value = false
			actionType.value = 'see'
		}
	}
	function resetArgInfo() {
		argInfo.value = {
			sealDate: null,
			filingDate: null,
			isFiling: '否',
			memoDate: null,
			designDate: null
		}
		projectInfo.value = {}
	}
	function open(row, type) {
		actionType.value = type
		drawer.value = true
		getHetong(row.contractId || row.id)
	}
	const argInfo = ref({
		sealDate: null,
		filingDate: null,
		isFiling: '否',
		memoDate: null,
		designDate: null
	})
	const projectInfo = ref({})
	async function getHetong(id) {
		const ret = await hetongApi.detail({ id })
		if (ret.code == 200) {
			argInfo.value = tool.serializeOrDeserialize({ ...ret.data }, false)
			if (argInfo.value.bizProjectId) {
				const res = await projectApi.detail({ id: argInfo.value.bizProjectId })
				if (res.code == 200) {
					projectInfo.value = { ...res.data }
					Object.keys(projectInfo.value).forEach((key) => {
						if (['isConsortium', 'isEpc', 'isLead', 'isEpcf'].includes(key)) {
							projectInfo.value[key] = projectInfo.value[key] == 1 ? '是' : '否'
						}
					})
					setPrjMouSn(id)
				}
			}
		}
	}
	const prjMouList = ref([])
	async function setPrjMouSn(id) {
		let res = await prjMouApi.getListById({
			hetongId: id
		})
		if (res.code == 200 && res.data.length) {
			prjMouList.value = res.data
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList = parList.value.filter((item) => {
			return item.name.toLowerCase().indexOf(queryString.toLowerCase()) > -1
		})
		callback(filteredList)
	}
	function setItems(item) {
		argInfo.value.companyOrDepartment = item.name
		argInfo.value.partnerType = item.partnerType
		argInfo.value.partnerId = item.id
		argInfo.value.owner = item.contact
	}
	const prjMouProcessRef = ref()
	async function toSeal(processInstanceId) {
		prjMouProcessRef.value.onOpen({ id: processInstanceId })
	}
	defineExpose({
		open
	})
</script>

<style scoped lang="scss">
	@import '@/style/printArea.scss';
	:deep(.pra-line) {
		border-bottom: 3px solid #a52a2a;
	}
</style>
