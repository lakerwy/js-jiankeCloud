<template>
	<JkFormArea type="flow" title="接待申请" :formData="formData" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="申请人" required>
					<el-input v-model="formData.applicant"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="来访单位" required>
					<el-input
						type="textarea"
						:autosize="{ minRows: 2 }"
						v-model="formData.visitUnit"
						placeholder="换行修改会序册来访单位标题"
					></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="接待事由" required>
					<el-input type="textarea" rows="2" v-model="formData.reasons"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="来访日期" required>
					<el-date-picker
						class="time-picker"
						style="width: 100%"
						format="YYYY-MM-DD HH:mm:ss"
						value-format="YYYY-MM-DD HH:mm:ss"
						v-model="formData.visitDate"
						type="datetime"
						placeholder="请选择日期"
					/>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="交通需求" required>
					<el-input
						type="textarea"
						rows="2"
						v-model="formData.trafficDemand"
						placeholder='贵宾名称+时间+接人地点+目的地+航班号、车次，每客一行，若无交通需求填"无"'
					></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="来访人员停车需求">
					<el-input
						type="textarea"
						rows="2"
						v-model="formData.parkDemand"
						placeholder="请输入车牌号，停车人姓名，无需停车填“无”"
					></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="用餐需求" required>
					<el-select v-model="formData.dinersDemand" filterable>
						<el-option value="午餐"></el-option>
						<el-option value="晚餐"></el-option>
						<el-option value="无需用餐"></el-option>
						<el-option value="部门自行预订"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="用餐人数">
					<el-input v-model="formData.dinersNums"></el-input>
				</JkFormItem>
				<JkFormItem label="住宿需求" required>
					<el-select v-model="formData.stayDemand" filterable>
						<el-option value="协助预定，访客付费"></el-option>
						<el-option value="我司预定及付费"></el-option>
						<el-option value="不需要"></el-option>
						<el-option value="部门自行预订"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="入住时间">
					<el-input
						type="textarea"
						rows="2"
						v-model="formData.stayTimes"
						placeholder="如预定多个房间，需分别写出入住时间"
					></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="欢迎图文字" required>
					<el-input v-model="formData.welcomeText" placeholder="若不用作图留言不需要"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="拍照需求" required>
					<el-select v-model="formData.isPhoto" filterable>
						<el-option value="需要"></el-option>
						<el-option value="不需要"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="是否需要上公众号宣传" required>
					<el-select v-model="formData.isAccounts" filterable>
						<el-option value="是"></el-option>
						<el-option value="否"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="会议室使用需求" required>
					<el-select v-model="formData.isMeeting" filterable>
						<el-option value="是"></el-option>
						<el-option value="否"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="会议室可选资源">
					<el-select
						v-model="formData.meetResource"
						filterable
						multiple
						collapse-tags
						collapse-tags-tooltip
						:max-collapse-tags="3"
					>
						<el-option value="笔记本电脑"></el-option>
						<el-option value="投影仪"></el-option>
						<el-option value="话筒"></el-option>
						<el-option value="会议夹"></el-option>
						<el-option value="宣传册"></el-option>
						<el-option value="桌牌"></el-option>
						<el-option value="矿泉水"></el-option>
						<el-option value="制作会议接待手册（具体内容由接待部门填写）"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="接待安排">
					<el-form :disabled="!isXz">
						<el-input type="textarea" rows="2" v-model="formData.arrangement" placeholder="由行政中心填写"></el-input>
					</el-form>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="宣传环节">
					<el-form :disabled="!isQh">
						<el-input type="textarea" rows="2" v-model="formData.publicity" placeholder="由企划部填写"></el-input>
					</el-form>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="宣传环节附件">
					<el-form :disabled="!isQh">
						<XnNewUpload v-model="formData.publicityAttach"></XnNewUpload>
					</el-form>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="技术支持环节">
					<el-form :disabled="!isWx">
						<el-input type="textarea" rows="2" v-model="formData.support" placeholder="由网信部填写"></el-input>
					</el-form>
				</JkFormItem>
			</tr>
		</JkForm>
		<el-form :disabled="false">
			<h4>来访人员信息</h4>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.visitList"
				:columns="ColumnA"
				isAddColumn
			></JkNewTable>
			<h4>我司参会人员</h4>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.ourUserList"
				:columns="ColumnB"
				isAddColumn
			></JkNewTable>
			<h4>议程安排</h4>

			<JkForm>
				<tr>
					<JkFormItem label="会议日期">
						<el-date-picker
							type="date"
							v-model="formData.meetDate"
							placeholder="选择日期"
							style="width: 100%; height: 40px"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>
					<JkFormItem label="会议时间">
						<el-time-picker v-model="formData.meetTime" is-range format="HH:mm" value-format="HH:mm" />
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="会议地点">
						<el-input class="h-[40px]" v-model="formData.meetPlace"></el-input>
					</JkFormItem>
					<JkFormItem label="会议主持">
						<el-input v-model="formData.meetDirect"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="会议流程">
						<el-input type="textarea" v-model="formData.meetFlow" :autosize="{ minRows: 2 }"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
		<h4>行政及数字院人员安排</h4>
		<el-form :disabled="!isXz && !isJtfz && isDisabled">
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.divisionList"
				:columns="ColumnC"
				isAddColumn
			></JkNewTable>
		</el-form>
		<h4 class="relative mb-3">
			会序册正面预览
			<div style="position: absolute; right: 20px; top: 0">
				<el-form :disabled="false">
					<a-spin :spinning="loading">
						<el-button type="primary" size="default" @click="printNote()">下载</el-button>
					</a-spin>
				</el-form>
			</div>
		</h4>
		<div id="preview" class="w-[999px] h-[706px] preview">
			<img class="w-[999px] h-[706px]" src="./img/bg-hxczm.png" alt="" loading="lazy" />
			<!-- style="font-size: 23px; white-space: pre-wrap; word-break: break-all" -->
			<h4><span v-html="formData.visitUnit?.replace(/\n/g, '<br />')"></span>领导<br />莅临建科集团</h4>
			<div class="preview-foot">
				<span>设计赋能·智建未来</span><br />{{
					formData.visitDate ? moment(formData.visitDate).format('YYYY年MM月DD日') : ''
				}}
			</div>
		</div>
		<h4 class="mt-2">会序册内页预览</h4>
		<div id="preview2" class="w-[999px] h-[706px] preview2 overflow-hidden relative">
			<img class="w-[999px] h-[706px]" src="./img/bg-hxcfm.png" alt="" loading="lazy" />
			<MeetBook :formData="formData" />
		</div>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import receptionApi from '@/api/xingz/receptionApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { indexExpenseOption } from '@/views/flw/customform/reimburse/debit'
	import moment from 'moment'
	import MeetBook from './components/MeetBook.vue'
	import html2canvas from 'html2canvas'
	import { indexReception } from './appraisal'
	import { processCopy } from '@/utils/index'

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
	const formData = ref({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)
	const isXz = ref(false)
	const isQh = ref(false)
	const isWx = ref(false)
	const isJtfz = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled() {
		try {
			isXz.value = isCurrentActivityName('行政')
			isJtfz.value = isCurrentActivityName('集团副总经理')
			isQh.value = isCurrentActivityName('企划')
			isWx.value = isCurrentActivityName('网信')
		} catch (error) {
			console.log(error)
		}
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			// 手机端审批后数值发生变化
			;['meetResource'].forEach((item) => {
				if (formData.value[item] && !Array.isArray(formData.value[item])) {
					formData.value[item] = formData.value[item].split(',')
				}

				console.log('watch1', formData.value)

				// 判断是 join string 还是 json string
				if (formData.value.meetTime) {
					formData.value.meetTime = formData.value?.meetTime.includes(',')
						? formData.value.meetTime.split(',')
						: tool.objToArray(formData.value.meetTime)
				} else {
					formData.value.meetTime = []
				}

				formData.value.meetResource = tool.objToArray(formData.value.meetResource)
				console.log('watch2', formData.value)
				formData.value.ourUserList = tool.objToArray(formData.value.ourUserList)
				formData.value.visitList = tool.objToArray(formData.value.visitList)
				formData.value.divisionList = tool.objToArray(formData.value.divisionList)
			})
			setIsDisabled()
		},
		{ immediate: true }
	)

	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	let rules = [
		{ label: '申请人', prop: 'applicant' },
		{ label: '来访单位', prop: 'visitUnit' },
		{ label: '接待事由', prop: 'reasons' },
		{ label: '来访日期', prop: 'visitDate' },
		{ label: '交通需求', prop: 'trafficDemand' },
		{ label: '用餐需求', prop: 'dinersDemand' },
		{ label: '住宿需求', prop: 'stayDemand' },
		{ label: '欢迎图文字', prop: 'welcomeText' },
		{ label: '拍照需求', prop: 'isPhoto' },
		{ label: '是否需要上公众号宣传', prop: 'isAccounts' },
		{ label: '会议室使用需求', prop: 'isMeeting' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let dataFmt = { ...formData.value }

			dataFmt.meetResource = formData.meetResource?.[0] ? formData.meetResource.join(',') : null
			dataFmt.meetTime = formData.value.meetTime?.[0] ? formData.value.meetTime.join(',') : null
			dataFmt.ourUserList = tool.arrayToObj(formData.value.ourUserList)
			dataFmt.visitList = tool.arrayToObj(formData.value.visitList)
			dataFmt.divisionList = tool.arrayToObj(formData.value.divisionList)

			const ret = isDisabled.value ? await receptionApi.edit(dataFmt) : await receptionApi.add(dataFmt)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}

	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'
		nextTick(async () => {
			formData.value.indexDetailOption = indexExpenseOption
		})
	})
	/*-------------流程代码结束-------------*/
	const allUserList = tool.data.get('allUserList')
	const ColumnA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '姓名',
			prop: 'userName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.userName} maxlength={5} type="text" />
			}
		},
		{
			label: '职务',
			prop: 'dept',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.dept} type="text" />
			}
		},
		{
			label: '联系方式',
			prop: 'phone',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.phone} type="text" />
			}
		}
	])
	const ColumnB = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '姓名',
			prop: 'userName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-autocomplete
						style="width: 100%"
						v-model={scope.row.userName}
						fetch-suggestions={(queryString, cb) => querySearch(queryString, cb, allUserList)}
						value-key="name"
						clearable
						class="inline-input w-50"
						placeholder="请选择使用人"
					/>
				)
			}
		},
		{
			label: '职务',
			prop: 'dept',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.dept} type="text" />
			}
		}
	])
	const ColumnC = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		// {
		// 	label: '岗位',
		// 	prop: 'post',
		// 	render: (h, scope) => {
		// 		return <ElInput v-model={scope.row.post} type="text" />
		// 	}
		// },
		{
			label: '姓名',
			prop: 'name',
			render: (h, scope) => {
				return (
					<el-autocomplete
						style="width: 100%"
						v-model={scope.row.name}
						fetch-suggestions={(queryString, cb) => querySearch(queryString, cb, allUserList)}
						value-key="name"
						clearable
						class="inline-input w-50"
						placeholder="请选择使用人"
					/>
				)
			}
		},
		{
			label: '配合事项',
			prop: 'affair',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.affair} type="textarea" autosize={{ minRows: 2 }} />
			}
		},
		{
			label: '时间',
			prop: 'time',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.time} type="text" />
			}
		}
		// {
		// 	label: '加班时长',
		// 	prop: 'duration',
		// 	render: (h, scope) => {
		// 		return <ElInput v-model={scope.row.duration} type="text" />
		// 	}
		// }
	])
	const querySearch = (queryString, cb, list) => {
		const results = queryString
			? list.filter((v) => v.name.toLowerCase().indexOf(queryString.toLowerCase()) === 0)
			: list
		cb(results)
	}
	const loading = ref(false)
	async function printNote() {
		loading.value = true
		// await tool.generatePDF(['#preview', '#preview2'], '会序册', {
		// 	scale: 5,
		// 	windowWidth: 4961, // 生成海报的宽度，默认是px
		// 	windowHeight: 3508 // 生成海报的高度，默认是px
		// })
		await uploadPreview(['#preview', '#preview2'], ['会序册正面', '会序册内页'])
		loading.value = false
	}
	function uploadPreview(ids, fileName) {
		const promises = ids.map((id, index) => {
			return new Promise((resolve, reject) => {
				const preId = document.querySelector(id)
				html2canvas(preId, {
					scale: 5,
					windowWidth: 4961, // 生成海报的宽度，默认是px
					windowHeight: 3508 // 生成海报的高度，默认是px
				})
					.then((canvas) => {
						const imgData = canvas.toDataURL('image/jpg')
						// 生成图片并下载
						document.body.appendChild(canvas) // 例如，将canvas添加到body中
						const a = document.createElement('a')
						a.href = imgData
						a.download = fileName[index] + '.jpg'
						a.click()
						document.body.removeChild(canvas)
						resolve(true)
					})
					.catch((error) => {
						console.error('打印失败:', error)
						reject(error)
					})
			})
		})
		return new Promise((resolve, reject) => {
			Promise.all(promises)
				.then((images) => {
					resolve()
				})
				.catch((error) => {
					console.error('生成 PDF 文件时出错:', error)
					reject()
				})
		})
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexReception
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
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
	.tableE {
		:deep().el-table {
			border-top: 0;
		}
	}
	#printArea {
		.preview {
			//background: url('./img/bg-hxczm.jpg');
			background-size: 100% 100%;
			position: relative;
			overflow: hidden;
			font-weight: 600;
			font-family: serif;
			> h4 {
				text-align: center;
				width: 46%;
				position: absolute;
				top: 19%;
				right: 2%;
				letter-spacing: 2.5px;
				font-size: 24px;
			}
			.preview-foot {
				position: absolute;
				left: 69.3%;
				top: 88.2%;
				width: 11%;
				font-size: 10px;
				font-family: 'Microsoft YaHei';
				font-weight: 300;
				text-align: center;
				color: #222222;
				line-height: 1.8em;
				> span {
					letter-spacing: 2px;
				}
			}
		}
	}
</style>
