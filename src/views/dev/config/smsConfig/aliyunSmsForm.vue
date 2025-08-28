<template>
	<el-form ref="formRef" :model="formData" :rules="formRules" layout="vertical" label-width="160">
		<el-form-item label="阿里云密钥ID：" name="SNOWY_SMS_ALIYUN_ACCESS_KEY_ID">
			<el-input v-model="formData.SNOWY_SMS_ALIYUN_ACCESS_KEY_ID" placeholder="请输入阿里云密钥ID" />
		</el-form-item>
		<el-form-item label="阿里云密钥SECRET：" name="SNOWY_SMS_ALIYUN_ACCESS_KEY_SECRET">
			<el-input v-model="formData.SNOWY_SMS_ALIYUN_ACCESS_KEY_SECRET" placeholder="请输入阿里云密钥SECRET" />
		</el-form-item>
		<el-form-item label="阿里云短信端点：" name="SNOWY_SMS_ALIYUN_END_POINT">
			<el-input v-model="formData.SNOWY_SMS_ALIYUN_END_POINT" placeholder="请输入阿里云短信端点" />
		</el-form-item>
		<el-form-item label="阿里云短信签名：" name="SNOWY_SMS_ALIYUN_DEFAULT_SIGN_NAME">
			<el-input v-model="formData.SNOWY_SMS_ALIYUN_DEFAULT_SIGN_NAME" placeholder="请输入阿里云短信签名" />
		</el-form-item>
		<el-form-item>
			<el-button type="primary" :loading="submitLoading" @click="onSubmit()">保存</el-button>
			<el-button style="margin-left: 10px" @click="() => formRef.resetFields()">重置</el-button>
		</el-form-item>
	</el-form>
</template>

<script setup name="aliyunSmsForm">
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
		category: 'SMS_ALIYUN'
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
		SNOWY_SMS_ALIYUN_ACCESS_KEY_ID: [required('请输入阿里云密钥ID')],
		SNOWY_SMS_ALIYUN_ACCESS_KEY_SECRET: [required('请输入阿里云密钥SECRET')],
		SNOWY_SMS_ALIYUN_END_POINT: [required('请输入阿里云短信端点')],
		SNOWY_SMS_ALIYUN_DEFAULT_SIGN_NAME: [required('请输入阿里云短信签名')]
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
