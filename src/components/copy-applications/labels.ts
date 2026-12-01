const english: Record<string, string> = {
  全部:'All',全部符合:'All checks passed',不符合:'Failed checks',检查结果:'Check result',提交时间:'Submitted at',
  基本信息:'Basic information',历史审核:'Review history',申请状态:'Application status',来源:'Source',用户UID:'User UID',
  申请业务:'Product applied for',申请检查:'Application checks',检查项:'Check',条件:'Condition',方式:'Method',时间:'Time',说明:'Description',管理操作:'Management actions',暂无记录:'No records',
  审核申请:'Review application',查看详情:'View details',搜索或选择归属名称:'Search or select an owner',
  审核说明:'Review guidance',审核意见:'Review comments',
  '驳回原因向申请人展示，内部备注仅供管理人员查看。':'The applicant can see the rejection reason. Only administrators can see internal notes.',
  '按本申请留存门槛复核；通过开通对应业务资格及持续配置，不划转资金。':'Check the criteria saved with this application. Approval enables the product qualification and its settings without transferring funds.',
  申请审核:'Application review', 申请编号:'Application ID',
  带单昵称:'Leader nickname', 归属类型:'Owner type', 归属名称:'Owner name', 申请次数:'Attempt',
  申请产品:'Product', 自动检查结果:'Automatic check', 审核方式:'Review method', 审核状态:'Status',
  申请时间:'Submitted', 处理时间:'Reviewed', 处理人:'Reviewer', 操作:'Action', 带单申请:'Lead applications',
  搜索:'Search', '申请编号 / UID / 带单昵称':'Application ID / UID / nickname', 业务:'Product',
  白标:'White label', 商户:'Merchant', 预测:'Prediction', 合约:'Futures', 自动:'Automatic', 人工:'Manual',
  已通过:'Approved', 待人工审核:'Pending review', 检查中:'Checking', 未通过:'Declined', 通过:'Passed',
  待核查:'Pending check', 审核:'Review', 申请审核详情:'Application details', 申请信息:'Application',
  申请时自动检查:'Checks at submission', 历史未留存:'Historical checks unavailable',
  '检查中，等待交易记录。':'Waiting for trading history.', 检查项目:'Check', 审核要求:'Requirement',
  实际情况:'Actual', 结果:'Result', 注册天数:'Account age', 已结束交易:'Completed trades', 天:'days', 笔:'trades',
  处理轨迹:'Review history', 提交申请:'Submitted', '驳回原因（用户可见）':'Reason shown to applicant',
  内部备注:'Internal note', 驳回申请:'Decline', 通过申请:'Approve', 驳回交易员申请:'Decline application',
  通过交易员申请:'Approve application', 内部审核备注:'Internal review note', '内部备注（选填）':'Internal note (optional)',
  请填写具体审核意见:'Enter review comments', 请填写审核意见并核对申请状态:'Enter review comments and check the application status.',
  审核依据:'Review basis', 规则版本:'Rule version', 当前复核:'Current checks', 申请类型:'Application type',
  重新申请:'Reapplication', 首次入驻:'First application', 账户状态:'Account status', 正常:'Active', 已停用:'Disabled',
  业务授权:'Product authorization', 已授权:'Authorized',
  取消:'Cancel', 确认驳回:'Confirm decline', 确认通过:'Confirm approval', 未授权:'Unauthorized', 保存失败:'Save failed',
  系统:'System', 审核员:'Reviewer',
}
export function label(value: unknown, locale: string) {
  const text = String(value ?? '')
  return locale === 'en-US' ? english[text] ?? text : text
}
