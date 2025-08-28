export function useTableColumns(options) {
	// 工资发放 - 工资
	const socialColumn = ref([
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
				return <ElInput v-model={scope.row.userName} type="text" />
			}
		},
		{
			label: '身份证号',
			prop: 'idCardNumber',
			width: 160,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.idCardNumber} type="text" />
			}
		},
		{
			label: '职位',
			prop: 'duty',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.duty} type="text" />
			}
		},
		{
			label: '用工性质',
			prop: 'nature',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElSelect v-model={scope.row.nature} filterable>
						<ElOption value="正式" label="正式" />
						<ElOption value="试用" label="试用" />
						<ElOption value="劳务" label="劳务" />
						<ElOption value="返聘" label="返聘" />
					</ElSelect>
				)
			}
		},

		{
			label: '应发工资合计',
			prop: 'yf',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.yf} />
			}
		},
		{
			label: '五险(个人部分)',
			prop: 'ins',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.ins} />
			}
		},
		{
			label: '公积金(个人部分)',
			prop: 'gjj',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.gjj} />
			}
		},
		{
			label: '本月应扣税额',
			prop: 'yk',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.yk} />
			}
		},
		{
			label: '实发工资',
			prop: 'sf',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.sf} />
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		}
	])

	// 工资发放 - 奖金
	const housingColumn = ref([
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
				return <ElInput v-model={scope.row.userName} type="text" />
			}
		},
		{
			label: '身份证号',
			prop: 'idCardNumber',
			width: 160,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.idCardNumber} type="text" />
			}
		},
		{
			label: '职位',
			prop: 'duty',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.duty} type="text" />
			}
		},
		{
			label: '用工性质',
			prop: 'nature',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElSelect v-model={scope.row.nature} filterable>
						<ElOption value="正式" label="正式" />
						<ElOption value="试用" label="试用" />
						<ElOption value="劳务" label="劳务" />
						<ElOption value="返聘" label="返聘" />
					</ElSelect>
				)
			}
		},
		{
			label: '应发工资合计',
			prop: 'yf',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.yf} />
			}
		},
		{
			label: '应扣税额',
			prop: 'yk',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.yk} />
			}
		},
		{
			label: '实发奖金',
			prop: 'sf',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.sf} />
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		}
	])

	// 工资发放 - 补偿金
	const bcjColumn = ref([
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
				return <ElInput v-model={scope.row.userName} type="text" />
			}
		},
		{
			label: '身份证号',
			prop: 'idCardNumber',
			width: 160,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.idCardNumber} type="text" />
			}
		},
		{
			label: '职位',
			prop: 'duty',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.duty} type="text" />
			}
		},
		{
			label: '用工性质',
			prop: 'nature',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElSelect v-model={scope.row.nature} filterable>
						<ElOption value="正式" label="正式" />
						<ElOption value="试用" label="试用" />
						<ElOption value="劳务" label="劳务" />
						<ElOption value="返聘" label="返聘" />
					</ElSelect>
				)
			}
		},
		{
			label: '入司时间',
			prop: 'hireDate',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <el-date-picker v-model={scope.row.hireDate} type="date" value-format="YYYY-MM" placeholder="请选择" />
			}
		},

		{
			label: '补偿基数',
			prop: 'bcjs',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.bcjs} />
			}
		},
		{
			label: '补偿系数',
			prop: 'bcxs',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.bcxs} />
			}
		},
		{
			label: '应发金额',
			prop: 'yf',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.yf} />
			}
		},
		{
			label: '个税',
			prop: 'yk',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.yk} />
			}
		},
		{
			label: '实际补偿金额',
			prop: 'sf',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.sf} />
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		}
	])
	return {
		socialColumn,
		housingColumn,
		bcjColumn
	}
}
