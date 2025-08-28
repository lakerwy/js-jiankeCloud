import { ElMessageBox } from 'element-plus'
import { WarningFilled } from '@element-plus/icons-vue'
import { Swall } from '@/utils/common'
import tool from '@/utils/tool'

export function errorListAlert(errorList, unitName) {
	ElMessageBox({
		confirmButtonText: '确定',
		customStyle: {
			'--el-messagebox-width': '550px'
		},
		message: () => {
			return (
				<>
					<div class="flex items-center mt-3 mb-2">
						<el-icon style="font-size: 28px;color: #e6a23c; margin-right: 12px">
							<WarningFilled />
						</el-icon>
						<div class="text-[16px] font-[600] text-[#000]">
							以下导入数据无法在系统中查询到，导入失败请核实后，
							<br />
							重新导入或直接点击编辑进行修改！
						</div>
					</div>
					<el-table data={errorList} border style="width: 100%" height="150">
						<el-table-column type="index" width="60" align="center" label="序号" />
						<el-table-column prop="contractNo" label="合同编码" />
						{unitName && <el-table-column prop="unitName" label={unitName} />}
						<el-table-column prop="errorMsg" label="错误信息" />
					</el-table>
				</>
			)
		}
	})
}

export function doImport(results, tempApi, mapObj, unitName) {
	return new Promise(async (resolve) => {
		let importList = []
		const res = results.map((obj) => {
			const newObj = {}
			const zhKeys = Object.keys(obj)
			zhKeys.forEach((zhkey) => {
				const enKey = mapObj[zhkey]
				// if(当前的key是日期相关的，要额外处理)
				newObj[enKey] = obj[zhkey]
			})
			return newObj
		})
		importList = [...res].map((v) => {
			Object.keys(v).forEach((k) => {
				if (k == 'undefined') {
					delete v[k]
				}
			})
			return v
		})
		const ret = await tempApi.doImport({
			importList: importList.map((item) => {
				const updatedItem = { ...item }
				for (const key in updatedItem) {
					if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
						updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
					}
				}
				return updatedItem
			})
		})
		if (ret.code == 200) {
			if (ret.data.resultList?.length) {
				await errorListAlert(ret.data.resultList, unitName)
			} else {
				Swall('success', '导入成功')
			}
			resolve()
		} else {
			Swall('error', ret.msg || '参数格式错误')
			resolve()
		}
	})
}

export function getSummary(param, dataNames, formTotal) {
	const { columns, data } = param //columns是每列的信息，data是每行的信息
	const sums = []
	columns.forEach((column, index) => {
		if (index === 0) {
			sums[index] = '小计'
			return
		}
		if (dataNames.includes(column.property)) {
			sums[index] = formTotal[column.property] ? tool.intlNumberFormat(formTotal[column.property]) : ''
		}
	})
	return sums
}

// 预算执行情况 - 完成占比
export function getRatioTag(isTag, value) {
	if (isTag) {
		const typeVal =  value > 100 ? 'danger' : 'success'
		return <ElTag type={typeVal}  effect="dark">{value}%</ElTag>
	} else {
		return value
	}
}
