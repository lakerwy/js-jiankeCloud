<template>
	<div style="padding: 10px 0 0 30px">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>问题反馈</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">
							<el-checkbox
								:disabled="actionType == 'see'"
								v-model="formData.isAnony"
								true-label="1"
								false-label="0"
								style="display: inline"
								>匿名</el-checkbox
							>
						</div>
						<div class="top-area">时间: {{ formData.optDate || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
				<jk-form>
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
							<XnNewUpload  v-model="formData.attach"></XnNewUpload >
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>

			<div style="margin-bottom: 10px; text-align: center">
				<el-button
					type="primary"
					class="el-icon-circle-check"
					@click="save"
					v-if="actionType !== 'see'"
					style="margin-right: 32px"
				>
					提交</el-button
				>
				<el-button type="warning" @click="cancel" v-if="actionType !== 'see' && actionType !== ''"> 取消</el-button>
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
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import surveyApi from '@/api/branch/surveyApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const typeOptions = [
		{ label: '合同盖章、拨付流程手续方面', value: '1' },
		{ label: '人事变动对接方面', value: '2' },
		{ label: '针对分公司遇到的问题，区域经理协调积极性和效果方面', value: '3' },
		{ label: '财务方面', value: '4' },
		{ label: '图纸内审、出图、电子出图章等问题', value: '5' },
		{ label: '招投标方面——刘佳、严驰、侯冬冬、邬总、李总', value: '7' },
		{ label: '其他方面', value: '6' }
	]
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
	const formData = ref({
		isAnony: '1'
	})

	const emits = defineEmits(['resetInfo'])
	async function save() {
		if (!formData.value.title) {
			Swall('error', '请填写标题')
			return
		}

		formData.value.sn = 'WJ'

		const ret = await surveyApi.add(formData.value)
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

	onBeforeMount(async () => {
		actionType.value = props.actionType
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
