import projectApi from '@/api/components/Device/projectApi'
import commonApi from '@/api/sys/commonApi'
import * as dd from 'dingtalk-jsapi'
import tool from '@/utils/tool'
export function useProject() {
	const projectList = ref([])
	onBeforeMount(async () => {
		const res = await projectApi.page()
		if (res.code == 200) {
			projectList.value = res.data.records
		}
	})
	return {
		projectList
	}
}
export async function getDDToken() {
	return new Promise((resolve, reject) => {
		dd.ready(function () {
			dd.runtime.permission.requestAuthCode({
				corpId: 'ding4e645d8ba5f937ed35c2f4657eb6378f',
				onSuccess: function (res) {
					const parms = {
						appKey: 'dingxuggdc4uofetlwwj',
						appSecret: 'MxHzmSVu3ETPmdyE_lpVHdnvQpqHpqPvsCaeJcc_zppMcTfXgHZlmWeTZTbUpnar',
						code: res.code
					}
					commonApi.dingtalkGoo(parms).then((ret) => {
						if (ret.code == 200) {
							tool.data.set('TOKEN', ret.data)
							resolve(tool.data.get('TOKEN'))
						} else {
							reject(ret.msg)
						}
					})
				},
				onFail: function (err) {
					reject('获取钉钉授权码失败' + err)
				}
			})
		})
	})
}
