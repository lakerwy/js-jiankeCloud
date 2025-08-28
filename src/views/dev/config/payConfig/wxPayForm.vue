<template>
	<el-form ref="formRef" :model="formData" :rules="formRules" label-position="top" label-width="160">
		<el-form-item label="微信支付应用ID：" name="SNOWY_PAY_WX_APP_ID">
			<el-input v-model="formData.SNOWY_PAY_WX_APP_ID" placeholder="请输入微信支付应用ID" />
		</el-form-item>
		<el-form-item label="微信支付公众号AppSecret：" name="SNOWY_PAY_WX_APP_SECRET">
			<el-input v-model="formData.SNOWY_PAY_WX_APP_SECRET" placeholder="请输入微信支付公众号AppSecret" />
		</el-form-item>
		<el-form-item label="微信支付商户号：" name="SNOWY_PAY_WX_MCH_ID">
			<el-input v-model="formData.SNOWY_PAY_WX_MCH_ID" placeholder="请输入微信支付商户号" />
		</el-form-item>
		<el-form-item label="微信支付商户V2密钥：" name="SNOWY_PAY_WX_MCH_KEY">
			<el-input
				type="textarea"
				v-model="formData.SNOWY_PAY_WX_MCH_KEY"
				placeholder="请输入微信支付商户V2密钥"
				:auto-size="{ minRows: 3, maxRows: 5 }"
			/>
		</el-form-item>
		<el-form-item label="微信支付p12证书路径：" name="SNOWY_PAY_WX_KEY_PATH">
			<el-input v-model="formData.SNOWY_PAY_WX_KEY_PATH" placeholder="请输入微信支付p12证书路径" />
		</el-form-item>
		<el-form-item label="微信支付apiClientKey路径：" name="SNOWY_PAY_WX_PRIVATE_KEY_PATH">
			<el-input v-model="formData.SNOWY_PAY_WX_PRIVATE_KEY_PATH" placeholder="请输入微信支付apiClientKey路径" />
		</el-form-item>
		<el-form-item label="微信支付apiClientCert路径：" name="SNOWY_PAY_WX_PRIVATE_CERT_PATH">
			<el-input v-model="formData.SNOWY_PAY_WX_PRIVATE_CERT_PATH" placeholder="请输入微信支付apiClientCert路径" />
		</el-form-item>
		<el-form-item label="微信支付ApiV3证书序列号值：" name="SNOWY_PAY_WX_CERT_SERIAL_NO">
			<el-input v-model="formData.SNOWY_PAY_WX_CERT_SERIAL_NO" placeholder="请输入微信支付ApiV3证书序列号值" />
		</el-form-item>
		<el-form-item label="微信支付ApiV3密钥值：" name="SNOWY_PAY_WX_API_V3_KEY">
			<el-input
			type="textarea"
				v-model="formData.SNOWY_PAY_WX_API_V3_KEY"
				placeholder="请输入微信支付ApiV3密钥值"
				:auto-size="{ minRows: 3, maxRows: 5 }"
			/>
		</el-form-item>
		<el-form-item label="微信支付回调地址：" name="SNOWY_PAY_WX_NOTIFY_URL">
			<el-input v-model="formData.SNOWY_PAY_WX_NOTIFY_URL" placeholder="请输入微信支付回调地址" />
		</el-form-item>
		<el-form-item label="微信支付退款回调地址：" name="SNOWY_PAY_WX_REFUND_NOTIFY_URL">
			<el-input v-model="formData.SNOWY_PAY_WX_REFUND_NOTIFY_URL" placeholder="请输入微信支付退款回调地址" />
		</el-form-item>
		<el-form-item>
			<el-button type="primary" :loading="submitLoading" @click="onSubmit()">保存</el-button>
			<el-button style="margin-left: 10px" @click="() => formRef.resetFields()">重置</el-button>
		</el-form-item>
	</el-form>
</template>

<script setup name="wxPayForm">
	import { cloneDeep } from 'lodash-es'
	import { required } from '@/utils/formRules'
	import { message } from 'ant-design-vue'
	import configApi from '@/api/dev/configApi'

	const formRef = ref()
	const formData = ref({})
	const submitLoading = ref(false)
	const loadSpinning = ref(true)

	// 查询此界面的配置项,并转为表单
	const param = {
		category: 'PAY_WX'
	}
	configApi.configList(param).then((data) => {
		loadSpinning.value = false
		if (data) {
			data.forEach((item) => {
				formData.value[item.configKey] = item.configValue
			})
		} else {
			message.warning('表单项不存在，请初始化数据库')
		}
	})
	// 默认要校验的
	const formRules = {
		SNOWY_PAY_WX_APP_ID: [required('请输入微信支付应用ID')],
		SNOWY_PAY_WX_APP_SECRET: [required('请输入微信支付公众号AppSecret')],
		SNOWY_PAY_WX_MCH_ID: [required('请输入微信支付商户号')],
		SNOWY_PAY_WX_MCH_KEY: [required('请输入微信支付商户V2密钥')],
		SNOWY_PAY_WX_KEY_PATH: [required('请输入微信支付p12证书路径')],
		SNOWY_PAY_WX_PRIVATE_KEY_PATH: [required('请输入微信支付apiClientKey路径')],
		SNOWY_PAY_WX_PRIVATE_CERT_PATH: [required('请输入微信支付apiClientCert路径')],
		SNOWY_PAY_WX_CERT_SERIAL_NO: [required('请输入微信支付ApiV3证书序列号值')],
		SNOWY_PAY_WX_API_V3_KEY: [required('请输入微信支付ApiV3密钥值')],
		SNOWY_PAY_WX_NOTIFY_URL: [required('请输入微信支付回调地址')],
		SNOWY_PAY_WX_REFUND_NOTIFY_URL: [required('请输入微信支付退款回调地址')]
	}
	// 验证并提交数据
	const onSubmit = () => {
		formRef.value.validate().then(() => {
			submitLoading.value = true
			let submitParam = cloneDeep(formData.value)
			const param = Object.entries(submitParam).map((item) => {
				return {
					configKey: item[0],
					configValue: item[1]
				}
			})
			configApi
				.configEditForm(param)
				.then(() => {})
				.finally(() => {
					submitLoading.value = false
				})
		})
	}
	const layout = {
		labelCol: {
			span: 4
		},
		wrapperCol: {
			span: 12
		}
	}
</script>
