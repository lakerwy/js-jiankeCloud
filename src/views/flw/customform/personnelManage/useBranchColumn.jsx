import hetongApi from '@/api/crm/hetongApi'
import moment from 'moment'

export function isNullValid(value) {
	return value === 0 || (value != null && value !== undefined && value !== '' && value !== false)
}
export const NumberFormat = (value, num = 2) => (isNullValid(value) ? Number(Number(value).toFixed(num)) : '')

export function useBranchColumn({ formData, auditorObj }) {
	const querySearch = (queryString, cb) => {
		let list = [{ label: '10', value: '10' }]
		const results = queryString
			? list.filter((v) => v.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0)
			: list
		cb(results)
	}
	async function setHetong(val) {
		if (val?.length) {
			formData.value.dkhFrom = val[0]
			formData.value.dkhTo = val[1]
			let res = await hetongApi.getHtAmount({
				branchId: formData.value.branchId || '',
				branchName: formData.value.branchName || '',
				DKhFrom: val[0],
				DKhTo: val[1]
			})
			if (res && res.code === 200) {
				formData.value.dhtAmount = res.data ? NumberFormat(res.data / 10000) : res.data
			}
		}
	}
	const ColumnA = ref([
		{
			label: '当年应缴承包保底额（万元）',
			prop: 'ayjbdeAmount',
			labelClassName: 'labelRequired',
			render: (h, scope) => (
				<ElInputNumber min={0} precision={2} v-model={formData.value.ayjbdeAmount} controls={false} />
			)
		},
		{
			label: '区域经济修正系数',
			prop: 'aareaRate',
			render: (h, scope) => <ElInputNumber disabled v-model={formData.value.aareaRate} controls={false} />
		},
		{
			label: '修正保底额（万元）',
			prop: 'axzbdeAmount',
			render: (h, scope) => {
				if (formData.value.ayjbdeAmount === 0) {
					formData.value.axzbdeAmount = 0
				} else {
					formData.value.axzbdeAmount =
						formData.value.ayjbdeAmount && formData.value.aareaRate
							? NumberFormat(formData.value.ayjbdeAmount * formData.value.aareaRate)
							: ''
				}
				return formData.value.axzbdeAmount
			}
		},
		{
			label: '技术服务费（费率%）',
			prop: 'ajsfwfRate',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-autocomplete
						style="width: 100%"
						v-model={formData.value.ajsfwfRate}
						fetch-suggestions={querySearch}
						class="inline-input w-50"
						placeholder="请输入"
						onChange={(value) => {
							if (value !== '' && !isNaN(value)) {
								formData.value.ajsfwfRate = NumberFormat(value, 2)
							} else {
								formData.value.ajsfwfRate = ''
							}
						}}>
						{{
							suffix: () => '%'
						}}
					</el-autocomplete>
				)
			}
		},
		{
			label: '基础分值',
			prop: 'abaseScore',
			render: (h, scope) => {
				if (formData.value.ayjbdeAmount === 0) {
					formData.value.abaseScore = 80
				} else {
					if (formData.value.ajsfwfRate) {
						if (Number(formData.value.ajsfwfRate) <= 10) {
							formData.value.abaseScore = NumberFormat((formData.value.axzbdeAmount / 80) * 100)
						} else {
							formData.value.abaseScore = NumberFormat((formData.value.axzbdeAmount / 60) * 100)
						}
					}
				}
				return formData.value.abaseScore
			}
		},
		{
			label: '权重（%）',
			prop: 'aweight',
			render: (h, scope) => {
				formData.value.aweight = 10
				return formData.value.aweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'aweightScore',
			render: (h, scope) => {
				formData.value.aweightScore = formData.value.abaseScore
					? NumberFormat((formData.value.abaseScore * formData.value.aweight) / 100)
					: ''
				return formData.value.aweightScore
			}
		},
		{
			label: '备注',
			prop: 'amemo',
			render: (h, scope) => <ElInput v-model={formData.value.amemo} type="textarea" autosize={{ minRows: 2 }} />
		}
	])
	const ColumnB = ref([
		{
			label: '区域发展部评分',
			prop: 'bfzbScore',
			labelClassName: auditorObj.isQyjl ? 'labelRequired' : '',
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isQyjl}>
					<ElInputNumber min={0} precision={2} v-model={formData.value.bfzbScore} controls={false} />
				</ElForm>
			)
		},
		{
			label: '经营管理部评分',
			prop: 'bglbScore',
			labelClassName: auditorObj.isJygl ? 'labelRequired' : '',
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isJygl}>
					<ElInputNumber min={0} precision={2} v-model={formData.value.bglbScore} controls={false} />
				</ElForm>
			)
		},
		{
			label: '区域经理评分',
			prop: 'bjlScore',
			labelClassName: auditorObj.isQyjl ? 'labelRequired' : '',
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isQyjl}>
					<ElInputNumber min={0} precision={2} v-model={formData.value.bjlScore} controls={false} />
				</ElForm>
			)
		},
		{
			label: '基础分值',
			prop: 'bbaseScore',
			render: (h, scope) => {
				if (formData.value.bfzbScore && formData.value.bglbScore && formData.value.bjlScore) {
					formData.value.bbaseScore = NumberFormat(
						(formData.value.bfzbScore + formData.value.bglbScore + formData.value.bjlScore) / 3
					)
				}
				return formData.value.bbaseScore
			}
		},
		{
			label: '权重',
			prop: 'bweight',
			render: (h, scope) => {
				formData.value.bweight = 5
				return formData.value.bweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'bweightScore',
			render: (h, scope) => {
				formData.value.bweightScore = formData.value.bbaseScore
					? NumberFormat((formData.value.bbaseScore * formData.value.bweight) / 100)
					: ''
				return formData.value.bweightScore
			}
		},
		{
			label: '理由',
			prop: 'bmemo',
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isQyjl && !auditorObj.isJygl}>
					<ElInput v-model={formData.value.bmemo} type="textarea" autosize={{ minRows: 2 }} />
				</ElForm>
			)
		}
	])
	const ColumnC = ref([
		{
			label: '已完成的承包年数',
			prop: 'cywccbYear',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInputNumber min={0} precision={1} v-model={formData.value.cywccbYear} controls={false} />
		},
		{
			label: '基础分值',
			prop: 'cbaseScore',
			render: (h, scope) => {
				if (isNullValid(formData.value.cywccbYear)) {
					formData.value.cbaseScore = NumberFormat((formData.value.cywccbYear / 6) * 100)
				}
				return formData.value.cbaseScore
			}
		},
		{
			label: '权重',
			prop: 'cweight',
			render: (h, scope) => {
				formData.value.cweight = 5
				return formData.value.cweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'cweightScore',
			render: (h, scope) => {
				formData.value.cweightScore = isNullValid(formData.value.cbaseScore)
					? NumberFormat((formData.value.cbaseScore * formData.value.cweight) / 100)
					: ''
				return formData.value.cweightScore
			}
		}
	])
	const ColumnD = ref([
		{
			label: '当期考核日期范围',
			prop: 'dtimeRange',
			labelClassName: 'labelRequired',
			width: 240,
			render: (h, scope) => {
				return (
					<el-date-picker
						v-model={formData.value.dtimeRange}
						type="daterange"
						range-separator="至"
						start-placeholder="开始时间"
						end-placeholder="结束时间"
						onChange={(val) => setHetong(val)}
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD"></el-date-picker>
				)
			}
		},
		{
			label: '当期已签合同总额（万元）',
			prop: 'dhtAmount',
			render: (h, scope) => formData.value.dhtAmount
		},
		{
			label: '所在区域当期应考核标准（万元）',
			prop: 'dykhbzAmount',
			labelClassName: 'labelRequired',
			render: (h, scope) => (
				<ElInputNumber min={0} precision={2} v-model={formData.value.dykhbzAmount} controls={false} />
			)
		},
		{
			label: '基础分值',
			prop: 'dbaseScore',
			render: (h, scope) => {
				if (isNullValid(formData.value.dhtAmount) && formData.value.dykhbzAmount) {
					formData.value.dbaseScore = NumberFormat((formData.value.dhtAmount / formData.value.dykhbzAmount) * 100)
				}
				return formData.value.dbaseScore
			}
		},
		{
			label: '权重',
			prop: 'dweight',
			render: (h, scope) => {
				formData.value.dweight = 25
				return formData.value.dweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'dweightScore',
			render: (h, scope) => {
				formData.value.dweightScore = isNullValid(formData.value.dbaseScore)
					? NumberFormat((formData.value.dbaseScore * formData.value.dweight) / 100)
					: ''
				return formData.value.dweightScore
			}
		}
	])
	const ColumnE = ref([
		{
			label: '年份',
			prop: 'year',
			align: 'center'
		},
		{
			label: '技术服务费实缴额（万元）',
			prop: 'sjAmount',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInputNumber min={0} precision={2} v-model={scope.row.sjAmount} controls={false} />
		},
		{
			label: '所在区域承包保底应缴总额（万元）',
			prop: 'yjAmount',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInputNumber min={0} precision={2} v-model={scope.row.yjAmount} controls={false} />
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '基础分值',
			prop: 'baseScore'
		},
		{
			label: '权重',
			prop: 'weight',
			render: (h, scope) => scope.row.weight + '%'
		},
		{
			label: '加权后分值',
			prop: 'weightScore'
			// render: (h, scope) => {
			// 	scope.row.weightScore = scope.row.baseScore ? NumberFormat((scope.row.baseScore * scope.row.weight) / 100) : ''
			// 	return scope.row.weightScore
			// }
		}
	])
	const ColumnF = ref([
		{
			label: '姓名',
			prop: 'name'
		},
		{
			label: '职称级别',
			prop: 'highTitleLever'
		},
		{
			label: '职称专业',
			prop: 'highTitleProfession'
		},
		{
			label: '执业证书',
			prop: 'highTitleNo'
		},
		{
			label: '基础分值',
			prop: 'fbaseScore',
			render: (h, scope) => formData.value.fbaseScore
		},
		{
			label: '权重',
			prop: 'fweight',
			render: (h, scope) => {
				formData.value.fweight = 20
				return formData.value.fweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'fweightScore',
			render: (h, scope) => {
				formData.value.fweightScore = formData.value.fbaseScore
					? NumberFormat((formData.value.fbaseScore * formData.value.fweight) / 100)
					: ''
				return formData.value.fweightScore
			}
		}
	])
	const ColumnG = ref([
		{
			label: '基础分值',
			prop: 'gbaseScore',
			labelClassName: auditorObj.isZtb ? 'labelRequired' : '',
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isZtb}>
					<ElInputNumber
						min={0}
						precision={2}
						v-model={formData.value.gbaseScore}
						controls={false}
						placeholder="仅招投标部评分"
					/>
				</ElForm>
			)
		},
		{
			label: '权重',
			prop: 'gweight',
			render: (h, scope) => {
				formData.value.gweight = 5
				return formData.value.gweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'gweightScore',
			render: (h, scope) => {
				formData.value.gweightScore = formData.value.gbaseScore
					? NumberFormat((formData.value.gbaseScore * formData.value.gweight) / 100)
					: ''
				return formData.value.gweightScore
			}
		}
	])
	const ColumnH = ref([
		{
			label: '评分类型',
			prop: 'htype',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select v-model={formData.value.htype} clearable placeholder="请选择" style="width: 100%">
						<el-option value="施工"></el-option>
						<el-option value="设计"></el-option>
						<el-option value="施工+设计"></el-option>
					</el-select>
				)
			}
		},
		{
			label: '时代智能建造公司评分',
			prop: 'hznjzgsScore',
			labelClassName: auditorObj.isSG || auditorObj.isSjSG ? 'labelRequired' : '',
			width: 180,
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isSG && !auditorObj.isSjSG}>
					<ElInputNumber
						min={0}
						precision={2}
						v-model={formData.value.hznjzgsScore}
						controls={false}
						placeholder="仅时代智能建造公司评分"
					/>
				</ElForm>
			)
		},
		{
			label: '技术质量中心评分',
			prop: 'hjszlzxScore',
			labelClassName: auditorObj.isSj || auditorObj.isSjSG ? 'labelRequired' : '',
			render: (h, scope) => (
				<ElForm disabled={!auditorObj.isSj && !auditorObj.isSjSG}>
					<ElInputNumber
						min={0}
						precision={2}
						v-model={formData.value.hjszlzxScore}
						controls={false}
						placeholder="仅技术质量中心评分"
					/>
				</ElForm>
			)
		},
		{
			label: '基础分值',
			prop: 'hbaseScore',
			render: (h, scope) => {
				if (isNullValid(formData.value.hznjzgsScore) && isNullValid(formData.value.hjszlzxScore)) {
					formData.value.hbaseScore = NumberFormat(
						formData.value.hznjzgsScore * 0.5 + formData.value.hjszlzxScore * 0.5
					)
				} else if (isNullValid(formData.value.hznjzgsScore)) {
					formData.value.hbaseScore = formData.value.hznjzgsScore
				} else if (isNullValid(formData.value.hjszlzxScore)) {
					formData.value.hbaseScore = formData.value.hjszlzxScore
				}
				return formData.value.hbaseScore
			}
		},
		{
			label: '权重',
			prop: 'hweight',
			render: (h, scope) => {
				formData.value.hweight = 5
				return formData.value.hweight + '%'
			}
		},
		{
			label: '加权后分值',
			prop: 'hweightScore',
			render: (h, scope) => {
				formData.value.hweightScore = formData.value.hbaseScore
					? NumberFormat((formData.value.hbaseScore * formData.value.hweight) / 100)
					: ''
				return formData.value.hweightScore
			}
		}
	])
	const ColumnI = ref([
		{
			label: '加分',
			prop: 'iaddScore',
			render: (h, scope) => {
				return <ElInputNumber min={0} precision={2} v-model={formData.value.iaddScore} controls={false} />
			}
		},
		{
			label: '加分理由',
			prop: 'iaddMemo',
			render: (h, scope) => <ElInput v-model={formData.value.iaddMemo} type="textarea" autosize={{ minRows: 2 }} />
		},
		{
			label: '扣分',
			prop: 'isubtractScore',
			render: (h, scope) => (
				<ElInputNumber min={0} precision={2} v-model={formData.value.isubtractScore} controls={false} />
			)
		},
		{
			label: '扣分理由',
			prop: 'isubtractMemo',
			render: (h, scope) => <ElInput v-model={formData.value.isubtractMemo} type="textarea" autosize={{ minRows: 2 }} />
		}
	])
	return {
		ColumnA,
		ColumnB,
		ColumnC,
		ColumnD,
		ColumnE,
		ColumnF,
		ColumnG,
		ColumnH,
		ColumnI
	}
}
