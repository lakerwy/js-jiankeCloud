<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" inline>
			<el-form-item>
				<el-input v-model="form.keyWord" clearable placeholder="请输入流水号"></el-input>
			</el-form-item>

			<el-form-item label="申请单状态">
				<el-select v-model="applyStatus" @change="query" placeholder="请选择" clearable style="width: 180px">
					<el-option v-for="(item, key) in statuOptions" :key="key" :label="item" :value="key"> </el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>

		<!-- 申请单列表 -->
		<el-table :data="useList" border class="list_table" @row-dblclick="(row) => edit(row)">
			<el-table-column prop="sn" label="流水号" width="110px">
				<template #default="scope">
					<div class="sn-Style" @click="addUser(scope.row)">
						{{ scope.row.sn }}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="users" label="用车人" />
			<el-table-column prop="userMobile" label="手机号" width="110" />
			<el-table-column prop="startFrom" label="出发地" />
			<el-table-column prop="destination" label="目的地" />
			<el-table-column label="用车/还车时间（预计）" width="180">
				<template #default="scope">
					<div>
						<el-tag type="success">{{ scope.row.predictTransportTime }}</el-tag>
					</div>
					<div style="margin-top: 6px">
						<el-tag type="info">{{ scope.row.predictCarTime }}</el-tag>
					</div>
				</template>
			</el-table-column>

			<el-table-column label="用车/结束时间（实际）" width="180">
				<template #default="scope">
					<div v-if="scope.row.startTime">
						<el-tag type="success">{{ scope.row.startTime }}</el-tag>
					</div>
					<div v-if="scope.row.endTime" style="margin-top: 6px">
						<el-tag type="info">{{ scope.row.endTime }}</el-tag>
					</div>
				</template>
			</el-table-column>

			<el-table-column label="发车/还车里程">
				<template #default="scope">
					<div v-if="scope.row.startMileage">
						<el-tag type="success">{{ scope.row.startMileage }}</el-tag>
					</div>
					<div v-if="scope.row.endMileage" style="margin-top: 6px">
						<el-tag type="info">{{ scope.row.endMileage }}</el-tag>
					</div>
				</template>
			</el-table-column>

			<el-table-column prop="subTotal" label="里程小计" />
			<el-table-column prop="vehicle" label="车牌号码" width="100" />
			<el-table-column prop="driver" label="驾驶员" />
			<!-- <el-table-column prop="status" label="状态" :formatter="statusFmts" /> -->

			<el-table-column prop="statusText" label="状态" />
			<!-- <el-table-column label="操作" width="150">
				<template #default="scope">
					<el-button
						v-if="visibleAudit && scope.row.status == 1"
						size="default"
						type="warning"
						@click="edit(scope.row)"
						class="op_button_css"
						>审核</el-button
					>
					<el-button
						size="default"
						type="primary"
						@click="openRate(scope.row)"
						class="op_button_css"
						v-if="scope.row.status == 4"
						>查看评论</el-button
					>
				</template>
			</el-table-column> -->
		</el-table>

		<!-- 用车申请抽屉 -->
		<el-drawer v-model="dialogVisible" :withHeader="false" @close="reset" size="20%">
			<el-form :model="useInfo" ref="useForm" disabled :rules="useRules" size="default" label-width="auto">
				<div class="top">
					<h2>用车申请</h2>
					<div class="top-area">
						<!-- <div class="top-txt">提交人: {{ useInfo.opt }}</div>
            <div class="top-txt">提交日期: {{ useInfo.optDate }}</div> -->
						<!-- <div class="top-txt">SN: {{ useInfo.sn }}</div> -->
					</div>
				</div>
				<div class="car-line" />
				<el-form-item label="用车人" prop="users">
					<el-input placeholder="" clearable v-model="useInfo.users"></el-input>
				</el-form-item>
				<el-form-item label="目的地" prop="destination">
					<el-input placeholder="" clearable v-model="useInfo.destination"></el-input>
				</el-form-item>
				<el-form-item label="所属部门">
					<el-input placeholder="" clearable v-model="useInfo.deptText"></el-input>
				</el-form-item>
				<el-form-item label="出发地" prop="startFrom">
					<el-input placeholder="" clearable v-model="useInfo.startFrom"></el-input>
				</el-form-item>
				<el-form-item label="随行人员">
					<el-input placeholder="" clearable v-model="useInfo.retinue"></el-input>
				</el-form-item>
				<!-- <br /> -->

				<!-- <br /> -->
				<el-form-item label="预计用车" prop="predictTransportTime">
					<el-date-picker
						type="datetime"
						placeholder="选择日期时间"
						style="width: 100%"
						v-model="useInfo.predictTransportTime"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="预计还车" prop="predictCarTime">
					<el-date-picker
						type="datetime"
						placeholder="选择日期时间"
						style="width: 100%"
						v-model="useInfo.predictCarTime"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="用车事由">
					<el-input type="textarea" rows="3" placeholder="" clearable v-model="useInfo.carFor"></el-input>
				</el-form-item>
				<el-form-item label="备注">
					<el-input placeholder="" clearable type="textarea" rows="3" v-model="useInfo.driverMemo"></el-input>
				</el-form-item>
			</el-form>

			<div v-if="visibleAudit && useInfo.status == 1" style="text-align: center">
				<el-button type="success" @click="updateApplyStatus(2)" style="margin-right: 32px">通过</el-button>
				<el-button @click="updateApplyStatus(5)" type="warning">拒绝</el-button>
			</div>
		</el-drawer>
		<el-dialog title="派车单评分" v-model="rateShow" width="30%">
			<el-table :data="rateList" border class="list_table">
				<el-table-column prop="driverSafe" label="安全驾驶" />
				<el-table-column prop="serviceWare" label="服务意识" />
				<el-table-column prop="hygiene" label="车辆卫生" />
				<el-table-column prop="rideFeel" label="乘坐感受" />
				<el-table-column prop="overallEvaluation" label="总体评价" />
				<el-table-column prop="memo" label="备注" />
			</el-table>

			<span></span>
		</el-dialog>

		<!-- 分页器 -->
		<el-pagination
			:total="total"
			:page-size="size"
			:current-page="page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import {
		GetVehicleApplyPageList,
		AddVehicleApply,
		UpdateVehicleApply,
		GetVehicleInformationList,
		GetDriversList,
		GetCarRatingByVehicleApplyId,
		updateApplyStatus
	} from '@/api/carKeke'
	// import { getUserDetail } from '@/api/user'
	import { getUserDetail } from '@/api/webapp'
	import { globalStore } from '@/store'
	import moment from 'moment'
	import { mapState } from 'pinia'
	import { Swall } from '@/utils/common'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { timeFmt } from '@/utils'
	import tool from '@/utils/tool'

	export default {
		data() {
			return {
				deptDictionary: tool.data.get('deptDictionary'),
				form: {
					OptDate: [],
					keyWord: null
				},
				colors: ['#99A9BF', '#F7BA2A', '#FF9900'],
				rateList: [],
				useInfo: {
					users: null,
					dept: null,
					startFrom: null,
					destination: null,
					predictTransportTime: null,
					predictCarTime: null,
					carFor: null,
					projectNo: null,
					retinue: null,
					vehicle: null,
					driver: null,
					startTime: null,
					startMileage: null,
					endTime: null,
					endMileage: null,
					subtotal: null,
					notes: null,
					isContact: null,
					carStatus: null,
					safes: null,
					services: null,
					carOpinion: null
				},
				rateInfo: {
					isContact: null,
					carStatus: null,
					safes: null,
					services: null,
					carOpinion: null
				},
				useRules: {
					users: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					predictTransportTime: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					predictCarTime: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					destination: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					startFrom: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				// 用车申请审核
				// 用车申请单状态（1-待审核 2-待派车 3-已派车 4-已完成 5-已取消 6-已拒绝）
				adminDetail: {},
				visibleAudit: false,
				applyStatus: null,
				statuOptions: {
					1: '待审核',
					2: '待派车',
					3: '已派车',
					4: '已完成',
					5: '已取消',
					6: '已拒绝'
				},
				page: 1,
				size: 10,
				total: 0,
				isEdit: false,
				rateShow: false,
				useList: [],
				carAllList: [],
				driverAllList: [],
				userName: null,
				dialogVisible: false
			}
		},
		computed: {
			...mapState(globalStore, ['userInfo', 'userDictionary'])
		},
		created() {
			this.userName = this.userInfo.name
			// 是否可以审核申请单
			if (
				this.userName == '孙想' ||
				this.userName == '邬毛志' ||
				this.userName == '冷磊' ||
				this.userName == '卢开明'
			) {
				this.visibleAudit = true
			} else {
				this.visibleAudit = false
			}
		},
		mounted() {
			if (this.$route.query.sn) {
				this.form.keyWord = this.$route.query.sn
			}
			this.getUseList()
			this.getAllCarList()
			this.getAllDriverList()
		},
		methods: {
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			async getAllDriverList() {
				const ret = await GetDriversList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.driverAllList = ret.data
			},
			async openRate(row) {
				this.rateShow = true
				let params = { applyId: row.id }
				const ret = await GetCarRatingByVehicleApplyId(params)
				if (ret.code != 200) {
					ElMessage.warning('请求失败')
				}

				this.rateList = ret.data ? [ret.data] : []
			},
			query() {
				this.page = 1
				this.getUseList()
			},
			resetInfo() {
				this.form.keyWord = null
				this.applyStatus = null
				this.page = 1
				this.getUseList()
			},
			statusFmts(row, column, cellValue, index) {
				return this.statuOptions[cellValue]
			},
			async getUseList() {
				const ret = await GetVehicleApplyPageList({
					size: this.size,
					current: this.page,
					sn: this.form.keyWord,
					applyStatus: this.applyStatus
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.useList = ret.data.records
				this.useList = this.useList.map((v) => {
					v.predictTransportTime = moment(v.predictTransportTime).format('YYYY-MM-DD HH:mm')
					v.predictCarTime = v.predictCarTime ? moment(v.predictCarTime).format('YYYY-MM-DD HH:mm') : ''
					v.startTime = v.startTime ? moment(v.startTime).format('YYYY-MM-DD HH:mm') : ''
					v.endTime = v.endTime ? moment(v.endTime).format('YYYY-MM-DD HH:mm') : ''
					v.optDate = v.optDate ? moment(v.optDate).format('YYYY-MM-DD HH:mm') : ''
					// v.dept = this.userDictionary[v.dept]
					if (v.dept && this.deptDictionary[v.dept]) {
						v.deptText = this.deptDictionary[v.dept]?.name
					} else {
						v.deptText = ''
					}

					v.statusText = this.statuOptions[v.applyStatus]

					return v
				})
				this.total = ret.data.total
			},
			async saveUseCar() {
				this.$refs['useForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					if (!this.isEdit) {
						this.useInfo.sn = 'UC' + new Date().getTime()
						this.useInfo.optDate = moment().format('YYYY-MM-DD')
						this.useInfo.opt = this.userName
					}
					const ret = this.isEdit ? await UpdateVehicleApply(this.useInfo) : await AddVehicleApply(this.useInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.isEdit = false
					this.getUseList()
					this.dialogVisible = false
					this.reset()
				})
			},
			reset() {
				Object.keys(this.useInfo).forEach((key) => {
					this.useInfo[key] = null
				})
			},
			doRefresh() {
				window.location.reload()
			},
			resetRate() {
				Object.keys(this.rateInfo).forEach((key) => {
					this.rateInfo[key] = null
				})
			},
			addUser(row) {
				this.useInfo = { ...row }
				this.dialogVisible = true

				this.getAdminDetail(row.carAdminUserId)
				if (row && row.carAdminUserId) {
					this.getAdminDetail(row.carAdminUserId)
				}
			},
			edit(row) {
				this.isEdit = true
				this.useInfo = { ...row }
				this.dialogVisible = true
				if (row && row.carAdminUserId) {
					this.getAdminDetail(row.carAdminUserId)
				}
			},
			// 调度员信息
			async getAdminDetail(id) {
				const ret = await getUserDetail({ id: id })
				if (ret.code === 200) {
					this.adminDetail = ret.data
				}
			},
			// 用车申请审核
			async updateApplyStatus(status) {
				let data = {
					vehicleApplyId: this.useInfo.id,
					status: status
				}
				// name: '徐煦',
				// id: '1666651362617241602',
				// dingdingID: '0235496007787414'

				// data.carAdminDingDingUserId = this.adminDetail.dingDingUserId
				data.carAdminDingDingUserId = '0235496007787414'

				const ret = await updateApplyStatus(data)
				if (ret.code === 200) {
					Swall('success', '操作成功')
					this.dialogVisible = false
					this.getUseList()
				} else {
					Swall('error', ret.data.message)
				}
			},

			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getUseList()
			},
			pageChange(e) {
				this.page = e
				this.getUseList()
			},
			async toExcel() {
				const ret = await GetVehicleApplyPageList({
					sn: this.form.keyWord,
					applyStatus: this.applyStatus
				})
				let useList = ret.data.records.map((v) => {
					v.predictTransportTime = moment(v.predictTransportTime).format('YYYY-MM-DD HH:mm')
					v.predictCarTime = v.predictCarTime ? moment(v.predictCarTime).format('YYYY-MM-DD HH:mm') : ''
					v.startTime = v.startTime ? moment(v.startTime).format('YYYY-MM-DD HH:mm') : ''
					v.endTime = v.endTime ? moment(v.endTime).format('YYYY-MM-DD HH:mm') : ''

					if (v.dept && this.deptDictionary[v.dept]) {
						v.deptText = this.deptDictionary[v.dept]?.name
					} else {
						v.deptText = ''
					}
					v.statusText = this.statuOptions[v.applyStatus]

					return v
				})
				const tHeader = [
					'流水号',
					'用车人',
					'手机号',
					'部门',
					'车牌号码',
					'驾驶员',
					'预计用车时间',
					'预计还车时间',
					'实际用车时间',
					'实际还车时间',
					'出发地',
					'目的地',
					'发车里程',
					'换车里程',
					'里程小计',
					'状态'
				]
				const filterVal = [
					'sn',
					'users',
					'userMobile',
					'deptText',
					'vehicle',
					'driver',
					'predictTransportTime',
					'predictCarTime',
					'startTime',
					'endTime',
					'startFrom',
					'destination',

					'startMileage',
					'endMileage',
					'subTotal',
					'statusText'
				]
				const dictMap = {}
				const data = useList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
				export_json_to_excel({
					header: tHeader,
					data,
					filename: `用车记录-${moment().format('YYYYMMDD')}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped></style>
