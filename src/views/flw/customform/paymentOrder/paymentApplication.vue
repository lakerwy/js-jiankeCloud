<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>项目款拨付申请单（工程）</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">
							<el-checkbox v-model="formData.type" size="large" :disabled="isDisabled"> 施工项目</el-checkbox>
						</div>
						<div class="top-area" flex="cross:center">拨付申请单编号：{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<payment :disabled="isDisabled" @onBack="back" @dataBack="dataBack" :value="formData"></payment>
			<el-form ref="formRef" :model="formData" :disabled="isDisabled">
				<h4>本次收款 Collection this time</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">日期</div>
								</td>
								<td>
									<el-date-picker
										format="YYYY-MM-DD"
										value-format="YYYY-MM-DD"
										v-model="formData.skDate"
										type="date"
										size="small"
										placeholder="请选择日期"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">金额</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.skAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">管理费费率</div>
								</td>
								<td class="billing">
									<el-input placeholder="" v-model="formData.skRate">
										<template #suffix> % </template>
									</el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">累计收款金额</div>
								</td>
								<td>{{ skLjAmount || 0 }}元</td>
								<td class="table-cell">
									<div class="static-content-item">累计开票金额</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.skLjkpAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>

								<td class="table-cell">
									<div class="static-content-item">本次管理费金额</div>
								</td>
								<td>{{ skManageAmount || 0 }}元</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>
								<td colspan="5">
									<el-input placeholder="" v-model="formData.skMemo" type="textarea" :rows="2"> </el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<h4>项目付款扣款信息 Project payment deduction information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">关联结算单：</div>
								</td>
								<td>
									<el-select filterable v-model="formData.settleNo" @change="setSettleCollectionList">
										<el-option
											v-for="item in settlePayListOpitions"
											:key="item.id"
											:label="item.settleNo"
											:value="item.settleNo"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">拨付款性质</div>
								</td>
								<td colspan="2">
									<el-select v-model="formData.thisNature" placeholder="请选择">
										<el-option label="预付款" value="预付款" />
										<el-option label="进度款" value="进度款" />
										<el-option label="尾款" value="尾款" />
									</el-select>
								</td>

								<td class="table-cell">
									<div class="static-content-item">累计收取管理费</div>
								</td>
								<td style="width: 150px">{{ fkLjManageAmount || 0 }}元</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">累计收取税差</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.fkLjTaxAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">累计收取签字费</div>
								</td>
								<td colspan="2" class="billing">
									<a-input-number
										v-model:value="formData.fkLjSignAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计工程罚款</div>
								</td>
								<td>
									{{ fkLjFineAmount || 0 }}元
									<!-- <el-input placeholder="" v-model="formData.fkLjFineAmount"> </el-input> -->
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">累计扣取保证金</div>
								</td>
								<td>
									{{ fkLjGuaranteeAmount || 0 }}元
									<!-- <el-input placeholder="" v-model="formData.fkLjGuaranteeAmount"> </el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">其他扣罚款<br />累计金额</div>
								</td>

								<td>
									{{ fkLjOtherAmount || 0 }}元
									<!-- <el-input placeholder="" v-model="formData.fkLjOtherAmount"> </el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">前期累计拨付金额</div>
								</td>
								<td colspan="2">
									{{ fkLjPreAmount || 0 }}元
									<!-- <el-input placeholder="" v-model="formData.fkLjPreAmount"> </el-input> -->
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">小计</div>
								</td>
								<td colspan="3">
									{{ fkTotalAmount || 0 }}元
									<!-- <el-input placeholder="" v-model="formData.fkTotalAmount"> </el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次<br />可拨付金额</div>
								</td>
								<td colspan="2">
									{{ thisAllowAmount || 0 }}元
									<!-- <el-input placeholder="" v-model="formData.thisAllowAmount"> </el-input> -->
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>项目基本情况 Basic information of the project</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">项目形象进度</div>
								</td>
								<td colspan="2" style="width: 25%">
									<el-input placeholder="" v-model="formData.xmProgress">
										<template #suffix> % </template>
									</el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">进度结算金额</div>
								</td>
								<td colspan="2" class="billing" style="width: 25%">
									<a-input-number
										v-model:value="formData.xmProgressAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">进度应收款</div>
								</td>
								<td colspan="2" class="billing" style="width: 25%">
									{{ xmReceiveAmount || 0 }}
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<h4>申请付款信息 Request payment information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">计划付款单编号：</div>
								</td>
								<td>
									<el-select filterable v-model="formData.planNo" @change="setPlanCollectionList">
										<el-option
											v-for="(item, index) in planPayListOpitions"
											:key="item.id"
											:label="item.planNo"
											:value="item.planNo"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">款项性质</div>
								</td>
								<td>
									<el-select v-model="formData.nature" placeholder="请选择">
										<el-option label="预付款" value="预付款" />
										<el-option label="进度款" value="进度款" />
										<el-option label="尾款" value="尾款" />
									</el-select>
								</td>
								<!-- <td class="table-cell">
									<div class="static-content-item">本次收款单位编号</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.contractNo"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">合同名称</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.contractName"> </el-input>
								</td> -->
								<!-- </tr>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">合同金额</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.contractAmount"> </el-input>
								</td> -->
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">本次申请<br />金额合计</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.thisApplyAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
							</tr>
							<tr></tr>
						</tbody>
					</table>
				</div>
				<div class="table-container" v-for="(item, index) in formData.planCollectionList">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">分包合同编号</div>
								</td>
								<td>
									<el-select disabled v-model="item.subContractNo" placeholder="" @change="setSubInfo(item, index)">
										<el-option
											v-for="item in subOptions"
											:key="item.value"
											:label="item.contractNo"
											:value="item.contractNo"
										></el-option>
									</el-select>
								</td>

								<td class="table-cell">
									<div class="static-content-item">分包金额</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="item.subContractAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										disabled
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">分包合同名称</div>
								</td>
								<td>
									<el-input disabled size="large" type="text" clearable v-model="item.subContractName"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">收款单位编码</div>
								</td>
								<td>
									<el-input disabled placeholder="" v-model="item.unitCode"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">收款单位名称</div>
								</td>
								<td colspan="3">
									<el-input disabled placeholder="" v-model="item.unitName"> </el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">发票金额</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="item.fpLjAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										disabled
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">已支付金额</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="item.fpZfAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										disabled
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">已开票未付金额</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="item.fpWfAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										disabled
									/>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">开户行</div>
								</td>
								<td colspan="3">
									<el-input disabled placeholder="" v-model="item.bankName"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">银行账号</div>
								</td>
								<td colspan="3">
									<el-input disabled v-model="item.bankNo" :controls="false"> </el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">款项内容</div>
								</td>
								<td colspan="3">
									<el-input disabled placeholder="" v-model="item.content"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次拨付金额</div>
								</td>
								<td colspan="3" class="billing">
									<a-input-number
										v-model:value="item.jhfkAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										disabled
									/>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">附件</div>
								</td>
								<td colspan="7">
									<XnNewUpload v-model="item.attach" :disabled="true"></XnNewUpload>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
			<el-form ref="formRef" :model="formData" :disabled="isApproval">
				<h4>部门审批 Department approval</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">行政部</div>
								</td>
								<td colspan="7">
									<div style="float: left; color: #a8abb2; margin: 5px 0 0 5px">意见：</div>
									<el-input type="textarea" v-model="formData.xzIdea" :rows="3"> </el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell" rowspan="2">
									<div class="static-content-item">工程总承包<br />事业部</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次工程罚款金额</div>
								</td>
								<td colspan="2" class="billing">
									<a-input-number
										v-model:value="formData.gczcFineAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次保证金扣款</div>
								</td>
								<td colspan="3" class="billing">
									<a-input-number
										v-model:value="formData.gczcGuaranteeAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">意见</div>
								</td>
								<td colspan="6" class="billing">
									<el-input v-model="formData.gczcIdea" type="textarea" :rows="4"> </el-input>
								</td>
							</tr>
							<!-- <td colspan="2">
									<el-input placeholder="" v-model="formData"> <template #prefix>商务经理：</template></el-input>
								</td>
								<td colspan="2">
									<el-input placeholder="" v-model="formData"> <template #prefix>项目经理：</template></el-input>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData"> <template #prefix>事业部负责人： </template></el-input>
								</td> -->

							<tr>
								<td
									class="table-cell"
									rowspan="6"
									style="writing-mode: vertical-rl; letter-spacing: 5px; padding: 10px"
								>
									<div class="static-content-item">资产财务中心</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">工资预留</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.cwWageAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">合同未归档扣款</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.cwContractFineAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">资金占用费扣款</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.cwFundFineAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">小计</div>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">五险一金</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.cwFiveAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">保底额清算扣款</div>
								</td>
								<td colspan="3" class="billing">
									<a-input-number
										v-model:value="formData.cwQsFineAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>

								<td rowspan="2">{{ deducTotal || 0 }}元</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">残保预留</div>
								</td>
								<td class="billing">
									<a-input-number
										v-model:value="formData.cwDisaFineAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">其他扣款</div>
								</td>
								<td colspan="3" class="billing">
									<a-input-number
										v-model:value="formData.cwOtherFineAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">审定本次拨付金额</div>
								</td>
								<td colspan="2" class="billing">
									<a-input-number
										v-model:value="formData.cwAuditAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次收取管理费审定金额</div>
								</td>
								<td colspan="3" class="billing">
									<a-input-number
										v-model:value="formData.cwManageAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">意见</div>
								</td>
								<td colspan="6" class="billing">
									<el-input v-model="formData.cwIdea" type="textarea" :rows="4"> </el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div flex="main:justify">
					<h4>出纳支付信息 Teller payment information</h4>
					<el-button type="primary" @click="addPay('allotmentCnList')" :disabled="false">添加</el-button>
				</div>

				<div class="table-container">
					<table class="table-layout" style="position: relative; margin-bottom: 5px">
						<tbody>
							<template v-for="(item, index) in formData.allotmentCnList">
								<tr>
									<td class="table-cell" style="height: 40px">
										<div class="static-content-item">收款单位编号</div>
									</td>
									<td>
										<el-select
											value-key="id"
											v-model="item.unitCode"
											@change="
												(value) => {
													handleUnitCode(value, index)
												}
											"
										>
											<el-option
												v-for="(item, planIndex) in formData.planCollectionList"
												:key="planIndex"
												:label="item.unitCode"
												:value="item"
											></el-option>
										</el-select>

										<!-- <el-input placeholder="" v-model="item.unitCode"></el-input> -->
									</td>
									<td class="table-cell" style="height: 40px">
										<div class="static-content-item">收款单位名称</div>
									</td>
									<td>
										<el-input placeholder="" v-model="item.unitName"></el-input>
									</td>
									<td class="table-cell" style="height: 40px">
										<div class="static-content-item">本次付款合同编号</div>
									</td>
									<td>
										<el-input placeholder="" v-model="item.contractNo"></el-input>
									</td>
								</tr>
								<tr style="margin-bottom: 5px">
									<td class="table-cell" style="height: 40px">
										<div class="static-content-item">合同名称</div>
									</td>
									<td>
										<el-input placeholder="" v-model="item.contractName"></el-input>
									</td>
									<td class="table-cell" style="height: 40px">
										<div class="static-content-item">实际付款金额</div>
									</td>
									<td>
										<a-input-number
											v-model:value="item.realAmount"
											:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
											:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
											:bordered="false"
											addon-after="元"
											:controls="false"
											size="large"
											:disabled="isApproval"
										/>
									</td>
									<td class="table-cell" style="height: 40px">
										<div class="static-content-item">实际付款日期</div>
									</td>
									<td>
										<el-date-picker
											format="YYYY-MM-DD HH:mm:ss"
											value-format="YYYY-MM-DD HH:mm:ss"
											v-model="item.realDate"
											type="datetime"
											size="small"
											placeholder="请选择日期"
										/>
									</td>
									<div class="delIcon" v-if="!isApproval">
										<delete-outlined @click="delPayment(index, 'allotmentCnList')" />
									</div>
								</tr>

								<tr style="height: 5px"></tr>
							</template>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">本次实际付款<br />金额合计</div>
								</td>
								<td colspan="7" class="billing">
									<a-input-number
										v-model:value="formData.cnRealTotalAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import payment from '@/views/flw/customform/paymentOrder/contract.vue'
	import planApi from '@/api/prjPayment/plan'
	import settleApi from '@/api/prjPayment/settle'
	import tool from '@/utils/tool'
	import { ElMessage } from 'element-plus'
	import SnowflakeId from 'snowflake-id'
	import { processCopy } from '@/utils/index'

	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const subOptions = ref()
	const formData = ref({
		type: false,
		cwWageAmount: 0,
		cwContractFineAmount: 0,
		cwFundFineAmount: 0,
		cwFiveAmount: 0,
		cwQsFineAmount: 0,
		cwDisaFineAmount: 0,
		cwOtherFineAmount: 0
	})

	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		recordData: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		}
	})

	//分割千分位
	function thousandBitSeparator(num) {
		return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	function setAttach(val, refName) {
		formData.value[`${refName}`] = val
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal && newVal.accumulativeTotal) {
				nextTick(() => {
					formData.value = newVal
					accumulativeTotal.value = formData.value.accumulativeTotal
				})
			}
		},
		{ deep: true, immediate: true }
	)
	//组件传参
	function back(val) {
		subOptions.value = val
	}
	function dataBack(val) {
		formData.value = Object.assign(formData.value, val)
		formData.value.xmContractNo = val.contractNo
		formData.value.xmContractName = val.contractName
		formData.value.xmContractAmount = val.contractAmount
		formData.value.xmCompleteAmount = val.completeAmount
		formData.value.xmCompleteAmount = val.completeAmount
		accumulative()
		getOptions()
	}
	//获取选项
	async function getOptions() {
		let pre = await planApi.planList({ contractNo: formData.value.xmContractNo })
		let res = await settleApi.settleList({ contractNo: formData.value.xmContractNo })
		planPayListOpitions.value = pre.data
		settlePayListOpitions.value = res.data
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

	//付款单列表
	const planPayListOpitions = ref([])
	const settlePayListOpitions = ref([])

	async function setPlanCollectionList(item) {
		let pre = planPayListOpitions.value.find((v) => v.planNo == item)

		let name = [
			'contractNo',
			'contractAmount',
			'contractName',
			'sealDate',
			'filingDate',
			'startDate',
			'endDate',
			'ctmName',
			'ctmCode',
			'termLimit',
			'prjAddress',
			'completeAmount',
			'completeAttach',
			'completeMemo',
			'clause'
		]
		name.forEach((item) => {
			formData.value[item] = pre[item]
		})
		let planRes = await planApi.planList({ contractNo: formData.value.xmContractNo })
		let allotmentRes = await allotmentApi.allotmentList({ contractNo: formData.value.xmContractNo })
		let fqAmountList = {}
		let invoiceList = {}
		pre.planCollectionList.map((v) => {
			fqAmountList[v.unitCode] = 0
			invoiceList[v.unitCode] = 0
			planRes.data.map((i) => {
				i.planInvoiceList.map((j) => {
					if (v.unitCode == j.unitCode) {
						fqAmountList[j.unitCode] += j.fpAmount * j.page
					}
				})
			})

			allotmentRes.data.map((i) => {
				i.allotmentCnList.map((j) => {
					if (v.unitCode == j.unitCode) {
						invoiceList[j.unitCode] += Number(j.realAmount)
					}
				})
			})
		})
		formData.value.planCollectionList = pre.planCollectionList.map((v) => {
			Object.keys(fqAmountList).forEach((item) => {
				if (item == v.unitCode) {
					v.fpLjAmount = fqAmountList[item].toFixed(2)
				}
			})
			Object.keys(invoiceList).forEach((item) => {
				if (item == v.unitCode) {
					v.fpZfAmount = invoiceList[item].toFixed(2)
				}
			})
			v.fpWfAmount = ((v.fpLjAmount ? v.fpLjAmount : 0) - (v.fpZfAmount ? v.fpZfAmount : 0)).toFixed(2)
			return v
		})
	}
	function handleUnitCode(item, index) {
		formData.value.allotmentCnList[index] = {
			id: formData.value.allotmentCnList[index].id,
			unitCode: item.unitCode,
			unitName: item.unitName,
			contractNo: item.subContractNo,
			contractName: item.subContractName
		}
	}
	function addPay(type) {
		formData.value[type].push({
			id: snowflake.generate()
		})
	}
	function delPayment(index, type) {
		if (formData.value[type].length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value[type].splice(index, 1)
	}

	async function setSettleCollectionList(item) {}

	const accumulativeTotal = ref({
		fkLjPreAmount: 0, //累计实际付款金额 al
		fkLjManageAmount: 0, //累计管理费金额 al   fkLjManageAmount
		fkLjTaxAmount: 0, // 累计 实际收取税差  se
		fkLjSignAmount: 0, //累计收取签字费金额 se
		fkLjFineAmount: 0, //累计工程罚款金额 se
		fkLjGuaranteeAmount: 0, // 累计保证金扣款
		fkLjOtherAmount: 0, //其他扣罚款累计金额
		skLjAmount: 0 //累计收款金额
	})
	//累计属性
	async function accumulative() {
		let settleRes = await settleApi.settleList({ contractNo: formData.value.xmContractNo })
		let settleInvoiceList = await settleApi.invoiceList({ contractNo: formData.value.xmContractNo })

		let allotmentRes = await allotmentApi.allotmentList({ contractNo: formData.value.xmContractNo })
		let total = {
			fkLjPreAmount: 0, //本次实际付款金额
			fkLjManageAmount: 0, //本次管理费金额
			fkLjTaxAmount: 0, // 本次实际收取税差
			fkLjSignAmount: 0, //本次收取签字费金额
			fkLjFineAmount: 0, //本次工程罚款金额
			fkLjGuaranteeAmount: 0, //本次保证金扣款
			fkLjOtherAmount: 0, //其他扣罚款累计金额
			skLjAmount: 0, //累计收款金额
			skLjkpAmount: 0 //累计开票金额
		}
		allotmentRes.data.map((v) => {
			v.allotmentCnList.map((j) => {
				total.fkLjPreAmount += j.realAmount
			})
			total.fkLjManageAmount += v.skManageAmount
			total.fkLjFineAmount += v.gczcFineAmount
			total.fkLjGuaranteeAmount += v.gczcGuaranteeAmount
			total.fkLjOtherAmount += v.cwTotalAmount
			total.skLjAmount += v.skAmount
		})
		settleRes.data.map((v) => {
			total.fkLjTaxAmount += v.cwbSsThisAmount
			total.fkLjSignAmount += v.zsbCurrentSignAmount
		})
		settleInvoiceList.data.map((v) => {
			total.skLjkpAmount += v.kpAmount * v.page
		})

		Object.keys(total).forEach((item) => {
			total[item] = total[item].toFixed(2)
		})
		accumulativeTotal.value = total
		formData.value.accumulativeTotal = total
		Object.assign(formData.value, total)
	}

	//计算属性
	//计算进度应收
	const xmReceiveAmount = computed(() => {
		let total = (formData.value.xmContractAmount * formData.value.xmProgress) / 100 || 0
		formData.value.xmReceiveAmount = total
		return thousandBitSeparator(total.toFixed(2))
	})
	//计算本次管理费金额
	const skManageAmount = computed(() => {
		let total = 0
		total =
			(formData.value.skAmount * formData.value.skRate) / 100
				? (formData.value.skAmount * formData.value.skRate) / 100
				: 0
		formData.value.skManageAmount = total.toFixed(2)
		return total.toFixed(2)
	})

	//本次可拨付金额
	const thisAllowAmount = computed(() => {
		let total = 0
		total = formData.value.skLjAmount - formData.value.fkTotalAmount
		formData.value.thisAllowAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//项目付款扣款小计
	const fkTotalAmount = computed(() => {
		let total = 0
		let arr = [
			'fkLjManageAmount',
			'fkLjTaxAmount',
			'fkLjSignAmount',
			'fkLjFineAmount',
			'fkLjGuaranteeAmount',
			'fkLjOtherAmount',
			'fkLjPreAmount'
		]
		arr.forEach((item) => {
			total += Number(formData.value[item] ? formData.value[item] : 0)
		})
		formData.value.fkTotalAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//资产财务中心小计
	const deducTotal = computed(() => {
		let total = 0
		let arr = [
			'cwWageAmount',
			'cwContractFineAmount',
			'cwFundFineAmount',
			'cwFiveAmount',
			'cwQsFineAmount',
			'cwDisaFineAmount',
			'cwOtherFineAmount'
		]
		arr.forEach((item) => {
			total += Number(formData.value[item])
		})
		formData.value.cwTotalAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//本次可结算金额
	const settleTotal = computed(() => {
		let total = 0
		let arr = [
			'fkLjManageAmount',
			'fkLjTaxAmount',
			'fkLjSignAmount',
			'fkLjFineAmount',
			'fkLjGuaranteeAmount',
			'fkLjOtherAmount'
		]
		arr.forEach((item) => {
			total += Number(formData.value[item])
		})
		formData.value.thisAllowAmount = (formData.value.skLjAmount - total).toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})

	//计算累计收取管理费
	const fkLjManageAmount = computed(() => {
		let total = 0
		total =
			Number(accumulativeTotal.value.fkLjManageAmount) +
			(Number(formData.value.skManageAmount) ? Number(formData.value.skManageAmount) : 0)
		formData.value.fkLjManageAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//前期累计拨付金额
	const fkLjPreAmount = computed(() => {
		let total = 0
		if (formData.value.allotmentCnList) {
			total = Number(accumulativeTotal.value.fkLjPreAmount)
			formData.value.allotmentCnList.map((v) => {
				total += Number(v.realAmount) ? Number(v.realAmount) : 0
			})
		}

		formData.value.fkLjPreAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//累计工程罚款
	const fkLjFineAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.fkLjFineAmount) +
			(Number(formData.value.gczcFineAmount) ? Number(formData.value.gczcFineAmount) : 0)
		formData.value.fkLjFineAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//累计收款金额
	const skLjAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.skLjAmount) +
			(Number(formData.value.skAmount) ? Number(formData.value.skAmount) : 0)
		formData.value.skLjAmount = total.toFixed(2)

		return thousandBitSeparator(total.toFixed(2))
	})
	//leiji保证金扣款
	const fkLjGuaranteeAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.fkLjGuaranteeAmount) +
			(Number(formData.value.gczcGuaranteeAmount) ? Number(formData.value.gczcGuaranteeAmount) : 0)
		formData.value.fkLjGuaranteeAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})
	//累计其他罚款扣款
	const fkLjOtherAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.fkLjOtherAmount) +
			(Number(formData.value.cwTotalAmount) ? Number(formData.value.cwTotalAmount) : 0)
		formData.value.fkLjOtherAmount = total.toFixed(2)
		return thousandBitSeparator(total.toFixed(2))
	})

	import allotmentApi from '@/api/prjPayment/allotment'
	import processApi from '@/api/flw/processApi'

	function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			delete formData.value.status
			const ret = isDisabled.value ? await allotmentApi.edit(formData.value) : await allotmentApi.add(formData.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}

	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let params = { ...formData.value }
			resolve(params)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}

	onBeforeMount(async () => {
		let obj = {
			cwWageAmount: 0,
			cwContractFineAmount: 0,
			cwFundFineAmount: 0,
			cwFiveAmount: 0,
			cwQsFineAmount: 0,
			cwDisaFineAmount: 0,
			cwOtherFineAmount: 0
		}
		Object.keys(obj).forEach((item) => {
			formData.value[item] ? formData.value[item] : (formData.value[item] = 0)
		})
		nextTick(() => {
			if (!formData.value.allotmentCnList || formData.value.allotmentCnList.length == 0) {
				formData.value.allotmentCnList = [
					{
						id: snowflake.generate()
					}
				]
			}
		})
	})

	defineExpose({
		initData,
		isDisabled,
		handelBusiness,
		getData,
		resetForm
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep().el-textarea.is-disabled .el-textarea__inner {
		background-color: unset !important;
	}
	:deep().el-input-number {
		width: 100%;
		.el-input__inner {
			text-align: left;
		}
	}
	h4 {
		margin: 2px;
	}
	.delIcon {
		margin: 5px 0 0 10px;
		position: absolute;
		cursor: pointer;
	}
	.table-container {
		margin: 5px 0 !important;
	}
	.billing {
		:deep().el-input__inner {
			text-align: center;
		}
	}
	:deep().ant-input-number-group-wrapper {
		width: 100%;
	}
	:deep().ant-input-number-group-addon {
		color: #909399;
		border: 0;
		background-color: unset;
	}
	:deep().ant-input-number-lg input {
		text-align: center;
		font-size: 14px;
	}
	:deep().ant-input-number-disabled {
		background-color: unset;
		color: #c0c4cc;
	}
</style>
