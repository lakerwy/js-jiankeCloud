<template>
	<div class="app-container style-fmt">
		<el-form :model="form" label-width="80px" inline>
			<el-form-item size="">
				<el-date-picker
					v-model="timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item size="">
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<div class="totalItems" flex="">
			<div class="totalBox" flex-box="0">
				<div class="item-sub" flex="main:center cross:center">数据统计</div>
				<div class="item-battom" flex="box:mean">
					<div class="item-info" v-for="(item, index) in totalArry" :key="index">
						<div class="item-zlc">{{ item.name }}</div>
						<div class="item-name" :class="item.color">
							{{ totalInfo[item.value] }}
						</div>
						<div class="item-unit" flex="dir:right box:first">
							{{ index == 0 || index == 1 ? '份' : '人' }}
						</div>
					</div>
				</div>
			</div>
		</div>
		<el-table :data="tableList" border>
			<el-table-column type="index" label="序号"> </el-table-column>
			<el-table-column prop="infoSource" label="渠道"> </el-table-column>
			<el-table-column prop="name" label="姓名"> </el-table-column>
			<el-table-column prop="sex" label="性别"> </el-table-column>
			<el-table-column prop="mobile" label="电话"> </el-table-column>
			<el-table-column prop="academic" label="学历"> </el-table-column>
			<el-table-column prop="school" label="学校"> </el-table-column>
			<el-table-column prop="subject" label="专业"> </el-table-column>
			<el-table-column prop="belongsDepts" label="推荐部门"> </el-table-column>
			<el-table-column prop="isPassFilter" label="简历初筛"> </el-table-column>
			<el-table-column prop="actionTime" label="面试日期"> </el-table-column>
			<el-table-column prop="isFace" label="是否到面"> </el-table-column>
			<el-table-column prop="faceResult" label="面试意见"> </el-table-column>
			<el-table-column prop="isOffer" label="offer接受情况"> </el-table-column>
			<el-table-column prop="reason" label="拒绝原因"> </el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script setup>
	import { onMounted } from 'vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { GetDictByType, GetResumeTotalView, GetResumeReportPage, GetAllDictKeyVale } from '@/api/jianli'
	import { recordFmt, resumeResultEnum } from '@/utils/hrConstants'
	import moment from 'moment'
	import tool from '@/utils/tool'

	// 部门字典
	const deptDictionary = ref({})
	deptDictionary.value = tool.data.get('deptDictionary')

	const tableList = ref([])
	const form = reactive({})
	const timeRange = ref([])
	const totalInfo = ref({})
	const refuseObj = ref({})
	const totalArry = ref([
		{
			name: '简历收集:',
			value: 'collectNum',
			color: 'zlc'
		},
		{
			name: '简历初筛:',
			value: 'fiterNum',
			color: 'bd'
		},
		{
			name: '面试通知:',
			value: 'notifiedNum',
			color: 'hj'
		},
		{
			name: '参加面试',
			value: 'checkNum',
			color: 'hj'
		},
		{
			name: '面试通过:',
			value: 'passNum',
			color: 'hj'
		},
		{
			name: '签约录取:',
			value: 'offerNum',
			color: 'hj'
		}
	])
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const timeFmt = (time) => {
		if (time) {
			return moment(time).format('YYYY-MM-DD')
		} else {
			return null
		}
	}
	const getResumeTotalView = async () => {
		const ret = await GetResumeTotalView({
			StartTime: timeFmt(timeRange.value[0]),
			EndTime: timeFmt(timeRange.value[1])
		})
		if (ret.code !== 200) {
			ElMessage({
				type: 'warning',
				message: '请求失败'
			})
			return
		}
		totalInfo.value = ret.data
	}
	const getAllDictKeyVale = async () => {
		const ret = await GetAllDictKeyVale()
		if (ret.code !== 200) {
			ElMessage({
				type: 'warning',
				message: '请求失败'
			})
			return
		}
		refuseObj.value = ret.data
	}
	const getResumeReportPage = async () => {
		const ret = await GetResumeReportPage({
			'SearchEntity.StartTime': timeFmt(timeRange.value[0]),
			'SearchEntity.EndTime': timeFmt(timeRange.value[1]),
			PageSize: queryParms.size,
			PageIndex: queryParms.page
		})
		if (ret.code !== 200) {
			ElMessage({
				type: 'warning',
				message: '请求失败'
			})
			return
		}
		tableList.value = ret.data.items.map((v) => {
			v.academic = recordFmt[v.academic]

			v.belongsDepts = v.belongsDepts ? deptDictionary.value[v.belongsDepts].name : ''
			v.reason = refuseObj.value[v.reason]
			v.actionTime = v.actionTime && moment(v.actionTime).format('YYYY-MM-DD')
			v.faceResult = resumeResultEnum[v.faceResult]
			return v
		})
		queryParms.total = ret.data.totalCount
	}
	const toExcel = async () => {
		const ret = await GetResumeReportPage({
			'SearchEntity.StartTime': timeFmt(timeRange.value[0]),
			'SearchEntity.EndTime': timeFmt(timeRange.value[1]),
			PageSize: 9999,
			PageIndex: 0
		})
		if (ret.code !== 200) {
			ElMessage({
				type: 'warning',
				message: '请求失败'
			})
			return
		}
		let expList = ret.data.items.map((v) => {
			v.academic = recordFmt[v.academic]
			v.belongsDepts = v.belongsDepts ? deptDictionary.value[v.belongsDepts].name : ''
			v.reason = refuseObj.value[v.reason]
			v.actionTime = v.actionTime && moment(v.actionTime).format('YYYY-MM-DD')
			v.faceResult = resumeResultEnum[v.faceResult]
			return v
		})
		const tHeader = [
			'渠道',
			'姓名',
			'性别',
			'电话',
			'学历',
			'学校',
			'专业',
			'推荐部门',
			'简历初筛',
			'面试日期',
			'是否到面',
			'面试意见',
			'offer接受情况',
			'拒绝原因'
		]
		const filterVal = [
			'infoSource',
			'name',
			'sex',
			'mobile',
			'academic',
			'school',
			'subject',
			'belongsDepts',
			'isPassFilter',
			'actionTime',
			'isFace',
			'faceResult',
			'isOffer',
			'reason'
		]
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	const query = () => {
		queryParms.page = 1

		getResumeTotalView()
		getResumeReportPage()
	}
	function reset() {
		timeRange.value = []
		query()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getResumeReportPage()
	}
	function pageChange(e) {
		queryParms.page = e
		getResumeReportPage()
	}
	onMounted(() => {
		getAllDictKeyVale()
		query()
	})
</script>

<style lang="scss" scoped>
	.totalItems {
		display: flex;
		// justify-content: space-between;
	}
	.totalBox {
		width: 600px;
		height: 200px;
		background: rgba(247, 247, 247, 0.03);
		// border: 1px solid #ececec;
		.item-sub {
			// width: 9600px;
			height: 33px;
			line-height: 12px;
			background: #324965;
			font-size: 14px;
			font-family: PingFang SC;
			font-weight: bold;
			color: #ffffff;
		}
		.item-battom {
			border: 1px solid #ececec;
			.item-info {
				padding: 8px 8px 15px 11px;
				border-right: 1px solid #ececec;
				height: 104px;
				// max-height: 104px;
				.item-zlc {
					font-size: 14px;
					font-family: PingFang SC;
					font-weight: 400;
					color: #333333;
				}
				.item-name {
					margin: 8px;
					font-size: 21px;
					font-family: PingFang SC;
					font-weight: bold;
				}
				.zlc {
					color: #2094ff;
				}
				.bd {
					color: #999999;
				}
				.hj {
					color: #1ad06a;
				}
				.item-unit {
					font-size: 10px;
					font-family: PingFang SC;
					font-weight: 400;
					color: #333333;
				}
			}
			.item-info:last-child {
				border-right: none;
			}
		}
	}
</style>
