<template>
	<div>
		<JkFormArea type="flow" title="投标决策" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请部门" :labelWidth="180">
						<el-input placeholder="" clearable v-model="formData.applyDept" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目承接部门" :labelWidth="180" required>
						<el-radio-group v-model="formData.undertakeDept" size="small">
							<el-radio label="总部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr v-if="formData.undertakeDept == '分公司'">
					<jk-form-item label="区域负责人" required>
						<JkUserSelect v-model="formData.areaAuditor"></JkUserSelect>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>项目概况</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称" required colspan="5">
						<el-select
							value-key="id"
							placeholder=""
							clearable
							style="width: 100%"
							filterable
							remote
							:filter-method="queryLazy"
							v-model="formData.prjName"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in projectOptions"
								:key="index"
								:label="item.name"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>

					<jk-form-item label="项目流水号">
						<div class="text-blue-400 cursor-pointer text-center" @click="toDetail(formData.prProcessInstanceId)">
							{{ formData.prjSn }}
						</div>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目来源" colspan="5">
						<el-input placeholder="" v-model="formData.head" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="立项申请人">
						<el-input placeholder="" clearable v-model="formData.prjApplyUser" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目承接类型" required>
						<el-select
							v-model="formData.contractType"
							:disabled="userInfo.category != 'DEPT'"
							@change="setContractType"
						>
							<el-option value="直管"></el-option>
							<el-option value="非直管"></el-option>
							<el-option value="分公司"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item :label="labelContractor()" required>
						<el-input placeholder="" clearable v-model="formData.contractor"></el-input>
					</jk-form-item>
					<jk-form-item label="经营费经手人" :required="formData.contractType != '分公司'">
						<el-input
							placeholder=""
							clearable
							v-model="formData.expenseManager"
							:disabled="formData.contractType == '分公司'"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目管理模式" required>
						<el-select v-model="formData.manageType" @change="setManage()">
							<el-option value="工程总承包(EPC)+联合体形式"></el-option>
							<el-option value="工程总承包(EPC)+非联合体形式"></el-option>
							<el-option value="施工总承包(PC)"></el-option>
							<el-option value="工程总承包(EPC+F)+投资+联合体形式"></el-option>
							<el-option value="工程总承包(EPC+F)+投资+非联合体形式"></el-option>
							<el-option value="其他:请说明"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="承接业务类型" required>
						<el-select v-model="formData.businessType" placeholder="请选择">
							<el-option value="监理"></el-option>
							<el-option value="咨询"></el-option>
							<el-option value="设计"></el-option>
							<el-option value="勘察"></el-option>
							<el-option value="施工"></el-option>
							<el-option value="总承包"></el-option>
							<el-option value="工程总承包"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="承接工作内容" required>
						<el-input
							placeholder=""
							clearable
							v-model="formData.contractRange"
							type="textarea"
							:autoSize="{ minRows: 2 }"
						></el-input>
					</jk-form-item>
				</tr>
				<!-- epc 填写 -->
				<tr v-show="formData.manageType?.includes('EPC')">
					<jk-form-item label="是否我方牵头" required>
						<el-select v-model="formData.isHead" placeholder="请选择">
							<el-option value="是"></el-option>
							<el-option value="否"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="我方责任" :required="formData.isHead == '是'">
						<el-select v-model="formData.headInfo" placeholder="请选择">
							<el-option value="设计"></el-option>
							<el-option value="施工"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="牵头方单位" required>
						<el-input placeholder="" clearable v-model="formData.headUnit"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="招标控制价类型" required>
						<el-select v-model="formData.bidType" placeholder="请选择" @change="setBidType">
							<el-option value="最高投标限价(元)"></el-option>
							<el-option value="最低下浮费率(%)"></el-option>
							<el-option value="无"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="招标控制价数值" :required="formData.bidType != '无'">
						<el-input
							placeholder=""
							clearable
							v-model="formData.bidPrice"
							:disabled="formData.bidType == '无' || isDisabled"
						></el-input>
					</jk-form-item>
					<jk-form-item label="投标保证金(元，含税)" :required="formData.bidType != '无'">
						<el-input
							placeholder=""
							clearable
							v-model="formData.bidBond"
							:disabled="formData.bidType == '无' || isDisabled"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="履约保证金/担保类型" required>
						<el-select v-model="formData.suretyType" placeholder="请选择" @change="setSuretyType">
							<el-option value="提交银行保函"></el-option>
							<el-option value="提交保证保函"></el-option>
							<el-option value="提交其他形式保函"></el-option>
							<el-option value="无"></el-option>
						</el-select>
					</jk-form-item>

					<jk-form-item label="履约金额" :required="formData.suretyType != '无'">
						<!-- <a-input-number
							clearable
							placeholder=""
							:controls="false"
							addon-after="元"
							:bordered="false"
							:disabled="formData.suretyType == '无' || isDisabled"
							v-model:value="formData.suretyAmount"
						/> -->
						<el-input
							placeholder=""
							clearable
							v-model="formData.suretyAmount"
							:disabled="formData.suretyType == '无' || isDisabled"
						></el-input>
					</jk-form-item>

					<jk-form-item label="开标日期(投标截止时间)" required>
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="formData.bidDate"
							placeholder="选择日期"
							style="width: 128px"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="业绩/战略发展" required>
						<el-select v-model="formData.isTag" placeholder="请选择" @change="setTag">
							<el-option value="是"></el-option>
							<el-option value="否"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="业绩/战略备注" :required="formData.isTag == '是'">
						<el-input
							:placeholder="formData.isTag == '是' ? '针对项目' : '正常一般项目'"
							clearable
							v-model="formData.tag"
							:disabled="formData.isTag == '否'"
						></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="附件" required>
						<XnNewUpload
							v-model="formData.attach"
							placeholder="招标文件（包括招标清单、招标合同等）、招标公告、联合体协议书"
						></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>计划项目生产分工</h4>
			<el-table
				:data="formData.planDivideJson"
				border
				class="mb-4"
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				size="small"
				:span-method="divisionSpanMethod"
			>
				<el-table-column label="单位类型" prop="planUnit" width="160"></el-table-column>
				<el-table-column label="承包类型" prop="planOwn" width="80"></el-table-column>
				<el-table-column label="单位名称" prop="unitName">
					<template #default="scope">
						{{
							!leadArray.includes(scope.row.planUnit) && scope.row.unitName
								? `${userDictionary[scope.row.unitName]?.name} - `
								: ''
						}}
						{{
							!leadArray.includes(scope.row.planUnit)
								? userDictionary[scope.row.unitName]?.firstOrgName
								: scope.row.unitName
						}}
					</template>
				</el-table-column>
				<el-table-column label="工作内容" prop="jobDescription"></el-table-column>
				<el-table-column label="备注" prop="planMemo"></el-table-column>
				<el-table-column align="center" width="140" fixed="right">
					<template #header="scope">
						<el-button type="primary" @click="divisionAdd" size="small">添加</el-button>
					</template>
					<template #default="scope">
						<el-button type="warning" size="small" @click="divisionEdit(scope.$index, scope.row)">编辑</el-button>
						<el-button type="danger" size="small" @click="divisionDelete(scope.$index, scope.row)">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
			<el-dialog
				title="添加/编辑计划项目生产分工"
				width="600px"
				v-model="visibleDivision"
				@closed="() => ((divisionObj = {}), (divisionType = ''))"
			>
				<a-form :labelCol="{ style: { width: '80px' } }">
					<a-form-item label="单位类型">
						<a-select
							v-model:value="divisionObj.planUnit"
							@change="divisionTypeChange"
							:disabled="divisionType == 'edit'"
						>
							<a-select-option
								:value="i"
								:key="index"
								v-for="(i, index) in ['项目牵头方', '项目成员方', '内部牵头生产部门', '内部协同生产部门', '合作单位']"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="承包类型">
						<a-select v-model:value="divisionObj.planOwn" @change="divPlanChange">
							<a-select-option
								v-for="(i, index) in ['勘察', '设计', '测量', '采购', '施工', '其他']"
								:value="i"
								:key="index"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="单位名称">
						<el-form>
							<el-form-item>
								<el-select
									:allow-create="allowCreate"
									v-model="divisionObj.unitName"
									clearable
									filterable
									placeholder="请选择"
									style="border: 1px solid #e9e9e9"
								>
									<template v-if="formData.undertakeDept !== '分公司'">
										<el-option
											v-for="item in unitOptions"
											:key="item.id"
											:label="item.id > 10 ? `${item.name} - ${item.firstOrgName}` : item.firstOrgName"
											:value="item.id"
										/>
									</template>
									<template v-else>
										<el-option
											v-for="(item, index) in subPersonOptions"
											:key="index"
											:label="item.value"
											:value="item.value"
										/>
									</template>
								</el-select>
							</el-form-item>
						</el-form>
					</a-form-item>
					<a-form-item label="工作内容">
						<a-textarea
							v-model:value="divisionObj.jobDescription"
							:autoSize="{ minRows: 3 }"
							:maxlength="300"
						></a-textarea>
					</a-form-item>
					<a-form-item label="备注">
						<a-textarea v-model:value="divisionObj.planMemo" :autoSize="{ minRows: 3 }" :maxlength="300"></a-textarea>
					</a-form-item>
				</a-form>
				<template #footer>
					<div class="dialog-footer">
						<el-button size="default" @click="visibleDivision = false">取 消</el-button>
						<el-button size="default" type="primary" @click="saveDivisionObj()">确 定</el-button>
					</div>
				</template>
			</el-dialog>

			<h4 v-show="isAdmin">投标估算（汇总）</h4>
			<el-table
				v-show="isAdmin"
				:data="formData.esSummaryJson"
				border
				class="mb-4"
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				size="small"
				:span-method="summarySpanMethod"
			>
				<el-table-column prop="type" label="估算汇总类别"> </el-table-column>
				<el-table-column prop="content" label="估算内容"> </el-table-column>

				<el-table-column prop="money" label="金额（元，含税）">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							disabled
							v-model:value="scope.row.money"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						/>
					</template>
				</el-table-column>
				<el-table-column prop="ratio" label="占比（%）">
					<template #default="scope">
						<el-input-number :controls="false" v-model="scope.row.ratio" disabled></el-input-number>
					</template>
				</el-table-column>
				<el-table-column prop="sum" label="合计（元，含税）">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							disabled
							v-model:value="scope.row.sum"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						/>
					</template>
				</el-table-column>
			</el-table>

			<!-- 审批也能填写 -->
			<h4>投标估算（明细）</h4>
			<el-form :disabled="isBoth">
				<el-table
					:data="formData.esDetailJson"
					border
					class="mb-4"
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
					size="small"
					:span-method="detailSpanMethod"
					:disabled="isBoth"
				>
					<el-table-column label="生产单位" prop="firstOrgName"></el-table-column>
					<el-table-column prop="quote">
						<template #header>
							<div>计划报价</div>
							<div>(元，含税）</div>
						</template>
						<template #default="scope">
							<a-input-number
								clearable
								placeholder=""
								:controls="false"
								:bordered="false"
								disabled
								v-model:value="scope.row.quote"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								style="width: 120px"
							/>
						</template>
					</el-table-column>
					<el-table-column label="费用类型" prop="type"> </el-table-column>
					<el-table-column label="费用备注" prop="memo"></el-table-column>
					<el-table-column prop="cost">
						<template #header>
							<div>费用金额</div>
							<div>(元，含税）</div>
						</template>
						<template #default="scope">
							<a-input-number
								clearable
								placeholder=""
								:controls="false"
								:bordered="false"
								disabled
								v-model:value="scope.row.cost"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							/>
						</template>
					</el-table-column>
					<el-table-column prop="costSum">
						<template #header>
							<div>费用金额合计</div>
							<div>(元，含税）</div>
						</template>
						<template #default="scope">
							<a-input-number
								clearable
								placeholder=""
								:controls="false"
								:bordered="false"
								disabled
								v-model:value="scope.row.costSum"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								style="width: 120px"
							/>
						</template>
					</el-table-column>
					<el-table-column prop="profit">
						<template #header>
							<div>利润额</div>
							<div>(元，含税）</div>
						</template>
						<template #default="scope">
							<a-input-number
								clearable
								placeholder=""
								:controls="false"
								:bordered="false"
								disabled
								v-model:value="scope.row.profit"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								style="width: 120px"
							/>
						</template>
					</el-table-column>
					<el-table-column align="center" width="140" fixed="right">
						<template #header>
							<el-button type="primary" @click="handleAdd" size="small">添加</el-button>
						</template>
						<template #default="scope">
							<el-button type="warning" size="small" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
							<el-button type="danger" size="small" @click="handleDelete(scope.$index, scope.row)">删除</el-button>
						</template>
					</el-table-column>
				</el-table>

				<el-dialog
					title="添加/编辑费用内容"
					width="700px"
					v-model="visibleDetail"
					@closed="() => ((lonelyObj = {}), (handelType = ''))"
				>
					<a-form :labelCol="{ style: { width: '160px' } }">
						<a-form-item label="生产单位">
							<a-select
								v-model:value="lonelyObj.firstOrgName"
								@change="handleTypeChange"
								:disabled="handelType == 'edit'"
							>
								<a-select-option
									:value="i.firstOrgName"
									:key="index"
									v-for="(i, index) in divideDepts"
									:disabled="isDisabled && !isAdmin && userInfo.firstOrgName != i.firstOrgName"
								></a-select-option>
							</a-select>
						</a-form-item>
						<a-form-item label="费用类型">
							<a-select v-model:value="lonelyObj.type" @change="handleTypeChange">
								<a-select-option
									:value="i"
									:key="index"
									v-for="(i, index) in [
										'责任上缴',
										'分包费',
										'经营费',
										'技术服务费',
										'项目间接费',
										'固定资产折旧摊销费',
										'税费',
										'其他费用：请备注说明'
									]"
								></a-select-option>
							</a-select>
						</a-form-item>
						<a-form-item label="计划报价（元，含税）">
							<a-input-number
								clearable
								placeholder=""
								:controls="false"
								v-model:value="lonelyObj.quote"
								style="width: 100%"
							/>
						</a-form-item>
						<a-form-item label="费用金额（元，含税）">
							<a-input-number
								clearable
								placeholder=""
								:controls="false"
								v-model:value="lonelyObj.cost"
								style="width: 100%"
							/>
						</a-form-item>
						<a-form-item label="费用备注">
							<a-input v-model:value="lonelyObj.memo" placeholder=""></a-input>
						</a-form-item>
					</a-form>
					<template #footer>
						<div class="dialog-footer">
							<el-button size="default" @click="visibleDetail = false">取 消</el-button>
							<el-button size="default" type="primary" @click="saveLonelyObj()">确 定</el-button>
						</div>
					</template>
				</el-dialog>
			</el-form>

			<h4>标前风险识别</h4>
			<el-form :disabled="isBoth">
				<el-table
					:data="formData.riskJson"
					border
					:span-method="riskSpanMethod"
					size="small"
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				>
					<el-table-column prop="index" label="序号" align="center" width="70"> </el-table-column>
					<el-table-column prop="riskType" label="风险分类" width="180"> </el-table-column>
					<el-table-column prop="riskItem" label="风险项目"> </el-table-column>
					<el-table-column prop="riskContent" label="风险内容" labelClassName="labelRequired" width="180">
						<template #default="scope">
							<el-input
								placeholder=""
								v-model="scope.row.riskContent"
								type="textarea"
								:autosize="{ minRows: 3 }"
								size="small"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column prop="riskSolution" label="风险对策" labelClassName="labelRequired" width="180">
						<template #default="scope">
							<el-input
								placeholder=""
								v-model="scope.row.riskSolution"
								type="textarea"
								:autosize="{ minRows: 3 }"
								size="small"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column prop="riskLevel" label="风险级别" labelClassName="labelRequired">
						<template #default="scope">
							<el-select v-model="scope.row.riskLevel" clearable filterable placeholder="请选择" size="small">
								<el-option
									v-for="item in riskOptions"
									:key="`${scope.row.key} - ${item.label}`"
									:label="item.label"
									:value="item.label"
								/>
							</el-select>
						</template>
					</el-table-column>
					<el-table-column prop="address" label="备注">
						<template #default="scope">
							<el-input
								placeholder=""
								v-model="scope.row.planMemo"
								type="textarea"
								:autosize="{ minRows: 3 }"
								size="small"
							></el-input> </template
					></el-table-column>
				</el-table>
			</el-form>
		</JkFormArea>

		<!-- 查看立项 -->
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import processApi from '@/api/flw/processApi'
	import projectApi from '@/api/info/projectApi'
	import bidDecisionApi from '@/api/recruitment/bidDecisionApi'
	import roleApi from '@/api/sys/roleApi'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import { unitUsers, divisionTable, summaryTable, riskTable, rules } from './biddingDecision'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import tool from '@/utils/tool'
	import { ElMessage } from 'element-plus'
	import moment from 'moment'
	import _ from 'lodash'
	import subPersonnelApi from '@/api/hr/subPersonnelApi'
	import requestHealthAuthorization$ from 'dingtalk-jsapi/api/biz/sports/requestHealthAuthorization'
	import { indexDetailOption } from './index'

	const allUserList = ref(tool.data.get('allUserList'))
	const unitUserList = allUserList.value.filter((item) => unitUsers.includes(item.name))

	const userDictionary = ref(tool.data.get('userDictionary'))

	const formData = ref({
		esSummaryJson: [],
		esDetailJson: [],
		riskJson: []
	})

	const detailDict = ref({})

	const lonelyObj = ref({})
	const divisionObj = ref({})

	const visibleDetail = ref(false)
	const visibleDivision = ref(false)

	// 牵头方
	const allowCreate = ref(false)
	// 单位名称
	const leadArray = ['项目牵头方', '项目成员方']
	const unitOptions = ref([])
	unitOptions.value = unitUserList

	// 分工部门
	const divideDepts = ref([])
	const divideSummaryDict = ref({})

	const contractorDict = {
		直管: '顾问联系人',
		非直管: '合作方联系人',
		分公司: '分公司联系人'
	}
	function labelContractor() {
		return contractorDict[formData.value.contractType] || '分公司联系人'
	}

	// 管理员
	const isAdmin = ref(false)

	const userInfo = ref(tool.data.get('USER_INFO'))
	const leadOptions = [
		{
			id: '湖北建科国际工程有限公司',
			firstOrgId: '湖北建科国际工程有限公司',
			firstOrgName: '湖北建科国际工程有限公司'
		},
		{
			id: '湖北建科工程技术公司',
			firstOrgId: '湖北建科工程技术公司',
			firstOrgName: '湖北建科工程技术公司'
		}
	]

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

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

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
					if (newVal) formData.value = _.cloneDeep(newVal)
					console.log(formData.value, 'formData.value')

					// 深拷贝 初始化数据
					formData.value.planDivideJson = formData.value.planDivideJson
						? formData.value.planDivideJson
						: _.cloneDeep(divisionTable)
					formData.value.esSummaryJson = formData.value.esSummaryJson
						? formData.value.esSummaryJson
						: _.cloneDeep(summaryTable)
					formData.value.esDetailJson = formData.value.esDetailJson ? formData.value.esDetailJson : []
					formData.value.riskJson = formData.value.riskJson ? formData.value.riskJson : _.cloneDeep(riskTable)

					if (isDisabled.value) {
						let groupedDetail = _.groupBy(formData.value.esDetailJson, 'firstOrgName')
						// 创建一个结果数组来存储每个分组的元素数量
						_.map(groupedDetail, (group, key) => {
							detailDict.value[group[0].firstOrgName] = group.length
						})
					}
				})
			}
		},
		{ deep: true, immediate: true }
	)

	watch(
		() => formData.value.planDivideJson,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					// 分工单位判断
					let validDepts = []
					if (formData.value?.planDivideJson?.length) {
						validDepts = formData.value.planDivideJson?.filter((v) => v.unitName && userDictionary.value[v.unitName])
					}

					// 所有部门
					validDepts = validDepts.map((item) => {
						item.firstOrgId = userDictionary.value[item?.unitName]?.firstOrgId
						return item
					})
					// 部门去重
					let uniqDepts = _.uniqBy(validDepts, 'firstOrgId')

					if (uniqDepts?.length) {
						let divideTemp = []

						uniqDepts.map((item) => {
							divideTemp.push(userDictionary.value[item?.unitName])
						})

						divideDepts.value = divideTemp
					} else {
						divideDepts.value = []
					}

					// 分工变化后：  明细，汇总也会变化
					handelType.value = 'divisionWatch'
					saveLonelyObj()

					console.log('watchDivision', {
						validDepts: validDepts,
						uniqDepts: uniqDepts,
						divideDepts: divideDepts.value,
						'formData.value.planDivideJson': formData.value.planDivideJson,
						'formData.value.esSummaryJson': formData.value.esSummaryJson,
						'formData.value.esDetailJson': formData.value.esDetailJson,
						'formData.value.riskJson': formData.value.riskJson
					})
				})
			}
		},
		{ deep: true, immediate: true }
	)

	watch(
		() => formData.value.esDetailJson,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					// 明细变化，计算汇总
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
	const namedData = ref([])
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			const epcRules = [
				{
					prop: 'isHead',
					label: '是否我方牵头'
				},
				{
					prop: 'headUnit',
					label: '牵头方单位'
				}
			]

			const expenseRulus = [
				{
					prop: 'expenseManager',
					label: '经营费经手人'
				}
			]

			const typeRules = [
				{
					prop: 'bidPrice',
					label: '招标控制价数值'
				},
				{
					prop: 'bidBond',
					label: '投标保证金'
				}
			]

			const suretyRulus = [
				{
					prop: 'suretyAmount',
					label: '履约金额'
				}
			]

			const headRulus = [
				{
					prop: 'headInfo',
					label: '我方责任'
				}
			]

			const tagRulus = [
				{
					prop: 'tag',
					label: '我方责任'
				}
			]

			let checkRules = rules
			if (formData.value.manageType?.includes('EPC')) {
				checkRules = checkRules.concat(epcRules)
			}

			// 经营费经手人
			if (formData.value.contractType != '分公司') checkRules = checkRules.concat(expenseRulus)

			// 控制价类型
			if (formData.value.bidType != '无') checkRules = checkRules.concat(typeRules)

			// 履约金额
			if (formData.value.suretyType != '无') checkRules = checkRules.concat(suretyRulus)

			// 我方牵头
			if (formData.value.isHead == '是') checkRules = checkRules.concat(headRulus)

			// 业绩/战略备注
			if (formData.value.isTag == '是') checkRules = checkRules.concat(tagRulus)

			// 责任上缴比例
			if (formData.value.undertakeDept !== '分公司') {
				checkRules = checkRules.concat([{ prop: 'handRate', label: '责任上缴比例' }])
			}

			tool.checkRequired(checkRules, formData.value)

			// 标前风险识别
			formData.value.riskJson?.map((item) => {
				tool.checkRequired(['riskContent', 'riskSolution', 'riskLevel'], item)
			})

			formDataFmt.value = {
				...formData.value
			}

			// 审核人
			if (!isDisabled.value) {
				let uniqDepts = _.uniqBy(divideDepts.value, 'firstOrgId')
				formDataFmt.value.auditorId = uniqDepts?.map((v) => v.id).join(',')
			}
			if (formDataFmt.value.areaAuditor?.length > 0) {
				formDataFmt.value.areaAuditorId = formData.value.areaAuditor.map((v) => v.id).join(',')
			}

			formDataFmt.value.planDivideJson = JSON.stringify(formDataFmt.value.planDivideJson)
			formDataFmt.value.esSummaryJson = JSON.stringify(formDataFmt.value.esSummaryJson)
			formDataFmt.value.esDetailJson = JSON.stringify(formDataFmt.value.esDetailJson)
			formDataFmt.value.riskJson = JSON.stringify(formDataFmt.value.riskJson)

			resolve(tool.serializeOrDeserialize({ ...formDataFmt.value }))
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status

			const ret = isDisabled.value
				? await bidDecisionApi.edit(formDataFmt.value)
				: await bidDecisionApi.add(formDataFmt.value)

			if (ret && ret.code != 200) {
				await processApi.processEnd([{ id: value }])
				Swall('error', ret.msg)
				reject()
			} else {
				resolve()
			}
		})
	}

	// 立项列表
	const projectOptions = ref([])
	async function queryLazy(query) {
		const ret = await projectApi.page({
			searchKey: query,
			size: 20,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				projectOptions.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => {
						return item
					})
			})
		}
	}

	function setItems(item) {
		nextTick(() => {
			formData.value.prjId = item.id
			formData.value.prjName = item.name
			formData.value.prjSn = item.sn
			formData.value.head = item.head
			formData.value.prjApplyUser = item.applyUser
			formData.value.prProcessInstanceId = item.processInstanceId
		})
	}

	// 项目承接类型
	function setContractType(item) {
		if (item == '非直管') {
			formData.value.contractor = ''
			formData.value.expenseManager = ''
		}
	}
	// 招标控制价类型
	function setBidType(item) {
		formData.value.bidPrice = item == '无' ? '无' : ''
		formData.value.bidBond = item == '无' ? '无' : ''
	}

	// 履约保证金/担保类型
	function setSuretyType(item) {
		formData.value.suretyAmount = item == '无' ? '无' : ''
	}

	// 战略发展
	function setTag(item) {
		if (item == '否') {
			formData.value.tag = ''
		}
	}

	const processDetailRef = ref()
	function toDetail(id) {
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('该立项为旧数据未经过流程，无详细信息')
		}
	}

	function divisionSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['planUnit']
		// 当前行的数据
		const cellValue = row[column.property]
		// 判断只合并定义字段的列数据
		const prevRow = formData.value.planDivideJson[rowIndex - 1] //上一行数据
		let nextRow = formData.value.planDivideJson[rowIndex + 1] //下一行数据
		if (cellValue && fields.includes(column.property)) {
			// 当上一行的数据等于当前行数据时，当前行单元格隐藏
			if (prevRow && prevRow[column.property] === cellValue) {
				return { rowspan: 0, colspan: 0 }
			} else {
				// 反之，则循环判断若下一行数据等于当前行数据，则当前行开始进行合并单元格
				let countRowspan = 1 //用于合并计数多少单元格
				while (nextRow && nextRow[column.property] === cellValue) {
					nextRow = formData.value.planDivideJson[++countRowspan + rowIndex]
				}
				if (countRowspan > 1) {
					return { rowspan: countRowspan, colspan: 1 }
				}
			}
		}
		if (cellValue && column.property == 'planOwn') {
			if (prevRow && prevRow['planUnit'] === row['planUnit'] && prevRow[column.property] === cellValue) {
				return { rowspan: 0, colspan: 0 }
			} else {
				let countRowspan = 1 //用于合并计数多少单元格
				while (nextRow && nextRow['planUnit'] === row['planUnit'] && nextRow[column.property] === cellValue) {
					nextRow = formData.value.planDivideJson[++countRowspan + rowIndex]
				}
				if (countRowspan > 1) {
					return { rowspan: countRowspan, colspan: 1 }
				}
			}
		}
	}

	// 投标估算汇总
	function summarySpanMethod({ row, column, rowIndex, columnIndex }) {
		// 计划项目生产分工单位数量
		let divArray = _.filter(formData.value.esSummaryJson, { index: 1 })
		let divLength = divArray?.length || 1

		let rowHand = divLength + 8
		let rowSummary = divLength + 10
		let rowSpan = {
			0: divLength,
			[divLength]: 8,
			[rowHand]: 2,
			[rowSummary]: divLength
		}

		// 第一列
		let columnOneShow = [0, divLength, rowHand, rowSummary]

		// 类别 合计
		if (columnIndex == 0 || columnIndex == 4) {
			if (columnOneShow.includes(rowIndex)) {
				return [rowSpan[rowIndex], 1]
			} else {
				return [0, 0]
			}
		}
	}

	// 明细
	function detailSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['firstOrgName', 'quote', 'costSum', 'profit']
		const prevRow = formData.value.esDetailJson[rowIndex - 1] //上一行数据

		// 审核时 非管理员
		if (isDisabled.value && !isAdmin.value && userInfo.value.firstOrgName != row['firstOrgName']) {
			return [0, 0]
		} else {
			if (fields.includes(column.property)) {
				if (prevRow && prevRow['firstOrgName'] == row['firstOrgName']) {
					return [0, 0]
				} else {
					if (detailDict.value[row['firstOrgName']]) {
						return [detailDict.value[row['firstOrgName']], 1]
					} else {
						// 默认值，还没有点击明细添加按钮
						return [1, 1]
					}
				}
			}
		}
	}

	// 标前风险识别
	function riskSpanMethod({ row, column, rowIndex, columnIndex }) {
		// 第一列
		let columnOneShow = [0, 2, 4, 6]
		let columnOneHide = [1, 3, 5, 7, 9, 10, 11, 12, 13, 15, 16, 18, 19, 20]
		if (columnIndex == 0 || columnIndex == 1) {
			if (columnOneShow.includes(rowIndex)) {
				return [2, 1]
			}

			if (columnOneHide.includes(rowIndex)) {
				return [0, 0]
			}

			// 资源风险
			if (rowIndex == 8) {
				return [6, 1]
			}

			// 环境风险
			if (rowIndex == 14) {
				return [3, 1]
			}

			// 履约风险
			if (rowIndex == 17) {
				return [4, 1]
			}
		}
	}
	const riskOptions = [{ label: '无风险' }, { label: '一般' }, { label: '较大' }, { label: '重大' }, { label: '特大' }]

	// 项目生产单位Table处理开始
	const handelType = ref('')
	function saveLonelyObj() {
		nextTick(() => {
			// 所有生产部门
			let orgNames = formData.value.planDivideJson.map((v) => userDictionary.value[v.unitName]?.firstOrgName)
			orgNames = _.compact(orgNames)

			// 筛选出最大的 key
			var orgFilterd = _.filter(formData.value.esDetailJson, { firstOrgName: lonelyObj.value.firstOrgName })
			let objQuote = orgFilterd[0]?.quote || 0

			formData.value.esDetailJson.map((item) => {
				if (item.firstOrgName == lonelyObj.value.firstOrgName) {
					item.quote = lonelyObj.value.quote || objQuote
				}

				return item
			})

			var orgMax = _.maxBy(orgFilterd, 'key')

			// 新增 or 编辑
			if (handelType.value === 'add') {
				lonelyObj.value.firstOrgId = orgMax?.firstOrgId
				lonelyObj.value.key = orgMax?.key ? orgMax.key + 1 : 1
				lonelyObj.value.index = orgMax?.index

				formData.value.esDetailJson.push(lonelyObj.value)
			} else if (handelType.value === 'edit') {
				formData.value.esDetailJson[lonelyObj.value.index] = lonelyObj.value
			}

			// 明细单位变化，分工单位也要变化
			// 分工 -> 明细
			let detailTemp = formData.value.esDetailJson.filter(
				(item) => orgNames.includes(item.firstOrgName) && item.firstOrgName
			)

			// 明细 费用合计 costSum，利润额 profit
			let detailGrouped = _.groupBy(detailTemp, 'firstOrgName')
			let detailGroupedCost = _.map(detailGrouped, (items, firstOrgName) => ({
				firstOrgName,
				costSum: _.sumBy(items, 'cost')
			}))
			let detailCostDict = _.keyBy(detailGroupedCost, 'firstOrgName')

			formData.value.esDetailJson = detailTemp.map((item) => {
				let costSum = detailCostDict[item.firstOrgName]?.costSum || 0
				item.costSum = costSum
				item.profit = item.quote - costSum
				return item
			})

			// 分工 -> 汇总
			const incomeProfitArray = ['收入汇总（生产单位）', '效益汇总（生产单位）']
			const costHandArray = ['成本汇总', '上缴汇总']
			let summaryTemp = formData.value.esSummaryJson.filter(
				(item) =>
					(incomeProfitArray.includes(item.type) && (!item.content || orgNames.includes(item.content))) ||
					costHandArray.includes(item.type)
			)
			formData.value.esSummaryJson = summaryTemp

			// 排序
			formData.value.esDetailJson = _.orderBy(formData.value.esDetailJson, ['firstOrgName', 'key'], ['asc', 'asc'])

			let groupedDetail = _.groupBy(formData.value.esDetailJson, 'firstOrgName')
			let divideSummaryUniq = _.uniqBy(formData.value.esDetailJson, 'firstOrgName')

			let quoteSum = _.sumBy(divideSummaryUniq, 'quote')
			let profitSum = _.sumBy(divideSummaryUniq, 'profit')
			// 计算收入 比例，合计
			// 计算效益 比例，合计
			// 数据重置
			divideSummaryDict.value = {}
			divideSummaryUniq.map((item) => {
				divideSummaryDict.value[item.firstOrgName] = {
					quote: item.quote,
					quoteSum: quoteSum,
					quoteRatio: Math.floor((item.quote * 10000) / quoteSum) / 100,
					profit: item.profit,
					profitSum: profitSum,
					profitRatio: Math.floor((item.profit * 10000) / profitSum) / 100
				}
			})

			// 创建一个结果数组来存储每个分组的元素数量
			_.map(groupedDetail, (group, key) => {
				detailDict.value[group[0].firstOrgName] = group.length
			})

			// 成本汇总的合计
			// let groupeCost = formData.value.esDetailJson.filter((item) => item.type != '责任上缴（上缴）')
			let groupeCost = formData.value.esDetailJson
			let groupeCostSum = _.sumBy(groupeCost, 'cost')

			// 上缴汇总的合计
			let groupeHand = formData.value.esDetailJson.filter(
				(item) => item.type == '责任上缴' || item.type == '技术服务费'
			)
			let groupeHandSum = _.sumBy(groupeHand, 'cost')

			let groupedType = _.groupBy(formData.value.esDetailJson, 'type')

			_.forEach(groupedType, (group, key) => {
				let typeCostSum = _.sumBy(group, 'cost')
				if (group?.[0]?.['type']) {
					divideSummaryDict.value[group[0]['type']] = {
						money: typeCostSum,
						sumCost: groupeCostSum,
						ratioCost: Math.floor((typeCostSum * 10000) / groupeCostSum) / 100,
						sumHand: groupeHandSum,
						ratioHand: Math.floor((typeCostSum * 10000) / groupeHandSum) / 100
					}
				}
			})

			formData.value.esSummaryJson.map((item) => {
				let itemContent = divideSummaryDict.value[item.content]

				// 收入 效益，使用 content
				if ('收入汇总（生产单位）' == item.type) {
					item.money = itemContent?.quote || 0
					item.ratio = itemContent?.quoteRatio || 0
					item.sum = quoteSum
				}

				if ('效益汇总（生产单位）' == item.type) {
					item.money = itemContent?.profit || 0
					item.ratio = itemContent?.profitRatio || 0
					item.sum = profitSum
				}
				// 成本 上缴， 使用 type ['成本汇总', '上缴汇总'].includes(item.type)
				if ('成本汇总' == item.type) {
					item.money = itemContent?.money || 0
					item.ratio = itemContent?.ratioCost || 0
					item.sum = groupeCostSum
				}

				if ('上缴汇总' == item.type) {
					item.money = itemContent?.money || 0
					item.ratio = itemContent?.ratioHand || 0
					item.sum = groupeHandSum
				}

				return item
			})

			// 重置
			lonelyObj.value = {}
			visibleDetail.value = false
		})
	}

	//  计划项目生产分工
	const divisionType = ref('')
	function saveDivisionObj() {
		nextTick(() => {
			if (!divisionObj.value.planUnit) {
				Swall('error', '请选择单位类型')
				return
			}
			let tempDivide = _.cloneDeep(formData.value.planDivideJson)
			if (divisionType.value === 'add') {
				divisionObj.value.index = divisionObj.value.weight
				tempDivide.push(divisionObj.value)
			} else if (divisionType.value === 'edit') {
				tempDivide[divisionObj.value.rowIindex] = divisionObj.value
			}
			tempDivide = _.orderBy(tempDivide, ['planWeight'], ['asc'])
			formData.value.planDivideJson = _.orderBy(tempDivide, ['weight'], ['asc'])

			// epc 联合体 不处理
			if (!parseInt(divisionObj.value.unitName)) {
				// 计算生产分工单位
				divisionObj.value = {}
				visibleDivision.value = false
				return
			}

			let divFirstOrgId = userDictionary.value[divisionObj.value.unitName]?.firstOrgId
			let divFirstOrgName = userDictionary.value[divisionObj.value.unitName]?.firstOrgName

			let deptExist = divideDepts.value.some((el) => el?.firstOrgId == divFirstOrgId)

			if (!deptExist && divFirstOrgId) {
				divideDepts.value.push(userDictionary.value[divisionObj.value.unitName])

				// 汇总生产单位
				// 第一个 编辑， 非第一个新增
				if (divideDepts.value.length == 1) {
					var incomeIndex = _.findIndex(formData.value.esSummaryJson, { index: 1 })
					var profitIndex = _.findIndex(formData.value.esSummaryJson, { index: 4 })

					if (formData.value.esSummaryJson?.[incomeIndex]) {
						formData.value.esSummaryJson[incomeIndex]['firstOrgId'] = divFirstOrgId
						formData.value.esSummaryJson[incomeIndex]['content'] = divFirstOrgName
					} else {
						formData.value.esSummaryJson.unshift({
							key: 1,
							index: 1,
							type: '收入汇总（生产单位）',
							firstOrgId: divFirstOrgId,
							content: divFirstOrgName,
							money: 0,
							ratio: 0,
							sum: 0
						})
					}

					if (formData.value.esSummaryJson?.[profitIndex]) {
						formData.value.esSummaryJson[profitIndex]['firstOrgId'] = divFirstOrgId
						formData.value.esSummaryJson[profitIndex]['content'] = divFirstOrgName
					} else {
						formData.value.esSummaryJson.push({
							key: 51,
							index: 4,
							type: '效益汇总（生产单位）',
							firstOrgId: divFirstOrgId,
							content: divFirstOrgName,
							money: 0,
							ratio: 0,
							sum: 0
						})
					}
				} else {
					// 收入
					formData.value.esSummaryJson.push({
						key: 1,
						index: 1,
						type: '收入汇总（生产单位）',
						firstOrgId: divFirstOrgId,
						content: divFirstOrgName,
						money: 0,
						ratio: 0,
						sum: 0
					})

					// 效益
					formData.value.esSummaryJson.push({
						key: 51,
						index: 4,
						type: '效益汇总（生产单位）',
						firstOrgId: divFirstOrgId,
						content: divFirstOrgName,
						money: 0,
						ratio: 0,
						sum: 0
					})

					formData.value.esSummaryJson = _.orderBy(formData.value.esSummaryJson, ['index', 'key'], ['asc', 'asc'])
				}

				formData.value.esSummaryJson = formData.value.esSummaryJson.filter((v) => v.content)
				// 明细
				// 生产单位第一次添加，默认为   责任上缴（成本）
				let type = '责任上缴'
				let memo = '比例：' + (formData.value.handRate || 0) + '%'
				console.log('some', _.some(formData.value.esDetailJson, { firstOrgId: divFirstOrgId }))

				formData.value.esDetailJson.push({
					firstOrgId: divFirstOrgId,
					firstOrgName: divFirstOrgName,
					key: divideDepts.value.length ? divideDepts.value.length * 100 : 100,
					index: divideDepts.value.length ? divideDepts.value.length * 100 : 100,
					quote: 0,
					type: type,
					memo: memo,
					cost: 0,
					costSum: 0,
					profit: 0
				})
			}

			// 计算生产分工单位
			divisionObj.value = {}
			visibleDivision.value = false
		})
	}

	function divisionAdd() {
		divisionType.value = 'add'
		visibleDivision.value = true
	}

	function divisionEdit(index, row) {
		nextTick(() => {
			divisionType.value = 'edit'
			divisionObj.value = { ...row }
			divisionObj.value.rowIindex = index

			// epc 联合体
			if (leadArray.includes(row.planUnit)) {
				allowCreate.value = true
				unitOptions.value = leadOptions
			} else {
				allowCreate.value = false
				// unitOptions.value = unitUserList
				unitOptions.value = unitUserList.concat(subPersonOptions.value)
			}
			visibleDivision.value = true
		})
	}

	function divisionTypeChange(value, option) {
		// epc 联合体
		if (leadArray.includes(value)) {
			allowCreate.value = true
			unitOptions.value = leadOptions
		} else {
			allowCreate.value = false
			// unitOptions.value = unitUserList
			unitOptions.value = unitUserList.concat(subPersonOptions.value)
		}

		divisionObj.value.weight = option.key + 1
	}
	function divPlanChange(value, option) {
		divisionObj.value.planWeight = option.key
	}

	function divisionDelete(index, row) {
		nextTick(() => {
			let filteredDivision = formData.value.planDivideJson.filter((item) => item.unitName)
			if (filteredDivision?.length > 1) {
				formData.value.planDivideJson.splice(index, 1)
			} else {
				Swall('error', '请至少保留一条有效数据')
			}
		})
	}

	// 项目管理模式 是否为 epc
	// 牵头方，成员方不参与明细计算
	function setManage() {
		if (formData.value.manageType?.includes('EPC') && !formData.value.manageType?.includes('非联合体')) {
			let epcExist = formData.value.planDivideJson.some((item) => item.planUnit?.includes('项目'))
			if (!epcExist) {
				formData.value.planDivideJson.unshift(
					{
						weight: 1,
						index: 1,
						planUnit: '项目牵头方',
						planOwn: '',
						unitName: '',
						jobDescription: '',
						planMemo: ''
					},
					{
						weight: 2,
						index: 2,
						planUnit: '项目成员方',
						planOwn: '',
						unitName: '',
						jobDescription: '',
						planMemo: ''
					}
				)
			}
		} else {
			let divisionTemp = formData.value.planDivideJson.filter((item) => !item.planUnit.includes('项目'))

			formData.value.planDivideJson = divisionTemp
		}
	}

	// 投标估算明细
	function handleAdd() {
		handelType.value = 'add'
		visibleDetail.value = true
	}

	function handleEdit(index, row) {
		nextTick(() => {
			handelType.value = 'edit'
			lonelyObj.value = { ...row }
			lonelyObj.value.index = index
			visibleDetail.value = true
		})
	}

	function handleTypeChange(value, option) {
		// lonelyObj.value.weight = option.key
	}

	function handleDelete(index, row) {
		nextTick(() => {
			if (formData.value.esDetailJson?.length > 1) {
				formData.value.esDetailJson.splice(index, 1)

				// 删除明细，汇总也会变化
				handelType.value = 'edit'
				lonelyObj.value = { ...formData.value.esDetailJson[0] }
				lonelyObj.value.index = index
				saveLonelyObj()
			} else {
				Swall('error', '请至少保留一条数据')
			}
		})
	}

	function formatNumber(value) {
		// 格式化数字为两位小数显示
		if (value) {
			value = parseFloat(value).toFixed(2)
			return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		}
	}

	// 是否为投标决策管理员
	async function checkAdmin() {
		let roleId = '1809119621246193665'
		const ret = await roleApi.roleOwnUser({ id: roleId })
		if (ret?.includes(userInfo.value.id)) isAdmin.value = true
	}

	const subPersonOptions = ref([])
	async function getSubPersonnelList() {
		const ret = await subPersonnelApi.page({
			sortField: 'hireDate',
			sortOrder: 'DESCEND'
		})
		if (ret.code == 200) {
			subPersonOptions.value = ret.data.records.map((v) => {
				return {
					id: v.id,
					name: v.name,
					firstOrgName: v.dept
				}
			})
			unitOptions.value = unitUserList.concat(subPersonOptions.value)
		}
	}

	onBeforeMount(async () => {
		getSubPersonnelList()
		await checkAdmin()
		await queryLazy()
		nextTick(async () => {
			formData.value.indexDetailOption = indexDetailOption
			// 新增时 table 用初始数据
			if (!isDisabled.value) {
				// 申请部门
				formData.value.applyDept = userInfo.value.orgName
				// formData.value.handRate = '30%'

				// formData.value.planDivideJson = JSON.parse(JSON.stringify(divisionTable))
				// formData.value.esSummaryJson = JSON.parse(JSON.stringify(summaryTable))
				// formData.value.esDetailJson = []
				// formData.value.riskJson = JSON.parse(JSON.stringify(riskTable))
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
