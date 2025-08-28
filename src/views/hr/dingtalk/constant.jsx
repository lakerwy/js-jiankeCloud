export const fieldDict = {
	yearMonth: '所属年月',
	orgName: '部门',
	userName: '姓名',
	requiredDay: '应计薪天数',
	realDay: '实薪天数',
	lateNumA: 'A类',
	lateNumB: 'B类',
	lateNumC: 'C类',
	upMissNum: '上班-未打卡次数',
	downMissNum: '下班-未打卡次数',
	realUpMissNum: '上班-实扣未打卡（次）',
	realDownMissNum: '下班-实扣未打卡（次）',
	minerDay: '旷工',
	workDay: '事假',
	sickDay: '病假',
	materDay: '产假',
	funDay: '丧假',
	yearDay: '年假',
	adjustHour: '调休（h）',
	overtimeHour: '加班时长（h）',
	isFull: '全勤奖',
	updateTime: '操作时间'
}

// 钉钉考勤  table column
export function useAttendanceColumn(options) {
	const Columuns = [
		{ type: 'selection', notExport: true },
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true,
			fixed: 'left'
		},
		{
			label: '所属年月',
			prop: 'yearMonth',
			width: 100,
			fixed: 'left'
		},
		{
			label: '一级部门',
			prop: 'firstOrgName',
			width: 130
		},
		{
			label: '二级部门',
			prop: 'orgName',
			width: 130
		},
		{
			label: '姓名',
			prop: 'userName',
			width: 80
		},
		{
			label: '身份证号',
			prop: 'idCardNumber',
			width: 200
		},
		{
			label: '应计薪天数',
			prop: 'requiredDay',
			width: 100
		},
		{
			label: '实薪天数',
			prop: 'realDay',
			width: 100
		},

		{
			label: '迟到（次）',
			align: 'center',
			child: [
				{
					label: 'A类',
					width: 80,
					prop: 'lateNumA'
				},
				{
					label: 'B类',
					width: 80,
					prop: 'lateNumB'
				},
				{
					label: 'C类',
					width: 80,
					prop: 'lateNumC'
				}
			]
		},
		{
			label: '未打卡次数',
			align: 'center',
			child: [
				{
					label: '上班',
					prop: 'upMissNum',
					width: 80
				},
				{
					label: '下班',
					prop: 'downMissNum',
					width: 80
				}
			]
		},
		{
			label: '实扣未打卡（次）',
			align: 'center',
			child: [
				{
					label: '上班',
					align: 'center',
					prop: 'realUpMissNum',
					width: 80
				},
				{
					label: '下班',
					align: 'center',
					prop: 'realDownMissNum',
					width: 80
				}
			]
		},

		{
			label: '旷工',
			align: 'center',
			prop: 'minerDay',
			width: 80
		},
		{
			label: '事假',
			align: 'center',
			prop: 'workDay',
			width: 80
		},
		{
			label: '病假',
			align: 'center',
			prop: 'sickDay',
			width: 80
		},
		{
			label: '婚假',
			align: 'center',
			prop: 'marryDay',
			width: 80
		},
		{
			label: '产假',
			align: 'center',
			prop: 'materDay',
			width: 80
		},

		{
			label: '丧假',
			align: 'center',
			prop: 'funDay',
			width: 80
		},
		{
			label: '年假',
			align: 'center',
			prop: 'yearDay',
			width: 80
		},
		{
			label: '调休（h）',
			align: 'center',
			prop: 'adjustHour',
			width: 110
		},
		{
			label: '加班时长（h）',
			align: 'center',
			prop: 'overtimeHour',
			width: 140
		},
		{
			label: '全勤奖',
			align: 'center',
			prop: 'isFull',
			width: 110
		},
		{
			label: '备注',
			align: 'center',
			width: 140,
			prop: 'memo',
		},
		{
			label: '操作',
			prop: 'controls',
			width: 120,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => options.toEdit(scope.row, 'see')}>
							查看
						</ElButton>

						<ElButton size="small" type="danger" onClick={() => options.del([{ id: scope.row?.id }], 'see')}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	]

	return {
		Columuns
	}
}
