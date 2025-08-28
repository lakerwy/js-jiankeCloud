<template>
	   <!-- 每月导入：考勤、月度工资标准、社保-、公积金-、专项扣除 -->
	<el-tabs v-model="activeName" v-if="props.type == '社保' || props.type == '公积金'" @tab-click="handleClick">
		<el-tab-pane label="有工资" name="1"></el-tab-pane>
		<el-tab-pane label="无工资" name="2"></el-tab-pane>
	</el-tabs>
	<div>
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					class="time-picker"
					type="month"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYYMM"
				></el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
			<div style="float: right" flex="main:justify">
				<el-button type="danger" @click="toBatchDel">批量删除</el-button>
				<el-popover :visible="visible" placement="top" :width="260" @hide="resetCopy()">
					<el-form>
						<el-form-item label="源月份">
							<el-date-picker
								type="month"
								v-model="form.fromYearMonth"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYYMM"
							></el-date-picker>
						</el-form-item>
						<el-form-item label="复制到">
							<el-date-picker
								type="month"
								v-model="form.toYearMonth"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYYMM"
							></el-date-picker>
						</el-form-item>
					</el-form>
					<div style="float: right; margin: 0" flex="">
						<el-button size="small" text @click="visible = false">取消</el-button>
						<el-button size="small" type="primary" @click="toCopy"> 确认 </el-button>
					</div>
					<template #reference>
						<el-button type="info" v-if="['注册补贴'].includes(props.type)" @click="visible = true">数据复制</el-button>
					</template>
				</el-popover>

				<template v-if="['员工福利', '工龄工资'].includes(props.type)">
					<el-button type="info" @click="toReload">更新数据</el-button>
				</template>
				<template v-if="!['工龄工资'].includes(props.type)" style="margin-left: 10px">
					<ImportExcel :mapInfo="obj" @toNext="toNext" @toSucess="query" ref="importRef">开始导入</ImportExcel>
				</template>
			</div>
		</el-form>
		<el-table
			max-height="600"
			:data="tableList"
			border
			ref="tableAutoRef"
			show-summary
			:summary-method="getSummaries"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row, 'see')"
			class="tableAuto"
		>
			<el-table-column type="selection" width="40" align="center" />
			<el-table-column
				min-width="110"
				v-for="item in Columns"
				:align="item.title == '迟到次数' ? 'center' : ''"
				:label="item.title"
				:prop="item.dataIndex"
				:width="item.width"
				show-overflow-tooltip
			>
				<template v-if="item.title == '迟到次数'">
					<el-table-column label="A类" prop="lateNumA" />
					<el-table-column label="B类" prop="lateNumB" />
					<el-table-column label="C类" prop="lateNumC" />
				</template>
			</el-table-column>

			<el-table-column label="操作" width="180" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
			<JkFormArea
				:title="isNoPay ? (props.type == '社保' ? '无工资-社保' : '无工资-公积金') : props.type"
				type="work"
				:sn="formData.sn"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="所属年月" colspan="7">
							<el-date-picker
								class="time-picker"
								type="month"
								placeholder="请选择日期"
								v-model="formData.yearMonth"
								style="width: 100%"
								value-format="YYYYMM"
								@change="
									(v) => {
										getMonthlyPerson(v)
									}
								"
							>
							</el-date-picker>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="姓名" colspan="3">
							<el-autocomplete
								style="width: 100%"
								value-key="id"
								placeholder="选择日期后可搜索"
								:fetch-suggestions="fetchSuggestions"
								clearable
								v-model="formData.userName"
								@select="setPersonItems"
							>
								<template #default="{ item }">
									<div>{{ item.userName + '-' + item.company }}</div>
								</template>
							</el-autocomplete>
						</jk-form-item>
						<jk-form-item label="职位" colspan="3">
							<el-input placeholder="" :disabled="!isNoPay" v-model="formData.position"></el-input>
						</jk-form-item>
					</tr>
					<template v-if="isNoPay">
						<tr>
							<jk-form-item label="人员类型">
								<el-select v-model="formData.userType" placeholder="">
									<el-option value="总部"></el-option>
									<el-option value="分公司"></el-option>
									<el-option value="外部"></el-option>
								</el-select>
							</jk-form-item>
							<jk-form-item label="所属公司">
								<el-input placeholder="" v-model="formData.company"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="身份证号">
								<el-input placeholder="" v-model="formData.idCardNumber"></el-input>
							</jk-form-item>
						</tr>
					</template>
					<tr>
						<jk-form-item label="一级部门" colspan="3">
							<el-input placeholder="" :disabled="!isNoPay" v-model="formData.firstOrgName"></el-input>
						</jk-form-item>
						<jk-form-item label="二级部门" colspan="3">
							<el-input placeholder="" :disabled="!isNoPay" v-model="formData.orgName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="入职日期" colspan="3">
							<el-input placeholder="" :disabled="!isNoPay" v-model="formData.hireDate"></el-input>
						</jk-form-item>
						<jk-form-item label="离职日期" colspan="3">
							<el-input placeholder="" :disabled="!isNoPay" v-model="formData.leaveDate"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>其他信息 Other Information</h4>
				<!-- 值班补贴 -->
				<jk-form v-if="props.type == '值班补贴'">
					<tr>
						<jk-form-item label="值班日期" colspan="3">
							<el-date-picker
								class="time-picker"
								type="date"
								placeholder="请选择日期"
								v-model="formData.btDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="补助金额" colspan="3">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<!-- 讲师津贴 -->
				<jk-form v-if="props.type == '讲师津贴'">
					<tr>
						<jk-form-item label="内部讲师级别" colspan="2">
							<el-input placeholder="" v-model="formData.btNo"></el-input>
						</jk-form-item>
						<jk-form-item label="所讲授课程名称" colspan="2">
							<el-input placeholder="" v-model="formData.btName"></el-input>
						</jk-form-item>
						<jk-form-item label="课程日期" colspan="2">
							<el-date-picker
								class="time-picker"
								type="date"
								placeholder="请选择日期"
								v-model="formData.btDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="参训人数(人)" colspan="2">
							<el-input placeholder="" v-model="formData.btContent"></el-input>
						</jk-form-item>
						<jk-form-item label="评估分数(分)" colspan="2">
							<el-input placeholder="" v-model="formData.btScore"></el-input>
						</jk-form-item>
						<jk-form-item label="课时(精确到0.5h)" colspan="2">
							<el-input placeholder="" v-model="formData.btNum"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="津贴标准(元/h)" colspan="7">
							<el-input placeholder="" v-model="formData.btStandard1"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="津贴总计(元)" colspan="7">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<!-- 外业补助 -->
				<jk-form v-if="props.type == '外业补助'">
					<tr>
						<jk-form-item label="合同编号" colspan="2">
							<el-input placeholder="" v-model="formData.btNo"></el-input>
						</jk-form-item>
						<jk-form-item label="项目名称" colspan="2">
							<el-input placeholder="" v-model="formData.btName"></el-input>
						</jk-form-item>
						<jk-form-item label="开工日期" colspan="2">
							<el-date-picker
								class="time-picker"
								type="date"
								placeholder="请选择日期"
								v-model="formData.btDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="竣工日期" colspan="2">
							<el-date-picker
								class="time-picker"
								type="date"
								placeholder="请选择日期"
								v-model="formData.btFinishDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="项目所在地" colspan="2">
							<el-input placeholder="" v-model="formData.btContent"></el-input>
						</jk-form-item>
						<jk-form-item label="外业天数" colspan="2">
							<el-input placeholder="" v-model="formData.btNum"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="开始时间" colspan="3">
							<el-date-picker
								class="time-picker"
								type="date"
								placeholder="请选择日期"
								v-model="formData.btStartDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="结束时间" colspan="3">
							<el-date-picker
								class="time-picker"
								type="date"
								placeholder="请选择日期"
								v-model="formData.btEndDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="伙食补助标准" colspan="3">
							<el-input placeholder="" v-model="formData.btStandard1"></el-input>
						</jk-form-item>
						<jk-form-item label="伙食补助小计" colspan="3">
							<el-input placeholder="" v-model="formData.btStandard1Total"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="交通补贴标准" colspan="3">
							<el-input placeholder="" v-model="formData.btStandard2"></el-input>
						</jk-form-item>
						<jk-form-item label="交通补贴小计" colspan="3">
							<el-input placeholder="" v-model="formData.btStandard2Total"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="外业补助合计" colspan="7">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<!-- 注册补贴 -->
				<jk-form v-if="props.type == '注册补贴'">
					<tr>
						<jk-form-item label="当月补贴金额" colspan="7">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<!-- 注册补贴申请 -->
				<h4 v-if="props.type == '注册补贴' && formData.regCertStatusDataList">注册补贴申请</h4>
				<el-table
					v-if="formData.regCertStatusDataList?.length"
					:data="formData.regCertStatusDataList"
					border
					size="small"
					:headerCellStyle="{ backgroundColor: '#f6f6f6' }"
					show-summary
					:summary-method="
						(v) => {
							return tool.getSummaries(v, ['certAlwAmount'])
						}
					"
				>
					<el-table-column fixed label="序号" width="50">
						<template #default="scope">{{ scope.$index + 1 }}</template>
					</el-table-column>
					<el-table-column label="流水号" prop="sn"> </el-table-column>
					<el-table-column label="注册等级" prop="certLever"> </el-table-column>
					<el-table-column label="注册类别" prop="certType"> </el-table-column>
					<el-table-column label="注册专业" prop="certSubject"> </el-table-column>
					<el-table-column label="是否参与项目" prop="isJoinPrj"> </el-table-column>
					<el-table-column label="补贴标准" prop="certAlwStd"> </el-table-column>
					<el-table-column label="系数" prop="certRate"> </el-table-column>
					<el-table-column label="补贴金额" prop="certAlwAmount"> </el-table-column>
					<el-table-column label="是否通过审核">
						<template #default="scope">
							<el-tag :type="scope.row.isPass == 1 ? 'success' : 'danger'">{{
								scope.row.isPass == 1 ? '是' : '否'
							}}</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="流程图">
						<template #default="scope">
							<el-form>
								<el-button size="small" type="info" @click="toFlow(scope.row, 'see')" class="op_button_css">
									流程图
								</el-button>
							</el-form>
						</template>
					</el-table-column>
					<el-table-column label="备注" prop="certMemo"> </el-table-column>
				</el-table>

				<!-- 月度考勤 -->
				<jk-form v-if="props.type == '月度考勤'">
					<tr>
						<jk-form-item label="应勤天数">
							<el-input placeholder="" v-model="formData.requiredDay"></el-input>
						</jk-form-item>
						<jk-form-item label="实勤天数">
							<el-input placeholder="" v-model="formData.realDay"></el-input>
						</jk-form-item>
						<jk-form-item label="未打卡-上班">
							<el-input placeholder="" v-model="formData.upMissNum"></el-input>
						</jk-form-item>
						<jk-form-item label="未打卡-下班">
							<el-input placeholder="" v-model="formData.downMissNum"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实扣未打卡-上班">
							<el-input placeholder="" v-model="formData.realUpMissNum"></el-input>
						</jk-form-item>
						<jk-form-item label="实扣未打卡-下班">
							<el-input placeholder="" v-model="formData.realDownMissNum"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="全勤奖">
							<el-select v-model="formData.isFull" placeholder="" clearable>
								<el-option value="是"></el-option>
								<el-option value="否"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="迟到次数-A类">
							<el-input placeholder="" v-model="formData.lateNumA"></el-input>
						</jk-form-item>
						<jk-form-item label="迟到次数-B类">
							<el-input placeholder="" v-model="formData.lateNumB"></el-input>
						</jk-form-item>
						<jk-form-item label="迟到次数-C类">
							<el-input placeholder="" v-model="formData.lateNumC"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="病假天数">
							<el-input placeholder="" v-model="formData.sickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="事假天数">
							<el-input placeholder="" v-model="formData.workDay"></el-input>
						</jk-form-item>
						<jk-form-item label="旷工天数">
							<el-input placeholder="" v-model="formData.minerDay"></el-input>
						</jk-form-item>
						<jk-form-item label="年假天数">
							<el-input placeholder="" v-model="formData.yearDay"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实扣全月病假" colspan="1">
							<el-input placeholder="" v-model="formData.realMonthSickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="实扣非全月病假" colspan="1">
							<el-input placeholder="" v-model="formData.realUnMonthSickDay"></el-input>
						</jk-form-item>
						<jk-form-item label="产假" colspan="4">
							<el-input placeholder="" v-model="formData.realMaterDay"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="产假天数">
							<el-input placeholder="" v-model="formData.materDay"></el-input>
						</jk-form-item>
						<jk-form-item label="婚假天数">
							<el-input placeholder="" v-model="formData.marryDay"></el-input>
						</jk-form-item>
						<jk-form-item label="丧假天数">
							<el-input placeholder="" v-model="formData.funDay"></el-input>
						</jk-form-item>
						<jk-form-item label="调休(h)">
							<el-input placeholder="" v-model="formData.adjustHour"></el-input>
						</jk-form-item>
					</tr>
					<!-- <tr>
						<jk-form-item label="调休(h)" colspan="7">
							<el-input v-model="formData.adjustHour"></el-input>
						</jk-form-item>
					</tr> -->
					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<!-- 社保 -->
				<jk-form v-if="props.type == '社保'">
					<tr>
						<jk-form-item label="公司名称">
							<el-input placeholder="" v-model="formData.unitName"></el-input>
						</jk-form-item>
						<jk-form-item label="缴费基数">
							<el-input placeholder="" v-model="formData.base"></el-input>
						</jk-form-item>
						<jk-form-item label="养老应缴金额">
							<el-input placeholder="" v-model="formData.needPay"></el-input>
						</jk-form-item>
						<jk-form-item label="合计-个人">
							<el-input placeholder="" v-model="formData.per"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合计-单位">
							<el-input placeholder="" v-model="formData.unit"></el-input>
						</jk-form-item>
						<jk-form-item label="合计-应缴总金额">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
						<jk-form-item label="养老-个人">
							<el-input placeholder="" v-model="formData.ynPer"></el-input>
						</jk-form-item>
						<jk-form-item label="养老-单位">
							<el-input placeholder="" v-model="formData.ynUnit"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="失业-个人">
							<el-input placeholder="" v-model="formData.syPer"></el-input>
						</jk-form-item>
						<jk-form-item label="失业-单位">
							<el-input placeholder="" v-model="formData.syUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="工伤-单位">
							<el-input placeholder="" v-model="formData.gsUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="医疗-个人">
							<el-input placeholder="" v-model="formData.ylPer"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="医疗-单位">
							<el-input placeholder="" v-model="formData.ylUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="医疗-大额医疗">
							<el-input placeholder="" v-model="formData.ylSale"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<!-- 公积金 -->
				<jk-form v-if="props.type == '公积金'">
					<tr>
						<jk-form-item label="公司名称" colspan="2">
							<el-input placeholder="" v-model="formData.unitName"></el-input>
						</jk-form-item>
						<jk-form-item label="缴费基数" colspan="2">
							<el-input placeholder="" v-model="formData.base"></el-input>
						</jk-form-item>
						<jk-form-item label="个人实际缴纳" colspan="2">
							<el-input placeholder="" v-model="formData.per"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="单位实际缴纳" colspan="2">
							<el-input placeholder="" v-model="formData.unit"></el-input>
						</jk-form-item>
						<jk-form-item label="差额" colspan="2">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
						<jk-form-item label="系统个人缴纳" colspan="2">
							<el-input placeholder="" v-model="formData.sysPer"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<!-- 专项扣除 -->
				<jk-form v-if="props.type == '专项扣除'">
					<tr>
						<jk-form-item label="公司名称" colspan="7">
							<el-input placeholder="" v-model="formData.unitName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="赡养老人" colspan="2">
							<el-input placeholder="" v-model="formData.taxSy"></el-input>
						</jk-form-item>
						<jk-form-item label="子女教育" colspan="2">
							<el-input placeholder="" v-model="formData.taxZn"></el-input>
						</jk-form-item>
						<jk-form-item label="房贷利息" colspan="2">
							<el-input placeholder="" v-model="formData.taxFd"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="住房租金" colspan="2">
							<el-input placeholder="" v-model="formData.taxZf"></el-input>
						</jk-form-item>
						<jk-form-item label="继续教育" colspan="2">
							<el-input placeholder="" v-model="formData.taxJy"></el-input>
						</jk-form-item>
						<jk-form-item label="婴幼儿照护" colspan="2">
							<el-input placeholder="" v-model="formData.taxZh"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="专项金额合计" colspan="2">
							<el-input placeholder="" v-model="formData.amount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<!-- 工龄工资 -->
				<div v-if="props.type == '工龄工资'">
					<jk-form>
						<tr>
							<jk-form-item label="入职日期" colspan="3">
								<el-date-picker
									class="time-picker"
									type="month"
									placeholder="请选择日期"
									v-model="formData.hireDate"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</jk-form-item>
							<jk-form-item label="转正日期" colspan="3">
								<el-date-picker
									class="time-picker"
									type="month"
									placeholder="请选择日期"
									v-model="formData.positiveTime"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="转正工龄" colspan="3">
								<el-input placeholder="" v-model="formData.positiveAge"></el-input>
							</jk-form-item>
							<jk-form-item label="本月工龄工资" colspan="3">
								<el-input placeholder="" v-model="formData.amount"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="备注" colspan="7">
								<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</div>

				<!-- 员工福利 -->
				<div v-if="props.type == '员工福利'">
					<jk-form>
						<tr>
							<jk-form-item label="福利类型">
								<el-select v-model="formData.itemType" placeholder="" clearable>
									<el-option value="生日福利"></el-option>
									<el-option value="其他福利"></el-option>
								</el-select>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="发放单位">
								<el-input placeholder="默认为员工所属公司" v-model="formData.unitName"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="员工福利(元)">
								<el-input placeholder="" v-model="formData.amount"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="备注" colspan="7">
								<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</div>
			</JkFormArea>
		</el-drawer>

		<ProcessDetail ref="processDetailRef" :zIndex="3001" />
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import attendApi from '@/api/hr/salary/attendApi'
	import gjjApi from '@/api/hr/salary/gjjApi'
	import insApi from '@/api/hr/salary/insApi'
	import taxApi from '@/api/hr/salary/taxApi'
	import standardApi from '@/api/hr/salary/standardApi'
	import subsidyApi from '@/api/hr/salary/subsidyApi'
	import importApi from '@/api/hr/salary/importApi'
	import { Swall } from '@/utils/common'
	import {
		attendanceColumns,
		socialSecurityColumns,
		fundSubsidyColumns,
		specialDeductionsColumns,
		registerSubsidyColumns,
		dutySubsidyColumns,
		teacherSubsidyColumns,
		fieldSubsidiesColumns,
		seniorityPayColumns,
		birthdayBenefitsColumns,
		teacherSubsidyObj,
		fieldSubsidiesObj,
		attendanceObj,
		socialSecurityObj,
		fundSubsidyObj,
		specialDeductionsObj,
		registerSubsidyObj,
		dutySubsidyObj,
		birthdayBenefitsObj
	} from '../utils/constant'
	import payApi from '@/api/hr/salary/payApi'
	import useWatermark from '../utils/useWatermark'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import tool from '@/utils/tool'
	import noPayInsGjjApi from '@/api/hr/salary/noPayInsGjjApi'
	const visible = ref(false)
	const activeName = ref('1')
	const props = defineProps({
		type: { type: String }
	})
	const typeDict = {
		注册补贴: {
			Columns: registerSubsidyColumns,
			api: subsidyApi,
			obj: registerSubsidyObj
		},
		值班补贴: {
			Columns: dutySubsidyColumns,
			api: subsidyApi,
			obj: dutySubsidyObj
		},
		讲师津贴: {
			Columns: teacherSubsidyColumns,
			api: subsidyApi,
			obj: teacherSubsidyObj
		},
		外业补助: {
			Columns: fieldSubsidiesColumns,
			api: subsidyApi,
			obj: fieldSubsidiesObj
		},
		工龄工资: {
			Columns: seniorityPayColumns,
			api: payApi,
			obj: {}
		},
		员工福利: {
			Columns: birthdayBenefitsColumns,
			api: payApi,
			obj: birthdayBenefitsObj
		},
		月度考勤: {
			Columns: attendanceColumns,
			api: attendApi,
			obj: attendanceObj
		},
		社保: {
			Columns: socialSecurityColumns,
			api: insApi,
			obj: socialSecurityObj
		},
		公积金: {
			Columns: fundSubsidyColumns,
			api: gjjApi,
			obj: fundSubsidyObj
		},
		专项扣除: {
			Columns: specialDeductionsColumns,
			api: taxApi,
			obj: specialDeductionsObj
		}
	}
	const Columns = typeDict[props.type].Columns
	// useWatermark()
	const form = reactive({
		searchKey: '',
		yearMonth: moment().format('YYYYMM')
	})
	const drawer = ref(false)
	const importRef = ref()
	const actionType = ref()
	const formData = ref({})
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const obj = typeDict[props.type].obj
	const tableAutoRef = ref()
	function toBatchDel() {
		let array = []
		let ret
		if (tableAutoRef.value) {
			array = tableAutoRef.value.getSelectionRows()
		}
		let ids = array.map((v) => ({
			id: v.id
		}))
		if (ids && ids.length > 0) {
			ElMessageBox.confirm(`确定批量删除这${ids.length}条数据吗?`, '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			}).then(async () => {
				if (isNoPay.value) {
					ret = await noPayInsGjjApi.delete(ids)
				} else {
					ret = await typeDict[props.type].api.delete(ids)
				}
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
		} else {
			ElMessage.warning('请选择要删除的数据')
		}
	}
	async function toNext(v) {
		let params = {
			importList: v,
			type: isNoPay.value ? (props.type == '社保' ? '无工资-社保' : '无工资-公积金') : props.type
		}
		let ret
		if (['注册补贴', '值班补贴', '讲师津贴', '外业补助'].includes(props.type)) {
			ret = await importApi.subsidy(params)
		} else if (['社保', '公积金', '专项扣除'].includes(props.type)) {
			if (isNoPay.value) {
				ret = await importApi.importNoPayInsGjj(params)
			} else {
				ret = await importApi.insGjjTax(params)
			}
		} else if (props.type == '员工福利') {
			ret = await importApi.importPay(params)
		} else if (props.type == '月度考勤') {
			ret = await importApi.attend(params)
		}

		if (ret.code == 200) {
			importRef.value.batchId = ret.data.batchId
			importRef.value.batchType = ret.data.type
			importRef.value.textFmt = `一共导入${ret.data.total}条，其中成功${ret.data.sucCount}条，失败${ret.data.errCount}条,错误信息如下`
			importRef.value.resultList = ret.data.resultList.filter((v) => v.errorMsg != '')
			importRef.value.current++
		}
	}
	const tableList = ref()
	function getSummaries(param) {
		const { columns, data } = param //columns是每列的信息，data是每行的信息
		const sums = []
		columns.forEach((column, index) => {
			if (index === 1) {
				sums[index] = '合计' //此处是在index=0的这一列显示为“合计”
				return
			}
			const values = data.map((item) => Number(item[column.property]))
			if (column.property === 'amount') {
				//官网是不为空的条件，我改成我想要的列，
				sums[index] = values
					.reduce((prev, curr) => {
						const value = Number(curr)
						if (!isNaN(value)) {
							return prev + curr
						} else {
							return prev
						}
					}, 0)
					.toFixed(2)
				sums[index]
			}
		})

		return sums //然后....sums就是我想要的结果了
	}
	const isNoPay = computed(() => {
		return ['公积金', '社保'].includes(props.type) && activeName.value == '2'
	})
	async function getTableList() {
		let ret
		if (isNoPay.value) {
			ret = await noPayInsGjjApi.page({
				...form,
				type: props.type == '社保' ? '无工资-社保' : '无工资-公积金',
				size: queryParms.size,
				current: queryParms.page
			})
		} else {
			ret = await typeDict[props.type].api.page({
				...form,
				type: props.type,
				size: queryParms.size,
				current: queryParms.page
				// sortField: 'createTime',
				// sortOrder: 'DESCEND'
			})
		}
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	async function del(id) {
		let ret
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				if (isNoPay.value) {
					ret = await noPayInsGjjApi.delete([
						{
							id
						}
					])
				} else {
					ret = await typeDict[props.type].api.delete([
						{
							id
						}
					])
				}
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	function resetCopy() {
		form.fromYearMonth = ''
		form.toYearMonth = ''
		visible.value = false
	}
	async function toCopy() {
		if (!form.fromYearMonth || !form.toYearMonth) {
			Swall('error', '请选择复制的起止年月')
			return
		}
		await ElMessageBox.confirm(`确定复制${form.fromYearMonth}的数据到${form.toYearMonth}吗?`, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await subsidyApi.copy({
					fromYearMonth: form.fromYearMonth,
					toYearMonth: form.toYearMonth
				})
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				} else {
					Swall('error', ret.msg)
				}
			})
			.catch((error) => {})
	}
	async function toReload() {
		let parms = { yearMonth: form.yearMonth }
		const ret =
			props.type == '员工福利'
				? await typeDict[props.type].api.reBirthdayGZ(parms)
				: await typeDict[props.type].api.reSeniorityGZ(parms)
		if (ret.code == 200) {
			Swall('success', '数据已更新')
			query()
		}
	}
	function reset() {
		queryFlag.value = false
		Object.keys(form).forEach((key) => {
			if (key == 'yearMonth') {
				form[key] = moment().format('YYYYMM')
			} else {
				form[key] = ''
			}
		})

		query()
	}
	function add() {
		actionType.value = ''
		drawer.value = true
	}
	async function toExcel() {
		let expList
		let ret
		const tHeader = []
		const filterVal = []
		if (isNoPay.value) {
			ret = await noPayInsGjjApi.page({
				...form,
				type: props.type == '社保' ? '无工资-社保' : '无工资-公积金'
			})
		} else {
			ret = await typeDict[props.type].api.page({
				...form,
				type: props.type
			})
		}
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const dictMap = {}
		Columns.map((v) => {
			tHeader.push(v.title)
			filterVal.push(v.dataIndex)
		})

		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `${props.type}-${moment().format('YYYYMMDD')}`
		})
	}

	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		let ret
		if (isNoPay.value) {
			ret = await noPayInsGjjApi.detail({
				id
			})
		} else {
			ret = await typeDict[props.type].api.detail({
				id
			})
		}
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}

	const queryFlag = ref(false)
	function query() {
		queryParms.page = 1
		getTableList()
	}

	const save = async () => {
		let formDataFmt = { ...formData.value }
		let ret
		if (isNoPay.value) {
			formDataFmt.type = props.type == '社保' ? '无工资-社保' : '无工资-公积金'
			ret = actionType.value == 'edit' ? await noPayInsGjjApi.edit(formDataFmt) : await noPayInsGjjApi.add(formDataFmt)
		} else {
			formDataFmt.type = props.type
			ret =
				actionType.value == 'edit'
					? await typeDict[props.type].api.edit(formDataFmt)
					: await typeDict[props.type].api.add(formDataFmt)
		}

		if (ret.code == 200) {
			Swall('success', '操作成功')
			getTableList()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}

	function resetInfo() {
		formData.value = {}
	}

	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	const rightPersonList = ref([])
	async function getMonthlyPerson(yearMonth) {
		const ret = await standardApi.listByYearMonth({
			yearMonth
		})
		if (ret.code == 200) {
			rightPersonList.value = ret.data
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList =
			rightPersonList.value.length > 0
				? rightPersonList.value.filter((item) => {
						return item['userName'].toLowerCase().indexOf(queryString.toLowerCase()) > -1
				  })
				: []
		callback(filteredList)
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.userName = item.userName
			formData.value.orgName = item.orgName
			formData.value.orgId = item.orgId
			// formData.value.idCardNumber = item.idCardNumber
			formData.value.hireDate = item.hireDate
			formData.value.positiveTime = item.positiveTime
			formData.value.leaveDate = item.leaveDate
			formData.value.firstOrgId = item.firstOrgId
			formData.value.firstOrgName = item.firstOrgName
			formData.value.position = item.position
			formData.value.unitName = item.company
			formData.value.standardId = item.id
		})
	}
	function handleClick(tab, event) {
		activeName.value = tab.props.name
		query()
	}
	// 查看流程
	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	onMounted(async () => {
		getTableList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
