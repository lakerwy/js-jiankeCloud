<template>
	<JkFormArea type="flow" title="合约规划" :sn="formData.sn" :disabled="isDisabled">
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
					<el-select v-model="formData.contractType" :disabled="userInfo.category != 'DEPT'" @change="setContractType">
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
						placeholder="中标通知书、中标清单、联合体协议书、拟签订合同书等"
					></XnNewUpload>
				</jk-form-item>
			</tr>
		</jk-form>
		<h4>项目生产分工</h4>
		<el-table
			:data="formData.planDivideJson"
			border
			class="mb-1"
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
		<el-text type="danger">
			各单位职责说明: <br />
			1.内部牵头生产部门、内部协同生产部门、合作单位，请填写仅本单位项目产值划分及成本测算 <br />
			2.内部牵头生产部门，请填写进度计划及招采计划
		</el-text>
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
										:label="item.id > 10 ? `${item.name} - ${item.firstOrgName}` : item.firstOrgName"
										:value="item.id"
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
		<h4 class="mt-3">项目产值划分及成本测算</h4>
		<el-form :disabled="isBoth">
			<el-table
				:data="formData.esSummaryJson"
				border
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				size="small"
				:span-method="detailSpanMethod"
			>
				<el-table-column label="生产单位" prop="firstOrgName"></el-table-column>
				<el-table-column prop="quote">
					<template #header>
						<div>产值</div>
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
				<el-table-column label="责任上缴基数比例(%)" prop="baseState"> </el-table-column>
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
				<el-table-column prop="baseMoneny" :formatter="formatterBase">
					<template #header>
						<div>责任上缴金额</div>
						<div>(元，含税）</div>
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
						<a-select v-model:value="lonelyObj.firstOrgName" :disabled="handelType == 'edit'">
							<a-select-option
								:value="i.firstOrgName"
								:key="index"
								v-for="(i, index) in divideDepts"
								:disabled="isDisabled && !isAdmin && userInfo.firstOrgName != i.firstOrgName"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="产值（元，含税）">
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							v-model:value="lonelyObj.quote"
							style="width: 100%"
						/>
					</a-form-item>
					<a-form-item label="责任上缴计算基数%">
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							v-model:value="lonelyObj.baseState"
							style="width: 100%"
						/>
					</a-form-item>
					<a-form-item label="费用类型">
						<a-select v-model:value="lonelyObj.type">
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
		<jk-form v-if="!isDisabled || isAdmin">
			<tr>
				<jk-form-item label="收入合计(元，含税)">
					<a-input-number
						:controls="false"
						:bordered="false"
						disabled
						v-model:value="formData.totalQuote"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						style="width: 100%"
					/>
				</jk-form-item>
				<jk-form-item label="成本合计(元，含税)">
					<a-input-number
						:controls="false"
						:bordered="false"
						disabled
						v-model:value="formData.totalCost"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						style="width: 100%"
					/>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="责任上缴金额合计(元，含税)">
					<a-input-number
						:controls="false"
						:bordered="false"
						disabled
						v-model:value="formData.totalBaseState"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						style="width: 100%"
					/>
				</jk-form-item>
				<jk-form-item label="利润合计(元，含税)">
					<a-input-number
						:controls="false"
						:bordered="false"
						disabled
						v-model:value="formData.totalProfit"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						style="width: 100%"
					/>
				</jk-form-item>
			</tr>
		</jk-form>
		<el-form :disabled="isBoth">
			<h4>进度计划</h4>
			<jk-form style="margin-bottom: 0">
				<tr>
					<jk-form-item label="项目名称">
						<el-input placeholder="" v-model="formData.prjName" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="牵头生产单位">
						<el-input placeholder="" v-model="formData.prjLeader" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="项目总负责人" required>
						<UserSelect v-model="formData.generalLeader" :isMultiple="false" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同约定开工日期" required>
						<el-date-picker
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
							v-model="formData.contractStartDate"
							type="date"
							placeholder="请选择日期"
						/>
					</jk-form-item>
					<jk-form-item label="合同约定竣工日期" required>
						<el-date-picker
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
							v-model="formData.contractEndDate"
							:disabled-date="disabledDate"
							type="date"
							placeholder="请选择日期"
						/>
					</jk-form-item>
					<jk-form-item label="合同总工期（日历天）">
						<el-input placeholder="" v-model="formData.contractPlanDay" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="计划开工日期">
						<el-input placeholder="" v-model="formData.startDate" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="计划竣工日期">
						<el-input placeholder="" v-model="formData.endDate" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="计划总工期（日历天）">
						<el-input placeholder="" v-model="formData.planDay" disabled></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<JkNewTable
				class="tableArea"
				size="small mb-4"
				v-model="formData.esDetailJson"
				:columns="esDetailColumn"
				isAddColumn
			></JkNewTable>
			<h4>招采计划</h4>
			<JkNewTable
				class="tableArea"
				size="small mb-4"
				v-model="formData.riskJson"
				:columns="riskColumn"
				:span-method="riskSpanMethod"
			></JkNewTable>
			<el-dialog title="添加/编辑招采计划内容" width="700px" v-model="visibleRisk" @closed="riskClose">
				<a-form :labelCol="{ style: { width: '180px' } }">
					<a-form-item label="工作内容分解" required>
						<a-select v-model:value="riskObj.workContent" @change="riskChange">
							<a-select-option
								v-for="(item, index) in workContentOption"
								:key="index"
								:value="item.workContent"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="计划分包单位名称" required>
						<a-input v-model:value="riskObj.subcontractor" placeholder=""></a-input>
					</a-form-item>
					<a-form-item label="计划分包单位工作内容" required>
						<a-input v-model:value="riskObj.subWorkcontent" placeholder=""></a-input>
					</a-form-item>
					<a-form-item label="计划分包金额（含税，元）" required>
						<a-input v-model:value="riskObj.planAmount" placeholder=""></a-input>
					</a-form-item>
					<a-form-item label="计划发起招标需求时间" required>
						<a-date-picker
							format="YYYY-MM-DD"
							valueFormat="YYYY-MM-DD"
							v-model:value="riskObj.planStartDate"
							placeholder="请选择日期"
							style="width: 100%"
						/>
					</a-form-item>
					<a-form-item label="计划分包签约时间" required>
						<a-date-picker
							format="YYYY-MM-DD"
							valueFormat="YYYY-MM-DD"
							v-model:value="riskObj.planSignDate"
							placeholder="请选择日期"
							style="width: 100%"
						/>
					</a-form-item>
					<a-form-item label="计划分包开工/供货时间" required>
						<a-date-picker
							format="YYYY-MM-DD"
							valueFormat="YYYY-MM-DD"
							v-model:value="riskObj.planSupplyDate"
							placeholder="请选择日期"
							style="width: 100%"
						/>
					</a-form-item>
					<a-form-item label="属性" required>
						<a-select v-model:value="riskObj.property">
							<a-select-option v-for="(item, index) in supplyOption" :key="index" :value="item.label"></a-select-option>
						</a-select>
					</a-form-item>
				</a-form>
				<template #footer>
					<div class="dialog-footer">
						<el-button size="default" @click="visibleRisk = false">取 消</el-button>
						<el-button size="default" type="primary" @click="saveRiskObj()">确 定</el-button>
					</div>
				</template>
			</el-dialog>
		</el-form>
	</JkFormArea>
	<!-- 查看立项 -->
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import UserSelect from '@/views/honor/component/userSelect.vue'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import _ from 'lodash'
	import bidDecisionApi from '@/api/recruitment/bidDecisionApi'
	import projectApi from '@/api/info/projectApi'
	import { processStatus } from '@/utils/constants'
	import { ElMessage } from 'element-plus'
	import { Swall } from '@/utils/common'
	import { unitUsers, divisionTable, useRiskColumn, getBidDays, supplyOption, rules } from './biddingDecision.jsx'
	import subPersonnelApi from '@/api/hr/subPersonnelApi'
	import roleApi from '@/api/sys/roleApi'
	import moment from 'moment'
	import { indexDetailOption } from '@/views/flw/customform/recruitment/index'

	const userInfo = ref(tool.data.get('USER_INFO'))
	const userDictionary = ref(tool.data.get('userDictionary'))
	const allUserList = ref(tool.data.get('allUserList'))
	const unitUserList = allUserList.value.filter((item) => unitUsers.includes(item.name))
	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)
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
	const formData = ref({
		esSummaryJson: [],
		esDetailJson: [],
		riskJson: []
	})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				if (newVal) formData.value = _.cloneDeep(newVal)
				// 深拷贝 初始化数据
				formData.value.planDivideJson = formData.value.planDivideJson
					? formData.value.planDivideJson
					: _.cloneDeep(divisionTable)
				formData.value.esDetailJson = formData.value.esDetailJson ? formData.value.esDetailJson : []
				formData.value.esSummaryJson = formData.value.esSummaryJson ? formData.value.esSummaryJson : []
				formData.value.riskJson = formData.value.riskJson ? formData.value.riskJson : []
				console.log(formData.value, 'formData.value')
			})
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
				})
			}
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => formData.value.esSummaryJson,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					let totalQuote = 0,
						totalCost = 0,
						totalBaseState = 0,
						totalProfit = 0
					formData.value.esSummaryJson.forEach((itme, index) => {
						totalCost += itme.cost || 0
						if (itme.cost && itme.baseState) totalBaseState += (itme.cost * itme.baseState) / 100
						if (index == 0 || (index > 0 && itme.quote !== formData.value.esSummaryJson[index - 1].quote)) {
							totalQuote += itme.quote || 0
							totalProfit += itme.profit || 0
						}
					})
					formData.value.totalQuote = totalQuote || ''
					formData.value.totalCost = totalCost || ''
					formData.value.totalBaseState = totalBaseState || ''
					formData.value.totalProfit = totalProfit || ''
				})
			}
		},
		{ deep: true, immediate: true }
	)
	watchEffect(() => {
		formData.value.contractPlanDay = getBidDays(formData.value.contractStartDate, formData.value.contractEndDate)
	})
	const workContentOption = ref([])
	watch(
		() => formData.value.esDetailJson,
		(newVal, oldVal) => {
			nextTick(() => {
				if (newVal?.length) {
					let startDate = '',
						endDate = ''
					let tempArray = []
					formData.value.esDetailJson.forEach((item, index) => {
						if (item.startDate) {
							if (!startDate) startDate = item.startDate
							startDate = moment(startDate).isBefore(moment(item.startDate)) ? startDate : item.startDate
						}
						if (item.endDate) {
							if (!endDate) endDate = item.endDate
							endDate = moment(endDate).isAfter(moment(item.endDate)) ? endDate : item.endDate
						}
						tempArray.push({
							...item,
							weight: index
						})
					})
					workContentOption.value = tempArray
					console.log(workContentOption.value, 'workContentOption.value')
					formData.value.startDate = startDate
					formData.value.endDate = endDate
					formData.value.planDay = getBidDays(startDate, endDate)
				}
			})
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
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
			tool.checkRequired(checkRules, formData.value)
			formDataFmt.value = {
				...formData.value
			}
			/*// 标前风险识别
			formData.value.esSummaryJson.forEach((item) => {
				tool.checkRequired(['firstOrgName', 'quote', 'type', 'baseState', 'cost'], item)
			})
			if (!isDisabled.value) {
				let tempRules = [
					{ label: '项目总负责人', prop: 'generalLeader' },
					{ label: '合同约定开工日期', prop: 'contractStartDate' },
					{ label: '合同约定竣工日期', prop: 'contractEndDate' }
				]
				tool.checkRequired(tempRules, formData.value)
				formData.value.esDetailJson.forEach((item) => {
					tool.checkRequired(['workContent', 'startDate', 'endDate', 'subCompany', 'charger', 'designer'], item)
				})
				formData.value.riskJson.forEach((item) => {
					tool.checkRequired(
						[
							'workContent',
							'subcontractor',
							'subWorkcontent',
							'planAmount',
							'planStartDate',
							'planSignDate',
							'planSupplyDate',
							'property'
						],
						item
					)
				})
			}*/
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
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			let formTemp = { ...formDataFmt.value }
			formTemp.processInstanceId = value
			delete formTemp.status
			delete formTemp.auditorId
			const ret = isDisabled.value ? await bidDecisionApi.edit(formTemp) : await bidDecisionApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				await processApi.processEnd([{ id: value }])
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const disabledDate = (time) => {
		if (formData.value.contractStartDate) return time.getTime() < new Date(formData.value.contractStartDate).getTime()
	}
	function detailDisabledDate(time, index) {
		if (formData.value.esDetailJson[index]?.startDate) {
			return time.getTime() < new Date(formData.value.esDetailJson[index]?.startDate).getTime()
		}
	}
	// 战略发展
	function setTag(item) {
		if (item == '否') {
			formData.value.tag = ''
		}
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
	// 项目流水号
	const processDetailRef = ref()
	function toDetail(id) {
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('该立项为旧数据未经过流程，无详细信息')
		}
	}
	// 项目管理模式 是否为 epc ---牵头方，成员方不参与明细计算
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
	const contractorDict = {
		直管: '顾问联系人',
		非直管: '合作方联系人',
		分公司: '分公司联系人'
	}
	function labelContractor() {
		return contractorDict[formData.value.contractType] || '分公司联系人'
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
	// 项目生产分工
	const allowCreate = ref(false)
	const leadArray = ['项目牵头方', '项目成员方']
	const lonelyObj = ref({})
	const divisionObj = ref({})
	const visibleDetail = ref(false)
	const visibleDivision = ref(false)
	const unitOptions = ref([])
	unitOptions.value = unitUserList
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
	const divisionType = ref('')
	function divisionAdd() {
		divisionType.value = 'add'
		visibleDivision.value = true
	}
	const divideDepts = ref([])
	const divideSummaryDict = ref({})
	function saveDivisionObj() {
		nextTick(() => {
			if (!divisionObj.value.planUnit) {
				Swall('error', '请选择单位类型')
				return
			}
			if (divisionObj.value.planUnit == '项目牵头方') formData.value.prjLeader = divisionObj.value.unitName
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
				// 生产单位第一次添加，默认为   责任上缴（成本）
				let type = '责任上缴'
				console.log('some', _.some(formData.value.esSummaryJson, { firstOrgId: divFirstOrgId }))
				formData.value.esSummaryJson.push({
					firstOrgId: divFirstOrgId,
					firstOrgName: divFirstOrgName,
					key: divideDepts.value.length ? divideDepts.value.length * 100 : 100,
					index: divideDepts.value.length ? divideDepts.value.length * 100 : 100,
					quote: 0,
					type: type,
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
			console.log(subPersonOptions.value, 'subPersonOptions')
			unitOptions.value = unitUserList.concat(subPersonOptions.value)
		}
	}
	//------------------------- 投标估算（明细）
	const isAdmin = ref(false)
	// 是否为投标决策管理员
	async function checkAdmin() {
		let roleId = '1809119621246193665'
		const ret = await roleApi.roleOwnUser({ id: roleId })
		if (ret?.includes(userInfo.value.id)) isAdmin.value = true
	}
	const detailDict = ref({})
	function detailSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['firstOrgName', 'quote', 'costSum', 'profit']
		const prevRow = formData.value.esSummaryJson[rowIndex - 1] //上一行数据

		// 审核时 非管理员
		if (isDisabled.value && !isAdmin.value && userInfo.value.firstOrgName != row['firstOrgName']) {
			return [0, 0] //项目产值划分及成本测算--没有值的话注释这里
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
	function formatNumber(value) {
		// 格式化数字为两位小数显示
		if (value) {
			value = parseFloat(value).toFixed(2)
			return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		}
	}
	const handelType = ref('')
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
	function handleDelete(index, row) {
		nextTick(() => {
			if (formData.value.esSummaryJson?.length > 1) {
				formData.value.esSummaryJson.splice(index, 1)

				// 删除明细，汇总也会变化
				handelType.value = 'edit'
				lonelyObj.value = { ...formData.value.esSummaryJson[0] }
				lonelyObj.value.index = index
				saveLonelyObj()
			} else {
				Swall('error', '请至少保留一条数据')
			}
		})
	}
	function saveLonelyObj() {
		nextTick(() => {
			// 所有生产部门
			let orgNames = formData.value.planDivideJson.map((v) => userDictionary.value[v.unitName]?.firstOrgName)
			orgNames = _.compact(orgNames)
			// 筛选出最大的 key
			var orgFilterd = _.filter(formData.value.esSummaryJson, { firstOrgName: lonelyObj.value.firstOrgName })
			let objQuote = orgFilterd[0]?.quote || 0
			formData.value.esSummaryJson.map((item) => {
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
				formData.value.esSummaryJson.push(lonelyObj.value)
			} else if (handelType.value === 'edit') {
				formData.value.esSummaryJson[lonelyObj.value.index] = lonelyObj.value
			}
			// 明细单位变化，分工单位也要变化
			// 分工 -> 明细
			let detailTemp = formData.value.esSummaryJson.filter(
				(item) => orgNames.includes(item.firstOrgName) && item.firstOrgName
			)
			// 明细 费用合计 costSum，利润额 profit
			let detailGrouped = _.groupBy(detailTemp, 'firstOrgName')
			let detailGroupedCost = _.map(detailGrouped, (items, firstOrgName) => ({
				firstOrgName,
				costSum: _.sumBy(items, 'cost')
			}))
			let detailCostDict = _.keyBy(detailGroupedCost, 'firstOrgName')
			formData.value.esSummaryJson = detailTemp.map((item) => {
				let costSum = detailCostDict[item.firstOrgName]?.costSum || 0
				item.costSum = costSum
				item.profit = item.quote - costSum
				return item
			})
			// 排序
			formData.value.esSummaryJson = _.orderBy(formData.value.esSummaryJson, ['firstOrgName', 'key'], ['asc', 'asc'])
			let groupedDetail = _.groupBy(formData.value.esSummaryJson, 'firstOrgName')
			let divideSummaryUniq = _.uniqBy(formData.value.esSummaryJson, 'firstOrgName')
			let quoteSum = _.sumBy(divideSummaryUniq, 'quote')
			let profitSum = _.sumBy(divideSummaryUniq, 'profit')
			// 计算收入 比例，合计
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
			let groupeCost = formData.value.esSummaryJson
			let groupeCostSum = _.sumBy(groupeCost, 'cost')
			// 上缴汇总的合计
			let groupeHand = formData.value.esSummaryJson.filter(
				(item) => item.type == '责任上缴' || item.type == '技术服务费'
			)
			let groupeHandSum = _.sumBy(groupeHand, 'cost')
			let groupedType = _.groupBy(formData.value.esSummaryJson, 'type')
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
			// 重置
			lonelyObj.value = {}
			visibleDetail.value = false
		})
	}
	//-------------进度计划及招采计划
	const visibleRisk = ref(false)
	const riskObj = ref({})
	const riskType = ref('')
	function riskChange(value, option) {
		riskObj.value.weight = option.key
	}
	function riskAdd() {
		visibleRisk.value = true
		riskType.value = 'add'
	}
	function riskEdit(index, row) {
		riskObj.value = { ...row }
		riskType.value = 'edit'
		riskObj.value.index = index
		visibleRisk.value = true
	}
	function riskDelete(index, row) {
		nextTick(() => {
			if (formData.value.riskJson?.length > 1) {
				formData.value.riskJson.splice(index, 1)
			} else {
				Swall('error', '请至少保留一条有效数据')
			}
		})
	}
	function riskClose() {
		riskObj.value = {}
	}
	function saveRiskObj() {
		const filterDetail = formData.value.esDetailJson.filter((item) => item.workContent == riskObj.value.workContent)
		if (filterDetail?.length) {
			riskObj.value.subCompany = filterDetail[0].subCompany || ''
			riskObj.value.charger = filterDetail[0].charger || ''
		}
		// 筛选出最大的 key
		if (riskType.value === 'add') {
			formData.value.riskJson.push({ ...riskObj.value })
		} else if (riskType.value === 'edit') {
			formData.value.riskJson[riskObj.value.weight] = riskObj.value
		}
		formData.value.riskJson = _.orderBy(formData.value.riskJson, ['weight'], ['asc'])
		riskObj.value = {}
		visibleRisk.value = false
	}
	const { riskColumn, esDetailColumn } = useRiskColumn({ riskAdd, riskEdit, riskDelete, detailDisabledDate })
	function formatterBase(row) {
		if (row.baseState && row.cost) {
			return formatNumber((row.cost * row.baseState) / 100)
		}
		return row.baseState
	}
	function riskSpanMethod({ row, column, rowIndex, columnIndex }) {
		const fields = ['workContent']
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, formData.value.riskJson)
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
