<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline size="default">
			<el-form-item>
				<el-input v-model="form.keyWord" placeholder="请输入卡号"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="addCard">添加油卡</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="cardList" border class="list_table" @row-dblclick="(row) => edit(row)">
			<el-table-column type="index" label="序号" width="50px" />
			<el-table-column prop="cardNumber" label="卡号" />
			<el-table-column prop="issuingDateText" label="发卡日期" />
			<el-table-column prop="channel" label="渠道" :formatter="channelFmt" />
			<el-table-column prop="balance" label="余额(元)" />
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="default" type="primary" @click="edit(scope.row)" class="op_button_css">编辑</el-button>
					<el-button type="primary" size="default" @click="addRecharge(scope.row)">油卡充值</el-button>
					<!-- <el-button type="primary" size="default" @click="addOil(scope.row)"
            >车辆加油</el-button
          > -->
					<el-button size="default" type="primary" @click="del(scope.row)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>

		<!-- 油卡信息 -->
		<el-drawer :withHeader="false" v-model="cardDialogVisible" @closed="resetCardInfo" size="20%">
			<el-form :model="cardInfo" ref="cardForm" :rules="cardRules" size="default" label-width="80px">
				<h2>油卡信息</h2>
				<div class="car-line" />
				<el-form-item label="卡号" size="default" prop="cardNumber">
					<el-input placeholder="" size="default" clearable v-model="cardInfo.cardNumber"></el-input>
				</el-form-item>
				<el-form-item label="发卡日期" size="default" prop="issuingDate">
					<el-date-picker
						style="width: 100%"
						v-model="cardInfo.issuingDate"
						type="date"
						value-format="YYYY-MM-DD HH:mm:ss"
						placeholder="选择日期"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="渠道" prop="channel">
					<el-select v-model="cardInfo.channel" style="width: 100%" clearable>
						<el-option v-for="item in channelOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="余额" prop="balance">
					<el-input placeholder="" clearable v-model="cardInfo.balance"></el-input>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" @click="saveCard">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>

		<!-- 油卡充值 -->
		<el-drawer :withHeader="false" size="20%" v-model="rechargeDialogVisible" @close="resetRechargeInfo">
			<el-form :model="rechargeInfo" ref="rechargeForm" :rules="rechargeRules" size="default" label-width="80px">
				<h2>油卡充值</h2>
				<div class="car-line" />
				<el-form-item label="卡号" size="default">
					<el-input placeholder="" size="default" clearable disabled v-model="rechargeInfo.cardNumber"></el-input>
				</el-form-item>
				<el-form-item label="充值日期" size="default" prop="topUpDate">
					<el-date-picker
						style="width: 92%"
						v-model="rechargeInfo.topUpDate"
						type="date"
						value-format="YYYY-MM-DD HH:mm:ss"
						placeholder="选择日期"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="当前余额">
					<el-input placeholder="" clearable disabled v-model="rechargeInfo.balance"></el-input>
				</el-form-item>
				<el-form-item label="充值余额" prop="amount">
					<el-input placeholder="" clearable v-model="rechargeInfo.amount"></el-input>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" @click="saveCost">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>

		<!-- 加油登记 -->
		<el-dialog title="加油登记" v-model="oilDialogVisible" width="50%">
			<el-form :model="oilInfo" ref="oilForm" :rules="oilRules" inline size="default" label-width="120px">
				<el-form-item>
					<el-button type="primary" @click="saveAddOil">保存</el-button>
				</el-form-item>
				<div class="top">
					<h2>加油登记</h2>
					<div class="top-area">
						<div class="top-txt">登记人:{{ userName }}</div>
						<div class="top-txt">登记日期:{{ oilInfo.optDate }}</div>
						<div class="top-txt">SN:{{ oilInfo.sn }}</div>
					</div>
				</div>
				<div class="car-line" />
				<el-form-item label="车牌号码" size="default">
					<el-select v-model="oilInfo.licenseNo" placeholder="" clearable style="width: 100%">
						<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item.licenseNo">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="加油时间" size="default" prop="refuelDate">
					<el-date-picker
						style="width: 92%"
						v-model="oilInfo.refuelDate"
						type="date"
						value-format="YYYY-MM-DD HH:mm:ss"
						placeholder="选择日期"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="经办人">
					<el-input placeholder="" clearable v-model="oilInfo.agent"></el-input>
				</el-form-item>
				<el-form-item label="油卡">
					<el-input placeholder="" clearable disabled v-model="oilInfo.oilCard"></el-input>
				</el-form-item>
				<el-form-item label="燃油标号" prop="fuelLable">
					<el-select v-model="oilInfo.fuelLable" placeholder="" clearable filterable style="width: 100%">
						<el-option v-for="item in oilOptions" :key="item.value" :label="item.label" :value="item.value">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="油品单价(元/L)">
					<el-input placeholder="" clearable v-model="oilInfo.oilPrice"></el-input>
				</el-form-item>
				<el-form-item label="加油量(L)">
					<el-input placeholder="" clearable v-model="oilInfo.fuelCharge"></el-input>
				</el-form-item>
				<el-form-item label="加油金额(元)" prop="amount">
					<el-input placeholder="" clearable v-model="oilInfo.amount"></el-input>
				</el-form-item>
				<el-form-item label="备注">
					<el-input
						placeholder=""
						type="textarea"
						:rows="2"
						style="width: 450px"
						clearable
						v-model="oilInfo.notes"
					></el-input>
				</el-form-item>
			</el-form>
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
	import {
		GetOilCardsPageList,
		DeleteOilCards,
		AddOilCards,
		UpdateOilCards,
		AddOilTopUp,
		AddFuelRegister,
		GetVehicleInformationList
	} from '@/api/carKeke'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import { channelFmts, oilType } from '@/utils/carConstants'
	import { globalStore } from '@/store'
	import { mapState } from 'pinia'
	import moment from 'moment'
	export default {
		name: 'Users',
		data() {
			return {
				form: {
					keyWord: null
				},
				cardDialogVisible: false,
				rechargeDialogVisible: false,
				oilDialogVisible: false,
				cardInfo: {
					cardNumber: null,
					issuingDate: null,
					channel: null,
					balance: null
				},
				rechargeInfo: {
					cardNumber: null,
					topUpDate: null,
					balance: null,
					amount: null
				},
				oilInfo: {
					licenseNo: null,
					refuelDate: null,
					agent: null,
					oilCard: null,
					fuelLable: null,
					oilPrice: null,
					fuelCharge: null,
					amount: null,
					notes: null,
					opt: null,
					optDate: null,
					sn: null
				},
				channelOptions: [
					{
						label: '中国石化',
						value: '1'
					}
				],
				oilOptions: [
					{
						label: '92#',
						value: oilType.JIUER
					},
					{
						label: '95#',
						value: oilType.JIUWU
					},
					{
						label: '98#',
						value: oilType.JIUBA
					},
					{
						label: '0#',
						value: oilType.LING
					}
				],
				cardRules: {
					issuingDate: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					channel: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					balance: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					cardNumber: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				rechargeRules: {
					topUpDate: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					amount: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				oilRules: {
					fuelLable: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					refuelDate: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					amount: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				userName: null,
				page: 1,
				size: 10,
				total: 0,
				isEdit: false,
				cardList: [],
				carAllList: []
			}
		},
		mounted() {
			this.getOilCardsPageList()
			this.getAllCarList()
		},
		computed: {
			...mapState(globalStore, ['userInfo'])
		},
		created() {
			this.userName = this.userInfo.userName
		},
		methods: {
			addCard() {
				this.cardDialogVisible = true
			},
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			addRecharge(row) {
				this.rechargeInfo.cardNumber = row.cardNumber
				this.rechargeInfo.balance = row.balance.toString()
				this.rechargeDialogVisible = true
			},
			addOil(row) {
				this.oilInfo.oilCard = row.cardNumber
				this.oilDialogVisible = true
			},
			query() {
				this.page = 1
				this.getOilCardsPageList()
			},
			resetInfo() {
				this.form.keyWord = null
				this.page = 1
				this.getOilCardsPageList()
			},
			async getOilCardsPageList() {
				const ret = await GetOilCardsPageList({
					size: this.size,
					current: this.page,
					cardNumber: this.form.keyWord
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.cardList = ret.data.records
				this.cardList = this.cardList.map((v) => {
					v.issuingDateText = moment(v.issuingDate).format('YYYY-MM-DD')
					return v
				})
				this.total = ret.data.total
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getOilCardsPageList()
			},
			pageChange(e) {
				this.page = e
				this.getOilCardsPageList()
			},
			async saveCard() {
				this.$refs['cardForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					const ret = this.isEdit ? await UpdateOilCards(this.cardInfo) : await AddOilCards(this.cardInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.isEdit = false
					this.getOilCardsPageList()
					this.cardDialogVisible = false
					this.resetCardInfo()
				})
			},
			async saveCost() {
				this.$refs['rechargeForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					const ret = await AddOilTopUp(this.rechargeInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.rechargeDialogVisible = false
					this.getOilCardsPageList()
					this.resetRechargeInfo()
				})
			},
			async saveAddOil() {
				this.$refs['oilForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					this.oilInfo.sn = 'JY' + new Date().getTime()
					this.oilInfo.optDate = moment().format('YYYY-MM-DD')
					const ret = await AddFuelRegister(this.oilInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.oilDialogVisible = false
					this.resetOilInfo()
				})
			},
			edit(row) {
				this.isEdit = true
				this.cardInfo = { ...row }
				this.cardDialogVisible = true
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteOilCards([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getOilCardsPageList()
						} else {
							Swall('error', ret.data.message)
						}
					})
				} catch (error) {
					if (error === 'cancel') {
						ElMessage.warning('已取消操作')
					}
				}
			},
			resetCardInfo() {
				Object.keys(this.cardInfo).forEach((key) => {
					this.cardInfo[key] = null
				})
			},
			resetRechargeInfo() {
				Object.keys(this.rechargeInfo).forEach((key) => {
					this.rechargeInfo[key] = null
				})
			},
			resetOilInfo() {
				Object.keys(this.oilInfo).forEach((key) => {
					this.oilInfo[key] = null
				})
			},
			channelFmt(row, column, cellValue, index) {
				return channelFmts[cellValue]
			},
			toExcel() {}
		}
	}
</script>

<style></style>
