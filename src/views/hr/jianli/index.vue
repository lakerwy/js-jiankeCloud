<template>
	<div class="jianliContainer app-container style-fmt">
		<!-- 抽屉 部门推送 -->
		<deptDanxuan ref="deptDanxuanRef" @setDepartment="setDepartment"></deptDanxuan>

		<!-- 抽屉 -->
		<el-drawer
			:destroy-on-close="true"
			class="infoDrawer"
			:title="detail.nameTitle"
			v-model="visibleDrawer"
			direction="rtl"
			size="50%"
			@closed="close('drawer')"
		>
			<div class="infoMore">
				<!-- 左边 -->
				<div class="infoLeft">
					<div class="titleH">简历操作记录</div>

					<div class="infoItem">
						<div class="itemLeft">
							<div class="date">
								{{ detail.createTime }}
							</div>
						</div>

						<div class="itemRight">
							<div class="title floorOne">
								<div class="operLeft">收到简历</div>
								<div class="operRight" />
							</div>

							<div class="floorTwo" style="height: 16px; margin-top: 8px" />
						</div>
					</div>
					<div v-if="detail.resumeRecords && detail.resumeRecords.length > 0">
						<div v-for="(record, index) in detail.resumeRecords" :key="index" class="infoItem">
							<!-- 时间 -->
							<div class="itemLeft">
								<div class="date">
									{{ $moment(record.createTime).format('YYYY-MM-DD') }}
								</div>
								<div class="time">
									{{ $moment(record.createTime).format('HH:mm') }}
								</div>
							</div>

							<!-- 操作记录框 -->
							<div class="itemRight">
								<div class="title floorOne">
									<div class="operLeft">{{ record.operation }}</div>
									<div class="operRight">
										<RenderSpan :actionType="record.actionType" />
									</div>
								</div>

								<div class="floorTwo">
									<div v-if="record.oprName" class="people">
										<i class="el-icon-user-solid" style="margin-right: 6px" />{{ record.oprName }}
									</div>
									<div v-if="parseInt(record.reason)" class="people">原因：{{ ResumeDictAll[record.reason] }}</div>
									<div v-if="record.actionTime" class="people">
										时间：{{ $moment(record.actionTime).format('YYYY-MM-DD HH:mm') }}
									</div>
									<div v-if="record.memo" class="memo">备注：{{ record.memo }}</div>
									<div v-if="record.attachIds" class="fileItem" style="width: 250px">
										<XnNewUpload v-model="record.attachIds" :disabled="true"></XnNewUpload>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<!-- 右边 -->
				<div class="infoRight">
					<div class="titleH">基本信息</div>
					<div class="infoRow">
						<div class="infoBox">
							<div class="title">姓名</div>
							<div class="txt">{{ detail.name }}</div>
						</div>
						<div class="infoBox">
							<div class="title">性别</div>
							<div class="txt">{{ detail.sex }}</div>
						</div>
						<div class="infoBox">
							<div class="title">手机</div>
							<div class="txt">{{ detail.mobile }}</div>
						</div>
					</div>
					<div class="infoRow">
						<div class="infoBox">
							<div class="title">毕业院校</div>
							<div class="txt">{{ detail.school }}</div>
						</div>
						<div class="infoBox">
							<div class="title">专业</div>
							<div class="txt">{{ detail.subject }}</div>
						</div>
						<div class="infoBox">
							<div class="title">信息来源</div>
							<div class="txt">{{ detail.infoSource }}</div>
						</div>
					</div>
					<div class="infoOne">
						<div class="infoBox">
							<div class="title">应聘岗位类别</div>
							<div class="txt" style="margin-bottom: 12px">
								{{ detail.positionType }}
							</div>
						</div>
					</div>
					<div class="infoOne">
						<div class="infoBox">
							<div class="title">投递时间</div>
							<div class="txt">
								{{ $moment(detail.createTime).format('YYYY-MM-DD HH:mm') }}
							</div>
						</div>
					</div>
					<div class="titleH" style="margin-top: 20px">简历附件</div>
					<div class="infoFile">
						<div class="infoBox">
							<div class="title">简历</div>
						</div>
						<div class="Fileitem" v-if="detail.isOld">
							<div class="itemLeft">
								<span class="el-icon-link" />
								<span class="txt">{{ detail.resumeAttName }}</span>
							</div>
							<div class="itemRight">
								<span target="_blank" @click="openView(detail.resumeAttUrl)" title="预览">
									<eye-outlined />
								</span>
								<span target="_blank" @click="fileSave(detail.resumeAttName, detail.resumeAttUrl)" title="下载">
									<cloud-download-outlined />
								</span>
							</div>
						</div>
						<div v-else>
							<XnNewUpload v-model="detail.resumeAttId" :disabled="true"></XnNewUpload>
						</div>
					</div>

					<div class="infoFile">
						<div class="infoBox">
							<div class="title">成绩单</div>
						</div>
						<div class="Fileitem" v-if="detail.isOld">
							<div class="itemLeft">
								<span class="el-icon-link" />
								<span class="txt">{{ detail.reportAttName }}</span>
							</div>

							<div class="itemRight">
								<span target="_blank" @click="openView(detail.reportAttUrl)" title="预览">
									<eye-outlined />
								</span>
								<span target="_blank" @click="fileSave(detail.reportAttName, detail.reportAttUrl)" title="下载">
									<cloud-download-outlined />
								</span>
							</div>
						</div>
						<div v-else>
							<XnNewUpload v-model="detail.reportAttId" :disabled="true"></XnNewUpload>
						</div>
					</div>
					<div class="infoFile">
						<div class="infoBox">
							<div class="title">其他附件</div>
						</div>
						<div class="Fileitem" v-for="(item, index) in detail.otherAttArr" :key="index" v-if="detail.isOld">
							<div class="itemLeft">
								<span class="el-icon-link" />
								<span class="txt">{{ item.AttachName }}</span>
							</div>

							<div class="itemRight">
								<span target="_blank" @click="openView(item.AttachPath)" title="预览">
									<eye-outlined />
								</span>
								<span target="_blank" @click="fileSave(item.AttachName, item.AttachPath)" title="下载">
									<cloud-download-outlined />
								</span>
							</div>
						</div>
						<div>
							<XnNewUpload v-model="detail.otherAttId" :disabled="true"></XnNewUpload>
						</div>
					</div>
					<div class="titleH" style="margin-top: 20px">个人优势</div>
					<div class="infoOther">
						<el-input v-model="detail.advantages" disabled type="textarea" :rows="6" />
					</div>
					<!-- 不合格原因 -->
					<div v-if="isShow" class="infoFooter">
						<!-- 公海 -->
						<div v-if="curPath == '/hr/jianli' && detail.status == 1" class="infoButton">
							<el-button type="success" class="pass" @click="clickZhuanfa('one')">部门推送</el-button>
							<el-button type="warning" @click="notpassClick">不合格</el-button>
						</div>
						<!-- 用人部门意见 3已推送 -->
						<div v-if="curPath == '/open/jianli' && detail.status == '3'" class="infoButton">
							<el-button type="success" class="pass" @click="ResumeAction('2', '1')">通过</el-button>
							<el-button type="warning" @click="notpassClick">不合格</el-button>
						</div>
						<div v-if="curPath == '/hr/chushai'" class="infoButton" style="display: none">
							<el-button type="danger" @click="ResumeAction('6')">中止面试</el-button>
						</div>
					</div>
				</div>
			</div>
		</el-drawer>
		<!-- 筛选 -->
		<el-form inline size="default" class="searchForm">
			<el-form-item class="date">
				<el-date-picker v-model="searchWord.year" type="year" placeholder="年份" />
				<el-radio-group v-show="searchWord.year" v-model="chunqiu" style="margin-left: 12px">
					<el-radio-button label="chun">春招</el-radio-button>
					<el-radio-button label="qiu">秋招</el-radio-button>
				</el-radio-group>
			</el-form-item>
			<el-form-item class="sex">
				<el-select v-model="searchWord.Sex" clearable class="" placeholder="性别">
					<el-option v-for="item in SexOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="searchWord.PositionType" clearable placeholder="岗位类别">
					<el-option v-for="item in JobCateOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="searchWord.InfoSource" clearable placeholder="信息来源">
					<el-option v-for="item in sourceOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="searchWord.resumeStatus" clearable placeholder="简历状态">
					<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item class="keyword">
				<el-input v-model="searchWord.KeyWords" clearable placeholder="关键词" />
			</el-form-item>
			<el-form-item style="float: right; margin-right: 0px">
				<el-button-group>
					<!-- 用人部门 -->
					<el-button
						v-if="curPath == '/open/jianli'"
						ref="searchBtn"
						type="primary"
						style="margin-right: 10px"
						@click="getResumesFn"
						>搜索
					</el-button>
					<el-button v-else ref="searchBtn" type="primary" style="margin-right: 10px" @click="doSearch"
						>搜索
					</el-button>
					<el-button @click="reset">重置</el-button>
					<!--el-button icon="el-icon-edit-outline" @click="clickEdit('bar')">编辑</el-button-->
				</el-button-group>
			</el-form-item>
		</el-form>
		<!--部门推送  curPath == '/hr/jianli'-->
		<div v-if="isShow" class="row">
			<el-button type="success" @click="clickZhuanfa('batch')" style="margin-right: 36px"> 部门推送</el-button>

			<el-button type="warning" @click="clickQuxiao"> 取消推送</el-button>
		</div>
		<!-- 简历操作按钮 curPath == '/hr/chushai' -->
		<div v-if="isShow" class="row">
			<el-button type="primary" @click="clickAction(HRFilter.InterviewNotice)">通知面试</el-button>
			<el-button type="primary" @click="clickAction('4')">面试登记</el-button>
			<el-button type="primary" @click="clickAction('5')">Offer 登记</el-button>
			<!--el-button type="primary" @click="handleActionBatch('6')">中止面试</el-button-->
		</div>
		<!--tabs-->
		<el-tabs v-if="curPath == '/hr/chushai'" v-model="activeName" @tab-click="tabClick" style="margin-top: 22px">
			<el-tab-pane label="全部" name="全部"></el-tab-pane>
			<el-tab-pane label="待面试" name="PreInterview"></el-tab-pane>
			<el-tab-pane label="已通知面试" name="Notified"></el-tab-pane>
			<el-tab-pane label="待发 Offer" name="PreOffer"></el-tab-pane>
		</el-tabs>
		<!-- 列表 -->
		<el-table
			ref="selection"
			class="jianliTable"
			style="width: 100%"
			border
			size="small"
			highlight-current-row
			:data="tableData"
			@selection-change="handleSelectionChange"
			@row-dblclick="(row) => clickMore(row)"
		>
			<el-table-column type="selection" prop="id" width="60" />
			<el-table-column label="姓名" prop="name" />
			<el-table-column label="性别" prop="sex" width="60" />
			<el-table-column label="手机" prop="mobile" />
			<el-table-column label="学校" prop="school" />
			<el-table-column label="学历" prop="academicText" />
			<el-table-column label="专业" prop="subject" />
			<el-table-column label="岗位类别" prop="positionType" />
			<el-table-column label="信息来源" prop="infoSource" />
			<el-table-column v-if="curPath != '/open/jianli'" label="推送部门">
				<template #default="scope">{{ scope.row.deptText }}</template>
			</el-table-column>
			<!-- 当前状态 -->
			<el-table-column label="当前状态" prop="status" width="100">
				<template #default="scope">
					<tagStatus :status="scope.row.status"> </tagStatus>
					<!-- <el-tag>4646</el-tag> -->
				</template>
			</el-table-column>
			<el-table-column label="创建时间" prop="createTime">
				<template #default="scope">
					<span :title="scope.row.id">{{ $moment(scope.row.createTime).format('YYYY-MM-DD HH:mm') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="操作" prop="Operation" width="100">
				<template #default="scope">
					<el-button size="small" type="primary" class="pointer" @click="clickMore(scope.row)">查看记录</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页 -->
		<el-pagination
			background
			layout="total, prev, pager, next, sizes"
			:current-page="queryParams.page"
			:page-size="queryParams.size"
			:total="queryParams.total"
			@current-change="handleCurrentChange"
			@size-change="handleSizeChange"
		/>
		<!--编辑-->
		<el-dialog
			:destroy-on-close="true"
			:title="dailogTitle"
			v-model="dialogVisibleEdit"
			width="36%"
			@closed="close('dialog')"
		>
			<div class="resumeName">{{ detail.name }}的简历</div>
			<el-form :rules="editRules" :model="formEdit">
				<!-- 经办人 -->
				<el-form-item prop="oprName" :label="diaglogTitleOprname" :label-width="formLabelWidth">
					<el-select v-model="formEdit.interviewers" placeholder="请选择">
						<el-option v-for="item in UserList" :key="item.userId" :label="item.userName" :value="item.userName" />
					</el-select>
				</el-form-item>

				<!-- option 面试方式 -->
				<el-form-item
					v-show="detail.status == '4'"
					prop="type"
					:label="dialogTitleOption"
					:label-width="formLabelWidth"
				>
					<el-select v-model="formEdit.type" placeholder="请选择">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
				</el-form-item>

				<!-- option 面试结果, Offer结果 -->
				<el-form-item
					v-if="detail.status == '5' || detail.status == '8'"
					prop="result"
					:label="dialogTitleOption"
					:label-width="formLabelWidth"
				>
					<el-select v-model="formEdit.result" @change="changeResult" placeholder="请选择">
						<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
				</el-form-item>

				<el-form-item v-if="visibleReason" prop="reason" label="原因" :label-width="formLabelWidth">
					<el-select v-model="formEdit.reason" placeholder="请选择原因">
						<el-option v-for="item in ResumeDictType" :key="item.id" :label="item.value" :value="item.id" />
					</el-select>
				</el-form-item>

				<!-- 面试时间 -->
				<el-form-item
					v-if="detail.status == '4'"
					prop="actionTime"
					:label="dialogTitleTime"
					:label-width="formLabelWidth"
				>
					<el-date-picker
						class="actionTime"
						format="YYYY-MM-DD HH:mm"
						value-format="YYYY-MM-DD HH:mm:ss"
						v-model="formEdit.actionTime"
						type="datetime"
						placeholder="请点击选择"
					/>
				</el-form-item>

				<!-- 备注 -->
				<el-form-item prop="memo" :label="dialogTitleMemo" :label-width="formLabelWidth">
					<el-input v-model="formEdit.memo" type="textarea" autocomplete="off" />
				</el-form-item>

				<!-- 附件 -->
				<el-form-item
					v-show="dialogTitleAttach"
					prop="attachIds"
					:label="dialogTitleAttach"
					:label-width="formLabelWidth"
				>
					<XnNewUpload v-model="formEdit.attachIds"> </XnNewUpload>
				</el-form-item>
			</el-form>

			<div class="dialog-footer" style="text-align: center">
				<el-button @click="clickCancel">取消</el-button>
				<el-button type="primary" @click="handleAction">确定</el-button>
			</div>
		</el-dialog>
		<el-dialog :destroy-on-close="true" v-model="visibleNotpass" width="400">
			<el-form label-width="120px" inline size="default">
				<el-form-item label="不合格原因">
					<el-select v-model="notpassReason" placeholder="请选择">
						<el-option v-for="item in ResumeDictType" :key="item.id" :label="item.value" :value="item.id" />
					</el-select>
				</el-form-item>
				<div style="text-align: center">
					<el-button
						v-if="curPath == '/hr/jianli'"
						@click="ResumeAction('1', '2')"
						type="primary"
						style="margin-left: 16px"
						>确认</el-button
					>
					<el-button
						v-if="curPath == '/open/jianli'"
						@click="ResumeAction('2', '2')"
						type="primary"
						style="margin-left: 16px"
						>确认</el-button
					>
					<el-button @click="notpassCancel" style="margin-left: 16px">取消</el-button>
				</div>
			</el-form>
		</el-dialog>
	</div>
</template>

<script setup>
	import request from '@/utils/request'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import FileSaver from 'file-saver'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import { getUsersByRolename } from '@/api/user'
	import { GetDictByType, getResumeDict, jianliHttp } from '@/api/jianli'
	import roleApi from '@/api/sys/roleApi'
	import { resumeStatusEnum, resumeStatusText, recordFmt, resumeResultEnum } from '@/utils/hrConstants'
	import deptDanxuan from '@/components/DeptTree/danxuanV3.vue'
	import tool from '@/utils/tool'
	import { useRoute } from 'vue-router'
	import { fromPairs } from 'lodash'
	import { ElTag } from 'element-plus'

	const isShow = ref(false)
	const deptDanxuanRef = ref()
	const route = useRoute()
	const { proxy } = getCurrentInstance()
	const deptDictionary = ref(tool.data.get('deptDictionary'))
	const userDictionary = ref(tool.data.get('userDictionary'))
	const userdataInfo = ref(tool.data.get('USER_INFO'))
	const curPath = ref('/hr/jianli')
	const fileArr = ref([])
	const fileOther = ref('')
	const detail = ref({})
	const currentRole = ref('adminDashboard')
	const ids = ref([]) // 选择简历的集合
	const selectedId = ref(0)
	const selectedLen = ref(0)
	const tableData = ref([])
	const UserList = ref([])
	const ResumeDictAll = ref({})
	const ResumeDictType = ref([])
	const visibleReason = ref(false)
	// 年份
	const year = ref(moment().format('YYYY'))
	const chunqiu = ref('chun')
	if (moment().month() > 5) {
		chunqiu.value = 'qiu'
	}

	const Sex = ref('')
	const SexOptions = ref([
		{ value: '全部', label: '全部' },
		{ value: '男', label: '男' },
		{ value: '女', label: '女' }
	])
	const PositionType = ref('')
	const JobCateOptions = ref([
		{ value: '全部', label: '全部' },
		{ value: '水利类', label: '水利类' },
		{ value: '新能源类', label: '新能源类' },
		{ value: '建筑市政类', label: '建筑市政类' },
		{ value: '信息技术类', label: '信息技术类' },
		{ value: '测绘类', label: '测绘类' },
		{ value: '企业管理类', label: '企业管理类' },
		{ value: '工程管理类', label: '工程管理类' }
	])
	const InfoSource = ref('')
	const sourceOptions = [
		{ value: '全部', label: '全部' },
		{ value: '校园宣讲会', label: '校园宣讲会' },
		{ value: 'BOSS直聘', label: 'BOSS直聘' },
		{ value: '前程无忧', label: '前程无忧' },
		{ value: '猎聘', label: '猎聘' },
		{ value: '内推', label: '内推' }
	]
	const activeName = ref('全部')
	const resumeStatus = ref('')
	const statusOptions = ref([])
	const optionsJianli = ref([
		{ value: '全部', label: '全部' },
		{ value: '1', label: '投递成功' },
		{ value: '2', label: '不合格' },
		{ value: '3', label: '已推送部门' },
		{ value: '7', label: '中止' }
	])
	const optionsChushai = ref([
		{ value: '全部', label: '全部' },
		{ value: '4', label: '待面试' },
		{ value: '5', label: '已通知面试' },
		{ value: '6', label: '未到面' },
		{ value: '8', label: '待发Offer' },
		{ value: '9', label: '已接收Offer' },
		{ value: '10', label: '已拒绝Offer' }
	])
	const optionsDept = ref([
		{ value: '全部', label: '全部' },
		{ value: '1', label: '投递成功' },
		{ value: '2', label: '不合格' },
		{ value: '3', label: '已推送部门' },
		{ value: '4', label: '待面试' },
		{ value: '5', label: '已通知面试' },
		{ value: '6', label: '未到面' },
		{ value: '7', label: '中止' },
		{ value: '8', label: '待发Offer' },
		{ value: '9', label: '已接收Offer' },
		{ value: '10', label: '已拒绝Offer' }
	])
	// 推送
	const visibleZhuanfa = ref(false)
	// 抽屉数据
	const visibleDrawer = ref(false)
	const visibleNotpass = ref(false)
	const notpassReason = ref('')
	// 部门树 id
	const deptIdTree = ref(0)
	const text = ref('保存后自动生成')
	const formEdit = ref({
		operation: '',
		oprName: '',
		interviewers: '',
		actionTime: '',
		memo: '',
		attachIds: '',
		reason: '',
		result: ''
	})
	const editRules = ref({
		oprName: [{ required: true, trigger: 'blur' }],
		type: [{ required: true, trigger: 'blur' }],
		actionTime: [{ required: true, trigger: 'blur' }],
		result: [{ required: true, trigger: 'blur' }]
	})
	const options = ref([])
	const optionsNotice = ref([
		{ value: '1', label: '线上' },
		{ value: '2', label: '线下' }
	])
	const optionsInterview = ref([
		{ value: '1', label: '通过' },
		{ value: '2', label: '不通过' },
		{ value: '3', label: '未到面' }
	])
	const optionsOffer = ref([
		{ value: '4', label: '已接收' },
		{ value: '5', label: '已拒绝' }
	])
	const actionType = ref('0')
	const dialogVisibleEdit = ref(false)
	const dailogTitle = ref('面试情况')
	const diaglogTitleOprname = ref('经办人')
	const dialogTitleTime = ref('面试时间')
	const dialogTitleMemo = ref('备注')
	const dialogTitleAttach = ref('相关附件')
	const dialogTitleOption = ref('面试方式')
	const formLabelWidth = ref('100px')
	const queryParams = reactive({
		page: 1,
		size: 20,
		total: 0
	})
	const searchWord = reactive({
		year: year.value,
		Sex: '',
		PositionType: '',
		InfoSource: '',
		resumeStatus: '',
		KeyWords: '',
		startTime: '',
		endTime: ''
	})

	/**
	 * HR筛选 HRFilter = 1
	     部门筛选 DeptFilter = 2
	     通知面试 InterviewNotice = 3
	     面试登记 InterviewRigster = 4
	     Offer登记 Offer = 5
	     部门推荐 Assign = 6
	     取消部门推荐 CancelAssign = 7
	 */
	const HRFilter = {
		HRFilter: '1',
		DeptFilter: '2',
		InterviewNotice: '3',
		InterviewRigster: '4',
		Offer: '5',
		Assign: '6',
		CancelAssign: '7'
	}

	const RenderSpan = (props) => {
		const actionType = props.actionType
		const colorMap = {
			1: '#67c23a',
			2: '#409eff',
			3: '#409eff',
			4: '#409eff',
			5: '#67c23a',
			6: '#409eff',
			7: '#f56c6c'
		}

		const textMap = {
			1: 'HR筛选',
			2: '部门筛选',
			3: '面试通知',
			4: '面试登记',
			5: 'Offer登记',
			6: '部门推荐',
			7: '取消部门推荐'
		}
		const elProps = { style: { color: colorMap[actionType] || '' } }
		const text = textMap[actionType] || ''
		return h('span', elProps, text)
	}
	RenderSpan.props = ['actionType']
	const TagStatus = (props, context) => {
		const textMap = {
			1: '投递成功',
			2: '不合格',
			3: '已推送部门',
			4: '待面试',
			5: '已通知面试',
			6: '未到面',
			7: '中止',
			8: '待发offer',
			9: '已接收',
			10: '已拒绝'
		}
		let typeMap = ''
		switch (props.status) {
			case '1':
			case '9':
				typeMap = 'success'
				break
			case '2':
			case '6':
				typeMap = 'warning'
				break
			case '4':
			case '5':
			case '8':
				typeMap = 'info'
				break
			case '7':
			case '10':
				typeMap = 'danger'
				break
			default:
				typeMap = ''
				break
		}
		const elProps = {
			type: typeMap,
			effect: 'dark',
			size: 'small'
		}

		return h(ElTag, elProps, () => textMap[props.status])
	}
	TagStatus.props = ['status']
	function openView(fileUrl) {
		const viewUrl = encodeURIComponent(proxy.$Base64.encode(fileUrl))
		window.open('https://file.hbjkjt.com/onlinePreview?url=' + viewUrl)
	}
	function fileSave(name, url) {
		FileSaver.saveAs(url, name)
	}

	async function getUsersByRolenameFn() {
		let roleId = '1666694267914465281'
		const ret = await roleApi.roleOwnUser({ id: roleId })
		ret.forEach((uid, i) => {
			UserList.value.push({
				userId: uid,
				userName: userDictionary.value[uid]?.name
			})
		})
	}
	async function getResumeDictFn() {
		const ret = await getResumeDict()
		if (ret.code === 200) {
			ResumeDictAll.value = ret.data
		}
	}
	async function GetDictByTypeFn(type = '1') {
		const ret = await GetDictByType({ type: type })
		if (ret.code === 200) {
			ResumeDictType.value = ret.data
		}
	}
	function changeResult(val) {
		if (val == '2' || val == '5') {
			visibleReason.value = true
		} else {
			visibleReason.value = false
		}
	}

	function tabClick(tab, event) {
		// 待面试 PreInterview = 4
		// 已通知面试 Notified 5
		// 待发Offer PreOffer = 8
		let tabName = tab.props.name
		if (tabName == '全部') {
			searchWord.resumeStatus = '全部'
		} else {
			searchWord.resumeStatus = resumeStatusEnum[tabName]
		}
		getList()
	}
	async function getList() {
		// 获取列表
		const data = {
			sex: searchWord.Sex == '全部' ? undefined : searchWord.Sex,
			positionType: searchWord.PositionType == '全部' ? undefined : searchWord.PositionType,
			infoSource: searchWord.InfoSource == '全部' ? undefined : searchWord.InfoSource,
			searchKey: searchWord.KeyWords + '' || undefined,
			status: searchWord.resumeStatus == '全部' ? null : searchWord.resumeStatus,
			current: queryParams.page,
			size: queryParams.size
		}
		switch (curPath.value) {
			// 公海
			case '/hr/jianli':
				data.filterStatusIn =
					searchWord.resumeStatus === '全部'
						? [HRFilter.HRFilter, HRFilter.DeptFilter, HRFilter.InterviewNotice, HRFilter.CancelAssign]
						: [HRFilter.HRFilter, HRFilter.InterviewNotice]
				data.filterStatusIn
				data.filterStatusIn.includes(searchWord.resumeStatus)
					? ''
					: data.filterStatusIn.push(searchWord.resumeStatus === '全部' ? undefined : searchWord.resumeStatus)
				data.filterStatusIn = data.filterStatusIn + ''
				break
			case '/hr/chushai':
				// 初筛
				data.filterStatusNotIn =
					[HRFilter.HRFilter, HRFilter.DeptFilter, HRFilter.InterviewNotice, HRFilter.CancelAssign] + ''
				break
		}
		// 春招秋招
		if (searchWord.year) {
			const yearStr = String(moment(searchWord.year).format('YYYY'))
			switch (chunqiu.value) {
				case 'chun':
					searchWord.startTime = yearStr + '-01-01 00:00:00'
					searchWord.endTime = yearStr + '-06-30 23:59:59'
					break
				case 'qiu':
					searchWord.startTime = yearStr + '-07-01 00:00:00'
					searchWord.endTime = yearStr + '-12-31 23:59:59'
					break
			}
			data.startCreateTime = searchWord.startTime
			data.endCreateTime = searchWord.endTime
		}
		const ret = await jianliHttp.getResumePageList(data)
		if (ret.code === 200) {
			tableData.value = ret.data.records.map((item) => {
				item.academicText = recordFmt[item.academic]
				item.deptText = item.belongsDepts ? deptDictionary.value[item.belongsDepts].name : ''
				return item
			})
			queryParams.total = ret.data.total
		}
	}
	function handleCurrentChange(val) {
		queryParams.page = val
		// 推荐
		if (curPath.value === '/open/jianli') {
			getResumesFn()
		} else {
			getList()
		}
	}
	function handleSizeChange(val) {
		queryParams.size = val
		// 推荐
		if (curPath.value === '/open/jianli') {
			getResumesFn()
		} else {
			getList()
		}
	}
	function doSearch() {
		activeName.value = resumeStatusText[searchWord.resumeStatus]
		getList()
	}
	function reset() {
		Object.keys(searchWord).forEach((item) => {
			searchWord[item] = ''
		})
		// 推荐
		if (curPath.value === '/open/jianli') {
			getResumesFn()
		} else {
			getList()
		}
	}
	//Drawer
	function clickMore(params) {
		getDetail(params.id)
		visibleDrawer.value = true
	}
	// 分类详情
	async function getDetail(id) {
		const res = await jianliHttp.getResumeDetail({ id })
		if (res.code === 200) {
			const detailObj = res.data
			detailObj.nameTitle = detailObj.name + ' - 简历流程情况'
			detailObj.academicText = recordFmt[detailObj.academic]

			if (detailObj.isOld) {
			}

			// 简历 成绩单 其他
			if (detailObj.resumeJson) {
				const resumeJson = JSON.parse(detailObj.resumeJson)
				detailObj.resumeAttUrl = resumeJson.url
				detailObj.resumeAttName = resumeJson.name
			}
			if (detailObj.reportJson) {
				const reportJson = JSON.parse(detailObj.reportJson)
				detailObj.reportAttUrl = reportJson.url
				detailObj.reportAttName = reportJson.name
			}
			if (detailObj.otherJson) {
				const otherJson = JSON.parse(detailObj.otherJson)
				if (otherJson.length) {
					detailObj.otherAttArr = otherJson
				}
			}
			// 操作记录
			detailObj.resumeRecords = detailObj.resumeRecords.map((item) => {
				item.attachIdsStr = ''
				if (item.attachIds !== '' && item.attachIds !== 'string') {
					item.attachIdsStr = item.attachIds
				}
				return item
			})
			detail.value = detailObj
		} else {
			ElMessage.error(res.msg)
		}
	}

	async function getResumesFn() {
		const data = {
			sex: searchWord.Sex == '全部' ? undefined : searchWord.Sex,
			positionType: searchWord.PositionType == '全部' ? undefined : searchWord.PositionType,
			infoSource: searchWord.InfoSource == '全部' ? undefined : searchWord.InfoSource,
			searchKey: searchWord.KeyWords + '' || undefined,
			status: searchWord.resumeStatus == '全部' ? null : searchWord.resumeStatus,
			current: queryParams.page,
			size: queryParams.size
		}

		const ret = await jianliHttp.getResumes(data)
		if (ret.code === 200) {
			tableData.value = ret.data.records.map((item) => {
				item.academicText = recordFmt[item.academic]
				return item
			})
			queryParams.total = ret.data.total
		} else {
			Swall('error', ret.message)
		}
	}

	function clickCancel() {
		dialogVisibleEdit.value = false
	}
	// 推送部门
	async function setDepartment(nodeData) {
		const data = {
			ids: ids.value,
			deptRecord: {
				actionType: '6',
				operation: '已推送部门',
				oprName: userdataInfo.value.name,
				memo: '',
				deptId: nodeData
			}
		}
		const ret = await jianliHttp.assignDepts(data)

		if (ret.code === 200) {
			Swall('success', '推送成功')
			getList()
			// 抽屉推送更新详情
			if (detail.value && detail.value.id != '') {
				getDetail(detail.value.id)
			}
		} else {
			Swall('error', ret.msg)
		}
	}
	// 部门推送
	async function clickZhuanfa(type = 'batch') {
		// 批量
		switch (type) {
			case 'one':
				if (detail.value && detail.value.id != '') {
					ids.value = [detail.value.id]
				} else {
					Swall('error', '简历信息错误')
					return
				}
				break
			case 'batch':
				if (typeof selectedId.value === 'string' && selectedLen.value === 1) {
					ids.value = [selectedId.value]
				} else if (typeof selectedId.value === 'object' && selectedLen.value > 1) {
					ids.value = selectedId.value
				} else {
					Swall('error', '请先选择简历')
					return
				}
				break
		}
		// 打开部门树
		deptDanxuanRef.value.openSelector()
	}
	// 部门推送取消
	async function clickQuxiao() {
		if (typeof selectedId.value === 'string' && selectedLen.value === 1) {
			ids.value = [selectedId.value]
		} else if (typeof selectedId.value === 'object' && selectedLen.value > 1) {
			ids.value = selectedId.value
		} else {
			Swall('error', '请先选择简历')
			return
		}
		const data = {
			ids: ids.value,
			deptRecord: {
				actionType: '7',
				operation: '取消部门推荐',
				oprName: userdataInfo.value.name,
				memo: ''
			}
		}
		const ret = await jianliHttp.cancelAssignDepts(data)
		if (ret.code === 200) {
			Swall('success', '取消推送成功')
			getList()
		} else {
			Swall('error', ret.msg)
		}
	}
	// 抽屉不合格
	function notpassClick() {
		visibleNotpass.value = true
		GetDictByTypeFn('1')
	}
	function notpassCancel() {
		visibleNotpass.value = false
		notpassReason.value = ''
	}
	// 操作按钮

	/**
	* @description
	     HR筛选 HRFilter = 1
	     部门筛选 DeptFilter = 2
	     通知面试 InterviewNotice = 3
	     面试登记 InterviewRigster = 4
	     Offer登记 Offer = 5
	     部门推荐 Assign = 6
	     取消部门推荐 CancelAssign = 7
	* @param {string} actionType

	*/
	function clickAction(type) {
		// 简历操作按钮
		if (typeof selectedId.value === 'string' && selectedLen.value === 1) {
			const dStatus = detail.value.status
			formEdit.value.oprName = ''
			formEdit.value.interviewers = ''
			formEdit.value.memo = ''
			formEdit.value.result = ''
			formEdit.value.reason = ''
			visibleReason.value = false
			ResumeDictType.value = []

			// 文件置空
			// this.$refs.fileOther.clearFiles()
			fileArr.value = []
			fileOther.value = ''

			dialogTitleOption.value = ''
			options.value = []

			dailogTitle.value = '通知面试'
			dialogTitleOption.value = '面试方式'

			switch (type) {
				case HRFilter.InterviewNotice:
					dailogTitle.value = '通知面试'
					dialogTitleOption.value = '面试方式'

					options.value = optionsNotice.value

					// 待面试 PreInterview = 4
					if (dStatus !== '4') {
						ElMessage.error('请选择待面试的简历')
						return
					}
					break
				case HRFilter.InterviewRigster:
					dailogTitle.value = '面试登记'
					dialogTitleOption.value = '面试结果'
					// 面试不通过字典
					GetDictByTypeFn('2')
					options.value = optionsInterview.value
					// 已通知面试 InterviewNotice = 5
					if (dStatus !== '5') {
						ElMessage.error('请选择通知面试的简历')
						return
					}
					break
				case HRFilter.Offer:
					dailogTitle.value = 'Offer登记'
					dialogTitleOption.value = 'Offer结果'
					// Offer 不通过字典
					GetDictByTypeFn('3')
					options.value = optionsOffer.value
					// 待发Offer PreOffer = 7
					if (dStatus !== '8') {
						ElMessage.error('请选择待发Offer 的简历 - ' + dStatus)
						return
					}
					break
			}

			dialogVisibleEdit.value = true
			actionType.value = type
		} else {
			ElMessage.error('请选 1 条简历')
			return
		}
	}
	// 判断当前操作
	function handleAction() {
		if (typeof selectedId.value === 'string' && selectedLen.value === 1 && detail.value) {
			// 部门筛选

			switch (actionType.value) {
				case '2':
					break
				default:
					ResumeAction(actionType.value)
					break
			}
		} else {
			ElMessage.error('操作错误')
		}
	}
	// 简历操作表单提交
	// 简历操作按钮
	/**
	   HR筛选 HRFilter = 1
	   部门筛选 DeptFilter = 2
	   通知面试 InterviewNotice = 3
	   面试登记 InterviewRigster = 4
	   Offer登记 Offer = 5
	   部门推荐 Assign = 6
	   取消部门推荐 CancelAssign = 7
	     */
	function ResumeAction(actionType, result = '') {
		const data = {
			resumesId: detail.value.id,
			actionType: actionType,
			reason: formEdit.value.reason,
			oprName: userdataInfo.value.name,
			attachIds: formEdit.value.attachIds,
			memo: formEdit.value.memo
		}

		// if (this.fileOther && this.fileArr.length) {
		//   data.attachIdsJson = JSON.stringify(this.fileArr)
		// }
		const detailStatus = detail.value.status
		// HR 初筛

		switch (actionType) {
			case '1':
				if (detailStatus === '1' || detailStatus === '2') {
					data.operation = result === '1' ? '初筛通过' : '初筛不合格'
					data.result = result
					if (result === '1') {
						data.reason = ''
					} else {
						data.reason = notpassReason.value.toString()
						if (data.reason == '') {
							Swall('error', '请选择原因')
							return
						}
					}

					DoResumeAction(data)
				} else {
					Swall('error', '公海简历状态错误')
					return
				}
				break
			case '2':
				if (detailStatus === '3') {
					data.operation = result === '1' ? '部门通过' : '部门审核不合格'
					data.result = result
					if (result === '1') {
						data.reason = ''
					} else {
						data.reason = notpassReason.value.toString()
						if (data.reason == '') {
							Swall('error', '请选择原因')
							return
						}
					}

					DoResumeAction(data)
				} else {
					Swall('error', '简历状态错误 -' + detailStatus)
					return
				}

				break
			case '3':
				if (detailStatus === '4') {
					if (!formEdit.value.interviewers || !formEdit.value.type || !formEdit.value.actionTime) {
						Swall('error', '请填写完整')
						return
					}
					// 经办人
					data.interviewers = formEdit.value.interviewers
					// 面试时间格式化
					data.actionTime = formEdit.value.actionTime
					data.type = parseInt(formEdit.value.type)

					let operation = '线上'
					if (formEdit.value.type == '2') {
						operation = '线下'
					}
					data.operation = operation
					DoResumeAction(data)
				} else {
					Swall('error', '请选择待面试的简历')
					return
				}
				break
			case '4':
				if (detailStatus === '5') {
					if (!formEdit.value.interviewers || !formEdit.value.result) {
						Swall('error', '请填写完整')
						return
					}
					data.operation = resumeResultEnum[formEdit.value.result]
					// 经办人
					data.interviewers = formEdit.value.interviewers
					data.result = formEdit.value.result
					data.reason = formEdit.value.reason.toString()

					if (data.result != '2') {
						data.reason = ''
					} else {
						if (data.reason == '') {
							Swall('error', '请选择原因')
							return
						}
					}

					DoResumeAction(data)
				} else {
					Swall('error', '请选择待面试的简历')
					return
				}
				break
			case '5':
				if (detailStatus === '8') {
					if (!formEdit.value.interviewers || !formEdit.value.result) {
						Swall('error', '请填写完整')
						return
					}
					// 经办人
					data.operation = resumeResultEnum[formEdit.value.result]
					data.interviewers = formEdit.value.interviewers
					data.result = formEdit.value.result
					data.reason = formEdit.value.reason.toString()
					if (data.result === '5' && data.reason === '') {
						Swall('error', '请选择原因')
						return
					}

					if (data.result === '4') {
						data.reason = ''
					}
					DoResumeAction(data)
				} else {
					Swall('error', '请选择待发Offer的简历')
					return
				}
				break
			default:
				Swall('error', '简历状态错误 -' + detailStatus)
				break
		}
	}
	// 简历操作接口
	async function DoResumeAction(data) {
		const ret = await jianliHttp.doResumeAction(data)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			dialogVisibleEdit.value = false
			// 获取对应简历
			if (curPath.value == '/open/jianli') {
				getResumesFn()
			} else {
				getList()
			}

			// 抽屉操作更新详情
			if (detail.value && detail.value.id != '') {
				getDetail(detail.value.id)
				visibleNotpass.value = false
			}
		} else {
			Swall('error', ret.msg)
		}
	}
	function handleSelectionChange(params) {
		selectedLen.value = params.length
		if (params.length === 1) {
			selectedId.value = params[0].id

			// 勾选时获取详情
			getDetail(selectedId.value)
		}
		if (params.length > 1) {
			selectedId.value = []
			params.map((item) => {
				selectedId.value.push(item.id)
			})
		}
	}
	function close(type) {
		switch (type) {
			case 'dialog':
				Object.keys(formEdit.value).forEach((item) => {
					formEdit.value[item] = ''
				})
				break
			case 'drawer':
				Object.keys(detail.value).forEach((item) => {
					detail.value[item] = ''
				})
				break
		}
	}
	onMounted(() => {
		curPath.value = route.path
		switch (curPath.value) {
			case '/hr/jianli':
				statusOptions.value = optionsJianli.value
				getList()
				break
			case '/hr/chushai':
				statusOptions.value = optionsChushai.value
				getList()
				break
			case '/open/jianli':
				statusOptions.value = optionsDept.value
				getResumesFn()
				break
			default:
				getList()
				break
		}
		getResumeDictFn()
		getUsersByRolenameFn()
	})
</script>

<style lang="scss" scope>
	.jianliContainer {
		.row .el-button {
		}
		// 抽屉
		.el-drawer__header {
			padding-top: 10px;
			padding-bottom: 10px;
			padding-left: 14px;
			margin-bottom: 0px;
			background: #ededed;
		}
		.searchForm {
			width: 100%;
			.el-form-item {
				margin-right: 20px;
			}
			.date {
				.el-date-editor {
					width: 150px;
				}
			}
			.sex {
				.el-select {
					width: 80px;
				}
			}
			.keyword {
				.el-input {
					width: 200px;
				}
			}
		}
		.infoDrawer {
			.infoMore {
				padding-top: 10px;
				display: flex;

				// 左边
				.infoLeft {
					width: 48%;
					margin-left: 10px;
					padding-right: 16px;
					padding-bottom: 60px;
					.fileItem {
						.Fileitem {
							width: 250px;
						}
					}

					.titleH {
						font-size: 16px;
						color: #666666;
						border-left: 2px solid #2b95ff;
						padding-left: 6px;
					}

					// 操作记录框
					.infoItem {
						margin-top: 20px;
						display: flex;

						.itemLeft {
							width: 28%;
							font-size: 12px;
							color: #999999;
							font-family: 'yahei';
							text-align: right;
							padding-right: 8px;

							.date {
								line-height: 1.5;
							}

							.time {
								line-height: 1.5;
							}
						}

						.itemRight {
							width: 70%;

							.title {
								font-size: 14px;
								color: #333333;

								display: flex;
								justify-content: space-between;
							}

							.operRight {
								font-weight: bold;
							}

							.floorTwo {
								border-left: 2px solid #266db2;
								padding-left: 8px;
							}

							.people {
								margin-top: 8px;
								font-size: 14px;
								color: #999999;
								background-color: #f5f9fa;
								padding: 4px;
								border-radius: 4px;
							}

							.memo {
								margin-top: 8px;
								font-size: 14px;
								color: #999999;
								background-color: #f5f9fa;
								padding: 4px;
								border-radius: 4px;
								white-space: pre-line;
								letter-spacing: 1px;
								line-height: 1.5;
							}

							.file {
								margin-top: 8px;
								font-size: 14px;
								color: #999999;
								background-color: #f5f9fa;
								padding: 4px;
								border-radius: 4px;

								display: flex;
								justify-content: space-between;

								.fileLeft {
									width: 70%;
									overflow: hidden;
									text-overflow: ellipsis;
									white-space: nowrap;
								}

								.fileRight {
									width: 26%;
									display: flex;
									justify-content: space-around;

									cursor: pointer;
								}
							}
						}
					}
				}

				.infoRight {
					width: 48%;

					.titleH {
						font-size: 16px;
						color: #666666;
						border-left: 2px solid #2b95ff;
						padding-left: 6px;
					}

					.infoRow {
						margin-top: 12px;
						padding-left: 8px;
						height: 42px;

						.infoBox {
							padding-right: 2px;
							width: 32%;
							float: left;

							.title {
								font-size: 14px;
								color: #999999;
								letter-spacing: 2px;
							}

							.txt {
								font-size: 14px;
								color: #333333;
								letter-spacing: 1px;
								padding-top: 6px;
							}
						}
					}

					.infoOne {
						width: 100%;
						margin-top: 12px;
						padding-left: 8px;
						min-height: 42px;

						.infoBox {
							width: 100%;
							padding-right: 2px;
							min-height: 42px;
							float: left;

							.title {
								font-size: 14px;
								color: #999999;
								letter-spacing: 2px;
							}

							.txt {
								font-size: 14px;
								color: #333333;
								letter-spacing: 1px;
								padding-top: 6px;
							}
						}
					}

					.infoFile {
						min-height: 36px;
						padding-left: 8px;
						width: 96%;

						.Fileitem {
							display: flex;
							justify-content: space-between;
							margin-top: 8px;
							border-radius: 4px;
							border: 1px solid #e5e5e5;
							padding: 4px;
							.itemLeft {
								width: 80%;
								overflow: hidden;
								text-overflow: ellipsis;
								white-space: nowrap;
							}

							.itemRight {
								width: 16%;
								display: flex;
								justify-content: space-around;

								span {
									cursor: pointer;
									padding-right: 4px;
								}
							}

							.txt {
								font-size: 14px;
								color: #333333;
								letter-spacing: 1px;
								padding-left: 4px;
							}
						}

						.infoBox {
							padding-top: 10px;
							padding-right: 2px;

							.title {
								font-size: 14px;
								color: #999999;
								letter-spacing: 2px;
							}
						}
					}

					.infoOther {
						margin-top: 10px;
						margin-bottom: 100px;
						padding-left: 8px;
						width: 96%;

						textarea {
							white-space: pre-line;
						}
					}

					.infoFooter {
						position: fixed;
						bottom: 0;
						width: 25%;
						text-align: center;

						.infoButton {
							padding-bottom: 16px;
						}

						.pass {
							// background: #07b963;
							margin-right: 32px;
						}
					}
				}
			}
		}

		.jianliTable {
			margin-top: 15px;

			font-size: 14px;

			.el-table__expanded-cell {
				padding-left: 16px;
				letter-spacing: 1px;
			}

			.file-action {
				color: #409eff;
			}

			.pointer {
				cursor: pointer;
			}
		}

		.iconOper {
			font-size: 16px;

			&:hover {
				cursor: pointer;
			}
		}

		.statusIcon {
			font-size: 16px;
		}

		.el-table__cell {
			padding: 2px 0;
		}

		.status1:after {
			background-color: #909399;
			border-radius: 3px;
			color: #fff;
			// content: "未阅读";
			font-size: 10px;
			line-height: 1;
			padding: 1px 3px;
		}

		.status2:after {
			background-color: #f56c6c;
			border-radius: 3px;
			color: #fff;
			// content: "不合格";
			font-size: 10px;
			line-height: 1;
			padding: 1px 3px;
		}

		.status3:after {
			background-color: #67c23a;
			border-radius: 3px;
			color: #fff;
			// content: "通过";
			font-size: 10px;
			line-height: 1;
			padding: 1px 3px;
		}

		.resumeName {
			height: 26px;
			line-height: 26px;
			font-size: 18px;
			text-align: center;
			margin-bottom: 16px;
		}
	}
</style>
