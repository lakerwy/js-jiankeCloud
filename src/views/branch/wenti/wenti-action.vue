<template>
	<div style="padding: 10px 0 0 30px">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>问题反馈</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">
							状态: <el-text v-if="formData.status == 0" type="primary">待回复</el-text>
							<el-text v-if="formData.status == 1" type="success">已回复</el-text>
							<el-text v-if="formData.status == 2" type="danger">已关闭</el-text>
						</div>

						<div class="top-area">提出时间: {{ formData.submitTime || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>

			<h4>基本信息</h4>
			<el-form ref="vForm" label-position="top" label-width="80px" size="large" disabled>
				<jk-form>
					<tr>
						<jk-form-item label="提交人">
							<el-input :value="formData.isAnony == 1 ? '匿名' : formData.submitName"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="标题" required>
							<el-input v-model="formData.title" placeholder="请输入"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="问题类型">
							<el-select placeholder="" clearable filterable v-model="formData.proType">
								<el-option
									v-for="item in typeOptions"
									:key="item.value"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="问题描述">
							<el-input
								type="textarea"
								:autosize="{ minRows: 3 }"
								v-model="formData.content"
								placeholder="请输入"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="建议">
							<el-input
								type="textarea"
								:autosize="{ minRows: 3 }"
								v-model="formData.memo"
								placeholder="请输入"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="附件">
							<XnNewUpload  disabled v-model="formData.attach"></XnNewUpload >
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>

			<h4>沟通记录</h4>
			<div class="pra-line"></div>
			<div style="margin-bottom: 260px">
				<div
					v-for="record in formData.recordList"
					:key="record.id"
					class="record-item"
					style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #e8e8e8"
				>
					<div class="record-title" style="display: flex; justify-content: space-between; padding: 5px 11px">
						<div style="display: flex">
							<img v-if="record.isFlag == 1" :src="defaultAvatar" width="32" style="border-radius: 16px" />

							<div v-else>
								<avatar
									:name="userDictionary[record.createUser].name"
									:background-color="tool.extractColorByName(userDictionary[record.createUser].name)"
									color="#fff"
									:inline="true"
									:size="32"
								></avatar>
							</div>

							<div style="display: flex; align-items: center; margin-left: 6px; font-size: 1.2em">
								{{ record.oprName }}
							</div>
						</div>
						<div>{{ record.createTime }}</div>
					</div>
					<div class="record-content">
						<el-input type="textarea" :autosize="{ minRows: 1 }" v-model="record.content" readonly></el-input>
					</div>
					<div v-if="record.attach" style="display: flex; align-items: center; padding-left: 11px">
						附件： <XnNewUpload  disabled v-model="record.attach"></XnNewUpload >
					</div>
				</div>

				<div style="text-align: center; color: var(--el-disabled-text-color)">~ 没有更多记录了 ~</div>
			</div>

			<div
				v-if="formData.status != 2"
				style="position: fixed; bottom: 0; padding-bottom: 42px; background-color: white"
			>
				<el-form ref="actionForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
					<jk-form>
						<tr>
							<jk-form-item label="回复内容" required>
								<el-input
									type="textarea"
									:autosize="{ minRows: 3 }"
									v-model="actionData.content"
									placeholder="请输入"
								></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="附件">
								<XnNewUpload  v-model="actionData.attach"></XnNewUpload >
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>

				<div style="margin-bottom: 10px; text-align: center">
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="save"
						v-if="actionType != 'see'"
						style="margin-right: 32px"
					>
						提交</el-button
					>
					<el-button type="warning" @click="cancel" v-if="actionType != 'see' && actionType != ''"> 取消</el-button>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import surveyApi from '@/api/branch/surveyApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { useGlobalStore } from '@/store'
	const globalStore = useGlobalStore()
	const defaultAvatar = globalStore.sysBaseConfig.SNOWY_SYS_LOGO

	const typeOptions = [
		{ label: '合同盖章、拨付流程手续方面', value: '1' },
		{ label: '人事变动对接方面', value: '2' },
		{ label: '针对分公司遇到的问题，区域经理协调积极性和效果方面', value: '3' },
		{ label: '财务方面', value: '4' },
		{ label: '图纸内审、出图、电子出图章等问题', value: '5' },
		{ label: '招投标方面——刘佳、严驰、侯冬冬、邬总、李总', value: '7' },
		{ label: '其他方面', value: '6' }
	]

	const userInfo = ref(tool.data.get('USER_INFO'))
	const userDictionary = tool.data.get('userDictionary')

	const props = defineProps({
		modelValue: {
			type: Object,
			default: () => {}
		},
		actionType: {
			type: String,
			default: ''
		}
	})

	const actionType = ref('')
	const formData = ref({})

	const actionData = ref({
		content: '',
		attach: ''
	})
	async function getDetail() {
		const surveyId = props.modelValue.id
		const ret = await surveyApi.detail({ id: surveyId })

		if (ret.code == 200) {
			formData.value = ret.data
			formData.value.recordList.forEach((item) => {
				item.isFlag = 0
				if (
					formData.value.isAnony == 1 &&
					userInfo.value.id != formData.value.createUser &&
					item.createUser == formData.value.createUser
				) {
					item.oprName = '匿名'
					item.isFlag = 1
				}
			})
		}
	}
	const emits = defineEmits(['resetInfo'])
	async function save() {
		if (!actionData.value.content) {
			Swall('error', '请补全必填内容')
			return
		}
		let data = {
			surveyId: formData.value.id,
			actionType: 1,
			content: actionData.value.content,
			attach: actionData.value.attach
		}
		const ret = await surveyApi.doAction(data)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			emits('resetInfo')
		} else {
			Swall('error', ret.msg)
		}
	}

	async function cancel() {
		actionType.value = 'see'
	}
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			actionType.value = props.actionType
			// formData.value = newValue
		},
		{ deep: true, immediate: true }
	)

	onBeforeMount(async () => {
		await getDetail()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
