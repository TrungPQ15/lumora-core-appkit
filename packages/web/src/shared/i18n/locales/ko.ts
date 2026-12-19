import type { MessageKey } from "./en"

export const ko: Record<MessageKey, string> = {
  "nav.billingAdmin": "요금 및 프로모션",
  "nav.help": "고객센터",
  "nav.helpAdmin": "고객센터 관리",
  "notifications.supportTitle": "지원팀이 요청에 답변했습니다",
  "billing.couponLabel": "쿠폰 코드",
  "billing.couponPlaceholder": "코드 입력",
  "billing.couponApply": "적용",
  "billing.transfer.methodLabel": "결제 수단",
  "billing.transfer.methodCard": "카드",
  "billing.transfer.methodCardHint": "매 기간 자동 갱신",
  "billing.transfer.methodTransfer": "계좌 이체",
  "billing.transfer.methodTransferHint": "VietQR 스캔, 1회 결제",
  "billing.transfer.createQr": "이체 QR 코드 만들기",
  "billing.transfer.creating": "만드는 중…",
  "billing.transfer.oneTimeNotice":
    "이체는 {plan} 한 기간을 결제하며 자동 갱신되지 않습니다. 남은 기간은 유지되고 연장됩니다.",
  "billing.transfer.banksNotice":
    "VietQR을 지원하는 베트남 은행 앱이면 모두 사용할 수 있습니다. 입금 후 몇 초 안에 요금제가 활성화됩니다.",
  "billing.transfer.dialogTitle": "계좌 이체로 결제",
  "billing.transfer.dialogDescription":
    "은행 앱으로 코드를 스캔하거나 아래 정보를 입력하세요. 이체 메모는 표시된 그대로 두세요.",
  "billing.transfer.bank": "은행",
  "billing.transfer.account": "계좌 번호",
  "billing.transfer.holder": "예금주",
  "billing.transfer.amount": "금액",
  "billing.transfer.memo": "이체 메모",
  "billing.transfer.memoHint":
    "이 코드로 이체를 식별합니다. 없으면 자동으로 활성화할 수 없습니다.",
  "billing.transfer.copy": "복사",
  "billing.transfer.copied": "복사됨",
  "billing.transfer.waiting": "이체 대기 중 · 만료까지",
  "billing.transfer.expired":
    "코드가 만료되었습니다. 이미 결제했다면 입금 시 요금제가 활성화됩니다.",
  "billing.transfer.newQr": "새 코드 만들기",
  "billing.transfer.cancel": "이체 취소",
  "billing.transfer.cancelled": "이 이체는 취소되었습니다.",
  "billing.transfer.paid": "결제가 완료되었습니다",
  "billing.transfer.paidDescription":
    "{plan} 요금제가 활성화되었습니다. 감사합니다!",
  "billing.transfer.done": "완료",
  "billing.transfer.failed": "이체를 만들 수 없습니다. 다시 시도하세요.",
  "billing.transfer.qrAlt": "{amount} 결제용 VietQR 코드",
  "billingAdmin.transferTitle": "계좌 이체 (VietQR)",
  "billingAdmin.transferHint":
    "학습자는 VietQR로 한 기간을 결제하며, SePay가 입금을 알리면 요금제가 활성화됩니다.",
  "billingAdmin.transferEnabled": "계좌 이체 제공",
  "billingAdmin.vndRate": "환율 (1 USD당 VND)",
  "billingAdmin.vndRateHint":
    "이체 가격 = USD 가격 × 환율, 1,000 VND 단위로 올림. 캠페인과 쿠폰이 먼저 적용됩니다.",
  "billingAdmin.transferNotConfigured":
    "서버에 수취 계좌와 웹훅 키가 아직 설정되지 않아 학습자에게 이 옵션이 보이지 않습니다.",
  "billing.couponRemove": "쿠폰 제거",
  "billing.couponApplied": "첫 결제 기간에 쿠폰이 적용되었습니다.",
  "billing.couponCampaignBetter":
    "유효한 쿠폰이지만 현재 프로모션 할인이 더 큽니다.",
  "billing.couponNotFound": "존재하지 않는 코드입니다.",
  "billing.couponNotActive": "현재 사용할 수 없는 코드입니다.",
  "billing.couponNotApplicable":
    "선택한 요금제에는 이 코드를 사용할 수 없습니다.",
  "billing.couponLimitReached": "이 코드는 사용 한도에 도달했습니다.",
  "billing.couponAlreadyUsed": "이미 사용한 코드입니다.",
  "billing.couponFailed": "쿠폰을 확인하지 못했습니다. 다시 시도하세요.",
  "billing.regularPrice": "정가",
  "billing.firstPeriodNotice":
    "할인은 첫 결제 기간에만 적용됩니다. 해지할 때까지 갱신 시 {amount}가 청구됩니다.",
  "billing.trialNotice":
    "{days}일 무료 체험으로 시작하세요. 체험이 끝나기 전에 해지하지 않으면 카드로 {amount}가 청구됩니다.",
  "billing.startTrial": "무료 체험 시작",
  "billing.statusTrialing": "무료 체험 중",
  "billingAdmin.tabPlans": "요금제 및 체험",
  "billingAdmin.tabCampaigns": "프로모션",
  "billingAdmin.tabCoupons": "쿠폰",
  "billingAdmin.tabTransfers": "계좌이체",
  "billingAdmin.receiptsTitle": "받은 이체",
  "billingAdmin.receiptsHint":
    "은행 계좌에서 보고된 모든 이체입니다. 플랜이 활성화되지 않은 이체를 확인하고 송금인에게 연락해 환불하거나 처리하세요.",
  "billingAdmin.receiptsFilter": "이체 필터",
  "billingAdmin.receiptsViewAll": "전체",
  "billingAdmin.receiptsViewNeedsReview": "검토 필요",
  "billingAdmin.receiptsViewMatched": "활성화됨",
  "billingAdmin.receiptsViewIgnored": "무시됨",
  "billingAdmin.receiptsSearch": "코드, 메모, 참조 번호 또는 이메일 검색",
  "billingAdmin.receiptsReceived": "수신 시각",
  "billingAdmin.receiptsPayer": "결제자",
  "billingAdmin.receiptsCode": "결제 코드",
  "billingAdmin.receiptsAmount": "금액",
  "billingAdmin.receiptsResult": "결과",
  "billingAdmin.receiptsNoCode": "코드 없음",
  "billingAdmin.receiptsUnknownPayer": "결제자 알 수 없음",
  "billingAdmin.receiptsEmpty": "아직 이체가 없습니다.",
  "billingAdmin.receiptsEmptyView": "이 보기에 해당하는 이체가 없습니다.",
  "billingAdmin.receiptsNoMatches": "검색과 일치하는 이체가 없습니다.",
  "billingAdmin.receiptsLoadFailed": "이체를 불러오지 못했습니다.",
  "billingAdmin.receiptsDetails": "상세 보기",
  "billingAdmin.receiptsDetailTitle": "이체 상세",
  "billingAdmin.receiptsDue": "청구 금액",
  "billingAdmin.receiptsShortBy": "{amount} 부족",
  "billingAdmin.receiptsMemo": "이체 메모",
  "billingAdmin.receiptsBank": "은행",
  "billingAdmin.receiptsAccount": "입금 계좌",
  "billingAdmin.receiptsReference": "은행 참조 번호",
  "billingAdmin.receiptsTransactionId": "거래 ID",
  "billingAdmin.receiptsBankTime": "은행 거래 시각",
  "billingAdmin.receiptsPayment": "결제",
  "billingAdmin.receiptsPlan": "플랜",
  "billingAdmin.receiptsNextStep": "조치",
  "billingAdmin.receiptsCopyEmail": "이메일 복사",
  "billingAdmin.receiptsCopied": "복사됨",
  "billingAdmin.receiptOutcome.Matched": "활성화됨",
  "billingAdmin.receiptOutcome.AlreadyPaid": "중복 결제",
  "billingAdmin.receiptOutcome.Underpaid": "금액 부족",
  "billingAdmin.receiptOutcome.Unmatched": "코드 불일치",
  "billingAdmin.receiptOutcome.PaymentClosed": "결제 종료됨",
  "billingAdmin.receiptOutcome.Ignored": "무시됨",
  "billingAdmin.receiptGuide.Matched":
    "금액이 충분해 플랜이 활성화되었습니다. 조치가 필요 없습니다.",
  "billingAdmin.receiptGuide.AlreadyPaid":
    "이 코드는 이미 결제되어 송금인이 두 번 이체했습니다. 이 이체를 환불하세요.",
  "billingAdmin.receiptGuide.Underpaid":
    "청구 금액보다 적어 플랜이 활성화되지 않았습니다. 이 이체를 환불하세요. 결제자는 새 코드로 다시 결제할 수 있습니다.",
  "billingAdmin.receiptGuide.Unmatched":
    "메모에 유효한 결제 코드가 없습니다. 메모나 은행 참조 번호로 송금인을 찾아 환불하거나 처리하세요.",
  "billingAdmin.receiptGuide.PaymentClosed":
    "입금 전에 결제가 취소되었거나 새 결제로 대체되었습니다. 이 이체를 환불하세요.",
  "billingAdmin.receiptGuide.Ignored":
    "출금 또는 다른 계좌로의 입금입니다. 기록용으로만 보관합니다.",
  "billingAdmin.plansTitle": "요금제 가격",
  "billingAdmin.plansHint":
    "신규 구독에 적용되는 USD 가격입니다. 기존 구독자는 가입 당시 가격을 유지합니다.",
  "billingAdmin.priceLabel": "가격 (USD)",
  "billingAdmin.planOffered": "판매 중",
  "billingAdmin.savingVsMonthly": "월간 대비 {percent}% 절약",
  "billingAdmin.trialTitle": "무료 체험",
  "billingAdmin.trialHint":
    "신규 계정은 카드를 등록하고 첫 결제 전 무료 기간을 이용합니다. 계정당 한 번만 체험할 수 있습니다.",
  "billingAdmin.trialEnabled": "체험 제공",
  "billingAdmin.trialDays": "체험 일수",
  "billingAdmin.invalidPlans":
    "가격은 5~10,000 USD, 최소 한 개 요금제 판매, 체험 기간은 1~90일이어야 합니다.",
  "billingAdmin.saved": "저장했습니다. 새 결제부터 이 설정이 적용됩니다.",
  "billingAdmin.saveFailed":
    "저장하지 못했습니다. 새로고침 후 다시 시도하세요.",
  "billingAdmin.loadFailed": "요금 정보를 불러오지 못했습니다.",
  "billingAdmin.retry": "다시 시도",
  "billingAdmin.campaignHint":
    "프로모션은 기간 동안 선택한 요금제에 자동 적용되며, 첫 결제 기간만 할인됩니다.",
  "billingAdmin.couponHint":
    "학습자가 결제 시 쿠폰 코드를 입력합니다. 프로모션과 중복되지 않으며 더 큰 할인이 적용됩니다.",
  "billingAdmin.newCampaign": "새 프로모션",
  "billingAdmin.newCoupon": "새 쿠폰",
  "billingAdmin.editCampaign": "프로모션 수정",
  "billingAdmin.editCoupon": "쿠폰 수정",
  "billingAdmin.noCampaigns": "아직 프로모션이 없습니다.",
  "billingAdmin.noCoupons": "아직 쿠폰이 없습니다.",
  "billingAdmin.name": "이름",
  "billingAdmin.code": "코드",
  "billingAdmin.percent": "할인 (%)",
  "billingAdmin.plans": "적용 요금제",
  "billingAdmin.window": "기간",
  "billingAdmin.uses": "사용 횟수",
  "billingAdmin.startsAt": "시작",
  "billingAdmin.endsAt": "종료",
  "billingAdmin.endsAtOptional": "종료 (선택)",
  "billingAdmin.noEnd": "종료 없음",
  "billingAdmin.maxRedemptions": "사용 한도",
  "billingAdmin.unlimited": "무제한",
  "billingAdmin.active": "활성",
  "billingAdmin.immutableHint":
    "생성 후에는 코드와 할인율을 바꿀 수 없습니다. 비활성화하고 새로 만드세요.",
  "billingAdmin.firstPeriodOnly":
    "신규 구독의 첫 결제 기간에 적용되며, 계정당 프로모션별로 한 번만 사용할 수 있습니다.",
  "billingAdmin.errorName": "이름을 입력하세요.",
  "billingAdmin.errorCode":
    "코드는 영문, 숫자, '-', '_'로 3~32자이며 영문 또는 숫자로 시작해야 합니다.",
  "billingAdmin.errorPercent": "할인율은 1~90 사이의 정수여야 합니다.",
  "billingAdmin.errorPlans": "요금제를 하나 이상 선택하세요.",
  "billingAdmin.errorStart": "시작 일시를 선택하세요.",
  "billingAdmin.errorEndRequired": "프로모션에는 종료 일시가 필요합니다.",
  "billingAdmin.errorWindow": "종료는 시작 이후여야 합니다.",
  "billingAdmin.errorMax": "사용 한도는 1~1,000,000 사이여야 합니다.",
  "billingAdmin.stateLive": "진행 중",
  "billingAdmin.stateScheduled": "예정",
  "billingAdmin.stateEnded": "종료",
  "billingAdmin.stateInactive": "꺼짐",
  "billingAdmin.stateLimitReached": "한도 도달",
  "billingAdmin.planShort1": "1개월",
  "billingAdmin.planShort6": "6개월",
  "billingAdmin.planShort12": "12개월",
  "billingAdmin.deleteHint":
    "이 프로모션을 영구 삭제할까요? 결제에 사용된 적 없는 프로모션만 삭제할 수 있습니다.",
  "billingAdmin.deleteUsedHint": "결제에 사용되었습니다. 대신 비활성화하세요.",
  "billingAdmin.deleteFailed": "프로모션을 삭제하지 못했습니다.",
  "help.heroTitle": "무엇을 도와드릴까요?",
  "help.heroSubtitle":
    "가이드를 검색하거나 요청을 보내 주세요. 팀이 여기에서 답변합니다.",
  "help.searchLabel": "도움말 검색",
  "help.searchPlaceholder": "검색 (예: 결제, 레벨업, 말하기)",
  "help.tabArticles": "가이드",
  "help.tabRequests": "내 요청",
  "help.newRequest": "새 요청",
  "help.newRequestHint":
    "무슨 일이 있었는지 알려 주세요. 앱에서 답변하고 알림을 보내 드립니다.",
  "help.category": "주제",
  "help.categoryGettingStarted": "시작하기",
  "help.categoryLearning": "학습",
  "help.categoryAiTutors": "AI 튜터",
  "help.categoryBilling": "결제",
  "help.categoryAccount": "계정",
  "help.categorySchools": "학교 및 학원",
  "help.subject": "제목",
  "help.message": "내용",
  "help.privacyHint": "비밀번호나 카드 번호는 적지 마세요.",
  "help.send": "보내기",
  "help.sendFailed": "보내지 못했습니다. 다시 시도하세요.",
  "help.loadFailed": "고객센터를 불러오지 못했습니다.",
  "help.retry": "다시 시도",
  "help.noArticles":
    "아직 가이드가 없습니다. 요청을 보내 주시면 도와드리겠습니다.",
  "help.noResults": "검색과 일치하는 가이드가 없습니다.",
  "help.askSupport": "팀에 문의하기",
  "help.noRequests": "보낸 요청이 없습니다.",
  "help.backToHelp": "고객센터",
  "help.backToRequests": "내 요청",
  "help.articleMissing": "이 가이드를 볼 수 없습니다.",
  "help.requestMissing": "요청을 찾을 수 없습니다.",
  "help.shownInEnglish": "다른 언어로 표시됨",
  "help.related": "관련 가이드",
  "help.stillNeedHelp": "아직 도움이 필요하신가요?",
  "help.statusOpen": "지원 대기",
  "help.statusAnswered": "답변 완료",
  "help.statusClosed": "종료",
  "help.createdOn": "보낸 시각",
  "help.supportTeam": "지원팀",
  "help.you": "나",
  "help.replyLabel": "답장",
  "help.reopenLabel": "답장하면 요청이 다시 열립니다",
  "help.markSolved": "해결됨으로 표시",
  "help.closeRequest": "요청 종료",
  "help.closedNotice": "종료된 요청입니다. 학습자가 답장하면 다시 열립니다.",
  "helpAdmin.tabRequests": "요청",
  "helpAdmin.tabArticles": "가이드",
  "helpAdmin.queueEmpty": "요청이 없습니다.",
  "helpAdmin.backToQueue": "요청 목록",
  "helpAdmin.newArticle": "새 가이드",
  "helpAdmin.editArticle": "가이드 수정",
  "helpAdmin.editorHint":
    "Markdown으로 작성합니다. 게시하려면 영어와 베트남어가 필요하며, 다른 언어는 영어로 표시됩니다.",
  "helpAdmin.slug": "주소",
  "helpAdmin.slugHint": "소문자, 숫자, 하이픈 하나만 사용하세요.",
  "helpAdmin.order": "순서",
  "helpAdmin.title": "제목",
  "helpAdmin.summary": "요약",
  "helpAdmin.body": "본문",
  "helpAdmin.preview": "미리보기",
  "helpAdmin.edit": "편집",
  "helpAdmin.markdownHint": "제목, 목록, 링크, 표, 코드를 지원합니다.",
  "helpAdmin.published": "게시됨",
  "helpAdmin.draft": "초안",
  "helpAdmin.publishNeeds": "게시하려면 영어와 베트남어를 채우세요",
  "helpAdmin.baseNeeded": "최소한 영어 또는 베트남어 제목과 본문을 작성하세요.",
  "helpAdmin.missing": "누락",
  "helpAdmin.missingList": "누락: {locales}",
  "helpAdmin.allTranslated": "모든 언어",
  "helpAdmin.translations": "번역",
  "helpAdmin.noArticles": "아직 가이드가 없습니다.",
  "helpAdmin.saveFailed": "가이드를 저장하지 못했습니다.",
  "helpAdmin.deleteHint": "이 가이드를 영구 삭제할까요?",
  "devices.title": "기기 및 신뢰할 수 있는 세션",
  "devices.description":
    "신뢰한 브라우저는 2단계 인증을 사용해도 로그인을 유지합니다. {days}일 동안 사용하지 않으면 만료됩니다. 쿠키 삭제 또는 다른 브라우저 사용 시 다시 로그인해야 합니다.",
  "devices.confirmTitle": "이 기기를 신뢰하시겠습니까?",
  "devices.confirmDescription":
    "비밀번호나 인증 코드를 다시 입력하지 않고 이 브라우저에서 로그인을 유지합니다. 세션을 갱신할 때마다 신뢰 기간이 {days}일 연장됩니다.",
  "devices.sharedWarning":
    "개인 기기에서만 확인하세요. 공용 기기는 신뢰하지 마세요. 로그아웃하거나 기기를 해제하면 신뢰가 종료됩니다.",
  "devices.trust": "이 기기 신뢰",
  "devices.notNow": "이 기기에서는 안 함",
  "devices.current": "현재 기기",
  "devices.trusted": "신뢰함",
  "devices.sessionOnly": "브라우저 세션만",
  "devices.lastSeen": "최근 세션 활동",
  "devices.expires": "만료",
  "devices.revoke": "이 기기 로그아웃",
  "devices.revokeAll": "모든 기기 로그아웃",
  "devices.revokeDescription":
    "선택한 세션을 즉시 종료하고 신뢰를 해제합니다. 다시 로그인하려면 비밀번호와 활성화된 경우 인증 코드가 필요합니다.",
  "devices.confirmRevoke": "로그아웃 확인",
  "devices.loadFailed": "기기를 불러올 수 없습니다.",
  "devices.actionFailed":
    "기기 신뢰를 업데이트할 수 없습니다. 다시 시도하세요.",
  "devices.empty": "활성 기기 세션이 없습니다.",
  "devices.reauthRequired":
    "이 기기를 신뢰하려면 다시 로그인하여 본인 확인을 해주세요.",
  "devices.signInAgain": "다시 로그인",
  "devices.retry": "다시 시도",
  "invitation.invite": "사용자 초대",
  "invitation.description":
    "이메일을 현재 워크스페이스에 멤버로 초대합니다. 링크는 48시간 동안 유효합니다. 초대 탭에서 다시 보내거나 취소할 수 있습니다.",
  "invitation.queued":
    "초대 이메일을 전송 대기열에 추가했습니다. 백그라운드에서 전송되며 수신 후 수락할 수 있습니다.",
  "invitation.saving": "저장 중...",
  "invitation.failed": "초대 요청을 완료하지 못했습니다. 다시 시도해 주세요.",
  "invitation.title": "워크스페이스 참여",
  "invitation.invalid":
    "초대가 유효하지 않거나 만료되었거나 이미 수락되었습니다. 관리자에게 새 초대를 요청하세요.",
  "invitation.existing":
    "초대된 계정으로 로그인하고 필요한 2단계 인증을 완료한 뒤 수락하세요. 기존 비밀번호는 변경되지 않습니다.",
  "invitation.newAccount": "이름과 새 비밀번호를 설정하여 초대를 수락하세요.",
  "invitation.accept": "초대 수락",
  "invitation.accepted": "초대 수락 완료",
  "invitation.acceptedDescription":
    "워크스페이스에 참여할 수 있습니다. 로그인하여 앱을 이용하세요.",
  "invitation.enter": "워크스페이스 열기",
  "invitation.wrongAccount":
    "다른 계정으로 로그인되어 있습니다. 초대를 수락하기 전에 로그아웃하세요.",
  "invitation.switchAccount": "로그아웃 후 초대된 계정 사용",
  "invitations.tab": "초대",
  "invitations.count": "개의 초대",
  "invitations.statusFilter": "상태로 필터",
  "invitations.status.all": "모든 상태",
  "invitations.status.pending": "대기 중",
  "invitations.status.accepted": "링크로 참여",
  "invitations.status.expired": "만료됨",
  "invitations.invitedAt": "초대일",
  "invitations.acceptedOn": "초대 링크로 참여한 시각:",
  "invitations.expiredOn": "만료 시각",
  "invitations.expiresOn": "링크 유효 기한",
  "invitations.sending": "이메일 보내는 중…",
  "invitations.resend": "초대 다시 보내기",
  "invitations.resent": "{email}에게 새 초대를 보냈습니다.",
  "invitations.revoke": "초대 취소",
  "invitations.revoked": "{email}에게 보낸 초대를 취소했습니다.",
  "invitations.revokeHelp":
    "초대 링크가 더 이상 작동하지 않으며 이 목록에서 삭제됩니다. 나중에 같은 이메일을 다시 초대할 수 있습니다.",
  "invitations.actionFailed": "초대를 업데이트할 수 없습니다.",
  "invitations.loadFailed": "초대를 불러올 수 없습니다.",
  "invitations.empty":
    "아직 초대가 없습니다. 워크스페이스에 누군가를 초대하면 여기에 표시됩니다.",
  "invitations.noMatch": "이 검색 또는 상태와 일치하는 초대가 없습니다.",
  "invitations.status.joined": "이미 멤버",
  "invitations.joinedOn": "멤버 가입일:",
  "invitations.joinedWithoutLink": "이미 이 워크스페이스의 멤버입니다",
  "invitations.column.email": "초대한 이메일",
  "invitations.column.status": "초대 상태",
  "invitations.remove": "목록에서 삭제",
  "invitations.removed": "{email}에게 보낸 초대를 목록에서 삭제했습니다.",
  "invitations.removeHelp":
    "이 사람은 이미 워크스페이스 멤버이므로 초대가 더 이상 필요하지 않습니다. 삭제해도 계정이나 멤버 자격은 바뀌지 않습니다.",
  "settings.agentMapping.title": "에이전트 할당",
  "settings.agentMapping.scope":
    "각 기능을 담당할 에이전트를 선택하세요. 에이전트가 할당되지 않은 기능은 학습자에게 표시되지 않습니다.",
  "settings.agentMapping.loadFailed": "에이전트 매핑을 불러오지 못했습니다.",
  "settings.agentMapping.saveFailed": "에이전트 매핑을 저장하지 못했습니다.",
  "settings.agentMapping.saved": "에이전트 매핑을 저장했습니다.",
  "settings.agentMapping.conflict":
    "다른 사용자가 이 매핑을 변경했습니다. 새로고침한 후 다시 시도하세요.",
  "settings.agentMapping.reload": "새로고침",
  "settings.agentMapping.empty":
    "아직 매핑이 없습니다. 기능을 활성화하려면 추가하세요.",
  "settings.agentMapping.noAgents":
    "아직 에이전트가 없습니다. 먼저 에이전트를 생성하고 게시하세요.",
  "settings.agentMapping.agent": "에이전트",
  "settings.agentMapping.model": "모델",
  "settings.agentMapping.defaultModel": "에이전트 기본 모델",
  "settings.agentMapping.modelInUse": "{model} 사용 중",
  "settings.agentMapping.none": "할당되지 않음",
  "settings.agentMapping.confirmRemove":
    "이 매핑을 삭제할까요? 학습자에게 기능이 숨겨집니다.",
  "settings.agentMapping.remove": "매핑 삭제",
  "settings.agentMapping.allMapped":
    "모든 기능에 이미 에이전트가 할당되었습니다.",
  "settings.agentMapping.chooseAgent": "에이전트 선택",
  "settings.agentMapping.chooseKey": "기능 선택",
  "settings.agentMapping.key": "기능",
  "settings.agentMapping.addConfirm": "매핑 저장",
  "settings.agentMapping.addTitle": "새 매핑",
  "settings.agentMapping.add": "매핑 추가",
  "settings.agentMapping.notReady": "준비되지 않음",
  "settings.agentMapping.status.active": "활성",
  "settings.agentMapping.status.unusable": "에이전트 사용 불가",
  "settings.agentMapping.status.unassigned": "할당되지 않음",
  "settings.agentMapping.unusableHint":
    "할당된 에이전트가 준비되지 않았거나 필요한 모드를 더 이상 사용하지 않아 기능이 숨겨졌습니다.",
  "settings.agentMapping.unassignedHint.generic":
    "에이전트가 할당될 때까지 이 기능은 표시되지 않습니다.",
  "lifecycle.restore": "복원",
  "lifecycle.agentRestoreHelp":
    "게시하지 않고 Ready 상태로 복원합니다. 기존 기록은 유지되며 제공업체 리소스는 다시 생성되지 않습니다.",
  "lifecycle.builtInRole": "기본 제공 역할은 삭제할 수 없습니다.",
  "lifecycle.roleStatusHelp":
    "역할 할당과 설정된 권한은 유지됩니다. 비활성화된 역할은 기존 세션에서도 접근 권한을 부여하지 않습니다. 복구 권한이 있는 마지막 관리자를 제거하는 변경은 차단됩니다.",
  "lifecycle.activate": "활성화",
  "lifecycle.deactivate": "비활성화",
  "lifecycle.status": "상태",
  "lifecycle.unverified": "인증 대기 중",
  "lifecycle.failed": "작업을 완료할 수 없습니다.",
  "lifecycle.selfBlocked": "본인을 비활성화, 제외 또는 삭제할 수 없습니다.",
  "lifecycle.deactivateFirst": "삭제 전에 비활성화하세요.",
  "lifecycle.userDeleteHelp":
    "비활성 상태이며 멤버십이나 보존 데이터가 없는 계정만 삭제할 수 있습니다. 기록은 자동 삭제되지 않습니다.",
  "lifecycle.userStatusHelp":
    "이 워크스페이스에 대한 접근만 변경됩니다. 계정과 다른 워크스페이스는 그대로이며 기록은 유지됩니다.",
  "lifecycle.modelDeleteHelp":
    "비활성화된 카탈로그 등록만 삭제합니다. 에이전트에 할당되었거나 기록에 남은 모델은 삭제할 수 없습니다. 제공자 리소스는 삭제되지 않습니다.",
  "lifecycle.disableFirst": "삭제 전에 모델을 비활성화하세요.",
  "lifecycle.tenantStatusHelp":
    "도메인, 멤버십, 기록은 유지한 채 워크스페이스 접근 상태를 변경합니다.",
  "lifecycle.saved": "상태가 업데이트되었습니다.",
  "lifecycle.removeFromTenantHelp":
    "이 워크스페이스에 대한 접근과 여기서의 역할을 잃습니다. 계정, 다른 워크스페이스, 기록은 유지되며 다시 초대할 수 있습니다.",
  "lifecycle.removeFromTenant": "워크스페이스에서 제외",
  "lifecycle.deleteAccount": "계정 삭제",
  "lifecycle.suspended": "이 워크스페이스에서 비활성",
  "lifecycle.invited": "초대됨",
  "agents.modelPermissionRequired":
    "모델 카탈로그를 보려면 이 폼에서 모델 선택 및 저장 전에 CAN_VIEW_AI_MODEL 권한이 필요합니다.",
  "dashboard.loadFailed": "워크스페이스 데이터를 불러올 수 없습니다.",
  "dashboard.noDataAccess":
    "역할에 데이터 요약 접근 권한이 없습니다. 사용 가능한 바로가기를 이용하세요.",
  "brand.name": "Lumora",
  "auth.pageTitle.login": "로그인",
  "auth.pageTitle.register": "회원가입",
  "auth.pageTitle.forgotPassword": "비밀번호 찾기",
  "auth.pageTitle.verifyEmail": "이메일 인증",
  "auth.pageTitle.acceptInvitation": "초대 수락",
  "nav.billing": "결제",
  "billing.subtitle": "Premium 구독, 갱신 및 결제 수단을 확인하세요.",
  "billing.currentPlan": "현재 플랜",
  "billing.free": "무료",
  "billing.inactive": "활성 구독 없음",
  "billing.expiresAt": "만료일",
  "billing.notApplicable": "해당 없음",
  "billing.oneMonth": "1개월",
  "billing.sixMonths": "6개월",
  "billing.oneYear": "1년",
  "billing.choosePlan": "플랜 선택",
  "billing.personalPlanNotice":
    "Premium 학습용 개인 구독입니다. 메시지별 과금이나 자동 초과 요금이 없습니다. 현재 AI 채팅 접근 권한은 변동 없으며 무제한 AI 이용을 보장하지 않습니다.",
  "billing.loadFailed": "구독 정보를 불러올 수 없습니다.",
  "billing.statusActive": "활성",
  "billing.statusPastDue": "결제 연체",
  "billing.statusUnpaid": "미결제",
  "billing.statusIncomplete": "결제 대기 중",
  "billing.statusPaused": "일시 중지",
  "billing.statusCanceled": "취소됨",
  "billing.renewsOn": "갱신일",
  "billing.endsOn": "이용 종료일",
  "billing.paymentMethod": "결제",
  "billing.billedByStripe": "Stripe 카드",
  "billing.cancelScheduled":
    "자동 갱신이 꺼져 있습니다. 결제한 기간이 끝날 때까지 요금제가 유지됩니다.",
  "billing.paymentIssue":
    "Stripe에서 카드 결제를 할 수 없습니다. 요금제를 유지하려면 결제 수단을 업데이트하세요.",
  "billing.manageBilling": "결제 관리",
  "billing.manageHint":
    "Stripe 포털에서 카드 변경, 청구서 다운로드, 자동 갱신 취소를 할 수 있습니다.",
  "billing.redirecting": "Stripe로 이동 중…",
  "billing.testMode": "테스트 모드",
  "billing.billedMonthly": "매월 청구",
  "billing.billedEverySixMonths": "6개월마다 청구",
  "billing.billedYearly": "매년 청구",
  "billing.perMonth": "/ 월",
  "billing.autoRenewNotice":
    "취소할 때까지 같은 가격으로 자동 갱신됩니다. 결제 관리에서 언제든지 취소할 수 있습니다.",
  "billing.notConfigured":
    "이 워크스페이스에서는 카드 결제를 사용할 수 없습니다. 관리자에게 문의하세요.",
  "billing.alreadySubscribed":
    "이미 요금제가 있습니다. 결제 관리에서 변경하거나 취소하세요.",
  "billing.continueToCheckout": "안전한 결제로 계속",
  "billing.acceptedCards":
    "Visa 및 Mastercard를 지원하며 Stripe가 처리합니다. 카드 정보는 Stripe에서 입력되며 Lumora로 전달되지 않습니다.",
  "billing.testCards":
    "테스트 카드: 4242 4242 4242 4242(Visa) 또는 5555 5555 5555 4444(Mastercard), 미래의 아무 만료일, 아무 CVC.",
  "billing.checkoutFailed":
    "결제를 시작할 수 없습니다. 다시 시도하면 같은 요청을 안전하게 재사용합니다.",
  "billing.portalFailed": "결제 포털을 열 수 없습니다.",
  "billing.confirming": "Stripe에서 결제를 확인하는 중…",
  "billing.confirmed": "결제가 확인되었습니다. 요금제가 활성화되었습니다.",
  "billing.processing":
    "Stripe에서 결제를 처리 중입니다. 잠시 후 페이지를 새로 고치세요.",
  "billing.cancelled": "결제가 취소되었습니다. 청구되지 않았습니다.",
  "billing.returnInvalid":
    "이 결제 링크는 유효하지 않습니다. 새 결제를 시작하세요.",
  "billing.confirmFailed":
    "아직 결제를 확인할 수 없습니다. 잠시 후 페이지를 새로 고치세요.",
  "brand.caption": "AI와 더 자연스럽고 편안하게 일하세요",
  "locale.english": "영어",
  "locale.vietnamese": "베트남어",
  "locale.japanese": "일본어",
  "locale.chinese": "중국어",
  "locale.korean": "한국어",
  "common.search": "검색",
  "common.all": "전체",
  "common.status": "상태",
  "common.actions": "작업",
  "common.moreActions": "추가 작업",
  "common.description": "설명",
  "common.save": "변경 사항 저장",
  "common.cancel": "취소",
  "common.create": "생성",
  "common.chooseFile": "파일 선택",
  "common.noFileChosen": "선택된 파일 없음",
  "common.edit": "편집",
  "common.delete": "삭제",
  "common.archive": "보관",
  "common.publish": "게시",
  "common.users": "사용자",
  "common.loading": "작업 공간 로딩 중…",
  "common.chooseLanguage": "언어 선택",
  "common.attach": "파일 첨부",
  "common.time.now": "방금",
  "common.time.fiveMinutes": "5분 전",
  "common.time.eighteenMinutes": "18분 전",
  "common.time.fortyTwoMinutes": "42분 전",
  "common.time.oneHour": "1시간 전",
  "common.time.yesterday": "어제",
  "common.time.twoDays": "2일 전",
  "common.pageOne": "1 / 1 페이지",
  "common.rowsPerPage": "페이지당 행 수",
  "common.previous": "이전",
  "common.next": "다음",
  "common.showingRange": "{total}개 중 {from}–{to} 표시",
  "common.invite": "초대",
  "common.export": "내보내기",
  "common.viewAll": "모두 보기",
  "common.active": "활성",
  "common.disabled": "비활성",
  "common.pending": "대기 중",
  "common.public": "공개",
  "common.private": "비공개",
  "common.role": "역할",
  "common.email": "이메일",
  "common.apiDraft":
    "학습 서비스가 활성화될 때까지 학습 진행 상황이 로컬에 저장됩니다.",
  "auth.login.eyebrow": "당신의 작업 공간, 흐름 속에",
  "auth.login.title": "다시 오신 것을 환영합니다",
  "auth.login.description": "AI 작업 공간에 계속하려면 로그인하세요.",
  "auth.email": "업무용 이메일",
  "auth.emailPlaceholder": "you@company.com",
  "auth.password": "비밀번호",
  "auth.passwordPlaceholder": "비밀번호를 입력하세요",
  "auth.forgot": "비밀번호를 잊으셨나요?",
  "auth.submit": "로그인",
  "auth.or": "또는 다음 계정으로 계속하기",
  "auth.google": "Google",
  "auth.facebook": "Facebook",
  "auth.microsoft": "Microsoft",
  "auth.noAccount": "Lumora가 처음이신가요?",
  "auth.createAccount": "회원가입",
  "auth.hasAccount": "이미 계정이 있으신가요?",
  "auth.signIn": "로그인",
  "auth.register.title": "계정 만들기",
  "auth.register.description":
    "이메일 주소를 입력하세요. 확인을 위한 일회용 인증 코드를 보내드립니다.",
  "auth.firstName": "이름",
  "auth.lastName": "성",
  "auth.confirmPassword": "비밀번호 확인",
  "auth.sendCode": "인증 코드 보내기",
  "auth.otp.title": "이메일을 확인하세요",
  "auth.verifyUnavailable":
    "인증할 이메일 주소를 확인할 수 있도록 회원가입 화면에서 이 페이지를 열어주세요.",
  "auth.verificationDescription":
    "다음 주소로 전송된 6자리 인증 코드를 입력하세요.",
  "auth.codeLabel": "인증 코드",
  "auth.verifying": "인증 중…",
  "auth.verifyFailed": "인증 코드를 확인할 수 없습니다.",
  "auth.resendFailed": "새 인증 코드를 보낼 수 없습니다.",
  "auth.codeSent": "새 인증 코드를 보냈습니다.",
  "auth.resendCountdown": "{seconds}초 후 재전송 가능",
  "auth.resendAvailable": "새 인증 코드를 요청할 수 있습니다.",
  "auth.resending": "전송 중…",
  "auth.otp.description": "다음 주소로 전송된 6자리 인증 코드를 입력하세요.",
  "auth.verify": "이메일 인증",
  "auth.resend": "인증 코드 재전송",
  "auth.backLogin": "로그인으로 돌아가기",
  "auth.external.signingIn": "로그인을 마무리하는 중…",
  "auth.external.failed":
    "이 제공업체로 로그인할 수 없습니다. 다시 시도하거나 이메일과 비밀번호를 사용하세요.",
  "auth.external.cancelled": "로그인이 취소되었습니다.",
  "auth.external.expired": "이 로그인 시도가 만료되었습니다. 다시 시작하세요.",
  "auth.external.signInFirst": "먼저 로그인한 다음 설정에서 계정을 연결하세요.",
  "auth.external.emailNotVerified":
    "이 이메일을 사용하는 계정이 이미 있습니다. 평소 방식으로 로그인한 다음 설정 → 보안에서 이 제공업체를 연결하세요.",
  "auth.external.emailMissing":
    "이 제공업체가 이메일 주소를 공유하지 않았습니다. 이메일 접근을 허용하거나 다른 방법으로 로그인하세요.",
  "auth.external.linkedElsewhere":
    "이 제공업체 계정은 이미 다른 사용자에게 연결되어 있습니다.",
  "auth.external.providerAlreadyLinked":
    "이 제공업체의 다른 계정이 이미 연결되어 있습니다. 먼저 해제하세요.",
  "auth.external.lastSignInMethod":
    "유일한 로그인 방법입니다. 해제하기 전에 다른 계정을 연결하세요.",
  "linkedAccounts.title": "연결된 계정",
  "linkedAccounts.description":
    "비밀번호 대신 Google, Facebook 또는 Microsoft로 로그인하세요.",
  "linkedAccounts.connected": "연결됨",
  "linkedAccounts.notConnected": "연결 안 됨",
  "linkedAccounts.noEmail": "이메일 미공유",
  "linkedAccounts.linkedOn": "연결일",
  "linkedAccounts.link": "연결",
  "linkedAccounts.unlink": "해제",
  "linkedAccounts.unlinkTitle": "{provider} 연결을 해제할까요?",
  "linkedAccounts.unlinkDescription":
    "이 계정으로 더 이상 로그인할 수 없습니다. 나중에 다시 연결할 수 있습니다.",
  "linkedAccounts.linked": "{provider}이(가) 연결되었습니다.",
  "linkedAccounts.unlinked": "{provider} 연결이 해제되었습니다.",
  "linkedAccounts.actionFailed": "연결된 계정을 업데이트할 수 없습니다.",
  "linkedAccounts.loadFailed": "연결된 계정을 불러올 수 없습니다.",
  "linkedAccounts.noPassword":
    "계정에 비밀번호가 없으므로 연결된 계정이 유일한 로그인 방법입니다.",
  "auth.security": "인증 정보는 브라우저에 저장되지 않습니다.",
  "auth.side.title": "AI와 함께, 더 차분하게 일하세요.",
  "auth.side.description":
    "에이전트, 사람, 데이터를 하나의 워크스페이스에서. 팀에 필요한 접근 제어도 함께 제공합니다.",
  "auth.side.point1": "내 데이터를 이해하는 에이전트와 대화",
  "auth.side.point2": "사용자, 역할, 권한을 한곳에서",
  "auth.side.point3": "2단계 로그인, 신뢰할 수 있는 기기, 감사 로그",
  "auth.showPassword": "비밀번호 표시",
  "auth.hidePassword": "비밀번호 숨기기",
  "auth.requiredFields": "필수 항목을 모두 입력해주세요.",
  "auth.invalidEmail": "올바른 이메일 주소를 입력해주세요.",
  "auth.passwordMismatch": "비밀번호가 일치하지 않습니다.",
  "auth.passwordLength": "비밀번호는 8자 이상이어야 합니다.",
  "auth.signingIn": "로그인 중…",
  "auth.signInTooManyAttempts":
    "로그인 시도가 너무 많습니다. 몇 분 후에 다시 시도하거나 비밀번호를 재설정하세요.",
  "auth.signInFailed":
    "로그인할 수 없습니다. 입력한 정보를 확인하고 다시 시도해주세요.",
  "auth.signOutFailed":
    "로컬 세션은 종료되었지만 백엔드에서 리프레시 토큰을 무효화하지 못했습니다.",
  "auth.signingUp": "계정 생성 중…",
  "auth.signUpFailed":
    "계정을 만들 수 없습니다. 입력한 내용을 확인하고 다시 시도해주세요.",
  "auth.signupSuccess": "계정이 생성되었습니다.",
  "auth.signupSuccessDescription":
    "로그인하기 전에 받은편지함에서 6자리 인증 코드를 확인하세요.",
  "auth.signupNote":
    "비밀번호는 회원가입 API로만 전송되며 이 브라우저에 저장되지 않습니다.",
  "auth.invalidOtp": "인증 코드가 올바르지 않습니다.",
  "nav.workspace": "작업 공간",
  "nav.management": "관리",
  "nav.dashboard": "개요",
  "nav.users": "사용자",
  "nav.permissions": "역할 및 권한",
  "nav.agents": "에이전트",
  "nav.chat": "에이전트 채팅",
  "nav.settings": "설정",
  "shell.teamWorkspace": "팀 워크스페이스",
  "shell.tenantLoading": "테넌트 불러오는 중…",
  "shell.tenantUnavailable": "테넌트 정보를 불러올 수 없습니다",
  "shell.switchTenant": "테넌트 전환",
  "shell.closeNavigation": "탐색 메뉴 닫기",
  "shell.openNavigation": "탐색 메뉴 열기",
  "shell.footerWorkspace": "Lumora 워크스페이스",
  "shell.search": "워크스페이스 검색...",
  "shell.breadcrumb": "이동 경로",
  "shell.roles": "역할",
  "shell.roleUnavailable": "역할 정보가 없습니다",
  "shell.admin": "최고 관리자",
  "shell.manager": "매니저",
  "shell.learner": "학습자",
  "roles.builtin.superAdmin": "최고 관리자",
  "roles.builtin.admin": "관리자",
  "roles.builtin.member": "멤버",
  "theme.appearance": "테마",
  "theme.system": "시스템",
  "theme.light": "라이트",
  "theme.dark": "다크",
  "theme.systemDescription": "기기의 테마 설정을 따릅니다",
  "theme.palette.title": "강조 색상",
  "theme.palette.custom": "사용자 지정 색상",
  "theme.palette.forest": "포레스트",
  "theme.palette.ocean": "오션",
  "theme.palette.cobalt": "코발트",
  "theme.palette.berry": "베리",
  "theme.palette.terracotta": "테라코타",
  "theme.palette.amber": "앰버",
  "theme.palette.teal": "틸",
  "theme.palette.slate": "슬레이트",
  "shell.signOut": "로그아웃",
  "shell.notifications": "알림",
  "shell.noAccess": "이 페이지에 접근할 권한이 없습니다.",
  "shell.backDashboard": "개요로 돌아가기",
  "dashboard.chart.conversations": "대화 수",
  "dashboard.chart.tasks": "완료한 작업",
  "dashboard.weekday.mon": "월",
  "dashboard.weekday.tue": "화",
  "dashboard.weekday.wed": "수",
  "dashboard.weekday.thu": "목",
  "dashboard.weekday.fri": "금",
  "dashboard.weekday.sat": "토",
  "dashboard.weekday.sun": "일",
  "dashboard.admin.title": "좋은 아침이에요, Alex님",
  "dashboard.admin.subtitle": "워크스페이스의 최신 현황을 확인하세요.",
  "dashboard.user.title": "나의 학습 공간",
  "dashboard.user.subtitle": "이어서 학습하거나 새로운 대화를 시작하세요.",
  "dashboard.metric.users": "워크스페이스 사용자",
  "dashboard.workspaceMetrics": "워크스페이스 지표",
  "dashboard.metric.active": "이번 주 활성 사용자",
  "dashboard.metric.agents": "게시된 에이전트",
  "dashboard.metric.sessions": "오늘의 세션",
  "dashboard.chart.title": "워크스페이스 활동",
  "dashboard.chart.subtitle": "에이전트와의 대화 · 최근 7일",
  "dashboard.chart.range": "최근 7일",
  "dashboard.metric.trend.agents": "이번 달 +3",
  "dashboard.quick.description": "팀의 다음 작업을 진행하세요.",
  "dashboard.activity.title": "최근 활동",
  "dashboard.activity.published": "에이전트를 게시했습니다",
  "dashboard.activity.joined": "워크스페이스에 참여했습니다",
  "dashboard.activity.started": "대화를 시작했습니다",
  "dashboard.activity.updated": "역할을 업데이트했습니다",
  "dashboard.activity.time.now": "방금 전",
  "dashboard.activity.time.minutes": "분 전",
  "dashboard.activity.time.hour": "시간 전",
  "dashboard.activity.time.yesterday": "어제",
  "dashboard.activity.time.days": "일 전",
  "dashboard.activity.action.published": "에이전트를 게시했습니다",
  "dashboard.activity.action.joined": "워크스페이스에 참여했습니다",
  "dashboard.activity.action.started": "대화를 시작했습니다",
  "dashboard.activity.action.updated": "역할을 업데이트했습니다",
  "dashboard.quick.title": "빠른 작업",
  "dashboard.quick.invite": "팀원 초대",
  "dashboard.quick.agent": "에이전트 만들기",
  "dashboard.quick.permissions": "권한 확인",
  "users.title": "사용자 관리",
  "users.subtitle": "이 워크스페이스의 구성원과 여기서의 역할입니다.",
  "users.loading": "사용자와 역할을 불러오는 중…",
  "users.loadFailed": "사용자와 역할을 불러오지 못했습니다.",
  "users.retry": "다시 시도",
  "users.roles": "역할",
  "users.actions": "작업",
  "users.empty": "검색 결과에 맞는 사용자가 없습니다.",
  "users.loadingRoles": "역할 불러오는 중…",
  "users.rolesUnavailable": "역할을 불러올 수 없습니다",
  "users.noRoles": "할당된 역할이 없습니다",
  "users.manageRoles": "역할 관리",
  "users.manageRolesTitle": "사용자 역할 관리",
  "users.manageRolesDescription": "{user}에게 할당할 역할을 선택하세요.",
  "users.rolesLoadFailed": "이 사용자의 역할을 불러올 수 없습니다.",
  "users.saveRoles": "역할 저장",
  "users.savingRoles": "역할 저장 중…",
  "users.rolesSaved": "역할이 저장되었습니다.",
  "users.rolesSaveFailed": "이 사용자의 역할을 저장할 수 없습니다.",
  "users.platformRoles": "플랫폼 역할 (계정 전체)",
  "users.tenantRoles": "이 워크스페이스의 역할",
  "users.roleAboveYou":
    "이 역할에는 내가 없는 권한이 있어 부여하거나 해제할 수 없습니다.",
  "users.personAboveYou":
    "이 사람은 내가 없는 권한을 가지고 있어 역할을 보기만 할 수 있습니다.",
  "users.invite": "사용자 초대",
  "users.name": "이름",
  "users.lastActive": "최근 활동",
  "users.assignRole": "역할 할당",
  "users.disable": "계정 비활성화",
  "users.enable": "계정 활성화",
  "users.inviteTitle": "팀원 초대",
  "users.inviteDescription": "이 계정에서는 초대 이메일을 보낼 수 없습니다.",
  "users.team": "팀",
  "users.team.product": "제품",
  "users.team.people": "인사",
  "users.team.learning": "학습",
  "users.team.research": "연구",
  "users.team.operations": "운영",
  "users.team.newMember": "새 멤버",
  "users.pageSummary": "사용자 {shown}명 중 {total}명 표시",
  "users.tableTeam": "팀",
  "users.newMemberTeam": "새 멤버",
  "users.team.header": "팀",
  "permissions.title": "역할 및 권한",
  "permissions.subtitle":
    "워크스페이스 역할을 정의한 후 각 역할이 사용할 수 있는 권한을 선택하세요.",
  "permissions.loading": "역할 및 권한 불러오는 중…",
  "permissions.loadFailed": "역할 및 권한을 불러올 수 없습니다.",
  "permissions.retry": "다시 시도",
  "permissions.saved": "역할이 저장되었습니다.",
  "permissions.saveFailed": "이 역할을 저장할 수 없습니다.",
  "permissions.deleted": "역할이 삭제되었습니다.",
  "permissions.deleteFailed": "이 역할을 삭제할 수 없습니다.",
  "permissions.readOnly": "읽기 전용",
  "permissions.notHeld": "이 권한이 없어서 역할에 부여할 수 없습니다.",
  "permissions.platformRoleHelp":
    "모든 워크스페이스에서 계정 전체에 적용되며 플랫폼 권한만 가집니다. 이 워크스페이스의 역할이라면 선택하지 마세요.",
  "permissions.platformRole": "플랫폼 역할",
  "permissions.sharedReadOnly": "모든 워크스페이스 공통",
  "permissions.platform": "플랫폼",
  "permissions.code": "권한 코드",
  "permissions.groupHint":
    "역할을 선택하여 백엔드에서 반환한 권한을 확인하세요.",
  "permissions.area": "영역",
  "permissions.access": "접근",
  "permissions.add": "역할 생성",
  "permissions.editTitle": "역할 편집",
  "permissions.newTitle": "역할 생성",
  "permissions.permissionName": "역할 이름",
  "permissions.permissionCode": "권한",
  "permissions.permissionArea": "권한 그룹",
  "permissions.noEditApi": "역할과 권한 변경은 백엔드에서 저장됩니다.",
  "permissions.rolesSummary": "워크스페이스 역할",
  "permissions.permissionSummary": "사용 가능한 권한",
  "permissions.assignedSummary": "역할 할당",
  "permissions.roleMembers": "할당된 사용자",
  "permissions.permissionCount": "권한",
  "permissions.roleType": "역할 유형",
  "permissions.builtIn": "기본 제공",
  "permissions.custom": "사용자 정의",
  "permissions.searchRole": "역할 검색",
  "permissions.searchPermissions": "권한 검색",
  "permissions.selectAll": "모든 권한 선택",
  "permissions.selectGroup": "그룹 내 모두 선택",
  "permissions.chooseRole": "역할 선택",
  "permissions.selectRoleHint": "역할을 선택하여 권한을 검토하고 할당하세요.",
  "permissions.noRoles": "일치하는 역할이 없습니다.",
  "permissions.noPermissions": "일치하는 권한이 없습니다.",
  "permissions.permissionAssigned": "권한이 할당되었습니다.",
  "permissions.permissionRemoved": "권한이 제거되었습니다.",
  "permissions.roleSaved": "역할이 백엔드에 저장되었습니다.",
  "permissions.roleDeleted": "역할이 백엔드에서 삭제되었습니다.",
  "permissions.roleInUse":
    "이 역할에는 할당된 사용자가 있어 삭제할 수 없습니다.",
  "permissions.systemRoleProtected": "기본 제공 역할은 삭제할 수 없습니다.",
  "permissions.deleteConfirm":
    "{role}을(를) 삭제하시겠습니까? 역할이 할당된 사용자는 역할 없이 남을 수 없습니다.",
  "permissions.group.users": "사용자",
  "permissions.group.roles": "역할 및 접근",
  "permissions.group.agents": "에이전트",
  "permissions.group.learning": "학습",
  "permissions.defaultAdminDescription":
    "워크스페이스 접근, 역할, 에이전트를 관리합니다.",
  "permissions.defaultSuperAdminDescription":
    "워크스페이스 전체 접근, 테넌트, 역할, 에이전트 설정을 관리합니다.",
  "permissions.defaultManagerDescription":
    "구성원, 에이전트, 학습 활동을 조정합니다.",
  "permissions.defaultMemberDescription":
    "워크스페이스 에이전트와 학습 도구를 사용합니다.",
  "permissions.defaultLearnerDescription": "개인 학습과 대화에 집중합니다.",
  "agents.title": "에이전트 라이브러리",
  "agents.subtitle": "팀의 업무 방식에 맞춘 맞춤형 어시스턴트를 만드세요.",
  "agents.loading": "에이전트를 불러오는 중…",
  "agents.loadFailed": "에이전트를 불러올 수 없습니다.",
  "agents.retry": "다시 시도",
  "agents.empty": "조건에 맞는 에이전트가 없습니다.",
  "agents.liveCount": "실제 테넌트 범위 기록",
  "agents.totalAgents": "총 에이전트 수",
  "agents.updated": "업데이트됨",
  "agents.notAvailable": "사용 불가",
  "agents.actionSaved": "에이전트 상태가 업데이트되었습니다.",
  "agents.publishFailed": "에이전트를 게시할 수 없습니다.",
  "agents.publishRequiresReady":
    "먼저 이 에이전트를 프로비저닝하세요. 준비된 에이전트만 게시할 수 있습니다.",
  "agents.chatRequiresReady":
    "먼저 이 에이전트를 프로비저닝하세요. 준비된 에이전트만 채팅에 사용할 수 있습니다.",
  "agents.agentReady": "에이전트가 준비되었습니다",
  "agents.archiveFailed": "이 에이전트를 보관할 수 없습니다.",
  "agents.deleteTitle": "에이전트 삭제",
  "agents.deleteConfirm":
    "사용하지 않은 에이전트만 삭제할 수 있습니다. 채팅, 첨부파일 또는 사용 기록이 있으면 삭제 대신 보관하세요. 사용하지 않는 지식/프로바이더 리소스는 삭제 전에 정리됩니다.",
  "agents.deleteFailed": "이 에이전트를 삭제할 수 없습니다.",
  "agents.deleted": "에이전트가 삭제되었습니다.",
  "agents.editUnavailable":
    "에이전트 세부 정보는 백엔드 편집기에서 불러옵니다.",
  "agents.editorDescription":
    "에이전트 메타데이터를 생성하거나 업데이트하고, 카탈로그에서 활성화된 채팅 배포를 선택하세요.",
  "agents.saveFailed": "이 에이전트를 저장할 수 없습니다.",
  "agents.tableSummary": "{shown} / {total}개의 에이전트",
  "agents.inviteRole.use": "에이전트 사용 가능",
  "agents.inviteRole.manage": "에이전트 관리 가능",
  "agents.newAgent": "에이전트 생성",
  "agents.name": "에이전트 이름",
  "agents.category": "카테고리",
  "agents.visibility": "공개 범위",
  "agents.owner": "소유자",
  "agents.createAgent": "새 에이전트",
  "agents.agentDescription": "역할 및 전문 분야",
  "agents.agentDescriptionPlaceholder":
    "예: 프로젝트 관리자 – 작업을 계획하고 나눠서 배정합니다. 인터넷 검색은 할 수 없습니다.",
  "agents.agentDescriptionHint":
    "그룹 코디네이터는 이 내용을 보고 작업을 배정합니다. 이 에이전트가 할 수 있는 일과 할 수 없는 일을 적어 주세요.",
  "agents.instructions": "지침",
  "agents.instructionsWrite": "작성",
  "agents.instructionsPreview": "미리 보기",
  "agents.instructionsEmptyPreview": "아직 미리 볼 내용이 없습니다.",
  "agents.instructionsTemplate": "템플릿 삽입",
  "agents.instructionsPolicy": "정책",
  "agents.instructionsCount": "{count} / {max}",
  "agents.inviteRole": "멤버 역할",
  "agents.inviteRole.owner": "소유자: 관리, 삭제 및 초대",
  "agents.visibility.private": "비공개",
  "agents.visibility.public": "공개",
  "agents.visibilityDescription":
    "공개 에이전트는 워크스페이스의 모든 사람의 채팅에 표시됩니다. 비공개 에이전트는 본인과 초대된 멤버에게만 표시됩니다.",
  "agents.display.functions": "실행한 함수 표시",
  "agents.display.functionsHint":
    "답변 위에 함수 호출별 이름, 조회, 상태, 시간, 세부 정보가 보입니다. 끄면 대화 화면에서만 숨깁니다.",
  "agents.members": "멤버",
  "agents.membersTitle": "에이전트 멤버",
  "agents.inviteMember": "초대",
  "agents.noCandidates": "일치하는 워크스페이스 멤버가 없습니다.",
  "agents.noMembers": "아직 초대된 사람이 없습니다.",
  "agents.removeMember": "멤버 제거",
  "agents.leaveAgent": "에이전트 나가기",
  "agents.memberAdded": "멤버를 초대했습니다.",
  "agents.memberRoleChanged": "권한을 업데이트했습니다.",
  "agents.memberRemoved": "멤버를 제거했습니다.",
  "agents.memberActionFailed": "멤버 변경 사항을 저장할 수 없습니다.",
  "agents.membersLoadFailed": "에이전트 멤버를 불러올 수 없습니다.",
  "agents.membersReadOnly":
    "에이전트 소유자만 멤버를 초대하거나 변경할 수 있습니다.",
  "agents.selectedModels": "모델",
  "agents.selectedModelsDescription":
    "채팅 모델은 텍스트 대화에서 답합니다. 음성 모델을 선택하면 음성 대화에서 그 모델이 답합니다.",
  "agents.functions": "LumoraOntology 함수",
  "agents.functionsDescription":
    "응답할 때 이 에이전트가 할 수 있는 작업을 선택하세요. 함수는 동작할 수 있을 때만 제공됩니다(예: 지식 파일이나 채팅 첨부 파일이 있을 때).",
  "agents.functionsLoading": "함수를 불러오는 중…",
  "agents.functionsLoadFailed":
    "함수를 불러오지 못했습니다. 저장하면 현재 선택이 유지됩니다.",
  "agents.functionsNone":
    "선택된 함수가 없습니다. 에이전트는 지침과 대화만으로 답합니다.",
  "agents.function.knowledgeSearch": "지식 검색",
  "agents.function.knowledgeSearchDescription":
    "이 에이전트의 지식 파일을 검색하고 사용한 구절을 인용합니다.",
  "agents.function.filesAnalyze": "파일 및 코드",
  "agents.function.filesAnalyzeDescription":
    "샌드박스에서 Python을 실행해 채팅에 첨부한 Excel, CSV 등의 파일을 분석하고 PDF, Word, Excel 등 다운로드할 파일을 만듭니다.",
  "agents.session.type.text": "텍스트",
  "agents.session.type.number": "숫자",
  "agents.session.type.date": "날짜",
  "agents.session.type.boolean": "예 / 아니요",
  "agents.session.type.object": "객체 키",
  "agents.session.title": "세션 설정",
  "agents.session.description":
    "세션을 시작할 때의 입력, 에이전트가 답하기 전에 온톨로지에서 읽는 객체, 읽을 수 있는 객체 유형입니다. 객체는 항상 사용자의 권한으로 읽으며 변수는 데이터를 바꾸지 않습니다.",
  "agents.session.initialMessage": "초기 메시지",
  "agents.session.initialMessageHint":
    "입력한 메시지 없이 세션이 시작될 때의 작업입니다(예: 테스트나 자동화).",
  "agents.session.inputs": "입력",
  "agents.session.addInput": "입력 추가",
  "agents.session.noInputs": "입력이 없습니다.",
  "agents.session.inputName": "이름({{input.name}}로 사용)",
  "agents.session.inputLabel": "사용자에게 보이는 레이블",
  "agents.session.inputType": "유형",
  "agents.session.required": "필수",
  "agents.session.remove": "제거",
  "agents.session.objectType": "객체 유형",
  "agents.session.variables": "변수",
  "agents.session.addQuery": "객체 쿼리 추가",
  "agents.session.addLink": "연결된 객체 추가",
  "agents.session.variablesHint":
    "변수는 매 답변 전에 순서대로 실행됩니다. 필터 값 $input.name은 해당 입력을 사용하며, 입력되지 않은 선택 입력의 필터는 건너뜁니다.",
  "agents.session.placeholders": "지침에서 사용:",
  "agents.session.variableName": "이름",
  "agents.session.fromVariable": "시작 변수",
  "agents.session.link": "링크",
  "agents.session.limit": "최대 객체 수",
  "agents.session.hidden": "숨김",
  "agents.session.hiddenHint":
    "숨김 변수는 에이전트에게 보이지 않으며 이후 변수나 객체 쿼리에만 사용됩니다.",
  "agents.session.property": "속성",
  "agents.session.operator": "연산자",
  "agents.session.value": "값",
  "agents.session.valueHint": "값, $input.name 또는 JSON",
  "agents.session.removeFilter": "필터 제거",
  "agents.session.addFilter": "필터 추가",
  "agents.session.properties": "속성",
  "agents.session.propertiesHint": "포함할 속성(쉼표로 구분, 비우면 전체)",
  "agents.session.limitScope": "이 에이전트가 읽을 수 있는 객체 유형 제한",
  "agents.session.scopeHint":
    "제한하지 않으면 에이전트는 온톨로지의 모든 유형을 읽을 수 있습니다. 나열한 속성으로 유형을 좁히며 기본 키와 제목은 항상 읽을 수 있습니다.",
  "agents.session.addObjectType": "객체 유형 추가",
  "agents.session.objectKeyHint": "객체의 기본 키",
  "agents.session.previewTitle": "세션 미리보기",
  "agents.session.previewDescription":
    "저장된 입력과 변수를 사용자의 권한으로 실행하며 모델은 호출하지 않습니다. 먼저 변경 사항을 저장하세요.",
  "agents.session.runPreview": "미리보기 실행",
  "agents.session.previewFailed": "미리보기를 실행할 수 없습니다.",
  "agents.session.noVariables": "변수가 없습니다.",
  "agents.session.unavailable": "사용 불가",
  "agents.session.objects": "개 객체",
  "agents.session.instructionsPreview": "에이전트가 받을 지침",
  "agents.session.noInstructions": "지침이 없습니다.",
  "chat.session.inputsTitle": "시작하기 전에",
  "chat.session.inputsHint": "이 에이전트는 새 대화에 다음 값이 필요합니다.",
  "chat.session.start": "시작",
  "chat.session.inputs": "세션 입력",
  "chat.question.yes": "예",
  "chat.question.no": "아니요",
  "chat.question.other": "기타",
  "chat.question.otherPlaceholder": "답변을 입력하세요",
  "chat.question.required": "이 질문에 답하세요.",
  "chat.question.submit": "제출",
  "chat.question.count": "질문 {count}개 · 스크롤하여 모두 보기",
  "agents.sessions.asOf": "기준 시점",
  "agents.sessions.now": "현재",
  "agents.sessions.all": "전체",
  "agents.sessions.search": "세션 검색",
  "agents.sessions.noMatch": "일치하는 세션이 없습니다.",
  "chat.session.timeline": "세션 타임라인",
  "chat.session.timelineDescription":
    "이 대화에서 일어난 일을 순서대로 보여 줍니다: 질문, 답변, 결정, 결과, 버전 변경.",
  "chat.session.result": "결과",
  "chat.session.emptyResult": "에이전트가 필드를 반환하지 않았습니다.",
  "chat.session.waiting":
    "에이전트가 질문했습니다. 다음 메시지가 답변이 됩니다.",
  "chat.session.completed":
    "이 세션은 완료되었습니다. 작업을 다시 실행하려면 새 채팅을 시작하세요.",
  "chat.session.olderVersion":
    "이 채팅은 에이전트 버전 {current}을(를) 사용합니다. 버전 {latest}을(를) 사용할 수 있습니다.",
  "chat.session.useLatest": "버전 {latest} 사용",
  "chat.session.versionFailed": "버전을 변경할 수 없습니다.",
  "chat.session.question": "에이전트의 질문",
  "chat.session.answerPlaceholder": "에이전트의 질문에 답하세요",
  "agents.session.type.enum": "목록 중 하나",
  "agents.session.endsWithOutput": "결과로 세션 종료",
  "agents.session.outputHint":
    "에이전트는 초기 메시지를 처리하고 이 필드를 반환하여 세션을 종료합니다. 필드가 없으면 세션은 대화로 유지됩니다.",
  "agents.session.outputName": "필드 이름",
  "agents.session.outputDescription": "필드에 담을 내용",
  "agents.session.outputValues": "허용되는 값(쉼표로 구분)",
  "agents.session.addOutputField": "필드 추가",
  "agents.function.clarificationRequest": "질문하기",
  "agents.function.clarificationRequestDescription":
    "에이전트에 필요한 내용을 사용자에게 묻기 위해 세션을 일시 중지한 후 답변으로 계속합니다.",
  "agents.function.webSearch": "웹 검색",
  "agents.function.webSearchDescription":
    "뉴스, 가격, 문서 등 최신 정보를 공개 웹에서 검색하고 사용한 페이지를 링크합니다. 검색할 때마다 추가 비용이 들며 검색어가 조직 외부로 전송됩니다.",
  "agents.sessions.open": "세션",
  "agents.sessions.title": "세션",
  "agents.sessions.description":
    "자동화가 이 에이전트로 시작한 세션입니다. 개인 채팅은 비공개로 유지됩니다.",
  "agents.sessions.back": "모든 세션",
  "agents.sessions.loading": "세션을 불러오는 중…",
  "agents.sessions.loadFailed": "세션을 불러올 수 없습니다.",
  "agents.sessions.refresh": "새로 고침",
  "agents.sessions.empty":
    "아직 이 에이전트로 세션을 시작한 자동화가 없습니다.",
  "agents.sessions.session": "세션",
  "agents.sessions.version": "버전",
  "agents.sessions.state.idle": "진행 중",
  "agents.sessions.state.waiting": "답변 대기 중",
  "agents.sessions.state.completed": "완료",
  "agents.sessions.event.started": "세션 시작",
  "agents.sessions.event.userMessage": "메시지",
  "agents.sessions.event.assistantMessage": "에이전트 답변",
  "agents.sessions.event.clarificationAsked": "에이전트가 질문함",
  "agents.sessions.event.clarificationAnswered": "질문에 답변함",
  "agents.sessions.event.proposalDecided": "제안 결정됨",
  "agents.sessions.event.eventReceived": "자동화의 이벤트",
  "agents.sessions.event.outputReturned": "결과 반환됨",
  "agents.sessions.event.versionChanged": "버전 변경됨",
  "agents.sessions.event.runFailed": "실행 실패",
  "agents.function.objectsQuery": "개체 조회",
  "agents.function.objectsQueryDescription":
    "에이전트 온톨로지 팩의 개체를 읽고, 필터링하고, 집계하고, 링크를 따라갑니다.",
  "agents.function.actionsPropose": "작업 제안",
  "agents.function.actionsProposeDescription":
    "팩의 작업 유형으로 변경을 제안합니다. 사람이 확인하기 전에는 아무것도 바뀌지 않습니다. 기본값은 꺼짐입니다.",
  "agents.loadingModels": "사용 가능한 배포를 불러오는 중…",
  "agents.modelsLoadFailed": "사용 가능한 채팅 배포를 불러올 수 없습니다.",
  "agents.noAvailableModels":
    "활성화된 Microsoft Foundry 채팅 배포가 없습니다. 먼저 AI 모델 배포에서 추가하거나 활성화하세요.",
  "agents.defaultModel": "기본 모델",
  "agents.defaultModelPlaceholder": "기본 모델 선택",
  "agents.noVoiceModels":
    "활성화되어 관리자에게 표시되는 음성 모델이 없습니다. 에이전트가 음성으로 대화하도록 AI 모델에서 음성 유형 모델을 추가하세요.",
  "agents.noVoiceModelHint": "채팅에 음성 버튼이 표시되지 않습니다.",
  "agents.noVoiceModel": "음성 사용 안 함",
  "agents.voiceModelHint":
    "음성 대화에 사용할 모델을 하나 선택하거나 사용하지 않음을 선택하세요.",
  "agents.voiceModel": "음성",
  "agents.chatModelsHint":
    "모델을 하나 이상 선택한 다음 기본 모델을 지정하세요.",
  "agents.chatModels": "채팅",
  "agents.selectDefaultModel":
    "최소 한 개 이상의 모델을 선택하고 기본 모델을 지정하세요.",
  "agents.saveAgent": "에이전트 저장",
  "agents.draft": "초안",
  "agents.published": "게시됨",
  "agents.ready": "준비 완료",
  "agents.provisioning": "설정 중",
  "agents.archived": "보관됨",
  "agents.failed": "실패",
  "chat.title": "에이전트 채팅",
  "chat.activity.thinking": "생각 중…",
  "chat.activity.thoughtFor": "{seconds}초 동안 생각함",
  "chat.activity.title": "활동",
  "chat.activity.ranIn": "{duration} 동안 실행",
  "chat.activity.showDetails": "자세히 보기",
  "chat.activity.hideDetails": "자세히 숨기기",
  "chat.activity.status.running": "실행 중",
  "chat.activity.status.succeeded": "완료",
  "chat.activity.status.failed": "실패",
  "chat.activity.status.cancelled": "중지됨",
  "chat.activity.input": "입력",
  "chat.activity.output": "출력",
  "chat.activity.code": "코드",
  "chat.activity.error": "오류",
  "chat.activity.loadingDetails": "세부 정보를 불러오는 중…",
  "chat.activity.detailsFailed": "세부 정보를 불러오지 못했습니다.",
  "chat.citation.source": "출처",
  "chat.citation.consulted": "참고한 출처",
  "chat.citation.openObject": "개체 열기",
  "chat.citation.web": "웹 출처",
  "chat.citation.openPage": "페이지 열기",
  "chat.knowledge.add": "지식에 추가",
  "chat.knowledge.addNamed": "{name}을(를) 에이전트 지식에 추가",
  "chat.knowledge.inKnowledge": "지식에 추가됨",
  "chat.knowledge.added":
    "{name}을(를) 에이전트 지식에 추가했습니다. 곧 인덱싱이 시작됩니다.",
  "chat.knowledge.failed": "파일을 에이전트 지식에 추가하지 못했습니다.",
  "chat.action.proposed": "제안된 작업",
  "chat.action.confirm": "확인",
  "chat.action.approve": "승인",
  "chat.action.reject": "거부",
  "chat.action.withdraw": "철회",
  "chat.action.waitingForYou": "확인하기 전에는 아무것도 바뀌지 않습니다.",
  "chat.action.waitingForOwner": "온톨로지 소유자의 승인을 기다리는 중입니다.",
  "chat.action.appliedBy": "{name}님이 적용했습니다.",
  "chat.action.rejectedBy": "{name}님이 거부했습니다.",
  "chat.action.failed": "제안을 처리하지 못했습니다.",
  "chat.subtitle":
    "어시스턴트를 선택하고 다음 아이디어를 함께 발전시켜 보세요.",
  "chat.newChat": "새 대화",
  "chat.rename": "대화 이름 변경",
  "chat.renameDescription": "이 대화의 제목을 입력하세요.",
  "chat.threadTitle": "대화 제목",
  "chat.archive": "대화 보관",
  "chat.restore": "대화 복원",
  "chat.archived": "보관됨",
  "chat.archivedNotice": "보관된 대화입니다. 대화를 계속하려면 복원하세요.",
  "chat.delete": "대화 삭제",
  "chat.deleteConfirm":
    "이 대화와 메시지를 숨기고 비공개 첨부 파일을 삭제합니다. 여기서는 되돌릴 수 없습니다.",
  "chat.deleteAll": "모든 대화 삭제",
  "chat.deleteAllConfirm":
    "이 에이전트와 나눈 모든 대화와 메시지, 첨부 파일을 삭제합니다. 이 작업은 되돌릴 수 없습니다.",
  "chat.save": "저장",
  "chat.cancel": "취소",
  "chat.manageFailed": "대화를 업데이트할 수 없습니다.",
  "chat.attach": "파일 첨부",
  "chat.fileLimits":
    "메시지당 최대 5개 파일, 각 10 MB: 이미지(JPG, PNG, WebP; 2400px로 축소), PDF, Word, PowerPoint, Excel, CSV, 텍스트, Markdown, HTML, JSON, XML, CSS, JS, TS. 파일을 여기로 끌어 놓거나 붙여넣을 수도 있습니다.",
  "chat.filesDuplicate": "이미 첨부된 파일 {count}개를 건너뛰었습니다.",
  "chat.filesOverLimit":
    "파일 {count}개가 추가되지 않았습니다: 메시지당 최대 {max}개입니다.",
  "chat.fileRejected": "지원하지 않는 파일 형식 또는 크기입니다.",
  "chat.imageSize": "이미지는 각 변이 10~10,000픽셀이어야 합니다.",
  "chat.imageUnreadable":
    "이미지를 읽을 수 없습니다. 파일이 손상되었을 수 있습니다.",
  "chat.dropFiles": "여기에 파일을 놓아 첨부하세요",
  "chat.uploading": "업로드 중",
  "chat.uploadFailed":
    "파일을 업로드하거나 확인할 수 없습니다. 지원되는 파일 형식과 크기 제한을 확인하세요.",
  "chat.removeAttachment": "첨부 파일 제거",
  "chat.downloadFailed": "첨부 파일을 다운로드할 수 없습니다.",
  "chat.sheetsAsCsv": "시트를 CSV로",
  "chat.sheetsLoading": "시트를 불러오는 중…",
  "chat.sheetsNone": "읽을 수 있는 시트가 없습니다.",
  "chat.sheetsFailed": "시트를 불러올 수 없습니다.",
  "chat.closePreview": "미리보기 닫기",
  "chat.cleanup": "사용하지 않는 파일 정리 재시도",
  "chat.cleanupFailed":
    "사용하지 않는 파일을 정리할 수 없습니다. 다시 시도해 주세요.",
  "chat.chooseAgent": "에이전트 선택",
  "chat.chooseModel": "모델",
  "chat.thinking": "생각 중",
  "chat.stop": "중지",
  "chat.voice.title": "음성",
  "chat.voice.start": "음성 대화 시작",
  "chat.voice.connecting": "연결 중…",
  "chat.voice.listening": "듣는 중…",
  "chat.voice.speaking": "말하는 중…",
  "chat.voice.thinking": "답변을 기다리는 중…",
  "chat.voice.lookingUp": "찾아보는 중…",
  "chat.voice.muted": "마이크 음소거됨",
  "chat.voice.error": "음성 일시 중지됨",
  "chat.voice.mute": "마이크 음소거",
  "chat.voice.unmute": "마이크 음소거 해제",
  "chat.voice.interrupt": "응답 중단",
  "chat.voice.exit": "음성 대화 종료",
  "chat.voice.language": "음성 언어",
  "chat.voice.consent":
    "에이전트가 듣고 답할 수 있도록 음성이 AI 서비스로 전송됩니다. Lumora는 대화를 텍스트로 저장하며 오디오는 저장하지 않습니다.",
  "chat.voice.unsupported":
    "음성 기능을 사용할 수 없습니다. HTTPS 또는 localhost에서 지원되는 Chrome이나 Safari 브라우저를 사용하세요. 텍스트 채팅은 계속 이용할 수 있습니다.",
  "chat.voice.permission":
    "마이크 접근 권한이 거부되었습니다. 브라우저 설정에서 권한을 허용한 후 다시 시도하세요.",
  "chat.voice.device":
    "마이크가 연결되어 있지 않습니다. 오디오 장치를 확인한 후 다시 시도하세요.",
  "chat.voice.network":
    "음성 연결이 끊어졌습니다. 네트워크를 확인한 후 다시 시도하세요.",
  "chat.voice.playback":
    "오디오 재생에 실패했습니다. 답변은 대화에 남아 있습니다. 음성 기능을 다시 시도해 계속하세요.",
  "chat.voice.unavailable":
    "이 에이전트는 현재 음성 대화를 지원하지 않습니다. 텍스트 채팅은 계속 이용할 수 있습니다.",
  "chat.voice.agentNotReady":
    "이 에이전트는 아직 준비되지 않았습니다. 잠시 후 다시 시도하세요.",
  "chat.voice.providerUnavailable":
    "지금은 음성 대화를 시작할 수 없습니다. 잠시 후 다시 시도하거나 텍스트로 채팅하세요.",
  "chat.voice.usageLimit":
    "요금제의 채팅 한도를 모두 사용하여 음성 대화가 종료되었습니다. 한도가 재설정되는 시간은 요금제에서 확인하세요.",
  "chat.stopped":
    "응답이 중단되었습니다. 일부 텍스트는 기록에 저장되지 않습니다.",
  "chat.history": "대화",
  "chat.messages": "메시지",
  "chat.loadingOlder": "이전 메시지 불러오는 중...",
  "chat.scrollToBottom": "최신 메시지로 이동",
  "chat.loadingChat": "채팅을 불러오는 중…",
  "chat.loadingHistory": "대화 불러오는 중…",
  "chat.historyFailed": "대화 기록을 불러올 수 없습니다.",
  "chat.noHistory": "아직 대화가 없습니다.",
  "chat.olderThreads": "이전 대화",
  "chat.recentThreads": "최근 대화로 돌아가기",
  "chat.olderMessages": "이전 메시지 불러오기",
  "chat.retry": "다시 시도",
  "chat.modelsFailed": "사용 가능한 모델을 불러올 수 없습니다.",
  "chat.noModels":
    "이 에이전트에 활성화된 채팅 모델을 할당해야 대화를 시작할 수 있습니다.",
  "chat.copy": "메시지 복사",
  "chat.copied": "복사됨",
  "chat.copyFailed": "메시지를 복사할 수 없습니다.",
  "chat.popup.open": "빠른 채팅 열기",
  "chat.popup.move": "클릭하여 채팅. 드래그하거나 Alt + 방향키로 이동하세요.",
  "chat.popup.minimize": "채팅 최소화",
  "chat.emptyTitle": "무엇을 도와드릴까요?",
  "chat.emptyDescription": "에이전트를 선택한 후 질문이나 작업을 공유하세요.",
  "chat.placeholder": "에이전트에게 메시지 입력...",
  "chat.composerDisclaimer":
    "Lumora Chat은 실수할 수 있습니다. 중요한 정보는 확인하세요.",
  "chat.send": "메시지 보내기",
  "chat.plugins.button": "플러그인 사용",
  "chat.plugins.label": "플러그인",
  "chat.plugins.title": "이 에이전트의 플러그인",
  "chat.plugins.none": "이 대화에는 아직 플러그인이 없습니다.",
  "chat.plugins.connectFirst": "먼저 설정 › 플러그인에서 연결하세요",
  "chat.plugins.connect": "연결",
  "chat.plugins.picked": "선택됨",
  "chat.plugins.manage": "내 플러그인 관리",
  "chat.plugins.pickedList": "이 메시지의 플러그인",
  "chat.plugins.remove": "플러그인 제거",
  "chat.plugins.turnOn": "켜기",
  "chat.plugins.allowHere": "이 에이전트에서 허용",
  "chat.plugins.blocked": "이 에이전트는 개인 플러그인을 사용하지 않습니다",
  "chat.plugins.off": "설정 › 플러그인에서 꺼짐",
  "chat.plugins.mine": "내 플러그인",
  "chat.loadingAgents": "에이전트 불러오는 중…",
  "chat.loadFailed": "사용 가능한 에이전트를 불러올 수 없습니다.",
  "chat.noReadyAgents":
    "아직 대화할 수 있는 에이전트가 없습니다. 관리자가 AI 및 에이전트에서 에이전트를 만들고 활성화합니다.",
  "chat.sendFailed": "메시지를 보낼 수 없습니다. 다시 시도하세요.",
  "chat.codeRunFailed":
    "코드 실행이 실패했거나 중간에 중단되었습니다. 다시 시도하거나 더 작은 단계로 나누어 요청하세요.",
  "chat.modelBusy":
    "모델이 지금 혼잡합니다(속도 제한에 도달했습니다). 1분 정도 기다린 후 다시 시도하세요.",
  "chat.sending": "전송 중…",
  "chat.role.user": "사용자",
  "chat.role.assistant": "에이전트",
  "chat.today": "오늘",
  "chat.yesterday": "어제",
  "workspace.inbox": "채팅",
  "workspace.search": "에이전트 및 그룹 검색",
  "workspace.agents": "에이전트",
  "workspace.groups": "그룹",
  "workspace.newGroup": "새 그룹",
  "workspace.loadingAgents": "에이전트를 불러오는 중…",
  "workspace.agentsFailed": "에이전트를 불러오지 못했습니다.",
  "workspace.noAgents": "아직 대화할 수 있는 에이전트가 없습니다.",
  "workspace.loadingGroups": "그룹을 불러오는 중…",
  "workspace.groupsFailed": "그룹을 불러오지 못했습니다.",
  "workspace.noGroups":
    "아직 그룹이 없습니다. 그룹을 만들어 여러 에이전트와 함께 대화하세요.",
  "workspace.noResults": "“{query}”와 일치하는 에이전트나 그룹이 없습니다.",
  "workspace.memberCount": "멤버 {count}명",
  "workspace.coordinatorBadge": "코디네이터: {name}",
  "workspace.back": "채팅 목록으로 돌아가기",
  "workspace.aiLabel": "AI",
  "groupChat.loading": "그룹을 불러오는 중…",
  "groupChat.notFound": "이 그룹이 존재하지 않거나 더 이상 접근할 수 없습니다.",
  "groupChat.loadFailed": "그룹을 불러오지 못했습니다.",
  "groupChat.loadingMessages": "메시지를 불러오는 중…",
  "groupChat.messagesFailed": "메시지를 불러오지 못했습니다.",
  "groupChat.conversationNotFound": "이 대화는 더 이상 존재하지 않습니다.",
  "groupChat.emptyTitle": "{name} 그룹과 대화를 시작하세요",
  "groupChat.emptyDescription":
    "필요한 내용을 설명하세요. 코디네이터가 작업을 나누어 적합한 멤버에게 맡깁니다.",
  "groupChat.emptyHint": "@를 입력해 특정 멤버를 지정하세요.",
  "groupChat.settings": "그룹 설정",
  "groupChat.coordinator": "코디네이터",
  "groupChat.unknownAgent": "에이전트",
  "groupChat.messages": "그룹 메시지",
  "groupChat.olderFailed": "이전 메시지를 불러오지 못했습니다.",
  "groupChat.loadOlder": "이전 메시지 불러오기",
  "groupChat.toAgent": "받는 멤버 @{name}",
  "groupChat.assignmentLabel": "{from}님이 {to}님에게 작업을 맡겼습니다",
  "groupChat.kind.question": "질문",
  "groupChat.kind.final": "요약",
  "groupChat.kind.declined": "처리 불가",
  "groupChat.retry": "다시 시도",
  "groupChat.retryFailed": "다시 실행하지 못했습니다.",
  "groupChat.stopFailed": "실행을 중지하지 못했습니다.",
  "groupChat.typing": "{agent}님이 입력 중",
  "groupChat.run.waitingForUser": "계속하려면 코디네이터에게 답변해야 합니다.",
  "groupChat.run.failed": "그룹이 이 요청을 완료하지 못했습니다.",
  "groupChat.run.stopped": "실행이 중지되었습니다.",
  "groupChat.run.reconnecting": "다시 연결하는 중…",
  "groupChat.archivedNotice":
    "이 대화는 보관되었습니다. 계속하려면 복원하세요.",
  "groupChat.sendFailed": "메시지를 보내지 못했습니다. 다시 시도하세요.",
  "groupChat.composer": "그룹에 메시지 보내기",
  "groupChat.mentionPicker": "그룹 멤버",
  "groupChat.placeholder": "그룹에 메시지 입력, @로 멤버 지정",
  "groupChat.send": "보내기",
  "groupChat.characterCount": "{count}/{max}자",
  "groupChat.history": "그룹 대화",
  "groupChat.newConversation": "새 대화",
  "groupChat.noConversations": "아직 대화가 없습니다.",
  "groupChat.deleteConversationConfirm":
    "이 대화와 모든 메시지를 삭제할까요? 되돌릴 수 없습니다.",
  "groupChat.deleteAllConversations": "모든 대화 삭제",
  "groupChat.deleteAllConversationsConfirm":
    "이 그룹의 모든 대화와 메시지를 삭제할까요? 진행 중인 응답은 중지됩니다. 되돌릴 수 없습니다.",
  "groupDialog.createTitle": "새 에이전트 그룹",
  "groupDialog.editTitle": "그룹 설정",
  "groupDialog.description":
    "함께 일할 에이전트를 선택하세요. 코디네이터가 계획을 세우고 멤버에게 작업을 맡깁니다.",
  "groupDialog.name": "그룹 이름",
  "groupDialog.namePlaceholder": "예: 제품 출시 팀",
  "groupDialog.groupDescription": "설명",
  "groupDialog.descriptionPlaceholder": "이 그룹이 돕는 일 (선택 사항)",
  "groupDialog.members": "멤버",
  "groupDialog.membersHint":
    "{count}개 선택됨 · 에이전트를 2개에서 {max}개까지 선택",
  "groupDialog.coordinator": "코디네이터",
  "groupDialog.chooseCoordinator": "코디네이터 선택",
  "groupDialog.coordinatorHint":
    "코디네이터는 사용자와 대화하고 계획을 세워 다른 멤버에게 작업을 맡깁니다.",
  "groupDialog.rolesFromProfile":
    "각 에이전트의 역할은 프로필의 ‘역할 및 전문 분야’에서 가져옵니다. 에이전트 화면에서 수정하세요.",
  "groupDialog.missingRoles":
    "역할 설명 없음: {names}. 코디네이터가 작업을 잘못 배정할 수 있습니다.",
  "groupDialog.save": "변경 사항 저장",
  "groupDialog.create": "그룹 만들기",
  "groupDialog.delete": "그룹 삭제",
  "groupDialog.deleteTitle": "이 그룹을 삭제할까요?",
  "groupDialog.deleteConfirm":
    "“{name}” 그룹과 모든 대화가 삭제됩니다. 되돌릴 수 없습니다.",
  "groupDialog.saveFailed": "그룹을 저장하지 못했습니다.",
  "groupDialog.deleteFailed": "그룹을 삭제하지 못했습니다.",
  "groupDialog.error.nameRequired": "그룹 이름을 입력하세요.",
  "groupDialog.error.nameTooLong": "최대 {max}자까지 입력할 수 있습니다.",
  "groupDialog.error.descriptionTooLong":
    "최대 {max}자까지 입력할 수 있습니다.",
  "groupDialog.error.membersRange":
    "에이전트를 2개에서 {max}개까지 선택하세요.",
  "groupDialog.error.coordinatorMissing":
    "선택한 멤버 중에서 코디네이터를 고르세요.",
  "settings.notifications": "알림",
  "settings.notificationsDescription": "받고 싶은 업데이트를 선택하세요.",
  "settings.emailSummary": "이메일 활동 요약",
  "settings.emailSummaryDescription": "워크스페이스 활동을 간략히 보여줍니다.",
  "settings.productAnnouncements": "제품 공지",
  "settings.productAnnouncementsDescription":
    "새 기능과 릴리스 노트를 알려드립니다.",
  "settings.notIssued": "메모리에서 발급됨",
  "settings.uiSessionOnly": "메모리 내에서만",
  "settings.securityNotice":
    "현재 역할에서는 보안 설정을 보기만 할 수 있습니다. 변경이 필요하면 관리자에게 문의하세요.",
  "settings.twoFactorTitle": "2단계 인증",
  "settings.twoFactorDescription":
    "인증 앱의 코드를 사용해 추가 보안을 설정하세요.",
  "settings.twoFactorEnabled": "활성화됨",
  "settings.twoFactorDisabled": "비활성화됨",
  "settings.twoFactorEnable": "2단계 인증 활성화",
  "settings.twoFactorDisable": "2단계 인증 비활성화",
  "settings.twoFactorLoading": "로딩 중...",
  "settings.twoFactorRetry": "다시 시도",
  "settings.twoFactorUnavailable": "사용 불가",
  "settings.twoFactorSetupTitle": "2단계 인증 설정",
  "settings.twoFactorSetupInstructions":
    "인증 앱으로 QR 코드를 스캔하거나 설정 키를 수동 입력하세요.",
  "settings.twoFactorManualKey": "수동 설정 키",
  "settings.twoFactorCopy": "복사",
  "settings.twoFactorCopied": "복사됨",
  "settings.twoFactorCopyFailed": "설정 키를 복사할 수 없습니다.",
  "settings.twoFactorCode": "6자리 인증 코드",
  "settings.twoFactorEnableConfirm": "확인하고 활성화",
  "settings.twoFactorDisableTitle": "이중 인증 비활성화",
  "settings.twoFactorDisableInstructions":
    "인증 앱에서 현재 코드를 입력하여 확인하세요.",
  "settings.twoFactorDisableConfirm": "확인하고 비활성화",
  "settings.twoFactorCancel": "취소",
  "settings.twoFactorInvalidCode":
    "인증 코드가 올바르지 않거나 만료되었거나 인증 요청이 만료되었습니다. 필요 시 다시 로그인하세요.",
  "settings.twoFactorStatusLoadError": "보안 상태를 불러올 수 없습니다.",
  "settings.twoFactorSetupError": "이중 인증 설정을 시작할 수 없습니다.",
  "settings.twoFactorGenericError": "보안 설정을 업데이트할 수 없습니다.",
  "settings.twoFactorLoginTitle": "본인 확인",
  "settings.twoFactorLoginDescription":
    "인증 앱에서 6자리 코드를 입력하세요. 이 로그인 인증 요청은 곧 만료됩니다.",
  "settings.twoFactorVerify": "확인",
  "settings.twoFactorVerifying": "확인 중...",
  "settings.twoFactorBackToLogin": "비밀번호 로그인으로 돌아가기",
  "settings.sessionStarted": "세션 시작 {time}",
  "settings.apiTarget": "API 대상",
  "settings.profileTodoShort": "프로필 페이지에서 상세 정보를 수정하세요.",
  "settings.accountDetails": "계정 프로필 정보입니다.",
  "settings.notificationsPrompt": "받을 업데이트를 선택하세요.",
  "settings.emailSummaryLabel": "이메일 활동 요약",
  "settings.emailSummaryHelp": "워크스페이스 활동을 간략히 보여줍니다.",
  "settings.productAnnouncementsLabel": "제품 공지",
  "settings.productAnnouncementsHelp":
    "새 워크스페이스 기능과 릴리스 노트입니다.",
  "settings.securityBoundary": "인증된 보안 경계",
  "dashboard.quick.heading": "빠른 작업",
  "dashboard.metric.trend.sessions": "-2.4%",
  "settings.title": "설정",
  "settings.subtitle": "프로필, 환경설정, 세션 보안을 관리하세요.",
  "settings.general": "일반",
  "settings.profile": "프로필",
  "settings.language": "언어",
  "settings.security": "보안 및 세션",
  "shell.collapseNavigation": "네비게이션 접기",
  "shell.expandNavigation": "네비게이션 펼치기",
  "nav.tenants": "테넌트",
  "nav.notifications": "알림",
  "nav.statistics": "통계",
  "statistics.title": "통계",
  "statistics.period": "기간",
  "statistics.days": "{days}일",
  "statistics.kpi.aiRequests": "AI 사용 횟수",
  "statistics.kpi.activeUsers": "AI 사용자",
  "statistics.kpi.cost": "예상 모델 비용",
  "statistics.kpi.newMembers": "새 구성원",
  "statistics.costHint": "모델별 가격 기준 추정, 세금 별도.",
  "statistics.change": "이전 {days}일 대비 {change}",
  "statistics.noPrevious": "이전 기간 데이터 없음",
  "statistics.daily.title": "일별 AI 사용 횟수",
  "statistics.daily.description":
    "에이전트의 모델 호출(채팅 답변, 음성, 평가, 제품 기능)마다 1회.",
  "statistics.daily.empty": "이 기간에 AI 사용이 없습니다.",
  "statistics.topAgents": "가장 많이 사용된 에이전트",
  "statistics.topPeople": "AI를 가장 많이 사용한 사람",
  "statistics.requestsShort": "{count}회",
  "statistics.deletedAgent": "삭제된 에이전트",
  "statistics.unknownPerson": "삭제된 사용자",
  "statistics.noTop": "아직 데이터가 없습니다.",
  "statistics.members.title": "요금제별 구성원",
  "statistics.members.description": "활성 구성원 {count}명",
  "statistics.plan.free": "무료",
  "statistics.support.title": "지원 요청",
  "statistics.support.waiting": "대기 중",
  "statistics.support.opened": "기간 내 새 요청",
  "statistics.support.closed": "기간 내 종료",
  "statistics.support.open": "지원 관리 열기",
  "statistics.loadFailed": "통계를 불러올 수 없습니다.",
  "dashboard.aiActivity.title": "AI 활동",
  "dashboard.aiActivity.description":
    "최근 {days}일 동안 이 워크스페이스의 모델 사용.",
  "dashboard.aiActivity.open": "통계 보기",
  "agents.page.channels": "채널",
  "nav.inbox": "고객 받은편지함",
  "notifications.customerHandoffTitle": "{customer} 님이 상담원을 기다립니다",
  "notifications.channelConnectedTitle":
    "{page} 페이지가 {agent}에 연결되었습니다",
  "channels.title": "메시징 채널",
  "channels.description":
    "에이전트가 Telegram과 Facebook Messenger에서 고객에게 답합니다. 고객에게 상담원이 필요하면 대화가 고객 받은편지함으로 이동합니다.",
  "channels.connect": "채널 연결",
  "channels.empty":
    "아직 채널이 없습니다. Telegram 봇이나 Facebook 페이지를 연결하면 에이전트가 고객에게 답합니다.",
  "channels.kind.Telegram": "Telegram",
  "channels.kind.Messenger": "Messenger",
  "channels.enabled": "켜짐",
  "channels.paused": "일시 중지",
  "channels.lastEvent": "최근 메시지 {time}",
  "channels.noEvents": "아직 메시지 없음",
  "channels.owner": "연결한 사람: {name}",
  "channels.lastError": "최근 전송 오류: {error}",
  "channels.handoff": "인계 대상",
  "channels.handoffEveryone": "받은편지함 사용자 모두",
  "channels.pause": "일시 중지",
  "channels.resume": "다시 켜기",
  "channels.remove": "채널 삭제",
  "channels.actions": "채널 작업",
  "channels.saved": "저장했습니다",
  "channels.saveFailed": "채널을 저장할 수 없습니다.",
  "channels.removed": "채널을 삭제했습니다",
  "channels.loadFailed": "채널을 불러올 수 없습니다.",
  "channels.safety":
    "채널에서 에이전트는 자신의 지식과 웹 검색만 사용합니다. 온톨로지 데이터를 읽거나 작업·플러그인을 실행하거나 고객을 기억하지 않습니다. 채널을 연결한 사람의 권한과 AI 한도로 실행됩니다.",
  "channels.removeTitle": "{name}을(를) 삭제할까요?",
  "channels.removeDescription":
    "에이전트가 이 채널에서 답변을 멈추고, 채널의 대화가 삭제됩니다.",
  "channels.connected": "{name}을(를) 연결했습니다",
  "channels.dialog.title": "채널 연결",
  "channels.dialog.description":
    "앱을 선택하고 토큰을 붙여 넣으세요. 토큰은 암호화되며 다시 표시되지 않습니다.",
  "channels.dialog.app": "앱",
  "channels.unavailable.telegram":
    "서버에 아직 Telegram 메시지를 받을 공개 주소가 없습니다.",
  "channels.unavailable.messenger":
    "서버에 아직 Messenger가 설정되지 않았습니다(Meta 앱 시크릿과 확인 토큰).",
  "channels.telegram.step1":
    "Telegram에서 @BotFather를 열고 /newbot을 보내세요.",
  "channels.telegram.step2":
    "봇 이름과 ‘bot’으로 끝나는 사용자 이름을 정하세요.",
  "channels.telegram.step3":
    "BotFather가 보낸 토큰(123456789:AA… 형태)을 복사해 아래에 붙여 넣으세요.",
  "channels.messenger.step1":
    "서버 관리자가 Meta for Developers에서 앱의 Messenger 웹훅을 아래 주소로 설정하고 messages를 구독합니다.",
  "channels.messenger.step2":
    "앱의 Messenger 설정에서 페이지 액세스 토큰을 생성하세요.",
  "channels.messenger.step3":
    "페이지 ID(페이지 정보에 있음)와 토큰을 아래에 입력하세요.",
  "channels.messenger.webhook": "웹훅 주소:",
  "channels.messenger.pageId": "페이지 ID",
  "channels.telegram.token": "봇 토큰",
  "channels.messenger.token": "페이지 액세스 토큰",
  "channels.invalidPageId": "페이지 ID는 숫자만 입력합니다.",
  "channels.invalidToken": "이 앱의 토큰 형식이 아닙니다.",
  "channels.tokenHint": "연결할 때 앱에서 확인합니다.",
  "channels.link.mode": "연결 방법",
  "channels.link.modeLink": "링크 보내기",
  "channels.link.modePaste": "토큰 붙여넣기",
  "channels.link.intro":
    "이 링크를 페이지 소유자에게 보내세요. 소유자가 Facebook에 로그인해 페이지를 고릅니다. 비밀번호나 토큰은 필요 없습니다.",
  "channels.link.create": "연결 링크 만들기",
  "channels.link.reconnect": "재연결 링크 만들기",
  "channels.link.reconnectNote":
    "이 에이전트에는 이미 페이지가 있습니다. 새 링크는 그 페이지만 다시 연결하고 접근 권한을 바꿉니다. 대화와 설정은 유지됩니다.",
  "channels.link.urlLabel": "연결 링크",
  "channels.link.copy": "링크 복사",
  "channels.link.copied": "링크를 복사했습니다",
  "channels.link.copyFailed":
    "링크를 복사하지 못했습니다. 선택해서 직접 복사해 주세요.",
  "channels.link.expires": "한 번만, {time}까지 사용할 수 있습니다.",
  "channels.link.shownOnce":
    "이 링크는 지금만 표시됩니다. 잃어버리면 새 링크를 만드세요. 이전 링크는 더 이상 작동하지 않습니다.",
  "channels.link.pending": "고객의 연결을 기다리는 중",
  "channels.link.pendingDetail": "{name}님이 만든 링크, {time}까지 유효",
  "channels.link.revoke": "취소",
  "channels.link.revoked": "링크를 취소했습니다",
  "channels.link.failed": "링크를 만들지 못했습니다.",
  "channels.link.unavailable":
    "서버에 Facebook 연결이 아직 설정되지 않았습니다. 토큰을 붙여넣어 주세요.",
  "channels.link.done": "완료",
  "inbox.title": "고객 받은편지함",
  "inbox.filters": "대화",
  "inbox.filter.needsPerson": "상담원 필요",
  "inbox.filter.agent": "에이전트 응답 중",
  "inbox.filter.closed": "종료됨",
  "inbox.filter.all": "전체",
  "inbox.search": "고객 또는 메시지 검색",
  "inbox.loadFailed": "받은편지함을 불러올 수 없습니다.",
  "inbox.emptyNeedsPerson": "상담원을 기다리는 고객이 없습니다.",
  "inbox.empty": "대화가 없습니다.",
  "inbox.pick": "대화를 선택하면 볼 수 있습니다.",
  "inbox.waiting": "답변 대기 중",
  "inbox.back": "대화 목록",
  "inbox.sendFailed": "메시지를 보낼 수 없습니다.",
  "inbox.status.Agent": "에이전트 응답 중",
  "inbox.status.Human": "상담원 처리 중",
  "inbox.status.Closed": "종료됨",
  "inbox.assignee": "담당: {name}",
  "inbox.reason": "인계 사유: {reason}",
  "inbox.takeOver": "인계받기",
  "inbox.returnToAgent": "에이전트에게 돌려주기",
  "inbox.close": "종료",
  "inbox.windowClosed":
    "Messenger에서는 고객의 마지막 메시지 후 24시간 동안만 답할 수 있습니다.",
  "inbox.reply": "답장",
  "inbox.replyPlaceholder": "답장을 입력하세요…",
  "inbox.replyHint": "답장하면 이 대화의 에이전트가 일시 중지됩니다.",
  "inbox.lastCustomerMessage": "고객의 마지막 메시지 {time}",
  "inbox.send": "보내기",
  "inbox.author.customer": "고객",
  "inbox.author.agent": "에이전트",
  "inbox.author.staff": "동료",
  "inbox.failed": "전송 실패",
  "inbox.failure.token":
    "채널 연결이 더 이상 유효하지 않습니다(토큰 변경 또는 만료). 채널을 다시 연결하세요",
  "inbox.failure.blocked": "고객이 이 채널을 차단했거나 메시지를 받지 않습니다",
  "inbox.failure.rateLimited":
    "너무 빠르게 보내 잠시 차단되었습니다. 몇 분 후 다시 시도하세요",
  "inbox.failure.window":
    "고객의 마지막 메시지 후 24시간이 지나 Messenger에서 더 이상 답장할 수 없습니다",
  "inbox.failure.network":
    "플랫폼에 연결할 수 없습니다. 나중에 다시 시도하세요",
  "inbox.failure.rejected": "플랫폼이 메시지를 거부했습니다",
  "inbox.attachment": "[고객이 파일 또는 스티커를 보냈습니다]",
  "inbox.attachmentPreview": "[첨부 파일]",
  "inbox.fileNotKept.Unsupported":
    "저장되지 않음: 이 종류의 파일은 여기서 열 수 없습니다",
  "inbox.fileNotKept.TooLarge": "저장되지 않음: 10MB 초과",
  "inbox.fileNotKept.Failed": "저장되지 않음: 다운로드 실패",
  "inbox.fileKind.photo": "사진",
  "inbox.fileKind.file": "파일",
  "inbox.fileKind.sticker": "스티커",
  "inbox.fileKind.video": "동영상",
  "inbox.fileKind.audio": "오디오",
  "inbox.fileKind.voice": "음성 메시지",
  "inbox.handoff.agentAsked": "에이전트가 상담원을 요청했습니다",
  "inbox.handoff.empty": "에이전트가 답하지 않았습니다",
  "inbox.handoff.noModel": "에이전트에 답변할 모델이 없습니다",
  "inbox.handoff.allowance": "채널을 연결한 사람의 AI 한도를 모두 사용했습니다",
  "inbox.handoff.ownerAccess":
    "채널을 연결한 사람이 더 이상 에이전트를 사용할 수 없습니다",
  "inbox.handoff.agentUnavailable": "에이전트를 더 이상 사용할 수 없습니다",
  "inbox.handoff.retries": "여러 번 시도했지만 에이전트가 답하지 못했습니다",
  "inbox.handoff.failed": "에이전트가 답하지 못했습니다({code})",
  "inbox.note.tookOver": "{name} 님이 인계받았습니다",
  "inbox.note.returned": "{name} 님이 에이전트에게 돌려주었습니다",
  "inbox.note.closed": "{name} 님이 대화를 종료했습니다",
  "inbox.handoff.pageReply": "페이지 받은편지함에서 답장했습니다",
  "inbox.author.page": "페이지 받은편지함",
  "inbox.customerFallback": "{app} 고객 …{ref}",
  "nav.auditLogs": "감사 로그",
  "profile.title": "내 프로필",
  "profile.fullName": "성명",
  "profile.unknownUser": "인증된 사용자",
  "profile.saved": "프로필이 업데이트되었습니다.",
  "profile.saveFailed": "프로필을 업데이트할 수 없습니다.",
  "profile.passwordTitle": "비밀번호 변경",
  "profile.passwordDescription": "현재 비밀번호로 새 비밀번호를 설정하세요.",
  "profile.currentPassword": "현재 비밀번호",
  "profile.newPassword": "새 비밀번호",
  "profile.changePassword": "비밀번호 변경",
  "profile.passwordLength": "새 비밀번호는 최소 8자 이상이어야 합니다.",
  "profile.passwordSaved": "비밀번호가 변경되었습니다.",
  "profile.passwordFailed": "비밀번호를 변경할 수 없습니다.",
  "profile.signOutTitle": "이 세션 종료",
  "profile.signOutDescription":
    "이 기기에서 Lumora에서 로그아웃합니다. 다시 사용하려면 로그인해야 합니다.",
  "tenants.title": "테넌트 관리",
  "tenants.subtitle":
    "테넌트 식별 정보, 접근 모드, 브랜드 및 관련 기록을 확인하세요.",
  "tenants.createDescription":
    "테넌트 이름을 정하고, 가입할 수 있는 대상과 테넌트가 열리는 도메인을 추가하세요.",
  "tenants.loading": "현재 테넌트를 확인 중입니다…",
  "tenants.loadFailed": "현재 테넌트를 확인할 수 없습니다.",
  "tenants.resolveFallback":
    "이 호스트는 활성 테넌트에 매핑되어 있지 않습니다. 이 계정에 선택된 테넌트를 표시합니다.",
  "tenants.retry": "다시 시도",
  "tenants.host": "현재 호스트",
  "tenants.primaryDomain": "기본 도메인",
  "tenants.tenantId": "테넌트 ID",
  "tenants.notConfigured": "설정되지 않음",
  "tenants.membershipUnavailable":
    "백엔드에서 활성 테넌트 멤버십이 반환되지 않았습니다.",
  "tenants.membershipsTitle": "내 테넌트 멤버십",
  "tenants.membershipsDescription":
    "백엔드에서 반환된 활성 멤버십 간에만 전환할 수 있습니다.",
  "tenants.current": "현재",
  "tenants.switch": "전환",
  "tenants.search": "테넌트 검색",
  "tenants.listTitle": "테넌트",
  "tenants.overview": "개요",
  "tenants.backToList": "테넌트 목록으로 돌아가기",
  "tenants.listEmpty": "검색 조건에 맞는 테넌트가 없습니다.",
  "tenants.emptyTitle": "선택된 테넌트가 없습니다",
  "tenants.emptyDescription":
    "목록에서 테넌트를 선택하거나 새로 만들어 시작하세요.",
  "tenants.edit": "테넌트 편집",
  "tenants.activate": "활성화",
  "tenants.deactivate": "비활성화",
  "tenants.accessPublicHelp":
    "누구나 이 테넌트에 설정된 도메인에서 가입할 수 있습니다.",
  "tenants.accessPrivateHelp":
    "활성 멤버십이 있는 사용자만 로그인할 수 있습니다.",
  "tenants.registrationPrivate":
    "이 테넌트는 비공개입니다. 접근이 필요하면 관리자에게 문의하세요.",
  "tenants.registrationUnavailable":
    "이 호스트는 활성 공개 테넌트에 매핑되어 있지 않아 자체 등록이 불가능합니다.",
  "tenants.resolvingTenant": "테넌트 접근 권한을 확인 중입니다…",
  "tenants.validationFailed": "테넌트 정보를 확인하고 다시 시도하세요.",
  "tenants.saveFailed": "테넌트를 저장할 수 없습니다.",
  "tenants.tenantCreated": "테넌트가 생성되었습니다.",
  "tenants.tenantUpdated": "테넌트가 업데이트되었습니다.",
  "tenants.tenantDeactivated": "테넌트가 비활성화되었습니다.",
  "tenants.domainSection": "도메인",
  "tenants.addDomain": "도메인 추가",
  "tenants.hostName": "호스트 이름",
  "tenants.domainEmpty": "설정된 도메인이 없습니다.",
  "tenants.domainAdded": "도메인이 추가되었습니다.",
  "tenants.domainUpdated": "도메인이 업데이트되었습니다.",
  "tenants.domainRemoved": "도메인이 삭제되었습니다.",
  "tenants.domainSaveFailed": "도메인을 저장할 수 없습니다.",
  "tenants.removeDomain": "도메인 삭제",
  "tenants.primary": "기본",
  "tenants.setPrimary": "기본으로 설정",
  "tenants.membersSection": "멤버십",
  "tenants.addMember": "멤버 추가",
  "tenants.accountDeactivated": "계정 비활성화됨",
  "tenants.membersAdded": "{count}명을 추가했습니다.",
  "tenants.addMembersCount": "{count}개 추가",
  "tenants.noCandidates": "찾은 계정이 없습니다.",
  "tenants.searchAccounts": "이름 또는 이메일로 계정 검색…",
  "tenants.addPeople": "사람 추가",
  "tenants.memberEmail": "기존 사용자 이메일",
  "tenants.memberEmpty": "설정된 멤버십이 없습니다.",
  "tenants.memberAdded": "멤버가 추가되었습니다.",
  "tenants.memberUpdated": "멤버십이 업데이트되었습니다.",
  "tenants.memberRemoved": "멤버가 삭제되었습니다.",
  "tenants.memberSaveFailed": "이 멤버십을 업데이트할 수 없습니다.",
  "tenants.invited": "초대됨",
  "tenants.suspended": "일시 중지됨",
  "tenants.removed": "삭제됨",
  "tenants.defaultTenant": "기본",
  "tenants.makeDefault": "기본으로 설정",
  "tenants.suspend": "일시 중지",
  "tenants.activateMember": "멤버십 활성화",
  "tenants.removeMember": "멤버 삭제",
  "tenants.pendingVerification":
    "사용자가 이메일을 확인할 때까지 대기 중입니다.",
  "tenants.verified": "확인됨",
  "tenants.unverified": "미확인",
  "tenants.confirmDeactivateTitle": "테넌트를 비활성화하시겠습니까?",
  "tenants.confirmDeactivateDescription":
    "이 작업은 테넌트가 다시 활성화될 때까지 새 로그인 및 테넌트 접근을 차단합니다.",
  "tenants.confirmDeactivate": "테넌트 비활성화",
  "tenants.create": "테넌트 생성",
  "tenants.name": "이름",
  "tenants.slug": "슬러그",
  "tenants.displayName": "표시 이름",
  "tenants.description": "설명",
  "tenants.accessMode": "접근 모드",
  "tenants.logo": "테넌트 로고",
  "tenants.logoContainer": "로고 Blob 컨테이너",
  "tenants.logoBlobName": "로고 Blob 이름",
  "tenants.primaryColor": "기본 색상",
  "tenants.metadata": "메타데이터 JSON",
  "tenants.metadataHint":
    "테넌트 메타데이터로 저장할 JSON 객체입니다. 선택 사항입니다.",
  "tenants.agentTab": "에이전트",
  "tenants.agentLoading": "에이전트 설정을 불러오는 중…",
  "tenants.agentLoadFailed": "에이전트 설정을 불러오지 못했습니다.",
  "tenants.agentRetry": "다시 시도",
  "tenants.agentSaveFailed": "저장하지 못했습니다. 다시 시도하세요.",
  "tenants.agentCategories": "에이전트 카테고리",
  "tenants.agentCategoriesHint":
    "이 테넌트의 에이전트를 분류하는 카테고리이며, 표시 순서대로 정렬됩니다.",
  "tenants.agentNoCategories":
    "카테고리가 없습니다. 에이전트는 미분류로 남습니다.",
  "tenants.agentCategoryName": "카테고리 이름",
  "tenants.agentCount": "에이전트 {count}개",
  "tenants.agentNew": "새 항목",
  "tenants.agentMoveUp": "위로 이동",
  "tenants.agentMoveDown": "아래로 이동",
  "tenants.agentNewCategory": "새 카테고리 이름",
  "tenants.agentAdd": "추가",
  "tenants.agentRemovedWarning": "에이전트 {count}개가 미분류가 됩니다.",
  "tenants.agentUnsaved": "저장하지 않은 변경 사항이 있습니다.",
  "tenants.agentDiscard": "변경 취소",
  "tenants.agentSaveCategories": "카테고리 저장",
  "tenants.agentFunctions": "함수 도구",
  "tenants.agentFunctionsHint":
    "이 테넌트의 에이전트가 호출할 수 있는 도구입니다. 여기서 끈 도구는 에이전트에 남지만 더 이상 사용되지 않습니다.",
  "tenants.agentNoFunctions": "제공되는 도구가 없습니다.",
  "tenants.agentAllowAll": "나중에 추가되는 도구를 포함해 모든 도구 허용",
  "tenants.agentNoToolsWarning":
    "도구를 선택하지 않으면 에이전트는 지침만으로 답합니다.",
  "tenants.agentFunctionsUnsaved": "저장하지 않은 변경 사항이 있습니다.",
  "tenants.agentSaveFunctions": "도구 저장",
  "tenants.agentTooMany": "테넌트당 카테고리는 최대 50개입니다.",
  "tenants.agentNameInvalid": "각 카테고리에는 60자 이내의 이름이 필요합니다.",
  "tenants.agentNameDuplicate": "카테고리 이름은 한 번만 사용할 수 있습니다.",
  "agents.categoryNone": "카테고리 없음",
  "agents.functionNotOffered": "더 이상 제공되지 않음",
  "nav.departments": "부서",
  "nav.emailTemplates": "이메일 템플릿",
  "profile.avatar": "프로필 사진",
  "branding.upload": "이미지 업로드",
  "branding.replace": "바꾸기",
  "branding.remove": "삭제",
  "branding.avatarHint": "PNG, JPEG 또는 WebP. 보여 줄 부분을 직접 고릅니다.",
  "branding.logoHint": "PNG, JPEG 또는 WebP (투명 배경 권장).",
  "branding.unsupported": "PNG, JPEG 또는 WebP 이미지를 선택하세요.",
  "branding.crop.title": "사진 조정",
  "branding.crop.description":
    "드래그해 사진을 옮기고 슬라이더로 확대하세요. 원 안이 다른 사람에게 보입니다.",
  "branding.crop.area":
    "사진 영역. 화살표 키로 옮기고 + 또는 −로 확대·축소합니다.",
  "branding.crop.zoom": "확대/축소",
  "branding.crop.zoomIn": "확대",
  "branding.crop.zoomOut": "축소",
  "branding.crop.save": "사진 저장",
  "branding.tooLarge": "크기를 줄여도 이미지가 너무 큽니다(최대 1MB).",
  "branding.uploadFailed": "이미지를 업로드하지 못했습니다.",
  "branding.removeFailed": "이미지를 삭제하지 못했습니다.",
  "tenants.hostNames": "호스트 이름",
  "tenants.hostNamesHelp":
    "이 워크스페이스를 여는 모든 주소(예: localhost, 스테이징). 첫 번째가 기본입니다. 나중에 도메인에서 더 추가할 수 있습니다.",
  "tenants.hostNamesInvalid":
    "호스트 이름은 staging.example.com 또는 localhost 형식이어야 합니다.",
  "tenants.primaryIs": "기본: {host}",
  "tenants.emailLanguage": "이메일 언어",
  "tenants.emailLanguageHelp":
    "템플릿이 번역되어 있으면 이 언어로, 아니면 영어로 이메일을 보냅니다.",
  "departments.subtitle":
    "워크스페이스 구성원을 부서로 나눕니다. 한 사람이 여러 부서에 속할 수 있습니다.",
  "departments.create": "부서 추가",
  "departments.createTitle": "부서 추가",
  "departments.editTitle": "부서 편집",
  "departments.editorDescription":
    "부서는 다른 부서 아래에 원하는 만큼 둘 수 있습니다.",
  "departments.name": "이름",
  "departments.nameRequired": "이름을 입력하세요.",
  "departments.parent": "상위 부서",
  "departments.topLevel": "없음(최상위)",
  "departments.description": "설명",
  "departments.saveFailed": "부서를 저장하지 못했습니다.",
  "departments.saved": "부서를 저장했습니다.",
  "departments.deleted": "부서를 삭제했습니다.",
  "departments.deleteFailed": "부서를 삭제하지 못했습니다.",
  "departments.deleteHint":
    "소속 {count}건이 해제되며, 구성원은 워크스페이스에 남습니다. 이 부서에 공유된 에이전트, 온톨로지, 지원 규칙은 더 이상 공유되지 않습니다.",
  "departments.deleteHasChildren": "먼저 하위 부서를 이동하거나 삭제하세요",
  "departments.edit": "편집",
  "departments.addChild": "하위 부서 추가",
  "departments.addMembers": "구성원 추가",
  "departments.addMembersTitle": "{name}에 구성원 추가",
  "departments.addMembersDescription":
    "워크스페이스 구성원을 검색해 필요한 만큼 선택하세요.",
  "departments.addCount": "{count}명 추가",
  "departments.addFailed": "구성원을 추가하지 못했습니다.",
  "departments.membersAdded": "{count}명을 추가했습니다.",
  "departments.searchPeople": "이름 또는 이메일로 검색",
  "departments.searchMembers": "구성원 검색",
  "departments.selected": "선택한 구성원",
  "departments.unselect": "선택 해제",
  "departments.noMatches": "검색과 일치하는 사람이 없습니다.",
  "departments.everyoneAdded":
    "모두 이미 부서가 있습니다. 이동하려면 위 스위치를 켜세요.",
  "departments.noMembers": "이 부서에는 아직 아무도 없습니다.",
  "departments.empty": "부서가 아직 없습니다.",
  "departments.startHint": "첫 부서를 만들어 구성원을 나누세요.",
  "departments.loadFailed": "부서를 불러오지 못했습니다.",
  "departments.retry": "다시 시도",
  "departments.memberCount": "구성원 {count}명",
  "departments.childCount": "하위 부서 {count}개",
  "departments.person": "구성원",
  "departments.addedAt": "추가일",
  "departments.removeMember": "부서에서 제외",
  "departments.removeConfirm":
    "{person}님이 {name}에서 제외됩니다. 워크스페이스와 다른 부서에는 남습니다.",
  "departments.remove": "제외",
  "departments.removeFailed": "이 구성원을 제외하지 못했습니다.",
  "emailTemplates.subtitle":
    "Lumora가 보내는 모든 이메일을 언어별로, 이 워크스페이스 전용 버전과 함께 관리합니다.",
  "emailTemplates.scope": "적용 대상",
  "emailTemplates.scopeTenant": "이 워크스페이스",
  "emailTemplates.scopeDefault": "플랫폼 기본값",
  "emailTemplates.scopeTenantHint":
    "여기서의 변경은 이 워크스페이스에만 적용됩니다. 변경하지 않은 언어는 플랫폼 기본값을 사용합니다.",
  "emailTemplates.scopeDefaultHint":
    "자체 버전이 없는 모든 워크스페이스가 사용하는 기본값입니다.",
  "emailTemplates.search": "템플릿 검색",
  "emailTemplates.template": "템플릿",
  "emailTemplates.languages": "언어",
  "emailTemplates.status": "상태",
  "emailTemplates.lastModified": "마지막 수정",
  "emailTemplates.open": "열기",
  "emailTemplates.noMatches": "검색과 일치하는 템플릿이 없습니다.",
  "emailTemplates.loadFailed": "이메일 템플릿을 불러오지 못했습니다.",
  "emailTemplates.retry": "다시 시도",
  "emailTemplates.customisedCount": "{count}개 언어 사용자 지정",
  "emailTemplates.draftCount": "게시되지 않은 초안 {count}개",
  "emailTemplates.usesDefault": "플랫폼 기본값 사용",
  "emailTemplates.usesBuiltIn": "기본 제공 내용 사용",
  "emailTemplates.unpublishedChanges": "게시되지 않은 변경",
  "emailTemplates.state.BuiltIn": "기본 제공",
  "emailTemplates.state.Inherited": "기본값",
  "emailTemplates.state.Draft": "초안",
  "emailTemplates.state.Published": "게시됨",
  "emailTemplates.back": "이메일 템플릿으로 돌아가기",
  "emailTemplates.useDefault": "기본값 사용",
  "emailTemplates.useDefaultHint":
    "이 워크스페이스의 {language} 버전과 기록이 삭제되고 플랫폼 기본값을 다시 사용합니다.",
  "emailTemplates.usingDefault": "이 언어는 다시 기본값을 사용합니다.",
  "emailTemplates.discard": "취소",
  "emailTemplates.saveDraft": "초안 저장",
  "emailTemplates.publish": "게시",
  "emailTemplates.draftSaved": "초안을 저장했습니다.",
  "emailTemplates.published": "게시했습니다. 새 이메일은 이 버전을 사용합니다.",
  "emailTemplates.draftDiscarded": "초안을 취소했습니다.",
  "emailTemplates.restored":
    "해당 버전을 초안으로 가져왔습니다. 사용하려면 게시하세요.",
  "emailTemplates.saveFailed": "템플릿을 저장하지 못했습니다.",
  "emailTemplates.unsaved": "저장하지 않은 변경",
  "emailTemplates.workspaceLanguage":
    "이 워크스페이스의 이메일은 번역이 있으면 {language}로 보내집니다.",
  "emailTemplates.languageHint":
    "이메일은 워크스페이스 이메일 언어로(번역이 없으면 영어로) 보내집니다.",
  "emailTemplates.tabContent": "내용",
  "emailTemplates.tabPreview": "미리보기 및 테스트",
  "emailTemplates.tabVersions": "버전 기록",
  "emailTemplates.inheritedHint":
    "이 언어는 플랫폼 기본값을 사용 중입니다. 저장하면 이 워크스페이스 전용 버전이 생깁니다.",
  "emailTemplates.builtInHint":
    "이 언어는 Lumora 기본 제공 내용을 사용 중입니다.",
  "emailTemplates.subject": "제목",
  "emailTemplates.preheader": "미리보기 문구",
  "emailTemplates.preheaderHint":
    "받은편지함에서 제목 뒤에 보이는 문구입니다. 비우면 본문 첫 부분이 표시됩니다.",
  "emailTemplates.body": "본문",
  "emailTemplates.bodyHint":
    "메시지만 작성하세요. 공통 레이아웃이 페이지, 카드, 워크스페이스 이름, 바닥글을 추가합니다.",
  "emailTemplates.unknownVariables": "이 이메일의 변수가 아닙니다: {names}",
  "emailTemplates.missingVariables": "이메일에 {names}이(가) 있어야 합니다",
  "emailTemplates.variables": "변수",
  "emailTemplates.clickToInsert": "클릭하여 삽입",
  "emailTemplates.mustAppear": "이메일에 반드시 포함",
  "emailTemplates.required": "항상 값이 있음",
  "emailTemplates.optional": "선택",
  "emailTemplates.desktop": "데스크톱",
  "emailTemplates.mobile": "모바일",
  "emailTemplates.rerender": "다시 렌더링",
  "emailTemplates.previewTitle": "이메일 미리보기",
  "emailTemplates.previewHint":
    "실제 발송과 같은 코드로 오른쪽 샘플 데이터를 사용해 렌더링합니다.",
  "emailTemplates.previewFailed": "미리보기를 렌더링하지 못했습니다.",
  "emailTemplates.sendTest": "테스트 보내기",
  "emailTemplates.recipients": "받는 사람",
  "emailTemplates.addAddress": "주소 추가…",
  "emailTemplates.testHint":
    "최대 5개 주소. 테스트는 샘플 데이터를 사용한 실제 이메일이며 [Test]가 붙습니다.",
  "emailTemplates.deliveryNotConfigured":
    "이 서버에는 이메일 발송이 설정되지 않아 테스트를 보낼 수 없습니다. 미리보기는 사용할 수 있습니다.",
  "emailTemplates.sendTestButton": "테스트 보내기",
  "emailTemplates.testSent": "{count}개 주소로 보냈습니다.",
  "emailTemplates.testFailed": "테스트를 보내지 못했습니다.",
  "emailTemplates.sampleData": "샘플 데이터",
  "emailTemplates.noVersions": "이 언어로 게시된 버전이 아직 없습니다.",
  "emailTemplates.version": "버전",
  "emailTemplates.publishedBy": "게시자",
  "emailTemplates.current": "사용 중",
  "emailTemplates.restoreToDraft": "초안으로 복원",
  "tenants.language.en": "영어",
  "emailTemplates.language.en": "영어",
  "tenants.language.vi": "베트남어",
  "emailTemplates.language.vi": "베트남어",
  "tenants.language.ja": "일본어",
  "emailTemplates.language.ja": "일본어",
  "tenants.language.ko": "한국어",
  "emailTemplates.language.ko": "한국어",
  "tenants.language.zh": "중국어",
  "emailTemplates.language.zh": "중국어",
  "emailTemplates.event.userInvited": "워크스페이스 초대",
  "emailTemplates.event.emailVerification": "이메일 인증 코드",
  "emailTemplates.event.passwordReset": "비밀번호 재설정 코드",
  "departments.includeAssigned": "다른 부서 사람도 표시(이동할 경우)",
  "departments.currentlyIn": "소속: {name}",
  "departments.willTransfer":
    "{count}명이 {name}(으)로 이동하고 현재 부서에서 빠집니다.",
  "departments.membersAddedMoved":
    "{count}명을 추가하고 {moved}명을 이동했습니다.",
  "departments.transfer": "다른 부서로 이동",
  "departments.transferTitle": "{person} 이동",
  "departments.transferDescription":
    "한 사람은 한 부서에만 속하며 {name}에서 빠집니다.",
  "departments.transferTo": "이동할 부서",
  "departments.chooseDepartment": "부서 선택",
  "departments.noOtherDepartments": "다른 부서가 아직 없습니다.",
  "departments.transferFailed": "이동하지 못했습니다.",
  "departments.transferred": "{person}님을 {name}(으)로 이동했습니다.",
  "tenants.members": "멤버",
  "tenants.agents": "에이전트",
  "tenants.domains": "도메인",
  "tenants.jobs": "작업",
  "tenants.deleteBlocked":
    "관련 데이터가 남아 있어 삭제할 수 없습니다. 멤버 {members}명, 에이전트 {agents}개, 도메인 {domains}개, 작업 {jobs}개.",
  "tenants.deleteTitle": "테넌트를 삭제하시겠습니까?",
  "tenants.deleteConfirm": "이 워크스페이스에서 {name}을(를) 삭제하시겠습니까?",
  "tenants.deleteReady": "이 워크스페이스에 연결된 관련 데이터가 없습니다.",
  "tenants.invalidMetadata": "메타데이터는 유효한 JSON 형식이어야 합니다.",
  "tenants.saved":
    "테넌트 관리 기능이 활성화될 때까지 변경 사항은 이 워크스페이스에만 저장됩니다.",
  "tenants.updated": "업데이트됨",
  "tenants.slugExists": "이미 사용 중인 slug입니다.",
  "agents.knowledgeFiles": "지식 파일",
  "agents.knowledgeDescription": "이 에이전트가 참조할 파일을 추가하세요.",
  "agents.uploadFiles": "파일 업로드",
  "agents.fileTypes": "PDF, Word, PowerPoint, Markdown, TXT, JSON",
  "agents.fileUploadApiNote":
    "파일은 비공개로 저장되며, Microsoft Foundry에서 인덱싱을 완료한 후 검색할 수 있습니다.",
  "agents.knowledgeArchived":
    "보관된 에이전트에는 지식 파일을 추가할 수 없습니다. 파일을 추가하려면 에이전트를 복원하세요.",
  "agents.fileUploadQueued":
    "파일을 업로드했습니다. Foundry에서 인덱싱 중입니다.",
  "agents.fileUploadFailed": "파일을 업로드할 수 없습니다.",
  "agents.fileListFailed": "지식 파일의 상태를 불러올 수 없습니다.",
  "agents.knowledgeDelete": "제거",
  "agents.knowledgeDeleteNamed": "에이전트 지식에서 {name} 제거",
  "agents.knowledgeDeleteTitle": "지식 파일 제거",
  "agents.knowledgeDeleteConfirm":
    "에이전트가 더 이상 이 파일을 검색하지 않습니다. 채팅에 첨부된 파일은 그대로 남습니다.",
  "agents.knowledgeDeleteWhileIndexing":
    "인덱싱이 끝난 후에 이 파일을 제거하세요.",
  "agents.knowledgeDeleteFailed":
    "에이전트 지식에서 파일을 제거하지 못했습니다.",
  "agents.noFiles": "추가된 지식 파일이 없습니다.",
  "agents.fileStatusUploaded": "업로드 완료",
  "agents.fileStatusQueued": "대기 중",
  "agents.fileStatusIngesting": "인덱싱 중",
  "agents.fileStatusIndexed": "채팅에서 사용 가능",
  "agents.fileStatusFailed": "인덱싱 실패",
  "agents.fileStatusDeleted": "삭제됨",
  "agents.fileFailure.upload":
    "Microsoft Foundry가 파일을 받지 않았습니다. 관리자가 Foundry 접근 권한을 확인한 뒤 파일을 다시 업로드하세요.",
  "agents.fileFailure.indexing":
    "Foundry가 파일 내용을 읽지 못했습니다. 파일을 확인한 뒤 다시 업로드하세요.",
  "agents.fileFailure.timeout":
    "인덱싱이 너무 오래 걸렸습니다. 파일을 다시 업로드하세요.",
  "agents.fileFailure.notConfigured":
    "Microsoft Foundry 연결이 설정되지 않았습니다. 관리자에게 문의하세요.",
  "agents.fileFailure.storeNotReady":
    "에이전트의 지식 저장소가 아직 준비되지 않았습니다. 몇 분 후 다시 시도하세요.",
  "agents.fileFailure.unsupportedAgent":
    "이 유형의 에이전트는 지식 파일을 사용하지 않습니다.",
  "agents.fileFailure.fileMissing":
    "저장된 파일을 찾을 수 없습니다. 파일을 다시 업로드하세요.",
  "agents.fileFailure.unknown":
    "파일을 인덱싱하지 못했습니다. 파일을 제거한 뒤 다시 업로드하세요.",
  "agents.viewFile": "파일 보기",
  "agents.renameFile": "파일 이름 변경",
  "agents.deleteFile": "파일 제거",
  "agents.fileName": "파일 이름",
  "agents.fileQueued": "로컬 파일",
  "notifications.title": "알림",
  "notifications.subtitle": "계정의 업데이트와 활동을 확인하세요.",
  "notifications.all": "전체",
  "notifications.approvalRequestedTitle": "승인 요청: {summary}",
  "notifications.approvalRequestedBody":
    "{person}님이 {pack}에서 이 작업 실행을 요청했습니다. 팩의 작업 탭에서 승인하거나 거절하세요.",
  "notifications.approvalApprovedTitle": "승인됨: {summary}",
  "notifications.approvalApprovedBody":
    "{person}님이 {pack}에서 요청을 승인했습니다.",
  "notifications.approvalRejectedTitle": "거절됨: {summary}",
  "notifications.approvalRejectedBody":
    "{person}님이 {pack}에서 요청을 거절했습니다.",
  "notifications.unread": "읽지 않음",
  "notifications.markAllRead": "모두 읽음으로 표시",
  "notifications.markRead": "읽음으로 표시",
  "notifications.empty": "이 목록에 표시할 알림이 없습니다.",
  "notifications.loadFailed": "알림을 불러오지 못했습니다.",
  "notifications.welcomeTitle": "Lumora에 오신 것을 환영합니다",
  "notifications.welcomeBody":
    "계정이 준비되었습니다. 학습 워크스페이스를 둘러보세요.",
  "notifications.seeMore": "더 보기",
  "notifications.loadMore": "더 불러오기",
  "notifications.showingCount": "전체 {total}개 중 {loaded}개 표시",
  "notifications.preferencesTitle": "알림 설정",
  "notifications.preferencesDescription":
    "앞으로 알림을 받을 채널을 선택하세요.",
  "audit.title": "감사 로그",
  "audit.subtitle":
    "이 작업 공간의 시스템 활동 및 결제 감사 기록을 검토하세요.",
  "audit.loadFailed": "감사 로그를 불러올 수 없습니다.",
  "audit.retry": "다시 시도",
  "audit.invalidDates": "종료일은 시작일 이후여야 합니다.",
  "audit.source": "로그 출처",
  "audit.source.all": "모든 출처",
  "audit.source.system": "시스템 감사",
  "audit.source.payment": "결제 감사",
  "audit.outcome": "결과",
  "audit.outcome.all": "모든 결과",
  "audit.outcome.succeeded": "성공",
  "audit.outcome.failed": "실패",
  "audit.outcome.denied": "거부됨",
  "audit.outcome.pending": "대기 중",
  "audit.search": "실행자, 작업, 대상 또는 상관 ID 검색",
  "audit.dateFrom": "시작일",
  "audit.dateTo": "종료일",
  "audit.clearFilters": "필터 초기화",
  "audit.systemCount": "시스템 이벤트",
  "audit.paymentCount": "결제 이벤트",
  "audit.exceptionCount": "실패 또는 거부됨",
  "audit.timestamp": "타임스탬프",
  "audit.actor": "실행자",
  "audit.action": "작업",
  "audit.entity": "대상",
  "audit.result": "결과",
  "audit.correlation": "상관 ID",
  "audit.details": "세부 정보 보기",
  "audit.noResults": "필터에 맞는 감사 항목이 없습니다.",
  "audit.systemActor": "시스템 / 익명",
  "audit.tenantId": "테넌트 ID",
  "audit.userId": "사용자 ID",
  "audit.entityType": "대상 유형",
  "audit.entityId": "대상 ID",
  "audit.ipAddress": "IP 주소",
  "audit.userAgent": "사용자 에이전트",
  "audit.metadata": "메타데이터",
  "audit.paymentId": "결제 ID",
  "audit.idempotencyKey": "멱등성 키",
  "audit.fromStatus": "이전 상태",
  "audit.toStatus": "변경 후 상태",
  "audit.message": "메시지",
  "audit.detailTitle": "감사 로그 상세 정보",
  "audit.recordId": "감사 로그 ID",
  "audit.schemaSystem": "AuditLogEntity 필드",
  "audit.schemaPayment": "PaymentAuditLogEntity 필드",
  "audit.paymentStatus.pending": "대기 중",
  "audit.paymentStatus.succeeded": "성공",
  "audit.paymentStatus.failed": "실패",
  "common.close": "닫기",
  "nav.aiModels": "AI 모델",
  "aiModels.eyebrow": "AI 운영",
  "aiModels.title": "모델 배포 카탈로그",
  "aiModels.subtitle":
    "에이전트가 선택할 수 있도록 기존 Microsoft Foundry 배포를 등록하세요.",
  "aiModels.add": "배포 추가",
  "aiModels.loading": "모델 배포를 불러오는 중…",
  "aiModels.loadFailed": "모델 배포를 불러오지 못했습니다.",
  "aiModels.retry": "다시 시도",
  "aiModels.empty":
    "등록된 모델 배포가 없습니다. AI 프로젝트에 설정된 Foundry 배포를 추가하세요.",
  "aiModels.saved": "모델 배포를 저장했습니다.",
  "aiModels.saveFailed": "모델 배포를 저장하지 못했습니다.",
  "aiModels.statusSaved": "모델 배포 상태를 업데이트했습니다.",
  "aiModels.statusSaveFailed": "모델 배포 상태를 변경하지 못했습니다.",
  "aiModels.validationFailed": "강조 표시된 값을 확인하고 다시 시도하세요.",
  "aiModels.filters": "카탈로그 필터",
  "aiModels.filterDescription": "전체 Foundry 배포 카탈로그를 필터링합니다.",
  "aiModels.count": "개 배포",
  "aiModels.all": "전체",
  "aiModels.allTypes": "모든 유형",
  "aiModels.enabledFilter": "활성화 상태",
  "aiModels.visibleToAdmins": "관리자에게 표시",
  "aiModels.visibleToUsers": "사용자에게 표시",
  "aiModels.visible": "표시",
  "aiModels.hidden": "숨김",
  "aiModels.enabled": "활성화",
  "aiModels.disabled": "비활성화",
  "aiModels.default": "기본값",
  "aiModels.agentSelectable": "에이전트 채팅 모델",
  "aiModels.systemInternal": "시스템 / 내부용",
  "aiModels.view": "상세 보기",
  "aiModels.enable": "활성화",
  "aiModels.disable": "비활성화",
  "aiModels.yes": "예",
  "aiModels.no": "아니요",
  "aiModels.notAvailable": "사용할 수 없음",
  "aiModels.adminsShort": "관리자",
  "aiModels.usersShort": "사용자",
  "aiModels.name": "이름",
  "aiModels.displayName": "표시 이름",
  "aiModels.typeLabel": "모델 유형",
  "aiModels.provider": "제공업체",
  "aiModels.modelName": "모델 이름",
  "aiModels.deploymentName": "배포 이름",
  "aiModels.deploymentNameHint":
    "Microsoft Foundry에서 이미 생성한 배포 이름을 정확히 입력하세요.",
  "aiModels.region": "리전",
  "aiModels.version": "버전",
  "aiModels.modelAndDeployment": "모델 / 배포",
  "aiModels.regionAndVersion": "리전 / 버전",
  "aiModels.status": "상태",
  "aiModels.visibility": "표시 범위",
  "aiModels.createdAt": "생성일",
  "aiModels.updatedAt": "수정일",
  "aiModels.isDefault": "기본 배포",
  "aiModels.isEnabled": "활성화됨",
  "aiModels.enabledManagedSeparately": "활성화 상태는 별도로 관리됩니다.",
  "aiModels.identitySection": "배포 정보",
  "aiModels.visibilitySection": "상태 및 표시 범위",
  "aiModels.metadataSection": "카탈로그 메타데이터",
  "aiModels.capabilities": "지원 기능",
  "aiModels.noCapabilities": "설정된 기능 플래그 없음",
  "aiModels.embeddingSystemHint":
    "임베딩 배포는 지식 검색/RAG에 사용되는 내부 시스템 모델입니다. 에이전트의 채팅 모델로 선택할 수 없습니다.",
  "aiModels.advancedOptions": "고급 카탈로그 설정",
  "aiModels.optionalFields": "선택적 카탈로그 항목",
  "aiModels.maxInputTokens": "최대 입력 토큰 수",
  "aiModels.maxOutputTokens": "최대 출력 토큰 수",
  "aiModels.pricingMetadata": "요금 메타데이터 JSON",
  "aiModels.pricingAdvanced": "고급 요금 메타데이터",
  "aiModels.pricingMetadataHint":
    "선택 사항인 고급 메타데이터입니다. 필요한 경우에만 JSON 형식으로 요금 정보를 추가하세요. 배포 등록 시 필수 항목은 아닙니다.",
  "aiModels.modelId": "모델 ID",
  "aiModels.deployment": "배포",
  "aiModels.deploymentHint": "Microsoft Foundry의 정확한 배포 이름입니다.",
  "aiModels.reasoningEffort": "추론 강도",
  "aiModels.reasoningDefault": "모델 기본값",
  "aiModels.reasoningClear": "추론 강도 지우기",
  "aiModels.reasoningHint":
    "추론 모델 전용입니다. 설정하면 에이전트가 temperature를 보내지 않습니다.",
  "aiModels.reasoningWarning":
    "모델마다 받는 수준이 다르며 에이전트 도구와 함께 쓸 수 없는 것도 있습니다. Minimal은 파일 및 코드나 웹 검색이 있으면 실패합니다. 잘못 설정하면 대화에는 답변을 완료할 수 없다고만 표시됩니다. 확실하지 않으면 모델 기본값을 유지하세요.",
  "aiModels.reasoningSummaryHint":
    "생각 요약 표시는 추론 모델에서만 켜세요. 다른 모델은 요청을 거부해 대화가 실패할 수 있습니다.",
  "aiModels.reasoning.None": "없음",
  "aiModels.reasoning.Minimal": "최소",
  "aiModels.reasoning.Low": "낮음",
  "aiModels.reasoning.Medium": "보통",
  "aiModels.reasoning.High": "높음",
  "aiModels.reasoning.XHigh": "매우 높음",
  "aiModels.inputPrice": "입력 (USD / 100만 토큰)",
  "aiModels.cachedInputPrice": "캐시 입력 (USD / 100만 토큰)",
  "aiModels.outputPrice": "출력 (USD / 100만 토큰)",
  "aiModels.pricingSection": "요금",
  "aiModels.pricingHint":
    "공급자 요금표의 가격을 입력하세요. 사용 비용 추정에 쓰이며, 캐시 입력이 비어 있으면 입력 가격으로 계산합니다.",
  "aiModels.priceRequired": "입력 및 출력 가격을 입력하세요.",
  "aiModels.priceInvalid":
    "가격은 0~10,000 사이의 숫자이며 소수점 이하 8자리까지입니다.",
  "aiModels.cachedAboveInput":
    "캐시 입력 가격은 입력 가격보다 높을 수 없습니다.",
  "aiModels.priceColumn": "가격 / 100만 토큰",
  "aiModels.priceInOut": "입력 {input} · 출력 {output}",
  "aiModels.unpriced": "미설정",
  "aiModels.statusSection": "유형 및 상태",
  "aiModels.metadata": "메타데이터 JSON",
  "aiModels.metadataHint":
    "추가 기능 플래그용 선택 JSON입니다. 키, 토큰, 비밀번호, 연결 문자열은 거부됩니다.",
  "aiModels.invalidJson": "올바른 JSON을 입력하세요.",
  "aiModels.secretsNotAllowed":
    "모델 메타데이터에 비밀 정보를 입력할 수 없습니다.",
  "aiModels.createTitle": "모델 배포 추가",
  "aiModels.createDescription":
    "Microsoft Foundry에 이미 있는 배포를 추가해 에이전트가 사용할 수 있게 합니다.",
  "aiModels.editTitle": "모델 배포 편집",
  "aiModels.editDescription":
    "배포 정보와 가격을 업데이트합니다. 사용/중지는 목록에서 바꿉니다.",
  "aiModels.detailsTitle": "AI 모델 배포 상세 정보",
  "aiModels.capability.vision": "비전",
  "aiModels.capability.tools": "도구",
  "aiModels.capability.streaming": "스트리밍",
  "aiModels.capability.jsonMode": "JSON 모드",
  "aiModels.capability.audioInput": "음성 입력",
  "aiModels.capability.audioOutput": "음성 출력",
  "aiModels.type.chat": "채팅",
  "aiModels.type.embedding": "임베딩",
  "aiModels.type.image": "이미지",
  "aiModels.type.transcription": "음성 텍스트 변환",
  "aiModels.type.textToSpeech": "텍스트 음성 변환",
  "aiModels.type.realtimeAudio": "음성 (실시간)",
  "aiModels.type.moderation": "모더레이션",
  "errors.forbiddenTitle": "접근 권한 없음",
  "errors.forbiddenDescription":
    "이 페이지를 볼 권한이 없습니다. 잘못된 것 같으면 관리자에게 문의하세요.",
  "errors.notFoundTitle": "페이지를 찾을 수 없음",
  "errors.notFoundDescription":
    "찾으시는 페이지가 없거나 이동되었을 수 있습니다.",
  "errors.maintenanceTitle": "점검 중",
  "errors.maintenanceDescription":
    "시스템을 개선 중입니다. 잠시 후 다시 확인해 주세요.",
  "errors.maintenanceStatusUnavailable":
    "시스템 상태를 일시적으로 확인할 수 없습니다. 다시 시도해 주세요.",
  "errors.retry": "다시 시도",
  "errors.backDashboard": "대시보드로 돌아가기",
  "errors.startedAt": "시작됨",
  "errors.estimatedEndAt": "예상 종료",
  "dashboard.welcome": "다시 오신 것을 환영합니다, {name}님",
  "dashboard.roles": "내 역할",
  "dashboard.retry": "다시 시도",
  "dashboard.more": "+{count}개 더",
  "dashboard.hint.total": "총 {count}개",
  "dashboard.view.label": "대시보드 보기",
  "dashboard.view.admin": "관리",
  "dashboard.view.member": "내 작업 공간",
  "dashboard.metric.agentsTotal": "에이전트",
  "dashboard.metric.agentsHint": "{count}명 대화 가능",
  "dashboard.metric.agentsFailed": "{count}명 프로비저닝 실패",
  "dashboard.metric.models": "활성화된 AI 모델",
  "dashboard.metric.modelsHint": "전체 {total}개 배포 중",
  "dashboard.metric.rolesHint": "{count}개 활성",
  "dashboard.metric.audit": "감사 이벤트",
  "dashboard.metric.auditAttention": "{count}개 실패 또는 거부",
  "dashboard.metric.auditBreakdown": "시스템 {system}개 · 결제 {payment}개",
  "dashboard.agentStatus.title": "상태별 에이전트",
  "dashboard.agentStatus.description": "각 에이전트의 라이프사이클 상태입니다.",
  "dashboard.agentStatus.empty": "에이전트가 없습니다",
  "dashboard.agentStatus.emptyHint":
    "에이전트를 생성하여 라이프사이클을 추적하세요.",
  "dashboard.activity.description": "최신 시스템 및 결제 감사 기록입니다.",
  "dashboard.activity.empty": "활동 내역이 없습니다",
  "dashboard.activity.emptyHint":
    "사용자가 작업 공간을 이용하면 감사 기록이 여기에 표시됩니다.",
  "dashboard.users.description":
    "이 작업 공간에 접근 권한이 있는 사용자입니다.",
  "dashboard.users.empty": "표시할 사용자가 없습니다.",
  "dashboard.tenants.description": "관리할 수 있는 작업 공간입니다.",
  "dashboard.tenants.empty": "표시할 테넌트가 없습니다.",
  "dashboard.notifications.description": "계정의 최신 업데이트입니다.",
  "dashboard.chat.title": "에이전트와 대화하기",
  "dashboard.chat.description": "대화할 준비가 된 상담원과 대화를 시작하세요.",
  "dashboard.chat.start": "채팅 시작",
  "dashboard.chat.metric": "대화 가능한 상담원",
  "users.views": "사용자 보기",
  "users.view.accounts": "모든 사용자",
  "nav.ontology": "온톨로지",
  "agents.ontology": "이 에이전트가 읽을 수 있는 데이터(온톨로지)",
  "agents.ontologyDescription":
    "데이터 질문에 답할 온톨로지를 고르세요. 읽기만 하며, 변경은 사람이 확인해야 합니다.",
  "agents.ontologyVersion": "버전",
  "agents.ontologyLatest": "최신 게시 버전",
  "agents.ontologyLoadFailed":
    "온톨로지를 불러오지 못했습니다. 저장하면 현재 선택이 유지됩니다.",
  "agents.actionTypes": "에이전트가 제안할 수 있는 작업",
  "agents.actionTypesHint":
    "에이전트가 작업을 제안할 수 있을 때 적용됩니다. 모든 제안은 사람이 확인합니다.",
  "agents.actionTypesAll": "이 온톨로지의 모든 작업",
  "agents.actionTypesLoadFailed":
    "팩의 작업을 불러오지 못했습니다. 저장해도 현재 선택은 유지됩니다.",
  "agents.ontologyUnavailable": "{name} (볼 수 없음)",
  "ontology.title": "온톨로지",
  "ontology.area.label": "온톨로지 영역",
  "ontology.area.ontologies": "온톨로지",
  "ontology.area.ontology": "온톨로지",
  "ontology.area.objectsDescription":
    "게시된 온톨로지의 객체를 에이전트가 읽는 방식 그대로 봅니다.",
  "ontology.area.actionsDescription":
    "게시된 온톨로지의 액션 유형을 실행하고 요청을 승인하며 액션 로그를 확인합니다.",
  "ontology.area.automationsDescription":
    "객체가 바뀔 때 액션을 실행하거나 외부를 호출하는 자동화와 그 연동.",
  "ontology.area.noPublishedPacks":
    "아직 게시된 온톨로지가 없습니다. 온톨로지의 버전에서 게시하세요.",
  "ontology.editPack": "온톨로지 편집",
  "ontology.visibility.private": "비공개",
  "ontology.visibility.shared": "공유됨",
  "ontology.moreActions": "추가 작업",
  "ontology.list.title": "온톨로지 목록",
  "ontology.list.search": "온톨로지 검색…",
  "ontology.list.name": "이름",
  "ontology.list.noMatch": "일치하는 온톨로지가 없습니다.",
  "ontology.description.page":
    "온톨로지는 데이터(고객, 주문, 구성원 등)를 설명해 에이전트가 질문에 답하게 합니다. 열면 데이터, 구조, 사용하는 에이전트를 볼 수 있습니다.",
  "ontology.description": "설명",
  "ontology.loading": "불러오는 중…",
  "ontology.loadFailed": "온톨로지를 불러오지 못했습니다.",
  "ontology.saveFailed": "변경 사항을 저장하지 못했습니다.",
  "ontology.retry": "다시 시도",
  "ontology.close": "닫기",
  "ontology.role.viewer": "뷰어",
  "ontology.role.editor": "편집자",
  "ontology.role.owner": "소유자",
  "ontology.newPack": "새 팩",
  "ontology.newPackHint":
    "팩은 빈 초안 버전으로 시작합니다. 정의를 추가한 뒤 게시하세요.",
  "ontology.packApiNameHint":
    "문자로 시작하는 영문자, 숫자, 밑줄. 나중에 바꿀 수 없습니다. 예: Estimates_Demo.",
  "ontology.noPacks": "아직 온톨로지가 없습니다.",
  "ontology.lumora.title": "Lumora 기본값",
  "ontology.lumora.hint":
    "이 온톨로지는 Lumora와 함께 제공됩니다. 자유롭게 바꿀 수 있으며, Lumora 업데이트는 변경을 유지하고 언제든 기본값으로 되돌릴 수 있습니다.",
  "ontology.lumora.follows":
    "Lumora 기본값을 그대로 사용합니다. 새 버전은 자동으로 적용됩니다.",
  "ontology.lumora.customized": "{count}개 항목이 Lumora 기본값과 다릅니다.",
  "ontology.lumora.restore": "되돌리기",
  "ontology.lumora.restoreAll": "모두 되돌리기",
  "ontology.lumora.restored":
    "초안 v{number}에서 되돌렸습니다. 게시하면 적용됩니다.",
  "ontology.lumora.restoredAll":
    "초안 v{number}에서 Lumora 기본값으로 되돌렸습니다. 게시하면 적용됩니다.",
  "ontology.lumora.updateAvailable": "Lumora 업데이트가 있습니다({count}개).",
  "ontology.lumora.apply": "업데이트 적용",
  "ontology.lumora.applyHint":
    "변경은 유지됩니다. 둘 다 바꾼 항목은 내 것을 유지하고 검토용으로 표시합니다. 결과는 게시할 초안입니다.",
  "ontology.lumora.applied":
    "업데이트를 초안 v{number}에 병합했습니다. 확인 후 게시하세요.",
  "ontology.lumora.conflicts":
    "{count}개 항목을 둘 다 바꿨습니다. 내 것을 유지했으니 게시 전에 확인하세요.",
  "ontology.lumora.change.added": "추가",
  "ontology.lumora.change.changed": "변경",
  "ontology.lumora.change.removed": "삭제",
  "ontology.lumora.item.spec": "운영 명세",
  "ontology.lumora.item.imports": "가져온 온톨로지",
  "ontology.lumora.draftNote":
    "초안이 있습니다. 게시하거나 버릴 때까지 초안을 기본값과 비교합니다.",
  "ontology.pack.tab.overview": "개요",
  "ontology.pack.tab.data": "데이터",
  "ontology.pack.tab.structure": "구조",
  "ontology.pack.tab.advanced": "고급",
  "ontology.pack.advanced.sources": "데이터 소스",
  "ontology.pack.advanced.more": "함수와 명세",
  "ontology.pack.viewingDraft": "초안 v{number} 표시 중",
  "ontology.pack.viewingVersion": "v{number} 표시 중",
  "ontology.pack.noDescription": "아직 설명이 없습니다.",
  "ontology.pack.overview.status": "상태",
  "ontology.pack.overview.published":
    "에이전트가 버전 {number}을(를) 읽습니다({date} 게시).",
  "ontology.pack.overview.notPublished":
    "아직 게시되지 않았습니다. 게시해야 에이전트가 읽을 수 있습니다.",
  "ontology.pack.overview.draft":
    "초안 v{number}에 에이전트가 아직 보지 못한 변경이 있습니다.",
  "ontology.pack.overview.startEditing": "편집(새 초안)",
  "ontology.pack.overview.agents": "이 온톨로지를 읽는 에이전트",
  "ontology.pack.overview.noAgents":
    "아직 읽는 에이전트가 없습니다. 에이전트의 함수 및 온톨로지 탭에서 선택하세요.",
  "ontology.pack.overview.types": "에이전트가 답할 수 있는 내용({count})",
  "ontology.pack.overview.noTypes":
    "아직 없습니다. 데이터베이스에서 만들거나 고급 › 데이터 소스에서 모델을 올리세요.",
  "ontology.pack.overview.fields": "{count}개 필드",
  "ontology.pack.overview.seeData": "데이터 보기",
  "ontology.pack.overview.seeStructure": "구조",
  "ontology.pack.overview.sources": "읽는 곳:",
  "ontology.pack.source.database": "데이터베이스",
  "ontology.pack.source.file": "업로드한 파일",
  "ontology.pack.source.lumora": "Lumora",
  "ontology.pack.source.connector": "커넥터",
  "ontology.pack.source.native": "Lumora에서 입력",
  "ontology.list.showArchived": "보관됨 표시({count})",
  "agents.ontologyNeedsQuery":
    "객체 조회가 꺼져 있어 아직 데이터를 읽을 수 없습니다.",
  "agents.ontologyEnableQuery": "객체 조회 켜기",
  "agents.ontologyImports": "+ {name}",
  "agents.ontologyNoTypes": "이 온톨로지에는 아직 데이터 유형이 없습니다.",
  "agents.ontologyEmpty": "아직 공유받은 온톨로지가 없습니다.",
  "agents.ontologyConflict": "다음 온톨로지는 함께 사용할 수 없습니다:",
  "agents.ontologyTruncated":
    "설명이 모델에 담을 수 있는 분량을 넘습니다. 다음은 에이전트에 일부만 전달됩니다: {names}",
  "agents.ontologyAccessNote":
    "채팅하는 사람은 공유받은 온톨로지의 데이터만 볼 수 있습니다(관리자는 전부).",
  "agents.ontologyAccessLink": "온톨로지에서 공유",
  "ontology.database.button": "데이터베이스에서",
  "ontology.database.title": "데이터베이스에서 온톨로지 만들기",
  "ontology.database.hint":
    "설명할 테이블을 고르세요. Lumora가 테이블마다 객체 유형, 외래 키 링크, 쿼리를 담은 초안을 만듭니다. 비밀처럼 보이는 열은 제외됩니다. 게시 전에 이름과 설명을 다듬으세요.",
  "ontology.database.none":
    "이 조직에 구성된 데이터베이스가 없습니다. 관리자가 서버 구성(OntologyDatabases)에서 추가합니다.",
  "ontology.database.database": "데이터베이스",
  "ontology.database.tables": "테이블",
  "ontology.database.chosen": "{count}개 선택",
  "ontology.database.columns": "{count}개 열",
  "ontology.database.sensitive": "비밀처럼 보이는 열 {count}개는 제외됩니다",
  "ontology.database.schemaFailed": "데이터베이스 테이블을 읽을 수 없습니다.",
  "ontology.database.failed": "온톨로지를 만들 수 없습니다.",
  "ontology.database.create": "초안 만들기",
  "ontology.system.badge": "Lumora",
  "ontology.system.hint":
    "Lumora와 함께 제공되며 Lumora 자체 기록을 실시간으로 읽습니다. 여기서는 변경할 수 없으니 확장하려면 자신의 온톨로지로 가져오세요.",
  "ontology.imports.title": "가져온 온톨로지",
  "ontology.imports.hint":
    "해당 객체 유형과 링크는 이 온톨로지와 함께 읽히며 연결할 수 있습니다. 복사되지 않고 여기서 변경할 수 없습니다. 최대 5개.",
  "ontology.imports.saved":
    "가져오기를 저장했습니다. 초안을 검증해 확인하세요.",
  "ontology.imports.none": "가져올 다른 게시된 온톨로지가 없습니다.",
  "ontology.column.published": "게시됨",
  "ontology.column.sharedWith": "공유 대상",
  "ontology.sharing.none": "공유 안 됨",
  "ontology.sharing.one": "1명",
  "ontology.sharing.many": "{count}명",
  "ontology.sharing.departmentMany": "부서 {count}개",
  "ontology.sharing.departmentOne": "부서 1개",
  "ontology.column.details": "세부 정보",
  "ontology.column.actions": "작업",
  "ontology.notPublished": "게시 안 됨",
  "ontology.versionLabel": "v{number}",
  "ontology.import": "가져오기",
  "ontology.importTitle": "온톨로지 팩 가져오기",
  "ontology.importDescription":
    "lumora.ontology/v1 파일을 가져옵니다. 새 초안 버전이 되며 게시된 버전은 바뀌지 않습니다.",
  "ontology.ontologyFile": "온톨로지 파일(JSON)",
  "ontology.mappingFile": "매핑 파일(선택, JSON)",
  "ontology.fileInvalid": "파일이 JSON 객체가 아닙니다.",
  "ontology.fileTooLarge": "파일이 2MB보다 큽니다.",
  "ontology.importFailed": "팩을 가져오지 못했습니다.",
  "ontology.imported": "초안 버전 {number}(으)로 가져왔습니다.",
  "ontology.openPack": "팩 열기",
  "ontology.backToOntology": "온톨로지",
  "ontology.version": "버전",
  "ontology.noVersions": "이 팩에는 버전이 없습니다. 초안을 시작하세요.",
  "ontology.status.draft": "초안",
  "ontology.status.published": "게시됨",
  "ontology.status.archived": "보관됨",
  "ontology.newDraft": "새 초안",
  "ontology.validate": "검증",
  "ontology.publish": "게시",
  "ontology.published": "버전 {number}이(가) 게시되었습니다.",
  "ontology.publishConfirmTitle": "버전 {number}을(를) 게시할까요?",
  "ontology.publishConfirmDescription":
    "게시된 버전은 더 이상 바꿀 수 없습니다. 최신 버전을 따르는 에이전트는 다음 응답부터 사용합니다.",
  "ontology.discardDraft": "초안 삭제",
  "ontology.discardConfirmTitle": "이 초안을 삭제할까요?",
  "ontology.discardConfirmDescription":
    "변경 사항이 삭제됩니다. 게시된 버전에는 영향이 없습니다.",
  "ontology.export": "내보내기",
  "ontology.archivePack": "팩 보관",
  "ontology.archived": "팩이 보관되었습니다.",
  "ontology.purgePack": "팩 데이터 삭제",
  "ontology.purgeConfirmTitle": "이 팩의 데이터를 삭제할까요?",
  "ontology.purgeConfirmDescription":
    "업로드한 파일, 객체, 편집, 제안이 영구 삭제됩니다. 정의와 작업 로그는 유지됩니다. 먼저 에이전트가 다른 팩을 사용하도록 바꾸세요.",
  "ontology.purged":
    "파일 {files}개와 객체 {objects}개를 삭제했습니다. 정의와 작업 로그는 유지됩니다.",
  "ontology.archiveConfirmTitle": "이 팩을 보관할까요?",
  "ontology.archiveConfirmDescription":
    "에이전트는 선택한 버전을 유지하지만 팩은 더 이상 편집하거나 선택할 수 없습니다.",
  "ontology.readOnlyPublished":
    "게시된 버전은 읽기 전용입니다. 변경하려면 새 초안을 시작하세요.",
  "ontology.readOnlyRole":
    "이 팩은 볼 수만 있습니다. 편집자가 초안을 변경하고 소유자가 게시합니다.",
  "ontology.readOnlyArchived": "이 팩은 보관되어 읽기 전용입니다.",
  "ontology.tab.overview": "개요",
  "ontology.tab.data": "데이터",
  "ontology.tab.objects": "개체",
  "ontology.tab.actions": "작업",
  "ontology.actions.title": "작업",
  "ontology.actions.viewOnly":
    "작업을 실행하려면 이 온톨로지의 편집자 역할이 필요합니다.",
  "ontology.actions.run": "작업 실행",
  "ontology.actions.request": "승인 요청",
  "ontology.actions.approvalHint": "변경 전에 온톨로지 소유자가 승인합니다.",
  "ontology.actions.revertibleHint": "기록되며 작업 탭에서 되돌릴 수 있습니다.",
  "ontology.actions.finalHint": "기록되며 되돌릴 수 없습니다.",
  "ontology.actions.optional": "(선택)",
  "ontology.actions.choose": "선택…",
  "ontology.actions.keyOf": "{type}의 키",
  "ontology.actions.required": "필수입니다.",
  "ontology.actions.notNumber": "숫자를 입력하세요.",
  "ontology.actions.failed": "작업을 완료하지 못했습니다.",
  "ontology.actions.applied": "적용됨: {summary}.",
  "ontology.actions.requested":
    "요청됨: {summary}. 온톨로지 소유자가 작업 페이지에서 승인합니다.",
  "ontology.actions.pendingTitle": "승인 대기",
  "ontology.actions.pendingHint":
    "요청된, 온톨로지 소유자의 승인이 필요한 작업입니다. 소유자는 승인하거나 거부하고 요청자는 철회할 수 있습니다.",
  "ontology.actions.noPending": "대기 중인 승인이 없습니다.",
  "ontology.actions.approvalRequest": "승인 요청",
  "ontology.actions.requestedBy": "{name}님이 요청했습니다.",
  "ontology.actions.approved": "승인됨: {summary}.",
  "ontology.actions.rejected": "거부됨: {summary}.",
  "ontology.actions.logTitle": "작업 로그",
  "ontology.actions.logHint":
    "적용된 모든 작업과 되돌리기를 최신순으로, 변경 전후 값과 함께 표시합니다.",
  "ontology.actions.refreshLog": "작업 로그 새로 고침",
  "ontology.actions.noLog": "아직 실행된 작업이 없습니다.",
  "ontology.actions.column.changes": "변경",
  "ontology.actions.kind.Revert": "되돌리기",
  "ontology.actions.reverted": "되돌림",
  "ontology.actions.byAgent": "에이전트",
  "ontology.actions.operation.Created": "생성",
  "ontology.actions.operation.Modified": "수정",
  "ontology.actions.operation.Deleted": "삭제",
  "ontology.actions.someone": "접근 권한이 있는 사용자",
  "ontology.actions.approvedBy": "{name}님이 승인",
  "ontology.actions.revert": "되돌리기",
  "ontology.actions.revertTitle": "“{summary}”을(를) 되돌릴까요?",
  "ontology.actions.revertDescription":
    "개체가 이 작업 이전 값으로 돌아갑니다. 이후 변경되지 않은 경우에만 가능하며 되돌리기도 기록됩니다.",
  "ontology.actions.revertedNotice": "되돌림: {summary}.",
  "ontology.actions.logPages": "작업 로그 페이지",
  "ontology.actions.newer": "최신",
  "ontology.actions.older": "이전",
  "ontology.actions.status.Pending": "대기 중",
  "ontology.actions.status.Applied": "적용됨",
  "ontology.actions.status.Rejected": "거부됨",
  "ontology.actions.status.Expired": "만료됨",
  "ontology.actions.status.Failed": "실패",
  "ontology.actions.status.Cancelled": "취소됨",
  "ontology.field.foreignKey": "외래 키",
  "ontology.foreignKeyHint":
    "원본 개체의 키를 담는 대상 유형의 속성입니다. 링크를 따라가려면 필요합니다.",
  "ontology.noForeignKey": "없음",
  "ontology.data.title": "원본 파일",
  "ontology.data.hint":
    "게시된 데이터 소스가 읽는 Excel 또는 CSV 파일을 업로드합니다. 같은 이름의 파일은 교체되고 바로 인덱싱됩니다.",
  "ontology.data.upload": "파일 업로드",
  "ontology.data.uploading": "업로드 중…",
  "ontology.data.uploaded":
    "{name} 인덱싱 완료: 개체 {objects}개, 행 오류 {errors}개.",
  "ontology.data.uploadedWithErrors":
    "{name}을(를) 인덱싱하지 못했습니다(오류 {errors}개).",
  "ontology.data.uploadFailed": "파일을 업로드하지 못했습니다.",
  "ontology.data.reindex": "다시 인덱싱",
  "ontology.data.reindexed":
    "{name} 다시 인덱싱 완료: 개체 {objects}개, 행 오류 {errors}개.",
  "ontology.data.deleted": "{name}과(와) 해당 개체를 삭제했습니다.",
  "ontology.data.deleteTitle": "{name}을(를) 삭제할까요?",
  "ontology.data.deleteDescription":
    "파일과 이 파일에서 인덱싱된 모든 개체가 삭제됩니다. 에이전트는 더 이상 읽을 수 없습니다.",
  "ontology.data.noPublished":
    "먼저 버전을 게시하세요. 파일은 최신 게시 버전으로 인덱싱됩니다.",
  "ontology.data.expected": "게시된 버전이 요구하는 파일",
  "ontology.data.present": "업로드됨",
  "ontology.data.missing": "없음",
  "ontology.data.empty": "아직 원본 파일이 없습니다.",
  "ontology.data.file": "파일",
  "ontology.data.status": "상태",
  "ontology.data.objects": "개체",
  "ontology.data.errors": "행 오류",
  "ontology.data.indexedAt": "인덱싱 시각",
  "ontology.data.showErrors": "오류 {count}개 보기",
  "ontology.data.moreErrors": "표시되지 않은 오류가 {count}개 더 있습니다.",
  "ontology.data.row": "{row}행",
  "ontology.data.problem.type": ".xlsx와 .csv 파일만 업로드할 수 있습니다.",
  "ontology.data.problem.size": "파일이 10 MB보다 큽니다.",
  "ontology.data.problem.empty": "파일이 비어 있습니다.",
  "ontology.data.statusValue.Uploaded": "업로드됨",
  "ontology.data.statusValue.Indexed": "인덱싱됨",
  "ontology.data.statusValue.Failed": "실패",
  "ontology.data.statusValue.Queued": "대기 중",
  "ontology.data.statusValue.Indexing": "인덱싱 중…",
  "ontology.data.queued":
    "{name} 업로드 완료. 큰 파일이라 백그라운드에서 인덱싱하며, 끝나면 이 목록이 업데이트됩니다.",
  "ontology.objects.title": "레코드",
  "ontology.objects.hint":
    "에이전트와 같이 게시된 버전 v{number}로 개체를 읽습니다.",
  "ontology.objects.noTypes": "게시된 버전에 개체 유형이 없습니다.",
  "ontology.objects.activeFilters": "적용된 필터",
  "ontology.objects.removeFilter": "{name} 필터 제거",
  "ontology.objects.addFilter": "필터 추가",
  "ontology.objects.property": "속성",
  "ontology.objects.operator": "연산자",
  "ontology.objects.value": "값",
  "ontology.objects.inPlaceholder": "a, b, c",
  "ontology.objects.badValue": "값이 {type} 속성에 맞지 않습니다.",
  "ontology.objects.sortBy": "정렬 기준",
  "ontology.objects.sortDefault": "키(기본값)",
  "ontology.objects.ascending": "오름차순",
  "ontology.objects.descending": "내림차순",
  "ontology.objects.refresh": "개체 새로 고침",
  "ontology.objects.empty":
    "아직 개체가 없습니다. 데이터 탭에서 원본 파일을 업로드하세요.",
  "ontology.objects.noMatches": "필터와 일치하는 개체가 없습니다.",
  "ontology.objects.sortedTruncated":
    "처음 결과만 표시됩니다. 다른 결과를 보려면 필터를 좁히세요.",
  "ontology.objects.pages": "개체 페이지",
  "ontology.objects.page": "{number}페이지",
  "ontology.objects.previous": "이전",
  "ontology.objects.next": "다음",
  "ontology.objects.links": "링크",
  "ontology.objects.noLinked": "연결된 개체가 없습니다.",
  "ontology.objects.unknownType": "이 개체 유형은 게시된 버전에 없습니다.",
  "ontology.operator.Equals": "같음",
  "ontology.operator.NotEquals": "같지 않음",
  "ontology.operator.GreaterThan": "초과",
  "ontology.operator.GreaterOrEqual": "이상",
  "ontology.operator.LessThan": "미만",
  "ontology.operator.LessOrEqual": "이하",
  "ontology.operator.Contains": "포함",
  "ontology.operator.In": "다음 중 하나",
  "ontology.operator.IsNull": "비어 있음",
  "ontology.operator.IsNotNull": "비어 있지 않음",
  "ontology.kind.objectType": "객체 유형",
  "ontology.kind.linkType": "링크 유형",
  "ontology.kind.valueType": "값 유형",
  "ontology.kind.actionType": "액션 유형",
  "ontology.kind.function": "함수",
  "ontology.kind.datasource": "데이터 소스",
  "ontology.addKind": "{kind}에 추가",
  "ontology.emptyKind": "아직 항목이 없습니다.",
  "ontology.edit": "편집",
  "ontology.view": "보기",
  "ontology.delete": "삭제",
  "ontology.deleteConfirmTitle": "{name}을(를) 삭제할까요?",
  "ontology.deleteConfirmDescription":
    "이 초안에서 제거됩니다. 이를 참조하던 정의는 검증으로 찾을 수 있습니다.",
  "ontology.spec": "운영 사양",
  "ontology.specHint":
    "이 팩이 지원하는 워크플로를 설명하는 Markdown입니다. 에이전트는 참고 데이터로 읽습니다.",
  "ontology.write": "작성",
  "ontology.preview": "미리 보기",
  "ontology.saveSpec": "사양 저장",
  "ontology.specSaved": "저장했습니다.",
  "ontology.emptySpec": "운영 사양이 없습니다.",
  "ontology.issuesNone": "오류가 없습니다. 이 버전은 게시할 수 있습니다.",
  "ontology.issuesErrors": "게시 전에 오류 {count}개를 수정해야 합니다.",
  "ontology.severity.error": "오류",
  "ontology.severity.warning": "경고",
  "ontology.definitionHint":
    "저장할 때 변경 사항을 확인하고, 정의 간 참조는 검증으로 확인합니다.",
  "ontology.readOnlyDefinition": "읽기 전용: 이 버전은 변경할 수 없습니다.",
  "ontology.field.apiName": "API 이름",
  "ontology.field.displayName": "표시 이름",
  "ontology.field.pluralDisplayName": "복수형 이름",
  "ontology.field.properties": "속성",
  "ontology.field.type": "유형",
  "ontology.field.required": "필수",
  "ontology.field.list": "목록",
  "ontology.field.primaryKey": "기본 키",
  "ontology.primaryKeyHint":
    "각 객체를 식별하는 필수 단일 문자열 또는 정수 속성입니다.",
  "ontology.field.titleProperty": "제목 속성",
  "ontology.addProperty": "속성 추가",
  "ontology.removeProperty": "속성 제거",
  "ontology.field.baseType": "기본 유형",
  "ontology.field.pattern": "패턴(정규식)",
  "ontology.field.minimum": "최솟값",
  "ontology.field.maximum": "최댓값",
  "ontology.field.allowedValues": "허용 값(한 줄에 하나)",
  "ontology.field.cardinality": "카디널리티",
  "ontology.field.source": "시작",
  "ontology.field.target": "대상",
  "ontology.field.objectType": "데이터 유형",
  "ontology.field.sideName": "링크 이름",
  "ontology.sideNameHint":
    "이쪽에서 보는 링크 이름입니다. 예: office의 projects.",
  "ontology.field.sideLabel": "링크 레이블",
  "ontology.field.through": "연결 유형",
  "ontology.throughHint":
    "다대다 링크는 소스 키와 대상 키를 짝짓는 객체 유형을 통해 따라갑니다.",
  "ontology.noThrough": "없음(따라갈 수 없음)",
  "ontology.field.throughSourceKey": "소스 키 속성",
  "ontology.field.throughTargetKey": "대상 키 속성",
  "ontology.field.json": "정의(JSON)",
  "ontology.jsonHint":
    "lumora.ontology/v1 형식의 JSON으로 정의를 편집합니다. 저장할 때 검증됩니다.",
  "ontology.jsonInvalid": "정의가 올바른 JSON 객체가 아닙니다.",
  "ontology.kind.interface": "인터페이스",
  "ontology.kind.automation": "자동화",
  "ontology.tab.automations": "자동화",
  "ontology.automations.title": "자동화",
  "ontology.automations.hint":
    "게시된 버전의 자동화입니다. 각 실행은 게시한 사람으로 동작하며 실행 전에 권한을 다시 확인합니다.",
  "ontology.automations.none": "게시된 버전에 자동화가 없습니다.",
  "ontology.automations.name": "자동화",
  "ontology.automations.trigger": "트리거",
  "ontology.automations.effect": "동작",
  "ontology.automations.nextRun": "다음 실행(현지 시간)",
  "ontology.automations.off": "꺼짐",
  "ontology.automations.runNow": "지금 실행",
  "ontology.automations.queued":
    "{name}이(가) 대기열에 추가되었습니다. 완료되면 실행 기록이 갱신됩니다.",
  "ontology.automations.failed": "자동화를 시작할 수 없습니다.",
  "ontology.automations.runs": "실행 기록",
  "ontology.automations.noRuns": "아직 실행이 없습니다.",
  "ontology.automations.when": "시각",
  "ontology.automations.cause": "시작 원인",
  "ontology.automations.status": "상태",
  "ontology.automations.detail": "세부 정보",
  "ontology.automations.scheduledFor": "일정 {time}",
  "ontology.automations.depth": "연쇄 {depth}단계",
  "ontology.automations.attempts": "{count}회 시도",
  "ontology.automations.trigger.Schedule": "일정",
  "ontology.automations.trigger.ObjectChanged": "개체 변경",
  "ontology.automations.trigger.ActionApplied": "작업 적용",
  "ontology.automations.effect.RunAction": "작업 실행",
  "ontology.automations.effect.Notify": "알림",
  "ontology.automations.effect.Webhook": "웹후크 호출",
  "ontology.automations.effect.RunAgent": "에이전트 실행",
  "ontology.automations.effect.SendSessionEvent":
    "에이전트 세션에 이벤트 보내기",
  "ontology.agentEffect.title": "에이전트 효과",
  "ontology.agentEffect.hint":
    "에이전트를 실행하거나, 자동화가 시작한 세션에 이벤트를 보냅니다. '자동화에 사용'은 아래 JSON에 효과를 씁니다. 확인한 후 저장하세요.",
  "ontology.agentEffect.agent": "에이전트",
  "ontology.agentEffect.chooseAgent": "에이전트 선택",
  "ontology.agentEffect.needsInitialMessage":
    "이 에이전트에는 초기 메시지가 없습니다. 자동화가 실행하기 전에 세션 설정에서 추가하세요.",
  "ontology.agentEffect.noInputs": "이 에이전트는 입력이 없습니다.",
  "ontology.agentEffect.valueHint":
    "$object.property, $object, $today 또는 텍스트",
  "ontology.agentEffect.message": "이벤트",
  "ontology.agentEffect.messageHint":
    "무슨 일이 있었는지; {object}는 개체 제목으로 바뀝니다",
  "ontology.agentEffect.session": "세션(선택)",
  "ontology.agentEffect.sessionHint":
    "세션 ID가 있는 $object.property, 비우면 가장 최근의 열린 세션",
  "ontology.agentEffect.apply": "자동화에 사용",
  "ontology.automations.status.Queued": "대기 중",
  "ontology.automations.status.Running": "실행 중",
  "ontology.automations.status.Succeeded": "성공",
  "ontology.automations.status.Failed": "실패",
  "ontology.automations.status.Skipped": "건너뜀",
  "ontology.connectors.title": "연결된 데이터",
  "ontology.connectors.hint":
    "테넌트 커넥터에서 읽는 개체 유형입니다. 게시할 때마다, 그리고 매시간 동기화됩니다.",
  "ontology.connectors.syncNow": "지금 동기화",
  "ontology.connectors.failed": "동기화를 시작할 수 없습니다.",
  "ontology.connectors.source": "커넥터 / 경로",
  "ontology.connectors.objects": "개체",
  "ontology.connectors.errors": "{count}개 건너뜀",
  "ontology.connectors.synced": "마지막 동기화",
  "ontology.connectors.olderVersion": "이전 버전 기준",
  "ontology.connectors.status.Queued": "대기 중",
  "ontology.connectors.status.Indexing": "동기화 중",
  "ontology.connectors.status.Indexed": "동기화됨",
  "ontology.connectors.status.Failed": "실패",
  "ontology.connectors.status.Uploaded": "대기",
  "ontology.integrations.title": "연동",
  "ontology.integrations.description":
    "자동화와 커넥터가 호출할 수 있는 대상입니다. 자격 증명은 Key Vault의 구성 키이며 값 자체는 저장하지 않습니다.",
  "ontology.integrations.failed": "변경 사항을 저장할 수 없습니다.",
  "ontology.integrations.hosts": "허용된 호스트",
  "ontology.integrations.hostsHint":
    "HTTPS로 호출할 수 있는 호스트는 이 목록뿐입니다(HTTP는 localhost만). 호스트를 제거하면 해당 웹후크와 커넥터가 즉시 중지됩니다.",
  "ontology.integrations.noHosts": "아직 허용된 호스트가 없습니다.",
  "ontology.integrations.host": "호스트",
  "ontology.integrations.addHost": "호스트 허용",
  "ontology.integrations.remove": "{name} 제거",
  "ontology.integrations.webhooks": "웹후크",
  "ontology.integrations.webhooksHint":
    "자동화는 이름으로 웹후크를 호출합니다. 모든 호출은 웹후크의 비밀 키로 서명됩니다(X-Lumora-Signature).",
  "ontology.integrations.noWebhooks": "아직 웹후크가 없습니다.",
  "ontology.integrations.name": "이름",
  "ontology.integrations.url": "URL",
  "ontology.integrations.addWebhook": "웹후크 추가",
  "ontology.integrations.secretOnce":
    "{name}의 서명 비밀 키입니다. 지금 복사하세요. 다시 표시되지 않습니다.",
  "ontology.integrations.copySecret": "서명 비밀 키 복사",
  "ontology.integrations.connectors": "커넥터",
  "ontology.integrations.connectorsHint":
    "External 개체 유형이 읽어 오는 읽기 전용 REST 서비스입니다(GET, JSON).",
  "ontology.integrations.noConnectors": "아직 커넥터가 없습니다.",
  "ontology.integrations.baseUrl": "기본 URL",
  "ontology.integrations.credentialHeader": "자격 증명 헤더(선택)",
  "ontology.integrations.credentialReference": "자격 증명 구성 키(선택)",
  "ontology.integrations.addConnector": "커넥터 추가",
  "ontology.integrations.credentialSet": "자격 증명 구성됨",
  "ontology.integrations.credentialMissing": "자격 증명 없음",
  "agents.evaluations.open": "평가",
  "agents.evaluations.failed": "평가 변경 사항을 저장할 수 없습니다.",
  "agents.evaluations.newSuite": "새 스위트",
  "agents.evaluations.noSuites":
    "아직 스위트가 없습니다. 추가하면 에이전트 측정을 시작할 수 있습니다.",
  "agents.evaluations.noCases": "아직 케이스가 없습니다.",
  "agents.evaluations.question": "질문",
  "agents.evaluations.expectedFunctions": "에이전트가 호출해야 하는 함수",
  "agents.evaluations.phrases": "답변에 포함되어야 하는 구문(쉼표로 구분)",
  "agents.evaluations.rubric": "채점 기준",
  "agents.evaluations.addCase": "케이스 추가",
  "agents.evaluations.deleteCase": "케이스 {number} 삭제",
  "agents.evaluations.fromRun": "채팅에서",
  "agents.evaluations.runs": "실행",
  "agents.evaluations.models": "모델",
  "agents.evaluations.run": "스위트 실행",
  "agents.evaluations.noRuns": "아직 실행이 없습니다.",
  "agents.evaluations.passed": "{total}개 중 {passed}개 통과",
  "agents.evaluations.showResults": "결과 보기",
  "agents.evaluations.hideResults": "결과 숨기기",
  "agents.evaluations.waiting": "각 케이스가 끝나면 결과가 표시됩니다.",
  "agents.evaluations.model": "모델",
  "agents.evaluations.result": "결과",
  "agents.evaluations.checks": "검사",
  "agents.evaluations.answer": "답변",
  "agents.evaluations.pass": "통과",
  "agents.evaluations.fail": "실패",
  "agents.evaluations.status.Queued": "대기 중",
  "agents.evaluations.status.Running": "실행 중",
  "agents.evaluations.status.Completed": "완료",
  "agents.evaluations.status.Failed": "실패",
  "agents.evaluations.status.Cancelled": "취소됨",
  "chat.previewText": "텍스트 미리 보기",
  "chat.previewTextHint":
    "파일에서 추출한 텍스트입니다. 레이아웃, 이미지, 스캔한 페이지는 표시되지 않습니다.",
  "chat.textLoading": "텍스트를 불러오는 중…",
  "chat.textFailed": "이 파일에는 미리 볼 텍스트가 없습니다.",
  "chat.textTruncated":
    "앞부분만 표시됩니다. 나머지는 파일을 내려받아 확인하세요.",
  "ontology.integrations.rotate": "{name}의 서명 비밀 키 교체",
  "ontology.integrations.oauthHint":
    "OAuth 2.0 클라이언트 자격 증명을 쓰려면 헤더를 OAuth2로, 참조를 TokenUrl, ClientId, ClientSecret(선택: Scope)이 있는 구성 섹션으로 지정하세요.",
  "agents.evaluations.schedule": "일정(UTC cron)",
  "agents.evaluations.saveSchedule": "일정 저장",
  "agents.evaluations.clearSchedule": "일정 해제",
  "agents.evaluations.scheduleHint":
    "위에서 모델을 고르고 0 6 * * 1 같은 cron을 지정하면 자동으로 실행합니다.",
  "agents.evaluations.scheduled": "{cron}에 실행됩니다. 다음 실행 {time}.",
  "agents.evaluations.compareRun": "{time} 실행 비교",
  "agents.evaluations.comparison": "비교",
  "agents.evaluations.before": "이전 실행",
  "agents.evaluations.after": "이후 실행",
  "agents.evaluations.change": "변화",
  "ontology.menu": "온톨로지 항목",
  "ontology.menu.group.model": "데이터 모델",
  "ontology.menu.group.release": "관리 및 릴리스",
  "ontology.advanced.hint":
    "업로드한 모델로 표현할 수 없는 항목: 작업 유형, 함수, 인터페이스, 자동화, 운영 사양, File 바인딩의 원본 파일.",
  "ontology.model.objectTypes": "데이터 유형",
  "ontology.model.properties": "필드",
  "ontology.model.propertiesShort": "속성",
  "ontology.model.linkTypes": "링크",
  "ontology.model.valueTypes": "값 목록",
  "ontology.model.model": "다이어그램",
  "ontology.model.lineage": "데이터 계보",
  "ontology.model.name": "이름",
  "ontology.model.status": "상태",
  "ontology.model.group": "그룹",
  "ontology.model.description": "설명",
  "ontology.model.datasource": "데이터 소스",
  "ontology.model.type": "유형",
  "ontology.model.unitSource": "단위 · 출처",
  "ontology.model.backingColumn": "원본 열",
  "ontology.model.sourceTarget": "소스 → 대상",
  "ontology.model.pointsTo": "가리키는 대상",
  "ontology.model.keyColumn": "키 속성",
  "ontology.model.notFollowable": "키 없음",
  "ontology.model.valueType": "값 유형",
  "ontology.model.constraints": "제약",
  "ontology.model.usedBy": "사용 수",
  "ontology.model.valueTypesHint":
    "값 유형은 기본 유형과 제약(예: 코드 목록)의 조합으로, 여러 속성이 이름으로 공유합니다.",
  "ontology.model.searchTypes": "객체 유형 검색…",
  "ontology.model.searchProperties": "속성 검색…",
  "ontology.model.searchLinks": "링크 유형 검색…",
  "ontology.model.noModel": "아직 모델이 없습니다",
  "ontology.model.noModelDescription":
    "온톨로지 페이지에서 데이터베이스로 만들거나 고급 › 데이터 소스에서 모델(.ttl)을 올리세요.",
  "ontology.model.noLinks": "링크 유형이 없습니다",
  "ontology.model.noLinksDescription":
    "링크는 모델의 객체 속성에서 만들어집니다.",
  "ontology.model.noValueTypes": "아직 값 유형이 없습니다",
  "ontology.model.noValueTypesDescription":
    "모델의 코드 목록(SKOS 개념 체계)이 값 유형이 됩니다.",
  "ontology.model.noMapping": "매핑 파일이 없습니다",
  "ontology.model.noMappingDescription":
    "이 모델에는 객체 유형이 {count}개 있지만 R2RML 매핑 파일이 없어 어떤 테이블이나 열이 데이터를 제공하는지 알 수 없습니다.",
  "ontology.model.uploadInSettings": "위에서 업로드",
  "ontology.model.lineageSummary":
    "객체 유형 {total}개 중 {bound}개가 데이터에 연결되어 있습니다.",
  "ontology.model.mainQuery": "주 쿼리",
  "ontology.model.extraQuery": "추가 열",
  "ontology.model.tables": "테이블",
  "ontology.model.key": "키",
  "ontology.model.showQuery": "SQL 보기",
  "ontology.model.noDatasource": "데이터 소스 없음",
  "ontology.model.bound": "데이터 연결됨",
  "ontology.model.otherNames": "다른 이름",
  "ontology.model.links": "링크",
  "ontology.model.statusActive": "활성",
  "ontology.model.statusExperimental": "실험적",
  "ontology.model.statusDeprecated": "사용 중단",
  "ontology.model.zoomIn": "확대",
  "ontology.model.zoomOut": "축소",
  "ontology.model.reset": "레이아웃 초기화",
  "ontology.model.colourBy": "색상 기준",
  "ontology.model.canvasLabel":
    "모델 캔버스: 객체 유형 {types}개, 링크 {links}개",
  "ontology.model.nodeCounts": "속성 {properties} · 링크 {links}",
  "ontology.model.unboundCount": "데이터 소스 없음: {count}",
  "ontology.model.fit": "보기에 맞추기",
  "ontology.model.typesAndLinks": "객체 유형과 링크 · {count}",
  "ontology.model.typeSummary":
    "데이터 속성: {properties} · 객체 링크: {links} · {datasource}",
  "ontology.model.sameForAll":
    "모든 유형의 {by}이(가) 같아 색으로 구분할 수 없습니다.",
  "ontology.model.details": "객체 유형 세부 정보",
  "ontology.model.closeDetails": "세부 정보 닫기",
  "ontology.model.seeAllProperties": "모든 속성 보기 ({count})",
  "ontology.model.fewerProperties": "간단히 보기",
  "ontology.policies.title": "행·필드 접근",
  "ontology.policies.hint":
    "정책은 작업 중인 모델의 일부이며 버전을 게시한 뒤 적용됩니다.",
  "ontology.policies.create": "정책 만들기",
  "ontology.policies.empty": "아직 정책이 없습니다",
  "ontology.policies.emptyDescription":
    "행 정책이나 속성 마스크를 만드세요. 다음 버전을 게시한 뒤 적용됩니다.",
  "ontology.policies.kind": "종류",
  "ontology.policies.appliesTo": "적용 대상",
  "ontology.policies.rule": "규칙",
  "ontology.policies.rowPolicy": "행 정책",
  "ontology.policies.propertyMask": "속성 마스크",
  "ontology.policies.allRows": "모든 행",
  "ontology.policies.readOnly":
    "정책은 작업 중인 모델에서 편집자가 수정합니다.",
  "ontology.policies.dialogHint":
    "행 정책은 조건에 맞는 객체만 보여 주고, 속성 마스크는 선택하지 않은 역할에게서 속성을 숨깁니다.",
  "ontology.policies.property": "속성",
  "ontology.policies.chooseProperty": "속성 선택",
  "ontology.policies.operator": "연산자",
  "ontology.policies.value": "값",
  "ontology.policies.valueHint":
    "읽는 사람은 $user.email 또는 $user.id로 지정합니다. In은 여러 값을 쉼표로 구분합니다.",
  "ontology.policies.allRowsRoles": "모든 행을 보는 역할",
  "ontology.policies.maskedProperties": "숨길 속성",
  "ontology.policies.visibleTo": "볼 수 있는 역할",
  "ontology.policies.save": "정책 저장",
  "ontology.versions.title": "버전",
  "ontology.versions.hint":
    "작업 중인 모델은 업로드와 편집으로 바뀌는 초안입니다. 게시하면 고정되고 에이전트는 최신 게시 버전을 사용합니다.",
  "ontology.versions.newDraft": "새 작업 모델",
  "ontology.versions.empty": "아직 버전이 없습니다.",
  "ontology.versions.version": "버전",
  "ontology.versions.created": "생성",
  "ontology.versions.published": "게시",
  "ontology.versions.workingModel": "작업 중",
  "ontology.versions.shown": "표시 중",
  "ontology.publications.title": "게시 내역",
  "ontology.publications.hint":
    "최신 게시 버전을 에이전트와 객체 읽기가 사용합니다.",
  "ontology.publications.empty": "아직 게시되지 않았습니다",
  "ontology.publications.emptyDescription":
    "이 온톨로지는 아직 게시된 버전이 없습니다. 버전에서 게시하세요.",
  "ontology.publications.event": "이벤트",
  "ontology.publications.active": "사용 중",
  "ontology.publications.superseded": "대체됨",
  "ontology.settings.title": "모델 파일(.ttl)",
  "ontology.settings.hint":
    "온톨로지는 이 두 파일로 만들어집니다. 파일을 올리거나 지우면 작업 중인 모델이 다시 만들어지며, Lumora에서 만든 정책·작업·자동화는 유지됩니다.",
  "ontology.settings.modelFile": "온톨로지 파일",
  "ontology.settings.modelHint": "온톨로지 모델을 설명하는 Turtle(.ttl) 파일.",
  "ontology.settings.mappingFile": "매핑 파일",
  "ontology.settings.mappingHint":
    "모델을 데이터 소스에 매핑하는 R2RML(.ttl) 파일.",
  "ontology.settings.noFile": "업로드된 파일 없음",
  "ontology.settings.upload": "업로드",
  "ontology.settings.replace": "교체",
  "ontology.settings.remove": "삭제",
  "ontology.settings.modelFirst": "온톨로지 파일을 먼저 업로드하세요.",
  "ontology.settings.modelRead":
    "객체 유형: {types} · 링크 유형: {links} · 속성: {properties} · 값 유형: {valueTypes}",
  "ontology.settings.bound":
    "데이터에 연결된 객체 유형: {total}개 중 {bound}개. 데이터 소스 없음: {unbound}개.",
  "ontology.settings.repaired":
    "깨진 문자가 있는 레이블 {count}개를 고쳤습니다.",
  "ontology.settings.warnings": "파일을 읽으며 생긴 참고 사항 {count}개",
  "ontology.settings.modelUploaded":
    "온톨로지 파일을 읽고 작업 중인 모델을 다시 만들었습니다.",
  "ontology.settings.mappingUploaded":
    "매핑을 읽고 객체 유형을 테이블에 연결했습니다.",
  "ontology.settings.uploadFailed": "이 파일을 사용할 수 없습니다.",
  "ontology.settings.removed":
    "파일을 삭제하고 작업 중인 모델을 다시 만들었습니다.",
  "ontology.settings.removeModelTitle": "온톨로지 파일을 삭제할까요?",
  "ontology.settings.removeModelDescription":
    "매핑도 함께 삭제되고 작업 중인 모델에서 객체 유형·속성·링크가 사라집니다. 게시된 버전은 바뀌지 않습니다.",
  "ontology.settings.removeMappingTitle": "매핑 파일을 삭제할까요?",
  "ontology.settings.removeMappingDescription":
    "객체 유형은 남지만 데이터 소스가 없어집니다. 게시된 버전은 바뀌지 않습니다.",
  "ontology.share.button": "공유",
  "ontology.share.title": "이 온톨로지 공유",
  "ontology.share.description":
    "조직의 사람이나 부서 전체에 이 온톨로지 접근 권한을 부여합니다. 부서 구성원은 나중에 합류한 사람도 부서의 권한을 받습니다. 소유자는 항상 모든 권한을 가집니다.",
  "ontology.share.add": "사람 또는 부서 추가",
  "ontology.share.searchPeople": "사람 또는 부서 검색…",
  "ontology.share.noPeople": "찾은 사람이나 부서가 없습니다.",
  "ontology.share.addPerson": "추가",
  "ontology.share.person": "사람 또는 부서",
  "ontology.share.owner": "소유자",
  "ontology.share.view": "보기",
  "ontology.share.manage": "관리",
  "ontology.share.publish": "게시",
  "ontology.share.delete": "삭제",
  "ontology.share.share": "공유",
  "ontology.share.remove": "접근 제거",
  "ontology.share.empty": "아직 아무와도 공유하지 않았습니다.",
  "ontology.share.addCount": "{count}개 추가",
  "ontology.share.memberOne": "구성원 1명",
  "ontology.share.memberCount": "구성원 {count}명",
  "ontology.share.hint":
    "관리: 작업 중인 모델, 파일, 정책 편집. 게시: 버전 게시. 삭제: 보관 및 데이터 삭제. 공유: 접근할 수 있는 사람 변경. 자신이 가진 권한만 줄 수 있습니다.",
  "ontology.spec.title": "운영 사양",
  "ontology.spec.generated":
    "{date}에 파일에서 생성: 다른 언어 이름, 단위, 출처, 코드 목록, 테이블(에이전트용).",
  "ontology.spec.keptEdited":
    "사양이 직접 수정되어 {date} 업로드 때 유지했습니다. 다시 생성하면 파일에서 만든 내용으로 바뀝니다.",
  "ontology.spec.regenerate": "다시 생성",
  "ontology.spec.regenerated": "파일에서 운영 사양을 다시 생성했습니다.",
  "settings.retention.title": "보관된 에이전트의 파일",
  "settings.retention.scope":
    "보관된 에이전트의 채팅 첨부 파일과 지식 파일을 삭제하기 전까지 보관하는 기간입니다. 대화와 에이전트 자체는 유지됩니다.",
  "settings.retention.label": "파일 삭제 시점",
  "settings.retention.off": "보관 중에는 유지(끄기)",
  "settings.retention.days": "보관 후 {days}일",
  "settings.retention.custom": "직접 입력…",
  "settings.retention.customLabel": "일수(0–3650)",
  "settings.retention.invalid": "0~3650 사이의 정수로 일수를 입력하세요.",
  "settings.retention.current":
    "현재: 에이전트를 보관하고 {days}일 후 파일을 삭제합니다.",
  "settings.retention.currentOff":
    "현재: 에이전트가 보관된 동안 파일을 유지합니다.",
  "settings.retention.updated": "{date}에 변경",
  "settings.retention.saved":
    "저장했습니다: 보관된 에이전트의 파일은 {days}일 후 삭제됩니다.",
  "settings.retention.savedOff":
    "저장했습니다: 보관된 에이전트의 파일을 유지합니다.",
  "settings.retention.saveFailed": "설정을 저장하지 못했습니다.",
  "settings.retention.loadFailed": "설정을 불러오지 못했습니다.",
  "settings.retention.readOnly":
    "에이전트를 삭제할 수 있는 관리자만 변경할 수 있습니다.",
  "chat.viewLarger": "크게 보기",
  "chat.downloadImage": "이미지 다운로드",
  "chat.imageLoading": "이미지를 불러오는 중…",
  "chat.code.copy": "복사",
  "chat.code.copied": "복사됨",
  "chat.code.showDiagram": "다이어그램 보기",
  "chat.code.showCode": "코드 보기",
  "chat.code.diagram": "다이어그램",
  "chat.code.diagramHint":
    "드래그하여 다이어그램을 옮기고 버튼으로 확대·축소합니다.",
  "chat.code.diagramLoading": "다이어그램을 그리는 중…",
  "chat.code.diagramFailed":
    "이 다이어그램을 그릴 수 없습니다. 코드를 보고 확인하세요.",
  "chat.code.downloadDiagram": "다이어그램 다운로드",
  "chat.code.fullscreen": "전체 화면",
  "chat.code.zoomIn": "확대",
  "chat.code.zoomOut": "축소",
  "chat.code.reset": "보기 초기화",
  "chat.code.panUp": "위로 이동",
  "chat.code.panDown": "아래로 이동",
  "chat.code.panLeft": "왼쪽으로 이동",
  "chat.code.panRight": "오른쪽으로 이동",
  "chat.jumpToMessage": "내 메시지로 이동",
  "common.closeNotification": "알림 닫기",
  "connection.offlineTitle": "오프라인 상태입니다",
  "connection.offlineDescription":
    "네트워크를 확인하세요. 자동으로 다시 연결합니다.",
  "connection.serverTitle": "서버에 연결할 수 없습니다",
  "connection.serverDescription":
    "네트워크는 정상이지만 서버가 응답하지 않습니다. 자동으로 다시 시도하는 중…",
  "connection.retry": "지금 다시 시도",
  "connection.restored": "다시 연결되었습니다",
  "connection.restoredDescription": "연결이 복구되었습니다.",
  "nav.emailSettings": "이메일 설정",
  "nav.emailDeliveries": "발송 기록",
  "emailSettings.saved": "이메일 설정을 저장했습니다.",
  "emailSettings.saveFailed": "이메일 설정을 저장하지 못했습니다.",
  "emailSettings.loadFailed": "이메일 설정을 불러오지 못했습니다.",
  "emailSettings.readOnly":
    "보기만 가능합니다. 변경하려면 이메일 템플릿 관리 권한이 필요합니다.",
  "emailSettings.invalidEmail": "올바른 이메일 주소를 입력하세요.",
  "emailSettings.charactersLeft": "{count}자 남음",
  "emailSettings.notConfiguredTitle":
    "이 서버에는 이메일 발송이 설정되어 있지 않습니다",
  "emailSettings.notConfiguredBody":
    "이메일은 발송되지 않고 발송 기록에 건너뜀으로 남습니다. 아래 설정은 미리 준비할 수 있습니다.",
  "emailSettings.tab.sender": "발신자 및 도메인",
  "emailSettings.tab.branding": "브랜딩",
  "emailSettings.tab.rules": "발송 규칙",
  "emailSettings.tab.suppressions": "수신 거부 목록",
  "emailSettings.tab.layout": "레이아웃",
  "emailSettings.sender.title": "발신자",
  "emailSettings.sender.description":
    "이 워크스페이스 이메일의 발신자와 회신 주소입니다.",
  "emailSettings.sender.fromName": "발신자 이름",
  "emailSettings.sender.fromNamePlaceholder": "워크스페이스 이름",
  "emailSettings.sender.fromNameHint":
    "받은편지함에 표시됩니다. 비워 두면 워크스페이스 이름을 씁니다.",
  "emailSettings.sender.replyTo": "회신 주소",
  "emailSettings.sender.replyToHint":
    "회신은 발신 주소 대신 이 주소로 갑니다. 선택 사항입니다.",
  "emailSettings.sender.fromAddress": "발신 주소",
  "emailSettings.sender.localPart": "@ 앞부분",
  "emailSettings.sender.serverAddress": "서버 주소",
  "emailSettings.sender.willSendFrom": "이메일은 {address}에서 발송됩니다.",
  "emailSettings.sender.noDomains":
    "이 서버에는 아직 자체 발신 도메인이 없어 {address}에서 발송됩니다.",
  "emailSettings.sender.localPartInvalid":
    "영문자, 숫자, 점, - _ +만 쓸 수 있고 양 끝에 점은 쓸 수 없습니다.",
  "emailSettings.dns.verified": "확인됨",
  "emailSettings.dns.missing": "없음",
  "emailSettings.dns.mismatch": "값이 다름",
  "emailSettings.dns.lookupFailed": "확인할 수 없음",
  "emailSettings.dns.notConfigured": "메일 제공업체에 문의",
  "emailSettings.dns.checkNow": "지금 DNS 확인",
  "emailSettings.dns.title": "도메인 레코드",
  "emailSettings.dns.description":
    "메일 서버가 이 도메인의 이메일을 신뢰하도록 DNS 제공업체에 이 TXT 레코드를 추가하세요. 상태는 실시간 DNS 조회 결과이며 새 레코드는 반영까지 몇 시간이 걸릴 수 있습니다.",
  "emailSettings.dns.failed": "DNS 레코드를 확인하지 못했습니다.",
  "emailSettings.dns.ready": "준비됨",
  "emailSettings.dns.notReady": "레코드 필요",
  "emailSettings.dns.checkedAt": "{time}에 확인",
  "emailSettings.dns.record": "레코드",
  "emailSettings.dns.host": "호스트",
  "emailSettings.dns.value": "값",
  "emailSettings.dns.status": "상태",
  "emailSettings.dns.foundInstead": "현재 값: {value}",
  "emailSettings.dns.copy": "복사",
  "emailSettings.branding.title": "브랜딩",
  "emailSettings.branding.description":
    "이 워크스페이스의 모든 이메일에서 본문을 둘러싼 모양입니다.",
  "emailSettings.branding.showLogo": "워크스페이스 로고 표시",
  "emailSettings.branding.showLogoHint":
    "모든 이메일 상단에 표시됩니다. 끄면 워크스페이스 이름을 표시합니다.",
  "emailSettings.branding.noLogo":
    "이 워크스페이스에는 아직 로고가 없어 이름을 표시합니다. 플랫폼 관리자가 테넌트에서 추가할 수 있습니다.",
  "emailSettings.branding.accent": "강조 색상",
  "emailSettings.branding.accentPicker": "강조 색상 선택",
  "emailSettings.branding.resetAccent": "기본값 사용",
  "emailSettings.branding.accentHint": "버튼과 링크에 사용됩니다.",
  "emailSettings.branding.accentInvalid":
    "#rrggbb 형식으로 입력하세요(예: #0e7490).",
  "emailSettings.branding.support": "지원 주소",
  "emailSettings.branding.supportHint":
    "바닥글에 문의처로 표시됩니다. 선택 사항입니다.",
  "emailSettings.branding.footer": "바닥글 문구",
  "emailSettings.branding.footerPlaceholder": "예: 회사 이름과 주소",
  "emailSettings.branding.sample": "미리 보기",
  "emailSettings.branding.workspaceName": "워크스페이스 이름",
  "emailSettings.branding.sampleHeading": "초대받았습니다",
  "emailSettings.branding.sampleButton": "초대 수락",
  "emailSettings.rules.testModeOnTitle": "테스트 모드가 켜져 있습니다",
  "emailSettings.rules.testModeOnBody":
    "이 워크스페이스의 모든 이메일이 실제 수신자 대신 {address}(으)로 갑니다.",
  "emailSettings.rules.title": "발송 규칙",
  "emailSettings.rules.description":
    "이 워크스페이스 이메일의 한도와 안전 스위치입니다.",
  "emailSettings.rules.retention": "발송 기록 보관 기간(일)",
  "emailSettings.rules.retentionHint":
    "그보다 오래된 기록은 삭제됩니다. 7~730일.",
  "emailSettings.rules.retentionInvalid": "7~730 사이의 정수를 입력하세요.",
  "emailSettings.rules.perMinute": "분당 이메일 수",
  "emailSettings.rules.perMinuteHint":
    "이를 넘으면 이메일이 대기했다가 조금 뒤에 발송됩니다.",
  "emailSettings.rules.perMinuteInvalid": "1~1,000 사이의 정수를 입력하세요.",
  "emailSettings.rules.testMode": "테스트 모드",
  "emailSettings.rules.testModeHint":
    "모든 이메일을 실제 수신자 대신 테스트 주소 하나로 보냅니다. 제목에 원래 수신자가 표시됩니다.",
  "emailSettings.rules.testRecipient": "테스트 주소",
  "emailSettings.rules.testRecipientRequired":
    "테스트 모드에는 테스트 주소가 필요합니다.",
  "emailSettings.rules.blockUntranslated": "워크스페이스 언어로만 발송",
  "emailSettings.rules.blockUntranslatedHint":
    "워크스페이스 언어로 된 내용이 없는 이메일은 영어로 보내지 않고 건너뜁니다. 지금은 Lumora의 모든 이메일이 5개 언어를 갖추고 있어 언어가 추가될 때 의미가 있습니다.",
  "emailSettings.suppressions.title": "수신 거부 목록",
  "emailSettings.suppressions.description":
    "이 워크스페이스가 절대 이메일을 보내지 않는 주소입니다. 메일 서버가 영구적으로 거부한 주소는 자동으로 추가됩니다.",
  "emailSettings.suppressions.add": "주소 추가",
  "emailSettings.suppressions.search": "주소 검색",
  "emailSettings.suppressions.loadFailed": "목록을 불러오지 못했습니다.",
  "emailSettings.suppressions.noMatches": "일치하는 주소가 없습니다.",
  "emailSettings.suppressions.empty":
    "차단된 주소가 없습니다. 모두에게 이메일이 갑니다.",
  "emailSettings.suppressions.email": "이메일 주소",
  "emailSettings.suppressions.reason": "사유",
  "emailSettings.suppressions.note": "메모",
  "emailSettings.suppressions.noteOptional": "메모(선택)",
  "emailSettings.suppressions.added": "추가일",
  "emailSettings.suppressions.addedToast":
    "{email}(으)로 더 이상 이메일이 가지 않습니다.",
  "emailSettings.suppressions.reasonManual": "직접 추가",
  "emailSettings.suppressions.reasonRejected": "메일 서버가 거부",
  "emailSettings.suppressions.bySystem": "자동 추가",
  "emailSettings.suppressions.remove": "다시 발송 허용",
  "emailSettings.suppressions.removeTitle": "이 주소로 다시 이메일을 보낼까요?",
  "emailSettings.suppressions.removeBody":
    "{email}(으)로 이 워크스페이스의 이메일이 다시 갑니다.",
  "emailSettings.suppressions.removed":
    "{email}(으)로 다시 이메일을 보낼 수 있습니다.",
  "emailSettings.suppressions.removeFailed":
    "주소를 목록에서 제거하지 못했습니다.",
  "emailSettings.suppressions.addTitle": "주소로 발송 중단",
  "emailSettings.suppressions.addDescription":
    "초대를 포함해 이 주소로 가는 모든 이메일을 건너뜁니다.",
  "emailSettings.suppressions.addFailed": "주소를 추가하지 못했습니다.",
  "emailSettings.layout.loadFailed": "레이아웃을 불러오지 못했습니다.",
  "emailSettings.layout.previewFailed": "미리 보기를 표시하지 못했습니다.",
  "emailSettings.layout.saved":
    "레이아웃 버전 {version}이(가) 모든 이메일에 사용됩니다.",
  "emailSettings.layout.saveFailed": "레이아웃을 저장하지 못했습니다.",
  "emailSettings.layout.restored": "버전 {version}(으)로 복원했습니다.",
  "emailSettings.layout.builtIn": "기본 제공 레이아웃",
  "emailSettings.layout.builtInNote":
    "Lumora에 기본으로 들어 있는 레이아웃입니다.",
  "emailSettings.layout.version": "버전 {version}",
  "emailSettings.layout.title": "플랫폼 이메일 레이아웃",
  "emailSettings.layout.description":
    "모든 워크스페이스의 모든 이메일을 감싸는 HTML입니다. 각 워크스페이스의 브랜딩이 자리에 채워집니다.",
  "emailSettings.layout.html": "레이아웃 HTML",
  "emailSettings.layout.problem.empty": "레이아웃이 비어 있습니다.",
  "emailSettings.layout.problem.tooLong": "레이아웃은 최대 100,000자입니다.",
  "emailSettings.layout.problem.unknownSlot":
    "없는 자리를 사용하고 있습니다. 아래 목록의 자리만 사용하세요.",
  "emailSettings.layout.problem.body":
    "레이아웃에 {{body}}가 정확히 한 번 있어야 합니다.",
  "emailSettings.layout.ok": "레이아웃이 올바릅니다.",
  "emailSettings.layout.slots": "자리",
  "emailSettings.layout.slot.body": "이메일 본문(필수, 한 번)",
  "emailSettings.layout.slot.subject": "제목",
  "emailSettings.layout.slot.preheader": "제목 뒤에 보이는 미리 보기 문구",
  "emailSettings.layout.slot.brand": "로고 또는 워크스페이스 이름",
  "emailSettings.layout.slot.workspaceName": "워크스페이스 이름",
  "emailSettings.layout.slot.accentColor": "강조 색상(예: #1a4d39)",
  "emailSettings.layout.slot.supportEmail": "지원 주소(없으면 비움)",
  "emailSettings.layout.slot.footer":
    "바닥글 문구, 지원 주소, 워크스페이스 이름",
  "emailSettings.layout.slot.language": "언어 코드(예: vi)",
  "emailSettings.layout.note": "메모",
  "emailSettings.layout.notePlaceholder": "변경 내용(선택)",
  "emailSettings.layout.discard": "변경 취소",
  "emailSettings.layout.save": "새 버전으로 저장",
  "emailSettings.layout.preview": "미리 보기",
  "emailSettings.layout.render": "미리 보기 생성",
  "emailSettings.layout.previewEmpty":
    "미리 보기를 생성하면 이 레이아웃의 초대 이메일을 볼 수 있습니다.",
  "emailSettings.layout.previewHint":
    "저장하지 않은 HTML과 이 워크스페이스의 브랜딩, 샘플 값을 사용합니다.",
  "emailSettings.layout.versions": "레이아웃 버전",
  "emailSettings.layout.versionsDescription":
    "저장할 때마다 보관됩니다. 이전 버전을 복원하면 최신 버전으로 다시 저장됩니다.",
  "emailSettings.layout.versionColumn": "버전",
  "emailSettings.layout.savedBy": "저장한 사람",
  "emailSettings.layout.current": "사용 중",
  "emailSettings.layout.restore": "복원",
  "emailDeliveries.reason.suppressed": "주소가 수신 거부 목록에 있습니다",
  "emailDeliveries.reason.notConfigured":
    "서버에 이메일 발송이 설정되지 않았습니다",
  "emailDeliveries.reason.untranslated":
    "워크스페이스 언어로 된 내용이 없습니다",
  "emailDeliveries.reason.renderFailed": "이메일을 만들지 못했습니다",
  "emailDeliveries.reason.rejected": "메일 서버가 주소를 거부했습니다",
  "emailDeliveries.reason.smtpError":
    "메일 서버에 연결할 수 없거나 오류가 발생했습니다",
  "emailDeliveries.reason.other": "기타 사유",
  "emailDeliveries.status.Sent": "발송됨",
  "emailDeliveries.status.Failed": "실패",
  "emailDeliveries.status.Skipped": "건너뜀",
  "emailDeliveries.exportFailed": "기록을 내보내지 못했습니다.",
  "emailDeliveries.export": "CSV 내보내기",
  "emailDeliveries.subtitle":
    "Lumora가 발송을 시도한 모든 이메일과 발송되지 않은 사유입니다. {days}일 동안 보관됩니다.",
  "emailDeliveries.scope": "대상",
  "emailDeliveries.scopePlatform": "플랫폼 이메일",
  "emailDeliveries.statusFilter": "상태",
  "emailDeliveries.all": "전체",
  "emailDeliveries.search": "검색",
  "emailDeliveries.searchPlaceholder": "수신자 또는 제목",
  "emailDeliveries.type": "이메일 종류",
  "emailDeliveries.allTypes": "모든 이메일",
  "emailDeliveries.from": "시작일",
  "emailDeliveries.to": "종료일",
  "emailDeliveries.loadFailed": "발송 기록을 불러오지 못했습니다.",
  "emailDeliveries.noMatches": "조건에 맞는 이메일이 없습니다.",
  "emailDeliveries.empty": "아직 발송된 이메일이 없습니다.",
  "emailDeliveries.time": "시간",
  "emailDeliveries.email": "이메일",
  "emailDeliveries.recipient": "수신자",
  "emailDeliveries.result": "결과",
  "emailDeliveries.sentTo": "테스트 모드: {address}(으)로 발송",
  "emailDeliveries.test": "테스트 발송",
  "billing.billingPeriod": "결제 주기",
  "billing.plansTitle": "요금제 선택",
  "billing.plansSubtitle":
    "학습과 채팅을 하나의 요금제로. 언제든 업그레이드하거나 변경할 수 있으며, 가격은 세금 별도입니다.",
  "billing.period.label": "결제 주기",
  "billing.period.month": "월간",
  "billing.period.sixMonths": "6개월",
  "billing.period.year": "연간",
  "billing.billedAmountMonthly": "매월 {amount} 결제",
  "billing.billedAmountSixMonths": "6개월마다 {amount} 결제",
  "billing.billedAmountYearly": "매년 {amount} 결제",
  "billing.firstPeriodThenRegular": "첫 결제 {amount}, 이후 {regular}",
  "billing.currentPlanBadge": "현재 요금제",
  "billing.freeAlwaysAvailable": "항상 포함",
  "billing.freeForever": "영구 무료, 카드 불필요",
  "billing.perMonthShort": "/ 월",
  "billing.freeTagline": "Lumora를 체험하고 내 속도로 학습",
  "billing.freeIncludes": "포함 내용",
  "billing.recommended": "추천",
  "billing.premium": "Premium",
  "billing.premiumTagline": "모든 레슨으로 꾸준히 실력 향상",
  "billing.premiumIncludes": "Premium 추가 혜택",
  "billing.everythingInFree": "무료 요금제의 모든 기능",
  "billing.saveVsMonthly": "월간 대비 {percent}% 절약",
  "billing.trialBadge": "{days}일 무료 체험",
  "billing.notIncluded": "포함되지 않음",
  "billing.startTrialDays": "{days}일 무료 체험 시작",
  "billing.upgrade": "Premium으로 업그레이드",
  "billing.extendPremium": "Premium 연장",
  "billing.paidByTransfer": "일회성 결제(자동 갱신 없음)",
  "billing.noPermissionToSubscribe":
    "현재 역할로는 요금제를 구매할 수 없습니다. 워크스페이스 관리자에게 문의하세요.",
  "billing.plansFootnote":
    "가격은 세금 별도입니다. 채팅 한도는 자동으로 초기화되며 메시지당 요금은 없습니다.",
  "billing.checkoutTitle": "Premium으로 업그레이드",
  "billing.checkoutDescription":
    "결제 주기를 고르고 쿠폰이 있으면 입력한 뒤 카드나 계좌이체로 결제하세요.",
  "billing.feature.agentChat": "워크스페이스 AI 에이전트와 채팅",
  "billing.feature.helpCenter": "도움말 센터 및 지원 요청",
  "settings.tab.account": "계정",
  "settings.tab.workspace": "워크스페이스",
  "settings.emailSummaryHint": "최근 활동을 요약한 짧은 이메일.",
  "settings.productAnnouncementsHint":
    "새 기능과 변경 사항을 알림에 표시합니다.",
  "settings.workspaceIntro":
    "이 설정은 워크스페이스의 모든 사람에게 적용됩니다.",
  "nav.legal": "법률 문서",
  "legal.privacy": "개인정보 처리방침",
  "legal.terms": "이용약관",
  "legal.versionUpdated": "버전 {version} · {date} 업데이트",
  "legal.builtInVersion": "기본 버전",
  "legal.fallbackNotice":
    "이 문서는 아직 사용 중인 언어로 제공되지 않아 영어로 표시됩니다.",
  "legal.loadFailed": "문서를 불러오지 못했습니다.",
  "legal.contents": "목차",
  "legal.backToLumora": "Lumora로 돌아가기",
  "legal.agreeSentence": "{terms} 및 {privacy}을(를) 읽었으며 이에 동의합니다.",
  "legal.mustAgree": "계속하려면 이용약관과 개인정보 처리방침에 동의해 주세요.",
  "legal.acceptFailed": "동의를 저장하지 못했습니다. 다시 시도하세요.",
  "legal.gateTitle": "약관을 확인해 주세요",
  "legal.gateDescription":
    "Lumora를 계속 이용하려면 다음 문서를 읽고 동의해 주세요.",
  "legal.gateUpdatedTitle": "약관이 업데이트되었습니다",
  "legal.gateUpdatedDescription": "변경 사항을 확인하고 동의한 뒤 계속하세요.",
  "legal.signOutInstead": "로그아웃",
  "legal.accept": "동의하고 계속",
  "legal.admin.intro":
    "가입 시 모든 이용자가 동의하는 문서입니다. 언어별로 편집한 뒤 새 버전으로 게시하며, 모두에게 다시 동의를 요청할 수 있습니다. 정식으로 사용하기 전에 변호사의 검토를 받으세요.",
  "legal.admin.currentVersion": "버전 {version} 게시 중",
  "legal.admin.draftLanguages": "게시되지 않은 변경: {languages}",
  "legal.admin.noDrafts": "게시되지 않은 변경이 없습니다.",
  "legal.admin.viewPublic": "공개 페이지 보기",
  "legal.admin.publish": "게시",
  "legal.admin.hasDraft": "게시되지 않은 변경 있음",
  "legal.admin.versions": "게시된 버전",
  "legal.admin.versionsHint":
    "각 버전은 게시 날짜와 게시자와 함께 보관되며, 이용자의 동의는 특정 버전에 연결됩니다.",
  "legal.admin.version": "버전",
  "legal.admin.note": "변경 내용",
  "legal.admin.acceptance": "동의",
  "legal.admin.published": "게시됨",
  "legal.admin.current": "게시 중",
  "legal.admin.askedAgain": "전원 재동의 요청",
  "legal.admin.notAsked": "재동의 없음",
  "legal.admin.noVersions": "아직 게시된 버전이 없어 기본 문서가 표시됩니다.",
  "legal.admin.draftSaved": "초안을 저장했습니다. 게시해야 공개됩니다.",
  "legal.admin.saveFailed": "초안을 저장하지 못했습니다.",
  "legal.admin.draft": "초안",
  "legal.admin.title": "제목",
  "legal.admin.write": "작성",
  "legal.admin.preview": "미리 보기",
  "legal.admin.body": "본문",
  "legal.admin.markdownHint":
    "Markdown: 섹션 제목은 ##, 목록은 -, 굵게는 **…**.",
  "legal.admin.saveDraft": "초안 저장",
  "legal.admin.undoChanges": "변경 취소",
  "legal.admin.discardDraft": "초안 삭제",
  "legal.admin.publishedToast": "버전 {version}이(가) 게시되었습니다.",
  "legal.admin.publishFailed": "문서를 게시하지 못했습니다.",
  "legal.admin.publishTitle": "버전 {version} 게시",
  "legal.admin.publishDescription":
    "{languages} 초안이 게시됩니다. 다른 언어는 현재 내용을 유지합니다.",
  "legal.admin.notePlaceholder": "다시 동의를 요청받은 이용자에게 표시됩니다",
  "legal.admin.askAgain": "모두에게 다시 동의 요청",
  "legal.admin.askAgainHint":
    "중요한 변경용: 이용자는 다음에 Lumora를 열 때 이 버전에 동의해야 합니다.",
  "emailSettings.layout.slot.privacyUrl": "개인정보 처리방침 주소(없으면 비움)",
  "emailSettings.layout.slot.termsUrl": "이용약관 주소(없으면 비움)",
  "settings.agents.tabs": "에이전트 설정",
  "settings.agents.tab.categories": "카테고리",
  "settings.agents.tab.tools": "도구",
  "settings.agents.tab.plugins": "플러그인",
  "settings.agents.tab.functions": "기능 담당",
  "settings.agents.title": "카테고리와 함수 도구",
  "settings.agents.description":
    "이 워크스페이스에서 에이전트를 분류하는 카테고리와 호출할 수 있는 함수 도구입니다.",
  "settings.agents.allTools":
    "나중에 추가되는 도구를 포함해 모든 도구를 허용합니다.",
  "settings.agents.pluginLimitFailed": "한도를 저장하지 못했습니다.",
  "settings.agents.pluginLimitSaved": "한도를 저장했습니다",
  "settings.agents.pluginLimitHint":
    "사용자가 직접 추가한 플러그인만 계산하며 에이전트에 포함된 것은 제외합니다. 0은 사용 안 함, 최대 10. 메시지 하나는 서비스를 최대 10개까지 사용하며 에이전트에 포함된 것이 우선합니다.",
  "settings.agents.pluginLimit": "1인당 켤 수 있는 개인 플러그인 수",
  "settings.agents.editTitle": "에이전트 설정 편집",
  "settings.agents.editDescription":
    "변경 사항은 이 워크스페이스의 모든 사람에게 적용됩니다. 에이전트 편집기에는 여기서 허용한 도구만 표시됩니다.",
  "tenants.agentSearchTools": "도구 검색",
  "tenants.agentNoToolMatches": "일치하는 도구가 없습니다.",
  "markdown.editor": "Markdown 편집기",
  "markdown.formatting": "서식",
  "markdown.bold": "굵게",
  "markdown.italic": "기울임꼴",
  "markdown.heading": "제목",
  "markdown.quote": "인용",
  "markdown.code": "코드",
  "markdown.link": "링크",
  "markdown.bulletList": "글머리 기호 목록",
  "markdown.numberedList": "번호 매기기 목록",
  "markdown.taskList": "작업 목록",
  "markdown.copy": "텍스트 복사",
  "markdown.copied": "복사됨",
  "markdown.view": "보기",
  "markdown.write": "작성",
  "markdown.preview": "미리 보기",
  "markdown.split": "분할",
  "markdown.expand": "전체 화면",
  "markdown.collapse": "전체 화면 종료",
  "markdown.empty": "아직 미리 볼 내용이 없습니다.",
  "markdown.supported": "Markdown 지원",
  "markdown.placeholderText": "텍스트",
  "settings.group.personal": "개인",
  "settings.group.workspace": "워크스페이스",
  "settings.area.accountDescription": "프로필, 비밀번호, 요금제 사용량.",
  "settings.area.securityDescription": "로그인한 기기와 2단계 로그인.",
  "settings.area.notificationsDescription": "Lumora가 보내는 알림.",
  "settings.area.plugins": "플러그인",
  "settings.area.pluginsDescription":
    "에이전트에서 사용하는 플러그인과 항상 허용하는 도구입니다.",
  "settings.area.agents": "에이전트",
  "settings.area.agentsDescription":
    "카테고리, 함수 도구, 기능별 담당 에이전트, 보관된 에이전트 파일의 보관 기간.",
  "settings.area.general": "일반",
  "settings.area.generalDescription":
    "이 워크스페이스의 모든 사람에게 적용되는 기타 설정.",
  "nav.group.people": "사용자",
  "nav.group.ai": "AI 및 에이전트",
  "nav.group.email": "이메일",
  "shell.accountNavigation": "설정 메뉴",
  "shell.accountMenu": "내 계정",
  "shell.department": "부서",
  "shell.accountSettings": "계정 설정",
  "settings.area.menu": "메뉴",
  "settings.area.menuDescription":
    "이 워크스페이스의 모든 사람에게 보이는 사이드 메뉴의 그룹입니다.",
  "navigation.title": "메뉴 그룹",
  "navigation.description":
    "그룹의 페이지는 하나의 항목 아래로 접힙니다. 그룹에 넣지 않은 페이지는 그대로 표시됩니다.",
  "navigation.default": "기본값",
  "navigation.custom": "이 워크스페이스용",
  "navigation.noGroups": "그룹 없음: 모든 페이지가 따로 표시됩니다.",
  "navigation.loadFailed": "메뉴 그룹을 불러오지 못했습니다.",
  "navigation.editTitle": "메뉴 그룹 정리",
  "navigation.editDescription":
    "변경 사항은 이 워크스페이스의 모든 사람에게 적용됩니다. 그룹은 첫 페이지 위치에 표시되며, 각자 열 수 있는 페이지만 봅니다.",
  "navigation.groupName": "그룹 이름",
  "navigation.groupNumber": "그룹 {number}",
  "navigation.removeGroup": "{name} 그룹 삭제",
  "navigation.removePage": "그룹에서 {name} 제거",
  "navigation.addPage": "페이지 추가",
  "navigation.addPageTo": "{name}에 페이지 추가",
  "navigation.addGroup": "그룹 추가",
  "navigation.restoreDefault": "기본값 복원",
  "navigation.saved": "메뉴 그룹을 저장했습니다.",
  "navigation.restored": "기본 메뉴로 되돌렸습니다.",
  "navigation.saveFailed": "메뉴 그룹을 저장하지 못했습니다.",
  "navigation.needName": "모든 그룹에 이름이 필요합니다.",
  "navigation.needPages": "모든 그룹에 페이지가 하나 이상 필요합니다.",
  "settings.subtitleByApp":
    "이 워크스페이스의 설정을 쓰이는 곳별로 묶었습니다. 내 역할로 열 수 있는 항목만 보입니다.",
  "settings.group.platform": "플랫폼",
  "settings.group.ai": "AI",
  "settings.area.email": "이메일",
  "settings.area.emailDescription":
    "이 워크스페이스 이메일의 발신자, 모양, 발송 규칙입니다.",
  "settings.updatedBy": "{time}에 {name}님이 업데이트",
  "settings.updatedAt": "{time}에 업데이트",
  "settings.email.delivery": "발송",
  "settings.email.deliveryReady": "메일 서버 연결됨",
  "settings.email.deliveryOff": "메일 서버 미설정",
  "settings.email.yes": "예",
  "settings.email.no": "아니요",
  "settings.email.off": "꺼짐",
  "settings.email.testModeTo": "켜짐: 모든 이메일을 {address}(으)로 보냄",
  "settings.email.open": "이메일 설정 열기",
  "billing.tier.pro": "Pro",
  "billing.tier.max": "Max",
  "billing.tier.ultra": "Ultra",
  "billing.tier.freeTagline": "더 적은 채팅 한도로 Lumora 체험하기",
  "billing.tier.proTagline": "꾸준한 일상 사용에 적합",
  "billing.tier.maxTagline": "많은 일상 사용에 적합",
  "billing.tier.ultraTagline": "가장 많은 사용량에 적합",
  "billing.tier.proUsage": "{hours}시간 세션 한도와 주간 한도로 채팅",
  "billing.tier.multipleUsage": "{hours}시간마다, 매주 Pro의 {times}배 사용량",
  "billing.tier.shareUsage":
    "{hours}시간마다, 그리고 매주 Pro 사용량의 {times}",
  "billing.tier.splitUsage":
    "{hours}시간 세션마다 Pro의 {session} · 매주 Pro의 {week}",
  "billing.tier.everythingInPro": "Pro의 모든 기능",
  "billing.perMonthTax": "/ 월 + 세금",
  "billing.upgradeTo": "{plan}(으)로 업그레이드",
  "billing.switchAtRenewal": "갱신 시 {plan}(으)로 전환",
  "billing.renewAs": "{plan}(으)로 갱신",
  "billing.startsOn": "{date} 시작",
  "billing.included": "포함",
  "billing.comparePlans": "모든 요금제 비교",
  "billing.compareFeature": "제공 내용",
  "billing.otherPlansTitle": "다른 요금제",
  "billing.otherPlansHint":
    "업그레이드는 즉시 적용되며 이번 기간의 남은 기간에 대한 차액만 결제합니다. 낮은 요금제는 다음 갱신부터 시작됩니다.",
  "billing.scheduledChange": "{date}에 {plan}(으)로 전환됩니다.",
  "billing.extendPlan": "연장",
  "billing.extendPlanTitle": "{plan} 연장",
  "billing.extendHint":
    "이 플랜은 자동으로 갱신되지 않습니다. 연장하면 한 기간을 더 구매하며, 새 기간은 {date} 이후에 시작되므로 남은 날이 사라지지 않습니다.",
  "billing.renewLaterHint":
    "이 플랜은 일회성 결제이며 자동으로 갱신되지 않습니다. {date}(종료 7일 전)부터 여기에 연장 버튼이 표시되어 한 기간을 더 구매할 수 있습니다. 새 기간은 현재 종료일 이후에 시작됩니다.",
  "billing.extendDescription":
    "현재 플랜을 한 기간 더 구매합니다. 새 기간은 현재 종료일 이후에 시작되므로 남은 날이 사라지지 않습니다.",
  "billing.paidManually": "관리자가 설정",
  "billing.usage.title": "사용량",
  "billing.usage.hint":
    "채팅, 음성, AI가 채점하는 연습은 모두 요금제 한도를 사용하며, 큰 모델과 음성은 더 빨리 소모합니다.",
  "billing.usage.session": "현재 세션",
  "billing.usage.week": "이번 주",
  "billing.usage.percentUsed": "{percent}% 사용",
  "billing.usage.resets": "{time}에 초기화",
  "billing.usage.startsWithNext": "다음 메시지부터 시작",
  "billing.usage.loadFailed": "사용량을 불러올 수 없습니다.",
  "billing.usage.limitReached": "채팅 한도에 도달했습니다.",
  "billing.usage.limitReachedUntil":
    "채팅 한도에 도달했습니다. {time}에 초기화됩니다.",
  "billing.usage.nearSession":
    "이번 세션 한도의 {percent}% 사용 · {time}에 초기화",
  "billing.usage.nearWeek": "이번 주 한도의 {percent}% 사용 · {time}에 초기화",
  "billing.usage.seePlans": "요금제 보기",
  "billing.change.upgradeDescription":
    "새 요금제가 즉시 적용됩니다. 이번 기간의 남은 기간에 대한 차액만 결제합니다.",
  "billing.change.downgradeTitle": "{plan}(으)로 전환",
  "billing.change.downgradeDescription":
    "현재 요금제는 이번 기간이 끝날 때까지 유지됩니다. 지금은 결제되지 않습니다.",
  "billing.change.dueNow": "지금 결제",
  "billing.change.startsOn": "새 요금제 시작",
  "billing.change.now": "지금",
  "billing.change.prorationNote":
    "이번 기간의 남은 일수에 대해 카드로 결제됩니다(세금 별도). 갱신은 새 요금제 가격으로 진행됩니다.",
  "billing.change.transferNote":
    "이번 기간의 남은 일수만큼 계좌이체로 결제합니다. 종료일은 그대로입니다.",
  "billing.change.downgradeNote":
    "{date}까지 현재 요금제를 유지하고, 이후 새 요금제 가격으로 갱신됩니다.",
  "billing.change.confirmUpgrade": "지금 업그레이드",
  "billing.change.confirmDowngrade": "갱신 시 전환",
  "billing.change.payByTransfer": "계좌이체로 결제",
  "billing.change.working": "처리 중…",
  "billing.change.previewFailed": "이 변경의 가격을 계산할 수 없습니다.",
  "billing.change.failed": "요금제를 변경할 수 없습니다.",
  "billing.change.upgraded": "이제 {plan}을(를) 사용합니다.",
  "billing.change.scheduled": "{plan}이(가) {date}에 시작됩니다.",
  "billingAdmin.tiersTitle": "요금제",
  "billingAdmin.tiersHint":
    "유료 요금제별 월 가격(세금 별도). 더 긴 기간은 아래 할인을 적용합니다.",
  "billingAdmin.monthlyPrice": "월 가격",
  "billingAdmin.periodsTitle": "결제 기간",
  "billingAdmin.periodsHint":
    "판매할 기간과 6개월 또는 12개월을 한 번에 결제할 때의 할인.",
  "billingAdmin.noDiscount": "정가",
  "billingAdmin.periodDiscount": "할인",
  "billingAdmin.limitsTitle": "채팅 한도",
  "billingAdmin.limitsHint":
    "Free를 포함한 모든 요금제에는 세션별, 주별 한도가 있습니다. Pro의 한도를 모델 비용(USD)으로 설정하면 다른 요금제는 그 배수가 됩니다. 학습은 제한되지 않습니다.",
  "billingAdmin.allowanceTier": "요금제",
  "billingAdmin.allowanceSession": "세션당 (× Pro)",
  "billingAdmin.allowanceWeek": "주당 (× Pro)",
  "billingAdmin.allowanceResult": "한도 (세션 · 주)",
  "billingAdmin.allowanceBase": "기준",
  "billingAdmin.freeCost":
    "Free 계정 하나의 모델 비용은 월 최대 {amount}입니다.",
  "billingAdmin.sessionHours": "세션 길이",
  "billingAdmin.proSessionBudget": "Pro 세션당 한도",
  "billingAdmin.proWeeklyBudget": "Pro 주당 한도",
  "billingAdmin.budgetHint":
    "USD 기준 모델 비용(모델별 가격의 입력·캐시·출력 토큰). 사용자에게는 비율만 표시됩니다.",
  "billingAdmin.multiplier": "{plan} × Pro / {window}",
  "billingAdmin.marginTitle": "비용 확인",
  "billingAdmin.marginHint":
    "요금제별 월 수입과 사용자가 주간 한도를 모두 사용할 때의 모델 비용을 비교합니다. 70%를 넘으면 표시됩니다.",
  "billingAdmin.marginPlan": "요금제",
  "billingAdmin.marginRevenue": "수입 / 월",
  "billingAdmin.marginCost": "최대 모델 비용 / 월",
  "billingAdmin.marginShare": "비용 비율",
  "billingAdmin.marginFlagged": "{count}개 70% 초과",
  "billingAdmin.taxTitle": "세금",
  "billingAdmin.taxHint":
    "가격은 세금 별도로 표시됩니다. Stripe Tax는 카드 결제 시 세금을 추가하고, 계좌이체는 고정 세율의 VAT를 추가합니다.",
  "billingAdmin.stripeTax": "카드 결제 시 Stripe Tax",
  "billingAdmin.stripeTaxHint":
    "Stripe 계정에서 Stripe Tax를 설정해야 하며, 결제 시 청구지 주소를 묻습니다.",
  "billingAdmin.transferVat": "계좌이체에 VAT 추가",
  "billingAdmin.transferVatPercent": "VAT 세율",
  "billingAdmin.invalidSettings":
    "값을 확인하세요: 가격 5–10,000 USD, 할인 0–50%, 주간 한도는 세션 한도 이상.",
  "billingAdmin.tabSubscribers": "구독자",
  "billingAdmin.subscribersTitle": "유료 계정",
  "billingAdmin.subscribersHint":
    "현재 또는 과거에 유료 요금제를 사용한 계정. 현금 등 다른 방법으로 결제한 경우 직접 요금제를 설정하세요.",
  "billingAdmin.subscribersAll": "전체",
  "billingAdmin.subscribersEnded": "종료됨",
  "billingAdmin.subscribersFilter": "요금제로 필터",
  "billingAdmin.subscribersSearch": "이메일 또는 이름 검색",
  "billingAdmin.subscribersAccount": "계정",
  "billingAdmin.subscribersUntil": "결제 만료일",
  "billingAdmin.subscribersMethod": "결제 수단",
  "billingAdmin.subscribersEndedOn": "{date} 종료",
  "billingAdmin.subscribersEmpty": "아직 유료 계정이 없습니다.",
  "billingAdmin.subscribersNoMatches": "검색과 일치하는 계정이 없습니다.",
  "billingAdmin.method.Stripe": "카드(Stripe)",
  "billingAdmin.method.BankTransfer": "계좌이체",
  "billingAdmin.method.Manual": "수동 설정",
  "billingAdmin.method.Simulated": "테스트 결제",
  "billingAdmin.grantTitle": "직접 요금제 설정",
  "billingAdmin.grantSetPlan": "요금제 설정",
  "billingAdmin.grantDescription":
    "현금 등 다른 방법으로 받은 결제용입니다. 사유는 결제 내역과 감사 로그에 남습니다.",
  "billingAdmin.grantAccountPlaceholder": "이름 또는 이메일로 구성원 검색",
  "billingAdmin.grantAccountNone": "일치하는 활성 구성원이 없습니다.",
  "billingAdmin.grantAccountLoadFailed": "구성원을 불러올 수 없습니다.",
  "billingAdmin.grantEmail": "계정",
  "billingAdmin.grantPlan": "요금제",
  "billingAdmin.grantUntil": "결제 만료일",
  "billingAdmin.grantAmount": "받은 금액(선택)",
  "billingAdmin.grantCurrency": "통화",
  "billingAdmin.grantReason": "사유",
  "billingAdmin.grantReasonPlaceholder": "사무실에서 현금 1,200,000 VND 결제",
  "billingAdmin.grantReasonHint":
    "필수. 설정과 함께 저장되며 계정 내역에 표시됩니다.",
  "billingAdmin.grantSubmit": "요금제 설정",
  "billingAdmin.grantSaved": "{plan}(으)로 설정했습니다.",
  "billingAdmin.grantEnded": "유료 이용을 종료했습니다.",
  "billingAdmin.grantFailed": "요금제를 설정할 수 없습니다.",
  "billingAdmin.grantStripeBlocked":
    "Stripe 카드로 결제 중입니다. 먼저 Stripe에서 취소하세요.",
  "billingAdmin.adjustTitle": "요금제 조정",
  "billingAdmin.adjustSubmit": "변경 저장",
  "billingAdmin.planUntil": "{plan} · {date}까지",
  "billingAdmin.grantCurrent": "현재",
  "billingAdmin.grantAfter": "저장 후",
  "billingAdmin.grantDowngradeWarning":
    "요금제가 {from}에서 {to}(으)로 낮아집니다.",
  "billingAdmin.grantShortenWarning":
    "현재 만료일({date})보다 일찍 이용이 끝납니다.",
  "billingAdmin.grantScheduledWarning": "예약된 요금제 변경이 취소됩니다.",
  "billingAdmin.revokeTitle": "요금제 회수",
  "billingAdmin.revokeSubmit": "요금제 회수",
  "billingAdmin.revokeHint": "계정은 즉시 Free로 돌아갑니다.",
  "billingAdmin.revokeReasonPlaceholder": "다른 계정에 잘못 부여함",
  "billingAdmin.revokeReasonHint":
    "필수. 이 변경과 함께 저장되며 계정 내역에 표시됩니다.",
  "billingAdmin.revokeFailed": "요금제를 회수하지 못했습니다.",
  "billingAdmin.historyTitle": "결제 내역",
  "billingAdmin.historyDescription": "결제 및 직접 설정한 요금제(최신순).",
  "billingAdmin.historyEmpty": "아직 결제가 없습니다.",
  "billingAdmin.recordedBy": "{email}이(가) 기록",
  "billingAdmin.window.session": "세션",
  "billingAdmin.window.week": "주",
  "auth.continueWithProvider": "{provider}(으)로 계속",
  "auth.reset.title": "비밀번호를 잊으셨나요?",
  "auth.reset.description":
    "업무용 이메일을 입력하면 새 비밀번호를 설정할 6자리 코드를 보내 드립니다.",
  "auth.reset.invalidEmail": "올바른 이메일 주소를 입력하세요.",
  "auth.reset.sendCode": "코드 보내기",
  "auth.reset.sendFailed": "코드를 보내지 못했습니다. 잠시 후 다시 시도하세요.",
  "auth.reset.newPasswordTitle": "새 비밀번호 설정",
  "auth.reset.codeSentTo":
    "이 이메일을 쓰는 계정이 있다면 다음 주소로 코드를 보냈습니다:",
  "auth.reset.newPassword": "새 비밀번호",
  "auth.reset.confirmPassword": "새 비밀번호 확인",
  "auth.reset.passwordHint": "{count}자 이상.",
  "auth.reset.passwordTooShort": "{count}자 이상 입력하세요.",
  "auth.reset.passwordMismatch": "두 비밀번호가 일치하지 않습니다.",
  "auth.reset.save": "새 비밀번호 저장",
  "auth.reset.saving": "저장 중…",
  "auth.reset.failed": "비밀번호를 변경하지 못했습니다.",
  "auth.reset.changeEmail": "다른 이메일 사용",
  "auth.reset.done":
    "비밀번호가 변경되었고 다른 기기에서 로그아웃되었습니다. 새 비밀번호로 로그인하세요.",
  "auth.reset.codeInvalid":
    "코드가 틀렸거나 만료되었습니다. 최신 이메일을 확인하거나 새 코드를 보내세요.",
  "auth.reset.wait": "방금 코드를 보냈습니다. 잠시 후 다시 요청하세요.",
  "help.messageCount": "메시지 {count}개",
  "help.conversation": "대화",
  "help.replyPlaceholder": "지원팀에 보낼 답장을 입력하세요…",
  "help.replyPlaceholderSupport": "요청자에게 보낼 답장을 입력하세요…",
  "help.sendShortcut": "⌘/Ctrl + Enter로 보내기",
  "help.details": "요청 정보",
  "help.status": "상태",
  "help.requester": "요청자",
  "help.createdAt": "보낸 시간",
  "help.lastActivity": "최근 활동",
  "help.closedAt": "닫은 시간",
  "helpAdmin.settings": "설정",
  "helpAdmin.owner": "담당자",
  "helpAdmin.unassigned": "미배정",
  "helpAdmin.ownerAll": "전체",
  "helpAdmin.ownerMine": "내 담당",
  "helpAdmin.ownerPeople": "지원 담당자",
  "helpAdmin.ownerDepartments": "부서",
  "helpAdmin.ownerUnknown": "더 이상 지원하지 않음",
  "helpAdmin.assigned": "요청을 배정했습니다",
  "helpAdmin.unassignedDone": "담당자를 해제했습니다",
  "helpAdmin.assignFailed": "요청을 배정하지 못했습니다.",
  "helpAdmin.waitingHint": "지원을 기다리는 요청",
  "helpAdmin.queueEmptyMine": "나 또는 내 부서에 배정된 요청이 없습니다.",
  "nav.waitingCount": "{count}건 대기 중",
  "notifications.supportRequestedTitle": "{person} 님이 지원을 요청했습니다",
  "notifications.supportRepliedTitle": "{person} 님이 지원 요청에 답장했습니다",
  "notifications.supportAssignedTitle": "지원 요청이 배정되었습니다",
  "notifications.supportMessageBody": "{subject}: {message}",
  "notifications.supportAssignedBody": "{subject} · 배정: {person}",
  "helpRouting.title": "새 요청 배정",
  "helpRouting.description":
    "주제별로 새 요청을 받을 사람이나 부서를 선택하세요. 담당자가 없는 주제는 모든 지원 담당자에게 알립니다.",
  "helpRouting.everyone": "모든 지원 담당자",
  "helpRouting.saved": "배정 규칙을 저장했습니다",
  "helpRouting.saveFailed": "배정 규칙을 저장하지 못했습니다.",
  "helpRouting.loadFailed": "배정 규칙을 불러오지 못했습니다.",
  "settings.area.help": "도움말 및 지원",
  "settings.area.helpDescription": "주제별 새 지원 요청 담당자",
  "settings.area.helpOpenQueue": "요청 목록 열기",
  "emailTemplates.event.supportRequestCreated": "새 지원 요청",
  "emailTemplates.event.supportRequestReplied": "요청자 답장",
  "emailTemplates.event.supportRequestAssigned": "지원 요청 배정",
  "audit.phrase": "{subject} {verb}",
  "audit.subject.tenant": "워크스페이스",
  "audit.subject.tenantDomain": "도메인",
  "audit.subject.tenantUser": "구성원",
  "audit.subject.tenantAgentCategories": "에이전트 카테고리",
  "audit.subject.tenantAgentFunctions": "에이전트 함수 도구",
  "audit.subject.user": "사용자",
  "audit.subject.userInvitation": "초대",
  "audit.subject.agent": "에이전트",
  "audit.subject.agentRetentionSettings": "에이전트 파일 보존",
  "audit.subject.agentProviderProvisioning": "에이전트 설정",
  "audit.subject.agentKnowledgeFile": "지식 파일",
  "audit.subject.agentKnowledgeFileIngestion": "지식 파일 처리",
  "audit.subject.agentFunctionMapping": "에이전트 배정",
  "audit.subject.agentMember": "에이전트 구성원",
  "audit.subject.agentDepartment": "에이전트 부서",
  "audit.subject.department": "부서",
  "audit.subject.departmentMember": "부서 구성원",
  "audit.subject.ingestionJob": "처리 작업",
  "audit.subject.chatSession": "대화",
  "audit.subject.learningUnit": "학습 단원",
  "audit.subject.course": "코스",
  "audit.subject.level": "레벨",
  "audit.subject.unit": "단원",
  "audit.subject.lesson": "레슨",
  "audit.subject.workbook": "워크북",
  "audit.subject.grammarTopic": "문법 주제",
  "audit.subject.studyPath": "학습 경로",
  "audit.subject.studyLearningSettings": "학습 설정",
  "audit.subject.studyLesson": "학습 레슨",
  "audit.subject.studyQuestion": "문제",
  "audit.subject.readingListeningLesson": "읽기·듣기 레슨",
  "audit.subject.integratedStudyLevel": "통합 학습 레벨",
  "audit.subject.integratedStudyUnit": "통합 학습 단원",
  "audit.subject.integratedStudyQuestion": "통합 학습 문제",
  "audit.subject.leaderboard": "순위표",
  "audit.subject.leaderboardSchedule": "순위표 업데이트 일정",
  "audit.subject.leaderboardRefresh": "순위표 새로 고침",
  "audit.subject.billingSettings": "결제 설정",
  "audit.subject.billingPromotion": "프로모션",
  "audit.subject.subscription": "구독",
  "audit.subject.payment": "결제",
  "audit.subject.helpArticle": "도움말 문서",
  "audit.subject.supportTicket": "지원 요청",
  "audit.subject.supportRouting": "지원 배정 규칙",
  "audit.subject.workspace": "워크스페이스(이전)",
  "audit.subject.workspaceMember": "워크스페이스 구성원(이전)",
  "audit.subject.ontologyPack": "온톨로지 팩",
  "audit.subject.ontologyPackVersion": "온톨로지 버전",
  "audit.subject.ontologyVersion": "온톨로지 버전",
  "audit.subject.ontologyModelFile": "온톨로지 데이터 파일",
  "audit.subject.ontologyAction": "온톨로지 작업",
  "audit.subject.ontologyActionProposal": "작업 제안",
  "audit.subject.ontologyActionLogEntry": "작업 기록",
  "audit.subject.platform": "플랫폼",
  "audit.subject.rolePermission": "역할 권한",
  "audit.subject.userRole": "사용자 역할",
  "audit.subject.role": "역할",
  "audit.verb.created": "생성됨",
  "audit.verb.updated": "업데이트됨",
  "audit.verb.deleted": "삭제됨",
  "audit.verb.archived": "보관됨",
  "audit.verb.published": "게시됨",
  "audit.verb.unpublished": "게시 취소됨",
  "audit.verb.added": "추가됨",
  "audit.verb.removed": "제거됨",
  "audit.verb.roleChanged": "역할 변경됨",
  "audit.verb.imported": "가져옴",
  "audit.verb.uploaded": "업로드됨",
  "audit.verb.shared": "공유됨",
  "audit.verb.applied": "적용됨",
  "audit.verb.requested": "요청됨",
  "audit.verb.approved": "승인됨",
  "audit.verb.rejected": "거부됨",
  "audit.verb.reverted": "되돌림",
  "audit.verb.reordered": "순서 변경됨",
  "audit.verb.granted": "부여됨",
  "audit.verb.answered": "답변됨",
  "audit.verb.closed": "종료됨",
  "audit.verb.assigned": "배정됨",
  "audit.verb.succeeded": "성공",
  "audit.verb.failed": "실패",
  "audit.verb.started": "시작됨",
  "audit.verb.completed": "완료됨",
  "audit.verb.resent": "다시 보냄",
  "audit.verb.revoked": "취소됨",
  "audit.verb.dataPurged": "데이터 삭제됨",
  "audit.verb.loggedIn": "로그인",
  "audit.verb.loggedOut": "로그아웃",
  "audit.verb.registered": "가입됨",
  "audit.verb.resolved": "열림",
  "audit.verb.accessDenied": "접근 거부",
  "audit.verb.queued": "대기열에 추가됨",
  "audit.verb.upserted": "저장됨",
  "audit.verb.moved": "이동됨",
  "audit.verb.deactivated": "꺼짐",
  "audit.verb.activated": "켜짐",
  "audit.whole.platformSystemEvent": "시스템 이벤트",
  "audit.whole.manualGrant": "요금제 수동 부여",
  "agents.inUse": "사용 중",
  "chat.feedback.helpful": "도움이 됨",
  "chat.feedback.notHelpful": "도움이 안 됨",
  "chat.feedback.failed": "평가를 저장하지 못했습니다. 다시 시도하세요.",
  "chat.starters": "예시 질문",
  "agents.session.conversation": "대화 시작",
  "agents.session.conversationHint":
    "빈 채팅에 표시되는 내용: 입력창 안내 문구와 클릭해 시작할 수 있는 예시 질문 최대 4개.",
  "agents.session.inputPlaceholder": "입력창 안내 문구",
  "agents.session.starterPrompt": "예시 질문",
  "agents.session.addStarter": "예시 질문 추가",
  "agents.session.skills": "스킬",
  "agents.session.skillsHint":
    "특정 작업을 위한 지침입니다. 에이전트는 각 스킬의 이름과 사용 시점만 보고, 요청에 필요할 때만 지침을 읽으므로 긴 절차가 메시지마다 토큰을 쓰지 않습니다.",
  "agents.session.addSkill": "스킬 추가",
  "agents.session.skillName": "이름 (예: check-damage)",
  "agents.session.skillDescription": "사용 시점",
  "agents.session.skillContent": "지침 (Markdown)",
  "agents.evaluations.runCase": "케이스 {number} 실행",
  "agents.evaluations.feedback": "채팅 피드백",
  "agents.evaluations.feedbackNone": "아직 평가된 답변이 없습니다.",
  "agents.evaluations.feedbackRate": "{rate} 도움이 됨",
  "agents.evaluations.feedbackRecent":
    "최근 {days}일: 도움이 됨 {helpful}, 도움이 안 됨 {notHelpful} ({rate})",
  "agents.evaluations.feedbackPrivacy":
    "개수만 표시됩니다. 대화 내용은 비공개로 유지됩니다.",
  "agents.evaluations.passScore": "통과 점수",
  "agents.evaluations.passScoreHint":
    "루브릭 점수가 이 값 이상이면 통과입니다 (0.1~1).",
  "agents.evaluations.myNotHelpful": "도움이 안 됨으로 평가한 내 답변",
  "agents.evaluations.noRatedAnswers":
    "아직 없습니다. 채팅에서 엄지 버튼으로 답변을 평가하세요.",
  "agents.evaluations.addAsCase": "케이스로 추가",
  "agents.evaluations.added": "추가됨",
  "aiModels.cacheWritePrice": "캐시 쓰기 (USD / 100만 토큰)",
  "aiModels.cacheWriteHint":
    "GPT-5.6 이상은 프롬프트 캐시에 쓴 토큰을 과금할 수 있습니다. 비워 두면 입력으로 과금합니다.",
  "aiModels.audioInputPrice": "오디오 입력 (USD / 100만 토큰)",
  "aiModels.audioOutputPrice": "오디오 출력 (USD / 100만 토큰)",
  "aiModels.audioPriceHint":
    "음성 대화는 모델이 듣고 말하는 오디오에 요금이 부과됩니다. 모델의 Azure 가격표에서 가격을 입력하세요. 캐시 가격이 비어 있으면 오디오 입력 가격으로 계산합니다.",
  "aiModels.audioPriceRequired": "오디오 입력 및 출력 가격을 입력하세요.",
  "aiModels.cachedAudioAboveInput":
    "캐시된 오디오 입력 가격은 오디오 입력 가격보다 높을 수 없습니다.",
  "aiModels.cachedAudioInputPrice": "캐시된 오디오 입력 (USD / 100만 토큰)",
  "aiModels.audioPrices": "오디오",
  "aiModels.textPricesHint":
    "음성도 텍스트 토큰을 사용합니다: 에이전트 지침, 도구 결과, 다시 읽는 대화 기록, 에이전트가 쓰는 텍스트입니다.",
  "aiModels.textPrices": "텍스트",
  "agents.page.sections": "에이전트 섹션",
  "agents.page.notFound": "이 에이전트가 없거나 열 권한이 없습니다.",
  "nav.jobSchedule": "작업 일정",
  "jobs.tabJobs": "작업",
  "jobs.tabHistory": "기록",
  "jobs.title": "백그라운드 작업",
  "jobs.hint":
    "백그라운드 작업이 실행되는 시각을 설정합니다. 변경 사항은 즉시 적용됩니다.",
  "jobs.timesIn": "시간은 {zone} 기준입니다.",
  "jobs.timeZone": "시간대",
  "jobs.assign": "작업 할당",
  "jobs.searchLabel": "작업 검색",
  "jobs.searchPlaceholder": "작업 또는 기능으로 검색",
  "jobs.statusFilter": "작업 상태",
  "jobs.filter.all": "전체",
  "jobs.col.job": "작업",
  "jobs.col.schedule": "일정",
  "jobs.col.status": "상태",
  "jobs.col.nextRun": "다음 실행",
  "jobs.col.lastRun": "마지막 실행",
  "jobs.status.onSchedule": "일정대로",
  "jobs.status.off": "꺼짐",
  "jobs.status.running": "실행 중",
  "jobs.status.overtime": "시간 초과",
  "jobs.status.starting": "시작 중…",
  "jobs.startedAt": "{time} 시작",
  "jobs.never": "아직 실행 안 됨",
  "jobs.today": "오늘 {time}",
  "jobs.tomorrow": "내일 {time}",
  "jobs.yesterday": "어제 {time}",
  "jobs.empty":
    "할당된 작업이 없습니다. 작업을 할당하면 일정에 따라 실행됩니다.",
  "jobs.noMatches": "일치하는 작업이 없습니다.",
  "jobs.loadFailed": "작업을 불러오지 못했습니다.",
  "jobs.action.runNow": "지금 실행",
  "jobs.action.edit": "일정 편집",
  "jobs.action.history": "기록 보기",
  "jobs.action.unassign": "할당 해제",
  "jobs.runningHint": "지금 실행 중입니다.",
  "jobs.startingHint": "곧 실행됩니다.",
  "jobs.runNowStarted": "{job} 작업이 곧 실행됩니다.",
  "jobs.runNowFailed": "작업을 시작하지 못했습니다.",
  "jobs.unassignTitle": "{job} 할당을 해제할까요?",
  "jobs.unassignHint":
    "작업이 더 이상 실행되지 않고 목록에서 빠집니다. 기록은 유지되며 나중에 다시 할당할 수 있습니다.",
  "jobs.unassignRunningHint": "진행 중인 실행은 끝까지 완료됩니다.",
  "jobs.unassignFailed": "할당을 해제하지 못했습니다.",
  "jobs.unassignedNotice": "{job} 할당을 해제했습니다.",
  "jobs.repeat.everyMinutes": "{count}분마다",
  "jobs.repeat.everyHour": "매시 :{minute}",
  "jobs.repeat.everyHours": "{count}시간마다 :{minute}",
  "jobs.repeat.daily": "매일 {times}",
  "jobs.repeat.weekly": "{days} {time}",
  "jobs.repeat.weekdays": "평일 {time}",
  "jobs.repeat.monthly": "매월 {day}일 {time}",
  "jobs.repeat.custom": "사용자 지정 일정",
  "jobs.editTitle": "일정 편집: {job}",
  "jobs.runOnSchedule": "일정대로 실행",
  "jobs.runOnScheduleHint": "꺼짐: 누군가 지금 실행을 누를 때만 실행됩니다.",
  "jobs.howToSet": "설정 방법",
  "jobs.quickPick": "빠른 선택",
  "jobs.enterCron": "cron 입력",
  "jobs.repeat": "반복",
  "jobs.mode.minutes": "몇 분마다",
  "jobs.mode.hours": "몇 시간마다",
  "jobs.mode.daily": "매일",
  "jobs.mode.weekly": "매주",
  "jobs.mode.monthly": "매월",
  "jobs.interval": "간격",
  "jobs.everyHourOption": "1시간마다",
  "jobs.everyHoursOption": "{count}시간마다",
  "jobs.atMinute": "분",
  "jobs.time": "시각",
  "jobs.days": "요일",
  "jobs.dayOfMonth": "날짜",
  "jobs.dayOfMonthHint": "이 날짜가 없는 달은 건너뜁니다(예: 4월 31일).",
  "jobs.problem.time": "시간을 HH:MM 형식으로 입력하세요.",
  "jobs.problem.weekdays": "요일을 하나 이상 선택하세요.",
  "jobs.problem.day": "1~31 사이의 날짜를 선택하세요.",
  "jobs.cron": "cron",
  "jobs.cronHint":
    "다섯 필드: 분 시 일 월 요일({zone} 기준). 실행 간격은 최소 {minutes}분입니다.",
  "jobs.cronInvalid":
    "올바르지 않은 일정입니다. 다섯 필드로, 최소 {minutes}분 간격이어야 합니다.",
  "jobs.cronToSave": "저장할 cron",
  "jobs.inZone": "{zone} 기준",
  "jobs.nextRuns": "다음 {count}회 실행",
  "jobs.noNextRuns": "이 일정은 실행되지 않습니다.",
  "jobs.offPreviewHint": "꺼져 있는 동안 이 실행은 건너뜁니다.",
  "jobs.maxDuration": "최대 실행 시간(분)",
  "jobs.maxDurationPlaceholder": "기본값: {minutes}",
  "jobs.maxDurationHint":
    "비워 두면 작업 기본값({minutes}분)을 사용합니다. 5~720. 더 오래 걸리는 실행은 계속되며 기록에 시간 초과로 표시됩니다.",
  "jobs.maxDurationInvalid": "5~720 사이의 숫자를 입력하거나 비워 두세요.",
  "jobs.recentRuns": "최근 실행",
  "jobs.noRecentRuns": "아직 실행 기록이 없습니다.",
  "jobs.updatedBy": "{time} {name} 님이 업데이트",
  "jobs.updatedBySystem": "{time} Lumora가 할당",
  "jobs.saved": "{job} 일정을 저장했습니다.",
  "jobs.saveFailed": "일정을 저장하지 못했습니다.",
  "jobs.assignTitle": "작업 할당",
  "jobs.assignHint": "작업을 고른 다음 실행 시각을 정하세요.",
  "jobs.feature": "기능",
  "jobs.job": "작업",
  "jobs.featureCount": "{total}개 중 {open}개 미할당",
  "jobs.featureAllAssigned": "이 기능의 모든 작업이 할당되었습니다.",
  "jobs.noUnassigned": "모든 작업이 이미 할당되었습니다.",
  "jobs.defaultSchedule": "기본: {schedule}",
  "jobs.assignAction": "할당",
  "jobs.assignedNotice": "{job} 작업을 할당했습니다.",
  "jobs.assignFailed": "작업을 할당하지 못했습니다.",
  "jobs.timeZoneTitle": "시간대",
  "jobs.timeZoneHint":
    "모든 일정은 이 시간대를 기준으로 하며 이 페이지의 시간도 이 기준으로 표시됩니다. 다음 실행이 바로 바뀝니다.",
  "jobs.timeZoneSearch": "시간대 검색",
  "jobs.timeZoneNone": "일치하는 시간대가 없습니다.",
  "jobs.timeZoneMore": "더 입력해 목록을 좁히세요.",
  "jobs.timeZoneSaved": "시간대를 {zone}(으)로 변경했습니다.",
  "jobs.timeZoneFailed": "시간대를 변경하지 못했습니다.",
  "jobs.name.expireActionProposals": "작업 제안 만료",
  "jobs.description.expireActionProposals":
    "24시간 넘게 대기한 에이전트 작업 제안을 만료 처리합니다.",
  "jobs.name.releaseArchivedFiles": "보관된 에이전트의 파일 해제",
  "jobs.description.releaseArchivedFiles":
    "워크스페이스 보존 기간보다 오래 보관된 에이전트의 파일을 해제합니다.",
  "jobs.name.purgeRunHistory": "작업 기록 정리",
  "jobs.description.purgeRunHistory":
    "{days}일이 지난 작업 실행 기록을 삭제합니다. 일정 변경 기록은 유지됩니다.",
  "jobs.name.resumeBackgroundWork": "백그라운드 작업 재개",
  "jobs.description.resumeBackgroundWork":
    "각 백그라운드 작업 큐에 한 번씩 알려, 재시작이나 메시지 유실로 남은 작업을 이어갑니다.",
  "jobs.name.queueScheduledAutomations": "예약된 자동화 시작",
  "jobs.description.queueScheduledAutomations":
    "예약 시간이 된 온톨로지 자동화를 시작합니다.",
  "jobs.name.queueScheduledEvaluations": "예약된 평가 시작",
  "jobs.description.queueScheduledEvaluations":
    "예약 시간이 된 에이전트 평가 세트를 시작합니다.",
  "jobs.name.queueConnectorSyncs": "연결된 데이터 새로 고침",
  "jobs.description.queueConnectorSyncs":
    "변경되었거나 1시간이 지난 외부 데이터 원본의 새로 고침을 큐에 넣습니다.",
  "jobs.feature.ontology": "온톨로지",
  "jobs.feature.agents": "에이전트",
  "jobs.feature.jobs": "작업 일정",
  "jobs.feature.background": "백그라운드 작업",
  "jobs.duration.underSecond": "1초 미만",
  "jobs.duration.seconds": "{count}초",
  "jobs.duration.minutes": "{minutes}분 {seconds}초",
  "jobs.result.Running": "실행 중",
  "jobs.result.Succeeded": "성공",
  "jobs.result.Failed": "실패",
  "jobs.result.Interrupted": "중단됨",
  "jobs.result.Overtime": "시간 초과",
  "jobs.trigger.Schedule": "일정",
  "jobs.trigger.RunNow": "지금 실행",
  "jobs.change.Assigned": "할당됨",
  "jobs.change.ScheduleChanged": "일정 변경",
  "jobs.change.TurnedOn": "켜짐",
  "jobs.change.TurnedOff": "꺼짐",
  "jobs.change.MaxDurationChanged": "최대 실행 시간 변경",
  "jobs.change.Unassigned": "할당 해제",
  "jobs.change.TimeZoneChanged": "시간대 변경",
  "jobs.history.view": "기록 보기",
  "jobs.history.runs": "실행",
  "jobs.history.changes": "일정 변경",
  "jobs.history.export": "CSV 내보내기",
  "jobs.history.exportFailed": "기록을 내보내지 못했습니다.",
  "jobs.history.allFeatures": "모든 기능",
  "jobs.history.allJobs": "모든 작업",
  "jobs.history.allJobsRow": "모든 작업",
  "jobs.history.result": "결과",
  "jobs.history.allResults": "모든 결과",
  "jobs.history.trigger": "트리거",
  "jobs.history.allTriggers": "모든 트리거",
  "jobs.history.change": "변경",
  "jobs.history.allChanges": "모든 변경",
  "jobs.history.from": "시작일",
  "jobs.history.to": "종료일",
  "jobs.history.col.time": "시간",
  "jobs.history.col.trigger": "트리거",
  "jobs.history.col.result": "결과",
  "jobs.history.col.duration": "소요 시간",
  "jobs.history.col.output": "출력",
  "jobs.history.col.person": "사용자",
  "jobs.history.col.change": "변경",
  "jobs.history.col.detail": "상세",
  "jobs.history.system": "Lumora",
  "jobs.history.systemHint": "기본 일정",
  "jobs.history.on": "켜짐",
  "jobs.history.defaultDuration": "기본값",
  "jobs.history.minutes": "{count}분",
  "jobs.history.stopped": "일정 중지",
  "jobs.history.emptyRuns": "아직 실행 기록이 없습니다.",
  "jobs.history.emptyChanges": "아직 일정 변경이 없습니다.",
  "jobs.history.noMatches": "필터와 일치하는 항목이 없습니다.",
  "jobs.history.loadFailed": "기록을 불러오지 못했습니다.",
  "jobs.output.nothing": "처리할 항목 없음",
  "jobs.output.expired": "{count}건 만료",
  "jobs.output.deleted": "{count}건 삭제",
  "jobs.output.agents": "에이전트 {count}개 처리",
  "jobs.output.queues": "큐 {count}개에 알림",
  "jobs.output.started": "{count}개 시작",
  "jobs.output.queued": "{count}개 대기열에 추가",
  "agents.page.general": "일반",
  "agents.page.tools": "함수 및 온톨로지",
  "agents.members.inviteTitle": "초대",
  "agents.members.inviteHint":
    "사람이나 부서 전체를 선택하고 이 에이전트에서 할 수 있는 일을 정하세요.",
  "agents.members.whom": "사람 또는 부서",
  "agents.members.whomPlaceholder": "이름, 이메일 또는 부서로 검색",
  "agents.members.inviteCount": "{count}명 초대",
  "agents.members.invited": "{count}건 초대함",
  "agents.members.departmentHint":
    "추가한 사람이나 부서에는 '사용' 권한이 주어집니다. 다른 권한은 아래 표에서 선택하세요.",
  "agents.members.departments": "부서",
  "agents.members.people": "사람",
  "agents.permission.hint":
    "사용: 에이전트와 대화합니다. 관리: 설정, 지식 파일, 함수를 편집합니다. 게시: 버전을 게시합니다. 삭제: 에이전트를 삭제합니다. 공유: 사람과 부서를 초대합니다. 부서 구성원은 나중에 합류한 사람도 부서의 권한을 받습니다. 본인이 가진 권한만 줄 수 있습니다.",
  "agents.permission.share": "공유",
  "agents.permission.delete": "삭제",
  "agents.permission.publish": "게시",
  "agents.permission.manage": "관리",
  "agents.permission.use": "사용",
  "agents.members.whoColumn": "사람 또는 부서",
  "agents.members.departmentCount": "구성원 {count}명",
  "agents.evaluations.howTitle": "평가 방식",
  "agents.evaluations.how1":
    "케이스 작성: 에이전트가 처리해야 할 질문과 좋은 답변에 들어갈 내용.",
  "agents.evaluations.how2":
    "지침이나 모델을 바꾼 뒤 하나 이상의 모델로 실행하세요.",
  "agents.evaluations.how3":
    "결과 확인: 어떤 케이스가 통과했는지, 이유, 두 실행 비교.",
  "agents.evaluations.suite": "평가 세트",
  "agents.evaluations.suiteOption": "{name} (케이스 {count}개)",
  "agents.evaluations.settings": "세트 설정",
  "agents.evaluations.suiteHint":
    "세트는 함께 실행할 케이스를 묶습니다. 예: 주제별 하나.",
  "agents.evaluations.suiteName": "이름",
  "agents.evaluations.suiteNamePlaceholder": "예: 대여 요금",
  "agents.evaluations.casesTab": "케이스 ({count})",
  "agents.evaluations.runsTab": "실행 및 결과",
  "agents.evaluations.casesHint":
    "▶ 는 실행 탭에서 고른 모델로 케이스 하나를 실행합니다(없으면 기본 모델).",
  "agents.evaluations.caseHint":
    "추가한 모든 검사를 통과해야 케이스가 통과합니다.",
  "agents.evaluations.questionPlaceholder":
    "예: 시티 자전거 하루 대여료는 얼마인가요?",
  "agents.evaluations.functionsHint":
    "답변은 이 함수에서 나와야 합니다. 예: 지식 파일 검색.",
  "agents.evaluations.phrasesPlaceholder": "12유로, 헬멧",
  "agents.evaluations.phrasesHint":
    "쉼표로 구분하며 대소문자를 구분하지 않습니다.",
  "agents.evaluations.rubricPlaceholder":
    "예: 일일 요금을 알려주고 헬멧 포함을 언급한다.",
  "agents.evaluations.rubricHint":
    "채점 모델이 이 기준으로 0~1점을 매기며, 세트의 통과 점수로 판정합니다.",
  "agents.function.memoryUpdate": "메모리",
  "agents.function.memoryUpdateDescription":
    "각 사용자가 공유한 지속적인 정보(이름, 역할, 선호)를 이 에이전트와의 채팅 사이에서 기억합니다. 각 사용자는 자신의 정보만 보고 삭제할 수 있습니다.",
  "aiModels.reasoningSummary": "사고 요약 표시",
  "connectors.title": "플러그인",
  "connectors.description":
    "이 워크스페이스가 지원하는 외부 서비스(MCP 서버)와 스킬입니다. 에이전트에 기본으로 넣거나 각자 설정 › 플러그인에서 추가합니다. AI 제공업체가 인터넷으로 서버를 호출하므로 공개적으로 접근할 수 있어야 합니다.",
  "connectors.add": "커넥터 추가",
  "connectors.addTitle": "MCP 커넥터 추가",
  "connectors.editTitle": "MCP 커넥터 편집",
  "connectors.dialogDescription":
    "에이전트는 함수 탭에서 커넥터를 선택합니다. 호출은 확인 없이 실행되므로 신뢰하는 도구만 허용하세요.",
  "connectors.empty": "아직 커넥터가 없습니다.",
  "connectors.loadFailed": "커넥터를 불러오지 못했습니다.",
  "connectors.name": "이름",
  "connectors.label": "레이블",
  "connectors.labelHint":
    "모델이 부르는 이름(예: docs). 소문자, 숫자, _만 사용.",
  "connectors.url": "서버 주소",
  "connectors.urlHint": "인터넷에서 접근 가능한 https MCP 엔드포인트.",
  "connectors.purpose": "용도",
  "connectors.purposeHint":
    "모델이 언제 이 서비스를 쓸지 알 수 있도록 전달됩니다.",
  "connectors.token": "액세스 토큰(선택)",
  "connectors.tokenKeep": "토큰이 저장됨. 비워 두면 유지",
  "connectors.tokenRemove": "저장된 토큰 삭제",
  "connectors.readOnly": "읽기 전용 도구만",
  "connectors.readOnlyHint":
    "권장: 서버가 읽기 전용으로 표시한 도구만 사용합니다. 끄면 데이터를 바꾸는 도구를 포함해 사용할 도구를 직접 나열합니다.",
  "connectors.tools": "허용 도구",
  "connectors.toolsOptional": "이 도구로 제한(선택)",
  "connectors.toolsHint": "서버가 표시하는 도구 이름을 한 줄에 하나씩.",
  "connectors.toolsRequired":
    "사용할 도구를 나열하거나 읽기 전용 도구만 허용하세요.",
  "connectors.enabled": "사용",
  "connectors.off": "꺼짐",
  "connectors.readOnlyBadge": "읽기 전용",
  "connectors.toolsBadge": "도구 {count}개",
  "connectors.tokenBadge": "토큰",
  "connectors.saved": "커넥터를 저장했습니다",
  "connectors.saveFailed": "커넥터를 저장하지 못했습니다.",
  "connectors.deleted": "커넥터를 삭제했습니다",
  "connectors.deleteTitle": "커넥터를 삭제할까요?",
  "connectors.deleteConfirm":
    "{name}을(를) 선택한 에이전트는 더 이상 사용하지 않습니다.",
  "connectors.fieldTitle": "플러그인",
  "connectors.fieldDescription":
    "이 에이전트에 기본으로 넣는 플러그인(최대 5개)으로, 대화하는 모두가 사용합니다(로그인이 필요한 것은 각자 연결). 관리자는 설정 › 에이전트에서 추가합니다.",
  "connectors.fieldNone": "이 워크스페이스에는 아직 커넥터가 없습니다.",
  "connectors.fieldMax":
    "에이전트에는 플러그인을 최대 5개까지 넣을 수 있습니다.",
  "connectors.removed": "삭제된 커넥터",
  "connectors.personalSwitchHint":
    "개인 대화에서 각자 설정 › 플러그인에서 켠 플러그인도 사용합니다. 외부 서비스로 보내면 안 되는 데이터를 읽는 에이전트라면 끄세요.",
  "connectors.personalSwitch": "사용자의 플러그인 사용 허용",
  "connectors.allToolsBadge": "모든 도구",
  "chat.memory.button": "메모리",
  "chat.memory.title": "{agent}이(가) 기억하는 내용",
  "chat.memory.description":
    "나만 볼 수 있습니다. 에이전트는 나와의 채팅에서 이를 사용하며, 공유하거나 기억해 달라고 할 때 저장합니다.",
  "chat.memory.empty": "아직 기억한 내용이 없습니다.",
  "chat.memory.forget": "잊기",
  "chat.memory.forgetAll": "모두 잊기",
  "chat.memory.forgotten": "잊었습니다",
  "chat.memory.forgetFailed": "삭제하지 못했습니다. 다시 시도하세요.",
  "chat.memory.loadFailed": "메모리를 불러오지 못했습니다.",
  "chat.approval.titleOne": "에이전트가 도구를 사용하려고 합니다",
  "chat.approval.titleMany": "에이전트가 다음 도구를 사용하려고 합니다",
  "chat.approval.hint":
    "허용하기 전에 보낼 내용을 확인하세요. 항상 허용하면 이 도구는 더 이상 묻지 않습니다.",
  "chat.approval.allow": "허용",
  "chat.approval.always": "항상 허용",
  "chat.approval.deny": "거부",
  "chat.approval.send": "결정 보내기",
  "chat.approval.allowed": "허용함",
  "chat.approval.denied": "거부함",
  "chat.approval.note": "다음 도구 사용 허가를 기다리는 중: {tools}.",
  "connectors.approval": "호출에 허가가 필요한 경우",
  "connectors.approvalAssisted": "지원",
  "connectors.approvalAssistedHint":
    "서버가 읽기 전용으로 표시한 도구는 바로 실행하고, 데이터를 바꿀 수 있는 도구는 채팅에서 사용자 허가를 기다립니다.",
  "connectors.approvalAsk": "매번 묻기",
  "connectors.approvalAskHint":
    "항상 허용한 도구를 제외하고 모든 호출이 사용자를 기다립니다.",
  "connectors.approvalAllowAll": "모두 허용",
  "connectors.approvalAllowAllHint":
    "데이터를 바꾸는 도구도 묻지 않습니다. 완전히 신뢰하는 서비스에만 사용하세요.",
  "connectors.recommended": "권장",
  "accounts.connect": "연결",
  "accounts.disconnect": "연결 해제",
  "accounts.notConnected": "연결 안 됨",
  "allowedTools.title": "항상 허용한 도구",
  "allowedTools.description":
    "채팅에서 항상 허용을 선택한 도구입니다. 삭제하면 사용하기 전에 다시 묻습니다.",
  "allowedTools.empty": "아직 없습니다.",
  "allowedTools.remove": "다시 묻기",
  "allowedTools.removed": "다시 묻도록 했습니다",
  "allowedTools.failed": "불러오거나 변경하지 못했습니다.",
  "plugins.fromCatalog": "카탈로그에서 추가",
  "plugins.catalogTitle": "플러그인 카탈로그",
  "plugins.catalogDescription":
    "Lumora와 호환되는 공개 MCP 서버입니다. 추가하고 설정을 확인한 뒤 에이전트의 함수 탭에서 선택하세요.",
  "plugins.by": "제공: {publisher}",
  "plugins.add": "추가",
  "plugins.added": "추가됨",
  "plugins.personalBadge": "각자 로그인",
  "plugins.needsApp": "앱 사전 등록 필요",
  "plugins.noSignIn": "로그인 불필요",
  "plugins.skillsBadge": "스킬 {count}개",
  "plugins.redirectHint":
    "앱 사전 등록이 필요한 서비스에는 이 리디렉션 주소를 사용하세요:",
  "plugins.publisher": "제공자",
  "plugins.category": "카테고리",
  "plugins.icon": "아이콘 주소",
  "plugins.signIn": "로그인 방식",
  "plugins.signInPersonal": "각자 로그인",
  "plugins.signInPersonalHint":
    "각자 연결을 눌러 자신의 계정으로 로그인하며, 에이전트는 본인 채팅에서만 사용합니다.",
  "plugins.signInShared": "공유",
  "plugins.signInSharedHint": "로그인 없음 또는 워크스페이스 공용 토큰 1개.",
  "plugins.scopes": "요청할 권한(범위)",
  "plugins.scopesAll": "비워 두면 서비스가 제공하는 모든 범위",
  "plugins.scopesHint":
    "공백으로 구분합니다. 읽기 전용 범위부터 시작하세요. 사용자는 서비스의 동의 화면에서 확인합니다.",
  "nav.pluginCatalog": "플러그인 카탈로그",
  "pluginCatalog.description":
    "모든 워크스페이스가 설정 › 에이전트 › 플러그인에서 추가할 수 있는 플러그인입니다. 항목을 바꾸거나 삭제해도 워크스페이스가 이미 추가한 플러그인에는 영향이 없습니다.",
  "pluginCatalog.listTitle": "사용 가능한 플러그인",
  "pluginCatalog.appsTitle": "로그인 앱(서버 구성)",
  "pluginCatalog.appsHint":
    "Lumora의 자체 등록을 허용하지 않는 서비스는 미리 등록한 앱이 필요합니다. 클라이언트 ID와 시크릿은 서버 구성(운영은 Key Vault, 개발은 사용자 시크릿 또는 환경 변수)에 두며, 이 페이지나 데이터베이스에는 저장하지 않습니다. 항목에는 앱 이름만 적습니다.",
  "pluginCatalog.appsConfigured": "이 서버에 구성됨:",
  "pluginCatalog.appsNone": "아직 없음",
  "pluginCatalog.loadFailed": "플러그인 카탈로그를 불러오지 못했습니다.",
  "pluginCatalog.empty":
    "카탈로그가 비어 있습니다. 워크스페이스가 쓸 플러그인을 추가하세요.",
  "pluginCatalog.appBadge": "앱: {name}",
  "pluginCatalog.appMissingBadge": "앱 {name} 미구성",
  "pluginCatalog.hiddenBadge": "숨김",
  "pluginCatalog.hide": "워크스페이스에서 숨기기",
  "pluginCatalog.show": "워크스페이스에 표시",
  "pluginCatalog.hidden": "워크스페이스에서 숨겼습니다",
  "pluginCatalog.shown": "워크스페이스에 표시했습니다",
  "pluginCatalog.deleted": "카탈로그 항목을 삭제했습니다",
  "pluginCatalog.saved": "카탈로그 항목을 저장했습니다",
  "pluginCatalog.saveFailed": "카탈로그 항목을 저장하지 못했습니다.",
  "pluginCatalog.deleteTitle": "이 카탈로그 항목을 삭제할까요?",
  "pluginCatalog.deleteConfirm":
    "{name} 항목이 카탈로그에서 빠집니다. 이미 추가한 워크스페이스의 플러그인은 그대로 남습니다.",
  "pluginCatalog.add": "항목 추가",
  "pluginCatalog.addTitle": "카탈로그 항목 추가",
  "pluginCatalog.editTitle": "카탈로그 항목 편집",
  "pluginCatalog.dialogDescription":
    "워크스페이스가 플러그인으로 추가할 수 있는 원격 MCP 서버입니다.",
  "pluginCatalog.key": "키",
  "pluginCatalog.appFieldHint":
    "Lumora의 자체 등록을 허용하지 않는 서비스용: AgentPlugins:Apps의 앱 이름(예: google). 자체 등록이 가능하면 비워 두세요.",
  "pluginCatalog.visible": "워크스페이스에 표시",
  "plugins.app": "로그인 앱",
  "plugins.appAuto": "Lumora 자체 등록",
  "plugins.appHint":
    "Lumora의 자체 등록을 허용하지 않는 서비스는 서버 구성(AgentPlugins:Apps)의 앱을 사용합니다. 서비스에 이 리디렉션 주소를 등록하세요:",
  "plugins.appMissing":
    '플랫폼 관리자가 아직 로그인 앱 "{name}"을(를) 구성하지 않았습니다.',
  "plugins.appMissingShort": "{name}(미구성)",
  "plugins.skills": "스킬",
  "plugins.skillsHint":
    "요청에 필요할 때 에이전트가 불러오는 지침입니다. 서버 없이 스킬만 있는 플러그인도 됩니다.",
  "plugins.mineTitle": "내 플러그인",
  "plugins.mineDescription":
    "내 개인 대화에서 에이전트가 사용할 수 있는 플러그인입니다. 끄면 로그인은 유지되고, 제거하면 로그인도 삭제됩니다.",
  "plugins.mineEmpty":
    "아직 추가한 플러그인이 없습니다. 워크스페이스가 지원하는 목록에서 선택하세요.",
  "plugins.connectedState": "연결됨",
  "plugins.connected": "플러그인을 연결했습니다",
  "plugins.cancelled": "연결을 취소했습니다",
  "plugins.disconnected": "플러그인 연결을 해제했습니다",
  "plugins.connectFailed": "플러그인을 연결하지 못했습니다. 다시 시도하세요.",
  "plugins.changeFailed": "플러그인을 변경하지 못했습니다.",
  "plugins.usedBy": "사용 에이전트: {agents}",
  "plugins.worksNowhere":
    "개인 플러그인을 허용하는 에이전트가 아직 없어 실행되지 않습니다. 에이전트 관리자가 에이전트 › 기능 탭에서 허용할 수 있습니다.",
  "plugins.worksWith": "내 플러그인을 사용하는 에이전트: {agents}",
  "plugins.builtInHint":
    "추가할 필요가 없습니다. 끄면 내 개인 대화에서 어떤 에이전트도 사용하지 않습니다.",
  "plugins.builtInTitle": "에이전트에 포함됨",
  "plugins.overLimit":
    "현재 한도는 {limit}개이며 먼저 켠 {limit}개만 사용됩니다. 나머지는 끄세요.",
  "plugins.limitOff": "이 워크스페이스는 개인 플러그인을 껐습니다.",
  "plugins.limitReached": "이미 {limit}개가 켜져 있습니다. 먼저 하나를 끄세요.",
  "plugins.switchLabel": "{name} 사용",
  "plugins.removeConfirm":
    "{name}이(가) 목록에서 빠지고 로그인 정보가 삭제됩니다.",
  "plugins.removeTitle": "이 플러그인을 제거할까요?",
  "plugins.removed": "{name}을(를) 제거했습니다",
  "plugins.remove": "제거",
  "plugins.turnedOff": "{name}을(를) 껐습니다",
  "plugins.turnedOn": "{name}을(를) 켰습니다",
  "plugins.addedOff":
    "{name}을(를) 꺼진 상태로 추가했습니다. 이미 {limit}개가 켜져 있습니다.",
  "plugins.addedOn": "{name}을(를) 추가했습니다",
  "plugins.addMineEmpty":
    "추가할 플러그인이 없습니다. 나머지는 이미 에이전트에 포함되어 있습니다.",
  "plugins.addMineDescription": "이 워크스페이스가 지원하는 플러그인입니다.",
  "plugins.addMineTitle": "내 플러그인에 추가",
  "plugins.addMine": "플러그인 추가",
  "plugins.onCount": "켜짐 {count}/{limit}",
  "skills.importButton": "스킬 가져오기",
  "skills.importTitle": "스킬 가져오기",
  "skills.importDescription":
    "스킬은 SKILL.md(이름, 사용 시점, 지침)와 참조 파일이 있는 폴더입니다. 각 스킬은 에이전트가 고를 수 있는 플러그인이 됩니다.",
  "skills.gitHubLabel": "공개 GitHub 폴더",
  "skills.preview": "미리 보기",
  "skills.orUpload": "또는",
  "skills.upload": ".zip 또는 .skill 업로드",
  "skills.trustHint":
    "스킬은 에이전트가 따르는 지침이며 스크립트가 코드 샌드박스에서 실행될 수 있습니다. 신뢰하는 출처의 스킬만 가져오고 라이선스를 확인하세요.",
  "skills.found": "찾은 스킬",
  "skills.foundFrom": "{publisher}의 스킬 {count}개",
  "skills.replaces": "설치된 항목 교체",
  "skills.files": "파일 {count}개",
  "skills.skipped": "{count}개 건너뜀(바이너리 또는 너무 큼)",
  "skills.importCount": "{count}개 가져오기",
  "skills.imported": "스킬 {count}개를 가져왔습니다",
  "skills.previewFailed": "스킬을 읽지 못했습니다.",
  "skills.importFailed": "스킬을 가져오지 못했습니다.",
  "skills.licensed": "라이선스",
  // Deletion and retention (2026-11-26).
  "retention.area": "데이터 보존",
  "retention.areaDescription": "삭제한 항목의 보존 기간, 휴지통, 영구 삭제",
  "retention.keepUntilDeleted": "직접 삭제할 때까지 보존",
  "retention.days": "{days}일",
  "retention.loadFailed": "보존 설정을 불러오지 못했습니다.",
  "retention.saved": "{kind}: {period} 보존",
  "retention.saveFailed": "보존 기간을 저장하지 못했습니다.",
  "retention.periodFor": "{kind} 보존 기간",
  "retention.periods.title": "보존 기간",
  "retention.periods.description":
    "삭제한 항목은 먼저 휴지통으로 이동합니다. 이 기간이 지나면 관련된 모든 데이터와 함께 영구 삭제됩니다.",
  "retention.periods.kind": "종류",
  "retention.periods.scope": "적용 범위",
  "retention.periods.period": "휴지통 보존",
  "retention.periods.inTrash": "휴지통",
  "retention.periods.personal":
    "본인이 삭제하는 항목이며 휴지통에 표시되지 않습니다",
  "retention.scope.tenant": "이 워크스페이스",
  "retention.scope.platform": "플랫폼 전체",
  "retention.trash.title": "휴지통",
  "retention.trash.description":
    "항목을 복원하거나 관련 데이터와 함께 지금 영구 삭제합니다.",
  "retention.trash.filter": "종류",
  "retention.trash.all": "모든 종류",
  "retention.trash.empty": "휴지통이 비어 있습니다.",
  "retention.trash.search": "이름으로 검색",
  "retention.trash.noMatch":
    "휴지통에 “{search}”와(과) 일치하는 항목이 없습니다.",
  "retention.trash.name": "이름",
  "retention.trash.kind": "종류",
  "retention.trash.deleted": "삭제 시각",
  "retention.trash.deletesAt": "영구 삭제",
  "retention.trash.by": "{name} 님이 삭제",
  "retention.trash.actionsFor": "{name} 작업",
  "retention.trash.restore": "복원",
  "retention.trash.restored": "{name}을(를) 복원했습니다",
  "retention.trash.restoreFailed": "복원하지 못했습니다.",
  "retention.trash.deletePermanently": "영구 삭제",
  "agents.page.identity": "기본 정보",
  "agents.page.identityHint":
    "사용자와 다른 에이전트가 이 에이전트를 알아보는 방법과 공개 범위입니다.",
  "agents.page.chat": "채팅 중 표시",
  "agents.page.chatHint":
    "에이전트가 답변하는 동안 사용자에게 보이는 내용입니다.",
  "agents.page.instructionsHint":
    "모든 대화에서 에이전트가 따르는 역할, 규칙, 말투입니다.",
  "retention.purge.empty": "영구 삭제한 항목이 없습니다.",
  "settings.account.details": "개인 정보",
  "settings.account.detailsHint":
    "워크스페이스에서 다른 사람에게 보이는 사진과 이름입니다.",
  "settings.account.viewPlan": "요금제 보기",
  "retention.purge.title": "영구 삭제",
  "retention.purge.description": "영구 삭제는 백그라운드에서 진행됩니다.",
  "retention.purge.requested": "요청 시각",
  "retention.purge.statusLabel": "상태",
  "retention.purge.showAll": "전체 {count}개 보기",
  "retention.purge.status.Queued": "대기 중",
  "retention.purge.status.Running": "삭제 중",
  "retention.purge.status.Done": "삭제됨",
  "retention.purge.status.Failed": "실패",
  "retention.delete.title": "영구 삭제: {name}",
  "retention.delete.description":
    "관련된 모든 데이터와 함께 영구 삭제됩니다. 되돌릴 수 없습니다.",
  "retention.delete.impactsTitle": "함께 삭제되는 항목:",
  "retention.delete.nothingElse": "관련된 다른 데이터가 없습니다.",
  "retention.delete.typeName": "확인하려면 {name}을(를) 입력하세요",
  "retention.delete.confirm": "영구 삭제",
  "retention.delete.queued": "{name}을(를) 백그라운드에서 삭제하고 있습니다",
  "retention.delete.failed": "삭제하지 못했습니다.",
  "retention.delete.loadFailed": "관련 데이터를 불러오지 못했습니다.",
  "retention.trashDialog.title": "{name}을(를) 삭제할까요?",
  "retention.trashDialog.description":
    "휴지통으로 이동하며 설정 → 데이터 보존에서 복원할 수 있습니다.",
  "retention.trashDialog.descriptionDays":
    "휴지통으로 이동하며 {days}일 동안 설정 → 데이터 보존에서 복원할 수 있습니다. 그 후 관련된 모든 데이터와 함께 영구 삭제됩니다.",
  "retention.trashDialog.descriptionKeep":
    "휴지통으로 이동하며 누군가 설정 → 데이터 보존에서 영구 삭제할 때까지 남아 있습니다.",
  "retention.trashDialog.confirm": "휴지통으로 이동",
  "retention.trashDialog.done": "{name}을(를) 휴지통으로 옮겼습니다",
  "retention.trashDialog.failed": "휴지통으로 옮기지 못했습니다.",
  "retention.blocker.unknown": "지금은 삭제할 수 없습니다.",
  "retention.blocker.activeSubscription":
    "유료 구독 기간이 남아 있습니다. 구독이 끝난 후 삭제할 수 있습니다.",
  "retention.blocker.systemPack":
    "Lumora 기본 팩입니다. 삭제하는 대신 기본값으로 복원하세요.",
  "retention.blocker.self":
    "본인 계정이나 현재 작업 중인 워크스페이스는 삭제할 수 없습니다.",
  "retention.blocker.purgeQueued": "이미 영구 삭제가 진행 중입니다.",
  "retention.kind.agents": "에이전트",
  "retention.kind.ontology-packs": "온톨로지 팩",
  "retention.kind.evaluation-suites": "평가 세트",
  "retention.kind.conversations": "삭제된 대화",
  "retention.kind.agent-groups": "삭제된 에이전트 그룹",
  "retention.kind.users": "계정",
  "retention.kind.tenants": "테넌트",
  "retention.kind.ai-models": "AI 모델",
  "retention.impact.members": "멤버 {count}명",
  "retention.impact.agents": "에이전트 {count}개",
  "retention.impact.agentGroups": "에이전트 그룹 {count}개",
  "retention.impact.conversations": "대화 {count}개",
  "retention.impact.messages": "메시지 {count}개",
  "retention.impact.files": "파일 {count}개",
  "retention.impact.knowledgeFiles": "지식 파일 {count}개",
  "retention.impact.ontologyPacks": "온톨로지 팩 {count}개",
  "retention.impact.versions": "버전 {count}개",
  "retention.impact.objects": "객체 {count}개",
  "retention.impact.runs": "실행 {count}개",
  "retention.impact.evaluationCases": "평가 사례 {count}개",
  "retention.impact.usageRecords": "사용 기록 {count}개",
  "retention.impact.payments": "결제 {count}건",
  "retention.impact.supportTickets": "지원 요청 {count}건",
  "retention.impact.tenants": "워크스페이스 멤버십 {count}개",
  "retention.impact.agentsUnlinked":
    "에이전트 {count}개가 더 이상 사용하지 않습니다(계속 동작)",
  // Email campaigns (2026-11-28).
  "nav.emailCampaigns": "캠페인",
  "retention.kind.email-campaigns": "이메일 캠페인",
  "retention.impact.emailRecipients": "수신자: {count}",
  "emailCampaigns.subtitle":
    "워크스페이스 전체, 또는 부서와 사람들에게 이메일 한 통을 보냅니다: 홍보 또는 공지.",
  "emailCampaigns.new": "새 캠페인",
  "emailCampaigns.newHint": "홍보나 공지를 한 번에 작성합니다.",
  "emailCampaigns.all": "전체",
  "emailCampaigns.statusFilter": "상태",
  "emailCampaigns.search": "캠페인 검색",
  "emailCampaigns.searchPeople": "사람 검색",
  "emailCampaigns.loadFailed": "캠페인을 불러오지 못했습니다.",
  "emailCampaigns.retry": "다시 시도",
  "emailCampaigns.empty":
    "아직 캠페인이 없습니다. 첫 홍보나 공지를 작성해 보세요.",
  "emailCampaigns.noMatches": "일치하는 캠페인이 없습니다.",
  "emailCampaigns.campaign": "캠페인",
  "emailCampaigns.audience": "수신 대상",
  "emailCampaigns.statusColumn": "상태",
  "emailCampaigns.results": "결과",
  "emailCampaigns.updated": "업데이트",
  "emailCampaigns.sentOf": "{total}명 중 {sent}명 발송",
  "emailCampaigns.failedCount": "{count}건 실패",
  "emailCampaigns.edit": "편집",
  "emailCampaigns.open": "열기",
  "emailCampaigns.duplicate": "복제",
  "emailCampaigns.duplicated": "새 초안으로 복제했습니다.",
  "emailCampaigns.copyName": "{name} (사본)",
  "emailCampaigns.cancel": "발송 취소",
  "emailCampaigns.cancelOnlyActive":
    "예약되었거나 발송 중인 캠페인만 취소할 수 있습니다.",
  "emailCampaigns.delete": "삭제",
  "emailCampaigns.deleteSending": "삭제하기 전에 취소하세요.",
  "emailCampaigns.cancelTitle": "{name}을(를) 취소할까요?",
  "emailCampaigns.cancelSendingHelp":
    "이미 보낸 이메일은 그대로입니다. 아직 대기 중인 사람은 받지 않습니다.",
  "emailCampaigns.cancelScheduledHelp":
    "발송되지 않습니다. 수정 후 다시 예약할 수 있습니다.",
  "emailCampaigns.keep": "유지",
  "emailCampaigns.cancelled": "취소했습니다.",
  "emailCampaigns.status.Draft": "초안",
  "emailCampaigns.status.Scheduled": "예약됨",
  "emailCampaigns.status.Sending": "발송 중",
  "emailCampaigns.status.Sent": "발송됨",
  "emailCampaigns.status.Cancelled": "취소됨",
  "emailCampaigns.recipientStatus.Waiting": "대기 중",
  "emailCampaigns.recipientStatus.Sent": "발송됨",
  "emailCampaigns.recipientStatus.Failed": "실패",
  "emailCampaigns.recipientStatus.Skipped": "건너뜀",
  "emailCampaigns.kind.Promotion": "홍보",
  "emailCampaigns.kind.Announcement": "공지",
  "emailCampaigns.kindHint.Promotion":
    "소식과 혜택. 수신자는 수신 거부할 수 있으며 모든 이메일에 수신 거부 링크가 포함됩니다.",
  "emailCampaigns.kindHint.Announcement":
    "선택한 모든 사람이 알아야 하는 안내(변경, 행사 등). 수신 거부할 수 없습니다.",
  "emailCampaigns.everyone": "워크스페이스 전체",
  "emailCampaigns.departmentCount": "부서 {count}개",
  "emailCampaigns.personCount": "{count}명",
  "emailCampaigns.noAudience": "선택 안 함",
  "emailCampaigns.memberCount": "구성원 {count}명",
  "emailCampaigns.reason.opted_out": "홍보 수신 거부",
  "emailCampaigns.reason.cancelled": "캠페인이 취소됨",
  "emailCampaigns.reason.no_longer_member": "더 이상 구성원이 아님",
  "emailCampaigns.reason.suppressed": "발송 제외 목록에 있음",
  "emailCampaigns.reason.not_configured": "이메일 발송이 설정되지 않음",
  "emailCampaigns.reason.untranslated": "번역 없음",
  "emailCampaigns.reason.render_failed": "이메일을 만들지 못함",
  "emailCampaigns.reason.recipient_rejected": "주소가 거부됨",
  "emailCampaigns.reason.smtp_error": "메일 서버 오류",
  "emailCampaigns.back": "캠페인 목록으로",
  "emailCampaigns.saveDraft": "초안 저장",
  "emailCampaigns.saved": "저장했습니다.",
  "emailCampaigns.saveFailed": "캠페인을 저장하지 못했습니다.",
  "emailCampaigns.sendTest": "나에게 테스트 발송",
  "emailCampaigns.testSent": "{email}(으)로 테스트를 보냈습니다.",
  "emailCampaigns.testFailed": "테스트를 보내지 못했습니다.",
  "emailCampaigns.sendOrSchedule": "보내기…",
  "emailCampaigns.cancelSchedule": "예약 취소",
  "emailCampaigns.scheduledFor": "{date}에 발송 예약됨.",
  "emailCampaigns.scheduledEditHint": "수정하면 초안으로 돌아갑니다.",
  "emailCampaigns.basics": "기본 정보",
  "emailCampaigns.basicsHint":
    "이름은 캠페인을 관리하는 사람만 볼 수 있습니다.",
  "emailCampaigns.name": "이름",
  "emailCampaigns.namePlaceholder": "회원 대상 봄 혜택",
  "emailCampaigns.type": "유형",
  "emailCampaigns.audienceHint": "받을 사람. 부서는 직속 구성원이 대상입니다.",
  "emailCampaigns.everyoneLabel": "워크스페이스 전체",
  "emailCampaigns.everyoneHint":
    "활동 중인 모든 구성원(나중에 합류한 사람 포함).",
  "emailCampaigns.pickAudience": "부서와 사람",
  "emailCampaigns.pickAudiencePlaceholder": "부서 또는 사람 선택",
  "emailCampaigns.noPeopleMatch": "일치하는 부서나 사람이 없습니다.",
  "emailCampaigns.departmentRule":
    "부서는 발송 시작 시점의 직속 구성원이 대상입니다. 여러 선택에 포함된 사람은 한 통만 받습니다.",
  "emailCampaigns.noAudienceYet": "받을 사람을 선택하세요.",
  "emailCampaigns.reaches": "{count}명에게 발송",
  "emailCampaigns.optedOutCount": "{count}명이 홍보 수신 거부",
  "emailCampaigns.alsoNotify": "알림 벨에도 표시",
  "emailCampaigns.alsoNotifyHint":
    "수신자는 Lumora에서도 제목을 볼 수 있습니다.",
  "emailCampaigns.alsoNotifyShort": "알림 벨에도 표시",
  "emailCampaigns.promotionRule":
    "홍보는 수신 거부한 사람을 제외하고 수신 거부 링크를 추가합니다.",
  "emailCampaigns.subject": "제목",
  "emailCampaigns.preview": "미리보기",
  "emailCampaigns.previewEmpty": "제목과 본문을 입력하면 미리볼 수 있습니다.",
  "emailCampaigns.previewFailed": "미리보기를 표시하지 못했습니다.",
  "emailCampaigns.previewHint":
    "내가 받는 모습 그대로, 변수에는 내 이름이 들어갑니다.",
  "emailCampaigns.sendTitle": "캠페인 보내기",
  "emailCampaigns.sendHintPromotion":
    "이메일은 워크스페이스 발송 한도 안에서 나누어 발송됩니다. 홍보 수신 거부한 사람은 제외됩니다.",
  "emailCampaigns.sendHintAnnouncement":
    "이메일은 워크스페이스 발송 한도 안에서 나누어 발송됩니다.",
  "emailCampaigns.recipients": "수신자",
  "emailCampaigns.sendNow": "지금 보내기",
  "emailCampaigns.sendLater": "나중에 보내기 예약",
  "emailCampaigns.scheduleAt": "보낼 시간",
  "emailCampaigns.scheduleHint":
    "현지 시간 기준입니다. 수신자 목록은 발송 시작 시 확정됩니다.",
  "emailCampaigns.schedule": "예약",
  "emailCampaigns.scheduledToast": "예약했습니다.",
  "emailCampaigns.sendingToast": "발송을 시작했습니다.",
  "emailCampaigns.sendFailed": "캠페인을 보내지 못했습니다.",
  "emailCampaigns.startedAt": "시작",
  "emailCampaigns.completedAt": "완료",
  "emailCampaigns.cancelledAt": "취소 시각",
  "emailCampaigns.sentBy": "보낸 사람",
  "emailCampaigns.theEmail": "보낸 이메일",
  "emailCampaigns.noRecipients": "해당하는 사람이 없습니다.",
  "emailCampaigns.person": "받는 사람",
  "emailCampaigns.detail": "세부 정보",
  "emailCampaigns.sentAt": "발송 시각",
  "emailCampaigns.promotionsLabel": "홍보 이메일",
  "emailCampaigns.promotionsHint":
    "{workspace}의 혜택과 소식. 공지는 계속 받습니다.",
  "emailCampaigns.promotionsOn": "홍보를 다시 받습니다.",
  "emailCampaigns.promotionsOff": "더 이상 홍보를 받지 않습니다.",
  "emailUnsubscribe.title": "{workspace} 홍보 이메일을 수신 거부할까요?",
  "emailUnsubscribe.body":
    "{email}은(는) 더 이상 {workspace}의 홍보 이메일을 받지 않습니다. 공지는 계속 받습니다.",
  "emailUnsubscribe.doneTitle": "수신 거부되었습니다",
  "emailUnsubscribe.doneBody":
    "{email}은(는) 더 이상 {workspace}의 홍보 이메일을 받지 않습니다.",
  "emailUnsubscribe.confirm": "수신 거부",
  "emailUnsubscribe.resubscribe": "홍보 다시 받기",
  "emailUnsubscribe.home": "Lumora로 이동",
  "emailUnsubscribe.note": "로그인한 뒤 설정 › 알림에서도 변경할 수 있습니다.",
  "emailUnsubscribe.invalidTitle": "이 링크는 사용할 수 없습니다",
  "emailUnsubscribe.invalid":
    "링크가 올바르지 않거나 더 이상 유효하지 않습니다.",
  "emailUnsubscribe.failed": "선택을 저장하지 못했습니다.",
  "connectMessenger.title": "Facebook 페이지 연결",
  "connectMessenger.intro":
    "{workspace}에서 Facebook 페이지를 어시스턴트 “{agent}”에 연결하도록 초대했습니다. 어시스턴트가 페이지로 온 메시지에 답하고, 필요하면 담당자에게 넘깁니다.",
  "connectMessenger.reconnectIntro":
    "{workspace}에서 페이지 “{page}”를 어시스턴트 “{agent}”에 다시 연결해 달라고 요청했습니다.",
  "connectMessenger.privacyTitle": "Lumora가 받는 정보",
  "connectMessenger.privacy1": "페이지를 고를 수 있도록, 관리하는 페이지 목록.",
  "connectMessenger.privacy2": "고른 페이지만: 받은 메시지와 답장할 권한.",
  "connectMessenger.privacy3":
    "비밀번호나 다른 페이지는 받지 않습니다. Facebook 설정에서 언제든 접근 권한을 삭제할 수 있습니다.",
  "connectMessenger.privacyLink": "개인정보 처리방침",
  "connectMessenger.continue": "Facebook으로 계속",
  "connectMessenger.starting": "Facebook을 여는 중…",
  "connectMessenger.expires": "이 링크는 {time}까지 유효합니다.",
  "connectMessenger.inAppHint":
    "Zalo나 Messenger 안처럼 Facebook 로그인이 열리지 않으면 이 링크를 Chrome이나 Safari에서 여세요.",
  "connectMessenger.copyLink": "링크 복사",
  "connectMessenger.linkCopied": "링크를 복사했습니다",
  "connectMessenger.invalidTitle": "이 링크는 사용할 수 없습니다",
  "connectMessenger.invalid":
    "링크가 올바르지 않거나 만료되었습니다. 새 링크를 요청하세요.",
  "connectMessenger.failed": "문제가 발생했습니다. 다시 시도해 주세요.",
  "connectMessenger.retry": "다시 시도",
  "connectMessenger.loadingPages": "페이지를 불러오는 중…",
  "connectMessenger.cancelledTitle": "취소했습니다",
  "connectMessenger.cancelled":
    "아무것도 연결되지 않았습니다. 준비되면 다시 시도하세요.",
  "connectMessenger.missingLinkTitle": "링크를 다시 여세요",
  "connectMessenger.missingLink":
    "이 브라우저에 처음 연 링크가 남아 있지 않습니다. 받은 링크를 다시 여세요.",
  "connectMessenger.chooseTitle": "연결할 페이지 선택",
  "connectMessenger.chooseIntro":
    "페이지 하나를 고르세요. 고른 페이지만 연결됩니다.",
  "connectMessenger.pagesLabel": "내 페이지",
  "connectMessenger.search": "페이지 검색",
  "connectMessenger.noMatch": "일치하는 페이지가 없습니다.",
  "connectMessenger.truncated":
    "표시할 수 있는 것보다 많은 페이지를 관리하고 있습니다. 처음 {count}개를 표시합니다.",
  "connectMessenger.reason.missingTasks":
    "이 페이지에서의 역할로는 메시지에 답할 수 없습니다.",
  "connectMessenger.reason.notReconnectPage":
    "이 링크는 다른 페이지를 다시 연결하기 위한 것입니다.",
  "connectMessenger.reason.alreadyConnected":
    "이미 다른 어시스턴트에 연결되어 있습니다.",
  "connectMessenger.connect": "이 페이지 연결",
  "connectMessenger.doneTitle": "연결되었습니다",
  "connectMessenger.done":
    "“{page}”가 이제 “{agent}”로 답합니다. 이 페이지를 닫아도 됩니다.",
  "connectMessenger.reconnectedDone":
    "“{page}”를 “{agent}”에 다시 연결했습니다. 이 페이지를 닫아도 됩니다.",
  "connectMessenger.startAgain": "처음부터 다시",
  "emailCampaigns.templateMissing": "템플릿이 삭제됨",
  "emailCampaigns.templateHint":
    "보낼 이메일: 워크스페이스 자체 템플릿 중 하나입니다.",
  "emailCampaigns.template": "이메일 템플릿",
  "emailCampaigns.noTemplates":
    "아직 템플릿이 없습니다. 이메일 템플릿에서 작성하고 게시한 뒤 여기서 선택하세요.",
  "emailCampaigns.createTemplate": "템플릿 만들기",
  "emailCampaigns.chooseTemplate": "템플릿",
  "emailCampaigns.chooseTemplatePlaceholder": "템플릿 선택",
  "emailCampaigns.templateNotPublished": "아직 게시되지 않음",
  "emailCampaigns.publishedIn":
    "게시된 언어: {languages}. 워크스페이스 언어가 있으면 그 언어를 사용합니다.",
  "emailCampaigns.templateNotPublishedHint":
    "보내기 전에 하나 이상의 언어로 게시하세요.",
  "emailCampaigns.editTemplate": "템플릿 편집",
  "emailCampaigns.templateMissingHint":
    "템플릿이 삭제되었습니다. 다른 템플릿을 선택하세요.",
  "emailCampaigns.templateFooter": "템플릿 작성과 게시는",
  "emailCampaigns.manageTemplates": "이메일 템플릿 › 내 템플릿",
  "emailTemplates.customTab": "내 템플릿",
  "emailTemplates.customEditorHint": "이메일 캠페인용 자체 템플릿입니다.",
  "emailTemplates.customHint":
    "이메일 캠페인을 위해 작성하는 템플릿입니다. 언어를 게시하면 보낼 수 있습니다.",
  "emailTemplates.createCustom": "새 템플릿",
  "emailTemplates.customEmpty":
    "아직 템플릿이 없습니다. 만들고 작성해서 게시하면 캠페인에 사용할 수 있습니다.",
  "emailTemplates.renameCustom": "템플릿 이름 변경",
  "emailTemplates.customCreateHint":
    "팀이 알아볼 이름입니다. 수신자는 템플릿의 제목을 봅니다.",
  "emailTemplates.customName": "이름",
  "emailTemplates.customNamePlaceholder": "봄 뉴스레터",
  "emailTemplates.saveName": "이름 저장",
  "emailTemplates.createAndEdit": "만들고 작성",
  "emailTemplates.editContent": "내용 편집",
  "emailTemplates.deleteCustom": "템플릿 삭제",
  "emailTemplates.customRenamed": "템플릿 이름을 변경했습니다.",
  "emailTemplates.customCreated": "템플릿을 만들었습니다.",
  "emailTemplates.customStarterHint":
    "아직 작성 안 함: 짧은 인사말로 시작합니다. 작성하고 게시하면 캠페인에서 보낼 수 있습니다.",
  "emailTemplates.state.NotWritten": "작성 안 함",
  "retention.kind.email-templates": "이메일 템플릿",
  "emailTemplates.customPublished": "{count}개 언어로 게시됨",
  "emailTemplates.customNotPublished": "아직 게시되지 않음",
  // AI translation (2026-11-28).
  "settings.agentMapping.function.contentTranslator": "콘텐츠 번역",
  "settings.agentMapping.functionHint.contentTranslator":
    "이메일 템플릿, 도움말 센터 문서, 레슨 등 다국어 콘텐츠를 AI로 번역합니다. 준비된 텍스트 에이전트가 필요합니다.",
  "settings.agentMapping.unassignedHint.contentTranslator":
    '"AI로 번역" 버튼은 먼저 여기에서 에이전트를 지정해야 한다고 안내합니다.',
  "aiTranslation.button": "AI로 번역",
  "aiTranslation.title": "AI로 번역",
  "aiTranslation.from": "원본: {language}",
  "aiTranslation.into": "번역 언어",
  "aiTranslation.replace": "기존 텍스트 바꾸기",
  "aiTranslation.working": "번역 중… 1분 정도 걸릴 수 있습니다.",
  "aiTranslation.notAssigned": "아직 콘텐츠를 번역할 에이전트가 없습니다.",
  "aiTranslation.assign": "설정 › 에이전트에서 지정하세요.",
  "aiTranslation.failed": "번역을 끝내지 못했습니다. 잠시 후 다시 시도하세요.",
  "aiTranslation.translate": "번역",
  "aiTranslation.emailDescription":
    "AI가 이 언어를 번역해 결과를 초안으로 저장합니다. 검토한 뒤 언어별로 게시하세요.",
  "aiTranslation.emailReplaceHint":
    "끄면: 자체 텍스트가 있는 언어는 그대로 둡니다.",
  "aiTranslation.emailDone":
    "{languages} 초안이 준비되었습니다. 검토 후 게시하세요.",
  "aiTranslation.skipped": "그대로 둠: {languages}.",
  "aiTranslation.someFailed":
    "{languages}의 일부 텍스트를 안전하게 번역하지 못했습니다. 해당 언어를 확인하세요.",
  "aiTranslation.formDescription":
    "편집 중인 언어로 이 양식의 다른 언어를 AI가 채웁니다. 검토한 뒤 저장하세요.",
  "aiTranslation.formReplaceHint": "끄면: 비어 있는 언어만 채웁니다.",
  "aiTranslation.formDone":
    "{languages}(으)로 번역했습니다. 검토한 뒤 저장하세요.",
  "emailTemplates.event.billingPlanActivated": "요금제 활성화",
  "emailTemplates.event.billingPlanRenewed": "요금제 갱신",
  "emailTemplates.event.billingPlanUpgraded": "요금제 업그레이드",
  "emailTemplates.event.billingPlanChangeScheduled": "요금제 변경 예약",
  "emailTemplates.event.billingPlanCanceled": "자동 갱신 해지",
  "emailTemplates.event.billingPaymentFailed": "갱신 결제 실패",
  "emailTemplates.event.billingPlanGranted": "관리자가 설정한 요금제",
  "emailTemplates.event.billingExpiringSoon": "요금제 곧 만료",
  "emailTemplates.event.billingPlanExpired": "요금제 종료",
  "jobs.feature.billing": "결제",
  "jobs.name.billingReminders": "요금제 알림 보내기",
  "jobs.description.billingReminders":
    "{days}일 이내에 끝나고 자동 갱신되지 않는 요금제의 사용자와, 요금제가 막 끝난 사용자에게 이메일을 보냅니다.",
  "jobs.output.sent": "{count}건 보냄",
  "billingAdmin.cardTitle": "카드 (Stripe)",
  "billingAdmin.cardHint":
    "Stripe 결제 페이지에서 카드로 결제하며, 요금제는 매 기간 자동 갱신됩니다.",
  "billingAdmin.cardEnabled": "카드 결제 허용",
  "billingAdmin.cardNotConfigured":
    "서버에 Stripe 키가 아직 없어 이 결제 방법이 표시되지 않습니다.",
  "billingAdmin.cardOffNote":
    "카드를 끄면 새 카드 구매만 막힙니다. 이미 카드로 결제 중인 요금제는 계속 갱신되고 관리할 수 있습니다.",
  "billingAdmin.noPaymentMethod":
    "카드와 계좌이체가 모두 꺼져 있어 요금제를 구매할 수 없습니다. 관리자는 직접 요금제를 설정할 수 있습니다.",
  "billing.noPaymentMethod":
    "이 워크스페이스는 아직 온라인 결제를 받지 않습니다. 관리자에게 문의하세요.",
  "errors.api.unauthorized": "세션이 종료되었습니다. 다시 로그인해 주세요.",
  "errors.api.forbidden": "이 작업을 수행할 권한이 없습니다.",
  "errors.api.notFound": "이 항목을 찾을 수 없습니다. 삭제되었을 수 있습니다.",
  "errors.api.concurrency":
    "다른 사람이 동시에 변경했습니다. 새로고침 후 다시 시도해 주세요.",
  "errors.api.rateLimited": "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  "errors.api.timeout": "서버 응답이 너무 오래 걸렸습니다. 다시 시도해 주세요.",
  "errors.api.maintenance": "시스템 점검 중입니다. 나중에 다시 시도해 주세요.",
  "errors.api.network":
    "서버에 연결할 수 없습니다. 연결을 확인하고 다시 시도해 주세요.",
  "errors.api.withReference": "{message} (참조 ID: {id})",
  "errors.code.AUTH_REAUTHENTICATION_REQUIRED":
    "이 기기를 신뢰하기 전에 다시 로그인해 주세요.",
  "errors.code.AUTH_INVALID_CREDENTIALS":
    "이메일 또는 비밀번호가 올바르지 않습니다.",
  "errors.code.AUTH_EMAIL_TAKEN":
    "이 이메일로 된 계정이 이미 있습니다. 로그인해 주세요.",
  "errors.code.AUTH_CODE_INVALID":
    "인증 코드가 올바르지 않거나 만료되었습니다.",
  "errors.code.AUTH_CODE_COOLDOWN":
    "새 코드를 요청하기 전에 잠시 기다려 주세요.",
  "errors.code.AUTH_EMAIL_NOT_VERIFIED":
    "로그인하기 전에 이메일을 인증해 주세요.",
  "errors.code.AUTH_ACCOUNT_INACTIVE":
    "이 계정은 비활성화되었습니다. 관리자에게 문의해 주세요.",
  "errors.code.AUTH_TWO_FACTOR_INVALID":
    "2단계 인증 코드가 올바르지 않거나 만료되었습니다.",
  "errors.code.AUTH_TWO_FACTOR_ENABLED": "2단계 인증이 이미 켜져 있습니다.",
  "errors.code.TENANT_SCOPE_TENANT_REQUIRED":
    "먼저 워크스페이스를 선택해 주세요.",
  "errors.code.TENANT_SCOPE_USER_REQUIRED": "로그인이 필요합니다.",
  "errors.code.TENANT_SCOPE_MEMBERSHIP_REQUIRED":
    "이 워크스페이스의 구성원이 아닙니다.",
  "errors.code.ROLE_LAST_ADMINISTRATOR":
    "이 변경을 하면 여기서 역할과 사용자를 관리할 사람이 없어집니다.",
  "errors.code.ROLE_BUILT_IN": "기본 제공 역할은 삭제할 수 없습니다.",
  "errors.code.ROLE_NAME_REQUIRED": "역할 이름을 입력해 주세요.",
  "errors.code.ROLE_NOT_FOUND": "역할을 찾을 수 없습니다.",
  "errors.code.ROLE_DUPLICATE": "같은 이름의 역할이 이미 있습니다.",
  "errors.code.ROLE_INVALID_PERMISSION":
    "유효하지 않은 권한이 포함되어 있습니다.",
  "errors.code.ROLE_READ_ONLY":
    "기본 제공 역할과 플랫폼 역할은 플랫폼 역할 관리 권한이 있는 사람만 변경할 수 있습니다.",
  "errors.code.ROLE_OWNER_FIXED":
    "소유자 역할은 항상 테넌트의 모든 권한을 가지며 활성 상태입니다.",
  "errors.code.ROLE_PERMISSION_NOT_HELD":
    "본인에게 없는 권한이 필요합니다. 역할과 권한은 본인이 가진 권한 범위 안에서만 부여, 변경, 제거할 수 있습니다.",
  "errors.code.ROLE_WRONG_SCOPE":
    "플랫폼 역할에는 플랫폼 권한만, 테넌트 역할에는 테넌트 권한만 줄 수 있습니다.",
  "errors.code.ROLE_TENANT_REQUIRED":
    "먼저 테넌트를 선택해 주세요. 역할은 테넌트 안에서 만듭니다.",
  "errors.code.ROLE_HAS_ASSIGNMENTS":
    "할당된 사용자가 있는 동안에는 역할을 삭제할 수 없습니다.",
  "errors.code.USER_ROLE_NOT_FOUND": "이 역할 할당을 찾을 수 없습니다.",
  "errors.code.USER_ROLE_USER_NOT_FOUND": "사용자를 찾을 수 없습니다.",
  "errors.code.USER_ROLE_ROLE_NOT_FOUND": "역할을 찾을 수 없습니다.",
  "errors.code.USER_ROLE_USER_ID_MISMATCH":
    "요청의 사용자가 일치하지 않습니다.",
  "errors.code.USER_ROLE_INVALID_METADATA": "추가 데이터가 올바르지 않습니다.",
  "errors.code.USER_ROLE_DUPLICATE":
    "이 사람은 이미 이 역할을 가지고 있습니다.",
  "errors.code.USER_ROLE_NOT_MEMBER": "이 사람은 테넌트의 구성원이 아닙니다.",
  "errors.code.USER_ROLE_PLATFORM_ROLE_FORBIDDEN":
    "플랫폼 역할을 주거나 회수하려면 플랫폼 역할 관리 권한이 필요합니다.",
  "errors.code.AGENT_ACCESS_DENIED": "이 에이전트에 필요한 역할이 없습니다.",
  "errors.code.AGENT_ACCESS_MEMBER_NOT_FOUND":
    "이 사람은 에이전트의 구성원이 아닙니다.",
  "errors.code.AGENT_ACCESS_MEMBER_ALREADY_EXISTS":
    "이 사람은 이미 에이전트에 접근할 수 있습니다.",
  "errors.code.AGENT_ACCESS_CREATOR_IS_IMPLICIT_OWNER":
    "에이전트 생성자는 항상 소유자이며 변경하거나 제거할 수 없습니다.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_FOUND":
    "이 워크스페이스에서 부서를 찾을 수 없습니다.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_ALREADY_INVITED":
    "이 부서는 이미 에이전트에 접근할 수 있습니다.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_INVITED":
    "이 부서는 에이전트에 접근할 수 없습니다.",
  "errors.code.AGENT_ACCESS_INVALID_ROLE":
    "사용, 관리, 소유자 중에서 선택해 주세요.",
  "errors.code.AGENT_ACCESS_INVITEE_NOT_TENANT_MEMBER":
    "이 워크스페이스의 활성 구성원만 에이전트에 초대할 수 있습니다.",
  "errors.code.AGENT_CHAT_SESSION_COMPLETED":
    "이 세션은 결과를 반환해 더 이상 메시지를 받지 않습니다. 새 세션을 시작해 주세요.",
  "errors.code.AGENT_CHAT_ANSWER_WITHOUT_FILES":
    "먼저 에이전트의 질문에 답해 주세요. 파일은 다음 메시지에 첨부해 주세요.",
  "errors.code.AGENT_CHAT_APPROVALS_REQUIRED":
    "에이전트가 기다리는 각 도구 호출을 허용하거나 거부해 주세요.",
  "errors.code.AGENT_CHAT_NO_APPROVAL_WAITING":
    "에이전트가 결정을 기다리고 있지 않습니다.",
  "errors.code.AGENT_CHAT_EVENT_WHILE_WAITING":
    "세션이 사람의 답을 기다리고 있어 지금은 이벤트를 받을 수 없습니다.",
  "errors.code.AGENT_CHAT_PROPOSAL_NOT_DECIDED":
    "이 대화의 제안이 결정된 후에만 세션을 계속할 수 있습니다.",
  "errors.code.AGENT_CHAT_INVALID_ATTACHMENT":
    "첨부 파일을 사용할 수 없거나, 확인되지 않았거나, 제한을 넘었습니다.",
  "errors.code.AGENT_CHAT_ATTACHMENT_NOT_FOUND":
    "첨부 파일을 찾을 수 없습니다.",
  "errors.code.AGENT_CHAT_INVALID_SESSION_UPDATE":
    "제목은 1~200자, 상태는 활성 또는 보관이어야 합니다.",
  "errors.code.AGENT_CHAT_SESSION_READ_ONLY":
    "이 대화는 보관되었거나 변경할 수 없습니다.",
  "errors.code.AGENT_CHAT_MODEL_UNAVAILABLE":
    "이 에이전트의 활성 채팅 모델을 선택해 주세요.",
  "errors.code.AGENT_CHAT_INVALID_PAGINATION":
    "페이지 위치 또는 페이지 크기가 올바르지 않습니다.",
  "errors.code.AGENT_CHAT_SESSION_NOT_FOUND": "대화를 찾을 수 없습니다.",
  "errors.code.AGENT_CHAT_RUN_NOT_FOUND": "에이전트 실행을 찾을 수 없습니다.",
  "errors.code.AGENT_CHAT_AGENT_NOT_READY":
    "에이전트가 아직 채팅할 준비가 되지 않았습니다.",
  "errors.code.AGENT_CHAT_UNSUPPORTED_AGENT_MODE":
    "현재는 텍스트 에이전트만 채팅할 수 있습니다.",
  "errors.code.AGENT_CHAT_PROVIDER_UNAVAILABLE":
    "AI 서비스가 요청을 처리하지 못했습니다. 다시 시도해 주세요.",
  "errors.code.AGENT_CHAT_GENERATED_FILE_UNAVAILABLE":
    "분석에서 만든 파일을 읽을 수 없습니다.",
  "errors.code.AGENT_CHAT_FILE_STAGING_UNAVAILABLE":
    "첨부 파일을 분석용으로 준비하지 못했습니다.",
  "errors.code.AGENT_CHAT_KNOWLEDGE_SEARCH_UNAVAILABLE":
    "에이전트의 지식을 검색하지 못했습니다.",
  "errors.code.AGENT_CONNECTOR_NOT_FOUND": "커넥터를 찾을 수 없습니다.",
  "errors.code.AGENT_CONNECTOR_NAME_REQUIRED":
    "커넥터 이름을 {max}자 이내로 입력해 주세요.",
  "errors.code.AGENT_CONNECTOR_INVALID_LABEL":
    "라벨은 소문자로 시작하고 소문자, 숫자, '_'만 사용해야 합니다(최대 40자).",
  "errors.code.AGENT_CONNECTOR_LABEL_TAKEN":
    "이 라벨은 워크스페이스의 다른 커넥터에서 사용 중입니다.",
  "errors.code.AGENT_CONNECTOR_INVALID_URL":
    "서버 주소는 500자 이내의 공개 https URL이어야 합니다.",
  "errors.code.AGENT_CONNECTOR_DESCRIPTION_TOO_LONG":
    "설명은 최대 {max}자입니다.",
  "errors.code.AGENT_CONNECTOR_TOKEN_TOO_LONG":
    "액세스 토큰은 최대 {max}자입니다.",
  "errors.code.AGENT_CONNECTOR_TOOLS_REQUIRED":
    "도구 이름을 공백 없이 최대 50개까지 적어 주세요.",
  "errors.code.AGENT_CONNECTOR_INVALID_APPROVAL_MODE":
    "지원, 매번 확인, 모두 허용 중에서 선택해 주세요.",
  "errors.code.AGENT_CONNECTOR_INVALID_DETAILS":
    "게시자는 최대 100자, 카테고리는 40자이며 아이콘은 공개 https 주소여야 합니다.",
  "errors.code.AGENT_CONNECTOR_INVALID_SIGN_IN":
    "로그인 방식을 선택해 주세요. 개인별 로그인에는 서버 주소가 필요합니다.",
  "errors.code.AGENT_CONNECTOR_SIGN_IN_UNAVAILABLE":
    "개인별 로그인에는 API의 공개 주소(AgentPlugins:PublicApiBaseUrl 또는 Email:PublicApiBaseUrl)가 필요합니다.",
  "errors.code.AGENT_CONNECTOR_NO_SIGN_IN":
    "이 서버에는 Lumora가 사용할 수 있는 OAuth 로그인(PKCE를 사용하는 MCP 인증)이 없습니다. 공유를 선택해 주세요.",
  "errors.code.AGENT_CONNECTOR_NEEDS_REGISTERED_APP":
    "이 서버는 Lumora의 자동 등록을 허용하지 않습니다. 리디렉션 주소 {redirectUri}로 서비스에 앱을 등록하고, 클라이언트 ID와 시크릿을 서버 설정(AgentPlugins:Apps:<이름>)에 넣은 뒤 그 로그인 앱을 선택해 주세요.",
  "errors.code.AGENT_CONNECTOR_APP_NOT_CONFIGURED":
    "로그인 앱 '{name}'이 이 서버에 설정되어 있지 않습니다. AgentPlugins:Apps:{name}:ClientId와 ClientSecret을 설정해 주세요(Key Vault, 사용자 시크릿 또는 환경 변수).",
  "errors.code.AGENT_CONNECTOR_TOO_MANY":
    "워크스페이스당 커넥터는 최대 {max}개입니다.",
  "errors.code.AGENT_DELETION_STARTED":
    "에이전트 리소스 삭제가 시작되었습니다. 다시 삭제해 주세요. 이 에이전트는 더 이상 복원할 수 없습니다.",
  "errors.code.AGENT_RETAINED_HISTORY":
    "이 에이전트에는 채팅 또는 사용 기록이 있습니다. 삭제하지 말고 보관해 주세요.",
  "errors.code.AGENT_NOT_FOUND": "에이전트를 찾을 수 없습니다.",
  "errors.code.AGENT_NAME_REQUIRED": "에이전트 이름을 입력해 주세요.",
  "errors.code.AGENT_CATEGORY_NOT_FOUND":
    "이 워크스페이스의 에이전트 카테고리 중에서 선택해 주세요.",
  "errors.code.AGENT_FUNCTION_NOT_ALLOWED":
    "선택한 함수 도구 중 하나는 이 워크스페이스의 에이전트에 제공되지 않습니다.",
  "errors.code.AGENT_NAME_ALREADY_EXISTS":
    "같은 이름의 에이전트가 이미 있습니다.",
  "errors.code.AGENT_INVALID_STATE":
    "현재 상태에서는 에이전트를 변경할 수 없습니다.",
  "errors.code.AGENT_DEFAULT_MODEL_REQUIRED":
    "활성 채팅 모델을 하나 이상 선택하고 기본 모델을 하나만 지정해 주세요.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_FOUND":
    "선택한 모델을 찾을 수 없습니다.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_DISABLED":
    "선택한 모델이 비활성화되어 있습니다.",
  "errors.code.AGENT_CHAT_MODEL_REQUIRED":
    "선택한 모델은 채팅 모델 또는 음성 모델이어야 합니다.",
  "errors.code.AGENT_VOICE_MODEL_ONE": "음성 모델은 하나만 선택할 수 있습니다.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_VISIBLE":
    "선택한 모델은 에이전트 설정에 사용할 수 없습니다.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NAME_REQUIRED":
    "선택한 모델에 배포 이름이 없습니다.",
  "errors.code.AGENT_TEMPERATURE_NOT_SUPPORTED":
    "선택한 모델은 온도 변경을 지원하지 않습니다.",
  "errors.code.AGENT_UNSUPPORTED_MODEL_PROVIDER":
    "Microsoft Foundry 모델 배포만 사용할 수 있습니다.",
  "errors.code.AGENT_TENANT_CONTEXT_REQUIRED":
    "먼저 워크스페이스를 선택해 주세요.",
  "errors.code.AGENT_USER_CONTEXT_REQUIRED": "로그인이 필요합니다.",
  "errors.code.AGENT_TENANT_MEMBERSHIP_REQUIRED":
    "이 워크스페이스의 구성원이 아닙니다.",
  "errors.code.AGENT_DELETION_CLEANUP_FAILED":
    "에이전트의 일부 파일이나 대화를 삭제하지 못했습니다. 에이전트는 보관되었으니 다시 삭제해 주세요.",
  "errors.code.AGENT_PICKED_PLUGIN_NOT_READY":
    "선택한 플러그인을 아직 사용할 수 없습니다. 먼저 설정 › 플러그인에서 연결하거나 켜 주세요.",
  "errors.code.AGENT_GROUP_NOT_FOUND": "에이전트 그룹을 찾을 수 없습니다.",
  "errors.code.AGENT_GROUP_CONVERSATION_NOT_FOUND":
    "그룹 대화를 찾을 수 없습니다.",
  "errors.code.AGENT_GROUP_RUN_NOT_FOUND": "그룹 실행을 찾을 수 없습니다.",
  "errors.code.AGENT_GROUP_COORDINATOR_NOT_MEMBER":
    "코디네이터는 그룹 구성원이어야 합니다.",
  "errors.code.AGENT_GROUP_CONVERSATION_READ_ONLY":
    "이 그룹 대화는 보관되었습니다.",
  "errors.code.AGENT_GROUP_INVALID_CONVERSATION_UPDATE":
    "제목은 1~200자, 상태는 활성 또는 보관이어야 합니다.",
  "errors.code.AGENT_GROUP_INVALID_PAGINATION":
    "페이지 위치, 페이지 크기 또는 순서가 올바르지 않습니다.",
  "errors.code.AGENT_GROUP_TARGET_NOT_MEMBER":
    "언급한 에이전트는 이 그룹의 구성원이 아닙니다.",
  "errors.code.AGENT_GROUP_RUN_NOT_STOPPABLE":
    "대기 중이거나 실행 중인 그룹 실행만 중지할 수 있습니다.",
  "errors.code.AGENT_GROUP_RUN_NOT_RETRYABLE":
    "다른 실행이 없을 때 가장 최근에 실패하거나 중지된 실행만 다시 시도할 수 있습니다.",
  "errors.code.AGENT_GROUP_MEMBER_UNAVAILABLE":
    '에이전트 "{agentName}"을(를) 사용할 수 없습니다. 활성 상태이고, 내가 채팅할 수 있으며, 기본 채팅 모델이 있어야 합니다.',
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_FOUND":
    "에이전트를 찾을 수 없습니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_READY":
    "지식 파일을 추가하기 전에 에이전트가 Microsoft Foundry에 준비되어 있어야 합니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_TENANT_MEMBERSHIP_REQUIRED":
    "지식 파일을 업로드하려면 워크스페이스의 활성 구성원이어야 합니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_INVALID_UPLOAD":
    "업로드한 지식 파일이 올바르지 않습니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_ALREADY_ADDED":
    "이 파일은 이미 에이전트의 지식에 있습니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_UNSUPPORTED_TYPE":
    "이 유형의 파일은 에이전트의 지식에 추가할 수 없습니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_QUEUE_PUBLISH_FAILED":
    "파일은 저장했지만 처리 대기열에 넣지 못했습니다. 다시 시도해 주세요.",
  "errors.code.AGENT_KNOWLEDGE_FILE_NOT_FOUND":
    "이 에이전트의 지식 파일을 찾을 수 없습니다.",
  "errors.code.AGENT_KNOWLEDGE_FILE_INDEXING_IN_PROGRESS":
    "지식 파일의 색인을 만드는 중입니다. 끝난 뒤 다시 시도해 주세요.",
  "errors.code.AGENT_KNOWLEDGE_FILE_PROVIDER_CLEANUP_FAILED":
    "에이전트의 검색 색인에서 파일을 제거하지 못했습니다. 아무것도 삭제되지 않았으니 다시 시도해 주세요.",
  "errors.code.AGENT_PROVISIONING_UNSUPPORTED_PROVIDER":
    "이 에이전트 공급자는 지원되지 않습니다.",
  "errors.code.AGENT_PROVISIONING_FAILED":
    "공급자에서 에이전트를 준비하지 못했습니다. 다시 시도해 주세요.",
  "errors.code.AGENT_PROVISIONING_INVALID_CONFIGURATION":
    "서버의 Microsoft Foundry 설정이 올바르지 않습니다.",
  "errors.code.AI_MODEL_DEPLOYMENT_DISABLE_BEFORE_DELETE":
    "삭제하기 전에 모델 등록을 비활성화해 주세요.",
  "errors.code.AI_MODEL_DEPLOYMENT_IN_USE":
    "이 모델은 에이전트에 할당되었거나 채팅/사용 기록에 남아 있습니다. 삭제하지 말고 비활성 상태로 두세요.",
  "errors.code.AI_MODEL_DEPLOYMENT_NOT_FOUND": "모델을 찾을 수 없습니다.",
  "errors.code.AI_MODEL_DEPLOYMENT_DUPLICATE_DEPLOYMENT_NAME":
    "이 배포 이름으로 등록된 모델이 이미 있습니다.",
  "errors.code.TENANT_AGENT_SETTINGS_TENANT_NOT_FOUND":
    "테넌트를 찾을 수 없습니다.",
  "errors.code.TENANT_AGENT_SETTINGS_CATEGORIES_REQUIRED":
    "카테고리 목록 전체를 보내 주세요.",
  "errors.code.TENANT_AGENT_SETTINGS_TOO_MANY_CATEGORIES":
    "워크스페이스당 에이전트 카테고리는 최대 50개입니다.",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_CATEGORY_NAME":
    "카테고리 이름은 1~60자여야 합니다.",
  "errors.code.TENANT_AGENT_SETTINGS_DUPLICATE_CATEGORY_NAME":
    "각 카테고리 이름은 한 번만 사용할 수 있습니다.",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_CATEGORY":
    "이 테넌트에 속하지 않는 카테고리가 있습니다.",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_FUNCTION":
    "함수 도구는 카탈로그에서 한 번씩만 선택해 주세요.",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_PERSONAL_PLUGIN_LIMIT":
    "개인 플러그인 한도는 0부터 {max}까지의 숫자입니다.",
  "errors.code.AGENT_EVALUATION_SUITE_NOT_FOUND":
    "평가 모음을 찾을 수 없습니다.",
  "errors.code.AGENT_EVALUATION_CASE_NOT_FOUND":
    "평가 사례를 찾을 수 없습니다.",
  "errors.code.AGENT_EVALUATION_RUN_NOT_FOUND": "평가 실행을 찾을 수 없습니다.",
  "errors.code.AGENT_EVALUATION_SOURCE_RUN_NOT_FOUND":
    "이 에이전트와 나눈 본인의 직접 채팅만 사례로 만들 수 있습니다.",
  "errors.code.AGENT_FEEDBACK_ANSWER_NOT_FOUND": "답변을 찾을 수 없습니다.",
  "errors.code.AGENT_FEEDBACK_INVALID_RATING":
    "답변을 도움 됨 또는 도움 안 됨으로 평가해 주세요.",
  "errors.code.AGENT_FUNCTION_MAPPING_UNKNOWN_FUNCTION":
    "이 에이전트 기능은 존재하지 않습니다.",
  "errors.code.AGENT_FUNCTION_MAPPING_AGENT_NOT_USABLE":
    "에이전트가 이 기능을 사용할 준비가 되지 않았거나 상호작용 방식이 다릅니다.",
  "errors.code.AGENT_FUNCTION_MAPPING_MODEL_NOT_AVAILABLE":
    "에이전트의 활성 모델 중에서 선택해 주세요.",
  "errors.code.AGENT_FUNCTION_MAPPING_CONFLICT":
    "매핑이 바뀌었습니다. 새로고침 후 다시 시도해 주세요.",
  "errors.code.AGENT_PERSONAL_PLUGIN_NOT_SUPPORTED":
    "이 워크스페이스는 그 플러그인을 제공하지 않습니다.",
  "errors.code.AGENT_PERSONAL_PLUGIN_TURNED_OFF":
    "이 워크스페이스는 개인 플러그인을 꺼 두었습니다.",
  "errors.code.AGENT_PERSONAL_PLUGIN_LIMIT_REACHED":
    "플러그인은 최대 {limit}개까지 켤 수 있습니다. 먼저 하나를 꺼 주세요.",
  "errors.code.AGENT_PLUGIN_CATALOG_NOT_FOUND":
    "카탈로그 항목을 찾을 수 없습니다.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_KEY":
    "키는 소문자로 시작하고 소문자, 숫자, '_'만 사용해야 합니다(최대 40자).",
  "errors.code.AGENT_PLUGIN_CATALOG_KEY_TAKEN":
    "이 키는 다른 항목에서 사용 중입니다.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_DETAILS":
    "정보를 확인해 주세요. 이름은 최대 100자, 서버는 공개 https 주소, 게시자는 최대 100자이며 카테고리와 아이콘이 올바라야 합니다.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_SIGN_IN":
    "로그인 방식을 선택해 주세요. 범위는 최대 1,000자, 로그인 앱 이름은 소문자, 숫자, '_', '-'만 사용할 수 있습니다.",
  "errors.code.AGENT_PLUGIN_NOT_FOUND": "플러그인을 찾을 수 없습니다.",
  "errors.code.AGENT_PLUGIN_NOT_PERSONAL":
    "이 플러그인은 개인별 로그인을 요구하지 않습니다.",
  "errors.code.AGENT_PLUGIN_NOT_READY":
    "이 플러그인의 로그인이 아직 설정되지 않았습니다. 관리자에게 문의해 주세요.",
  "errors.code.SKILL_IMPORT_SOURCE_REQUIRED":
    "GitHub 폴더 주소를 입력하거나 .zip 또는 .skill 파일을 업로드해 주세요.",
  "errors.code.SKILL_IMPORT_NOTHING_FOUND":
    "SKILL.md가 있는 폴더를 찾지 못했습니다.",
  "errors.code.SKILL_IMPORT_NOTHING_SELECTED":
    "가져올 수 있는 스킬을 하나 이상 선택해 주세요.",
  "errors.code.AGENT_FILE_RETENTION_INVALID_DAYS":
    "0(끄기) 또는 1~{max}일을 선택해 주세요.",
  "errors.code.AI_USAGE_INVALID_RANGE":
    "사용 보고서의 기간이 올바르지 않습니다.",
  "errors.code.AUDIT_LOG_INVALID_FILTERS":
    "감사 로그 필터가 올바르지 않습니다.",
  "errors.code.EXTERNAL_LOGIN_PROVIDER_UNAVAILABLE":
    "이 로그인 방식은 사용할 수 없습니다.",
  "errors.code.EXTERNAL_LOGIN_NOT_LINKED":
    "이 로그인 방식은 계정에 연결되어 있지 않습니다.",
  "errors.code.USER_INVITATION_INVALID":
    "초대가 유효하지 않거나, 만료되었거나, 이미 수락되었습니다.",
  "errors.code.USER_INVITATION_UNAVAILABLE":
    "이 계정 또는 멤버십을 사용할 수 없습니다. 관리자에게 문의해 주세요.",
  "errors.code.USER_INVITATION_FORBIDDEN":
    "초대한 테넌트의 활성 구성원이어야 합니다.",
  "errors.code.USER_INVITATION_INVALID_ORIGIN":
    "이 테넌트의 등록된 활성 포털 도메인을 사용해 주세요.",
  "errors.code.USER_INVITATION_ALREADY_MEMBER":
    "이 사람은 이미 테넌트의 구성원입니다.",
  "errors.code.USER_INVITATION_COOLDOWN":
    "이 이메일로 다시 초대를 보내려면 60초 기다려 주세요.",
  "errors.code.USER_INVITATION_NOT_FOUND": "초대를 찾을 수 없습니다.",
  "errors.code.USER_INVITATION_ALREADY_ACCEPTED":
    "이 초대는 이미 수락되었습니다.",
  "errors.code.USER_INVITATION_SIGN_IN_REQUIRED":
    "수락하기 전에 초대받은 이메일로 로그인해 주세요. 기존 비밀번호는 초대로 변경할 수 없습니다.",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_KEY":
    "은행 피드 웹훅 키가 없거나 틀렸습니다.",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_PAYLOAD":
    "은행 거래 데이터 형식이 올바르지 않습니다.",
  "errors.code.BANK_TRANSFER_INVALID_RECEIPT_QUERY":
    "목록의 보기를 선택하고 검색어는 100자 이내로 입력해 주세요.",
  "errors.code.BILLING_CATALOG_ACCESS_DENIED":
    "현재 워크스페이스의 활성 구성원이어야 합니다.",
  "errors.code.BILLING_CATALOG_VERSION_CONFLICT":
    "요금이 변경되었습니다. 새로고침 후 다시 시도해 주세요.",
  "errors.code.BILLING_CATALOG_PROMOTION_NOT_FOUND":
    "프로모션을 찾을 수 없습니다.",
  "errors.code.SUBSCRIPTION_TIER_GRANT_ACCESS_DENIED":
    "요금제를 직접 지정할 권한이 없습니다.",
  "errors.code.BRANDING_IMAGE_NOT_FOUND": "이미지를 찾을 수 없습니다.",
  "errors.code.BRANDING_IMAGE_EMPTY": "이미지 파일을 선택해 주세요.",
  "errors.code.BRANDING_IMAGE_TOO_LARGE": "이미지는 최대 1MB입니다.",
  "errors.code.BRANDING_IMAGE_UNSUPPORTED_FORMAT":
    "PNG, JPEG 또는 WebP 이미지를 사용해 주세요.",
  "errors.code.CHANNEL_NOT_FOUND": "채널을 찾을 수 없습니다.",
  "errors.code.CHANNEL_CONVERSATION_NOT_FOUND": "대화를 찾을 수 없습니다.",
  "errors.code.CHANNEL_AGENT_NOT_FOUND": "에이전트를 찾을 수 없습니다.",
  "errors.code.DATA_LIFECYCLE_UNKNOWN_KIND":
    "이 유형의 개체는 여기서 삭제할 수 없습니다.",
  "errors.code.DATA_LIFECYCLE_NOT_FOUND": "개체를 찾을 수 없습니다.",
  "errors.code.DATA_LIFECYCLE_FORBIDDEN":
    "이 유형의 개체는 삭제할 수 없습니다.",
  "errors.code.DATA_LIFECYCLE_NOT_IN_TRASH": "먼저 휴지통으로 옮겨 주세요.",
  "errors.code.DATA_LIFECYCLE_NAME_MISMATCH":
    "확인을 위해 이름을 정확히 입력해 주세요.",
  "errors.code.DATA_LIFECYCLE_INVALID_PAGE":
    "페이지는 1부터, 페이지 크기는 1~100으로 선택해 주세요.",
  "errors.code.DATA_LIFECYCLE_INVALID_DAYS":
    "0(삭제할 때까지 보관) 또는 1~3650일을 선택해 주세요.",
  "errors.code.DEPARTMENT_NOT_FOUND": "부서를 찾을 수 없습니다.",
  "errors.code.DEPARTMENT_PARENT_NOT_FOUND": "상위 부서를 찾을 수 없습니다.",
  "errors.code.DEPARTMENT_INVALID_NAME": "부서 이름은 1~120자여야 합니다.",
  "errors.code.DEPARTMENT_DESCRIPTION_TOO_LONG": "설명은 최대 500자입니다.",
  "errors.code.DEPARTMENT_DUPLICATE_NAME":
    "같은 상위 부서 아래에 같은 이름의 부서가 이미 있습니다.",
  "errors.code.DEPARTMENT_CYCLE":
    "부서를 자기 자신이나 하위 부서 아래로 옮길 수 없습니다.",
  "errors.code.DEPARTMENT_HAS_CHILDREN":
    "먼저 하위 부서를 옮기거나 삭제해 주세요.",
  "errors.code.DEPARTMENT_INVALID_MEMBERS":
    "워크스페이스의 활성 구성원 1~100명을 선택해 주세요.",
  "errors.code.DEPARTMENT_MEMBER_NOT_FOUND":
    "이 사람은 부서에 속해 있지 않습니다.",
  "errors.code.DEPARTMENT_SAME_DEPARTMENT": "이동할 다른 부서를 선택해 주세요.",
  "errors.code.DEPARTMENT_TOO_MANY_USERS":
    "한 번에 최대 200명까지 요청할 수 있습니다.",
  "errors.code.DEPARTMENT_INVALID_QUERY": "검색어는 최대 100자입니다.",
  "errors.code.EMAIL_CAMPAIGN_NOT_FOUND": "캠페인을 찾을 수 없습니다.",
  "errors.code.EMAIL_CAMPAIGN_NOT_EDITABLE":
    "초안과 예약된 캠페인만 변경할 수 있습니다. 다시 보내려면 복제해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_NOT_CANCELLABLE":
    "예약되었거나 발송 중인 캠페인만 취소할 수 있습니다.",
  "errors.code.EMAIL_CAMPAIGN_NOT_SENDABLE":
    "이 캠페인은 이미 발송되었거나 취소되었습니다.",
  "errors.code.EMAIL_CAMPAIGN_SENDING": "삭제하기 전에 캠페인을 취소해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_NO_RECIPIENTS": "대상에 아직 아무도 없습니다.",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_IN_PAST": "미래 시간을 선택해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_TOO_FAR":
    "1년 이내의 시간을 선택해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_NO_TENANT": "먼저 워크스페이스를 선택해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_INVALID_LINK": "이 링크는 유효하지 않습니다.",
  "errors.code.EMAIL_CAMPAIGN_NO_EMAIL": "계정에 이메일 주소가 없습니다.",
  "errors.code.EMAIL_CAMPAIGN_TEST_FAILED":
    "테스트 이메일을 보내지 못했습니다.",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_FOUND":
    "워크스페이스의 템플릿을 선택해 주세요(이메일 › 템플릿).",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_PUBLISHED":
    "보내기 전에 최소 한 가지 언어로 템플릿을 게시해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_IN_USE":
    "예약되었거나 발송 중인 캠페인이 이 템플릿을 사용합니다. 먼저 취소해 주세요.",
  "errors.code.EMAIL_SETTINGS_TENANT_REQUIRED":
    "먼저 워크스페이스를 선택해 주세요.",
  "errors.code.EMAIL_SETTINGS_FORBIDDEN": "이메일 설정을 변경할 수 없습니다.",
  "errors.code.EMAIL_SETTINGS_NOT_FOUND": "이 항목은 존재하지 않습니다.",
  "errors.code.EMAIL_TEMPLATE_NOT_FOUND":
    "이 이메일 또는 언어는 존재하지 않습니다.",
  "errors.code.EMAIL_TEMPLATE_FORBIDDEN": "이 템플릿을 변경할 수 없습니다.",
  "errors.code.EMAIL_TEMPLATE_TENANT_REQUIRED":
    "먼저 워크스페이스를 선택해 주세요.",
  "errors.code.EMAIL_TEMPLATE_INVALID_SUBJECT": "제목은 1~200자여야 합니다.",
  "errors.code.EMAIL_TEMPLATE_INVALID_PREHEADER":
    "미리보기 문구는 최대 200자입니다.",
  "errors.code.EMAIL_TEMPLATE_INVALID_BODY": "본문은 1~100,000자여야 합니다.",
  "errors.code.EMAIL_TEMPLATE_NO_DRAFT": "게시할 초안이 없습니다.",
  "errors.code.EMAIL_TEMPLATE_NO_OVERRIDE":
    "이 워크스페이스는 이 언어에 기본 템플릿을 사용합니다.",
  "errors.code.EMAIL_TEMPLATE_INVALID_RECIPIENTS":
    "유효한 이메일 주소를 1~5개 입력해 주세요.",
  "errors.code.EMAIL_TEMPLATE_MISSING_VALUES":
    "보내기 전에 {names}을(를) 입력해 주세요.",
  "errors.code.HELP_CENTER_ACCESS_DENIED":
    "현재 워크스페이스의 활성 구성원이어야 합니다.",
  "errors.code.HELP_CENTER_ARTICLE_NOT_FOUND": "도움말 글을 찾을 수 없습니다.",
  "errors.code.HELP_CENTER_VERSION_CONFLICT":
    "글이 변경되었습니다. 새로고침 후 다시 시도해 주세요.",
  "errors.code.HELP_CENTER_TICKET_NOT_FOUND": "지원 요청을 찾을 수 없습니다.",
  "errors.code.JOB_FORBIDDEN": "백그라운드 작업을 관리할 수 없습니다.",
  "errors.code.JOB_NOT_FOUND": "이 작업은 존재하지 않거나 할당되지 않았습니다.",
  "errors.code.JOB_UNKNOWN_JOB": "이 작업은 선언되지 않았습니다.",
  "errors.code.JOB_INVALID_MAX_DURATION":
    "최대 실행 시간은 {min}~{max}분이어야 합니다.",
  "errors.code.JOB_INVALID_TIME_ZONE": "목록에서 시간대를 선택해 주세요.",
  "errors.code.JOB_INVALID_RANGE": "시작일은 종료일보다 앞서야 합니다.",
  "errors.code.LEGAL_NOT_FOUND": "이 문서 또는 버전은 존재하지 않습니다.",
  "errors.code.LEGAL_FORBIDDEN": "법률 문서를 변경할 수 없습니다.",
  "errors.code.LEGAL_INVALID_TITLE": "제목은 1~200자여야 합니다.",
  "errors.code.LEGAL_INVALID_BODY": "본문은 1~200,000자여야 합니다.",
  "errors.code.LEGAL_INVALID_NOTE": "메모는 최대 500자입니다.",
  "errors.code.NAVIGATION_LAYOUT_TENANT_REQUIRED":
    "먼저 워크스페이스를 선택해 주세요.",
  "errors.code.NOTIFICATION_INVALID_PREFERENCES":
    "알림 설정 값을 지정해 주세요.",
  "errors.code.NOTIFICATION_NOT_FOUND": "알림을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_NOT_FOUND":
    "이 팩 버전에서 액션 유형을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_PROPOSAL_NOT_FOUND":
    "액션 제안을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_LOG_ENTRY_NOT_FOUND":
    "액션 로그 항목을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_EDITOR_REQUIRED":
    "이 액션을 실행하려면 팩의 워크스페이스에서 편집자 역할이 필요합니다.",
  "errors.code.ONTOLOGY_ACTION_OWNER_REQUIRED":
    "요청자가 아닌 워크스페이스 소유자만 이 액션을 승인할 수 있습니다.",
  "errors.code.ONTOLOGY_ACTION_NOT_REQUESTER":
    "제안 대상자만 확인할 수 있습니다.",
  "errors.code.ONTOLOGY_ACTION_NOT_PENDING": "이 제안은 이미 결정되었습니다.",
  "errors.code.ONTOLOGY_ACTION_EXPIRED":
    "제안이 만료되었습니다. 액션을 다시 제안해 주세요.",
  "errors.code.ONTOLOGY_ACTION_CONFLICT":
    "액션 실행 중 개체가 바뀌어 아무것도 적용되지 않았습니다. 다시 시도해 주세요.",
  "errors.code.ONTOLOGY_ACTION_NOT_REVERTIBLE": "이 액션은 되돌릴 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_ALREADY_REVERTED":
    "이 액션은 이미 되돌렸습니다.",
  "errors.code.ONTOLOGY_ACTION_CHANGED_SINCE":
    "이 액션 이후 개체가 바뀌어 그 변경을 잃지 않고는 되돌릴 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_APPROVAL_NEEDED":
    "이 액션은 워크스페이스 소유자의 승인이 필요합니다. 승인을 요청해 주세요.",
  "errors.code.ONTOLOGY_ENGINE_DATA_ACCESS_DENIED":
    "이 팩의 데이터에 접근할 수 없습니다. 워크스페이스 소유자에게 보기 권한을 요청해 주세요.",
  "errors.code.ONTOLOGY_ENGINE_OBJECT_NOT_FOUND": "개체를 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_ENGINE_NO_PUBLISHED_VERSION":
    "팩에 개체를 읽을 게시된 버전이 없습니다.",
  "errors.code.ONTOLOGY_ENGINE_PROPERTY_RESTRICTED":
    "'{objectType}'의 '{property}'은(는) 내 역할에서 제한되어 필터, 정렬, 그룹화, 추적, 반환할 수 없습니다.",
  "errors.code.ONTOLOGY_INTEGRATION_NOT_FOUND": "연동을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_INTEGRATION_DUPLICATE":
    "같은 이름 또는 호스트의 연동이 이미 있습니다.",
  "errors.code.ONTOLOGY_PACK_NOT_FOUND": "온톨로지 팩을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_VERSION_NOT_FOUND":
    "온톨로지 팩 버전을 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_DEFINITION_NOT_FOUND":
    "이 버전에서 정의를 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_PACK_API_NAME_EXISTS":
    "이 API 이름의 팩이 이미 있습니다.",
  "errors.code.ONTOLOGY_ACCESS_DENIED": "이 온톨로지에 필요한 권한이 없습니다.",
  "errors.code.ONTOLOGY_CREATE_DENIED":
    "온톨로지를 만들거나 가져올 수 없습니다.",
  "errors.code.ONTOLOGY_DEFINITION_EXISTS":
    "이 버전에 같은 API 이름의 정의가 이미 있습니다.",
  "errors.code.ONTOLOGY_DRAFT_EXISTS":
    "팩에 이미 초안이 있습니다. 먼저 게시하거나 삭제해 주세요.",
  "errors.code.ONTOLOGY_VERSION_NOT_DRAFT": "초안 버전만 변경할 수 있습니다.",
  "errors.code.ONTOLOGY_PACK_ARCHIVED": "팩이 보관되었습니다.",
  "errors.code.ONTOLOGY_TOO_MANY_DEFINITIONS":
    "한 버전에는 최대 300개의 정의를 둘 수 있습니다.",
  "errors.code.ONTOLOGY_NO_PUBLISHED_VERSION": "팩에 게시된 버전이 없습니다.",
  "errors.code.ONTOLOGY_VERSION_NOT_PUBLISHED":
    "팩의 게시된 버전만 선택할 수 있습니다.",
  "errors.code.ONTOLOGY_PACK_NOT_ARCHIVED":
    "데이터를 삭제하기 전에 팩을 보관해 주세요.",
  "errors.code.ONTOLOGY_PACK_IN_USE":
    "에이전트 {agents}개가 아직 이 팩을 사용합니다. 먼저 다른 팩을 선택해 주세요.",
  "errors.code.ONTOLOGY_PUBLISH_BLOCKED":
    "이 버전에 검증 오류가 {errorCount}개 있습니다. 게시하기 전에 고쳐 주세요.",
  "errors.code.AUTH_DEVICE_SESSION_INVALID":
    "이 기기의 세션이 유효하지 않거나 만료되었습니다. 다시 로그인해 주세요.",
  "errors.code.AUTH_FIELDS_REQUIRED": "필수 항목을 입력해 주세요.",
  "errors.code.SUBSCRIPTION_CHECKOUT_NOT_FOUND":
    "결제 세션을 찾을 수 없습니다.",
  "errors.code.SUBSCRIPTION_NO_BILLING_ACCOUNT":
    "관리할 Stripe 구독이 없습니다.",
  "errors.code.SUBSCRIPTION_USER_NOT_FOUND": "사용자를 찾을 수 없습니다.",
  "errors.code.SUBSCRIPTION_PAYMENT_NOT_FOUND": "결제를 찾을 수 없습니다.",
  "errors.code.SUBSCRIPTION_INVALID_PAYMENT_COMPLETION":
    "결제 완료 상태가 필요합니다.",
  "errors.code.USER_SELF_LIFECYCLE_CHANGE":
    "자기 자신을 비활성화, 제거 또는 삭제할 수 없습니다.",
  "errors.code.USER_ACCOUNT_INACTIVE":
    "계정 자체가 비활성화되어 테넌트에서 다시 활성화할 수 없습니다.",
  "errors.code.USER_VERIFICATION_REQUIRED":
    "계정 상태를 변경하려면 인증된 계정이어야 합니다.",
  "errors.code.USER_DEACTIVATE_BEFORE_DELETE":
    "삭제하기 전에 계정을 비활성화해 주세요.",
  "errors.code.USER_HAS_RELATED_DATA":
    "계정에 멤버십이나 보존된 데이터가 있습니다. 사용하지 않는 멤버십을 제거하거나 계정을 비활성 상태로 두세요.",
  "errors.code.USER_NOT_FOUND": "사용자를 찾을 수 없습니다.",
  "errors.code.USER_CURRENT_PASSWORD_INVALID":
    "현재 비밀번호가 올바르지 않습니다.",
  "errors.code.USER_PASSWORD_REQUIRED": "비밀번호를 입력해 주세요.",
  "errors.code.STATISTICS_INVALID_PERIOD":
    "기간은 7일, 30일, 90일 중에서 선택해 주세요.",
  "errors.code.TENANT_STATUS_ACTION_REQUIRED":
    "테넌트 상태는 별도의 활성화·비활성화 작업으로 변경해 주세요.",
  "errors.code.TENANT_NOT_FOUND": "이 주소에 대한 활성 테넌트가 없습니다.",
  "errors.code.TENANT_INVALID_HOST": "호스트가 올바르지 않습니다.",
  "errors.code.TENANT_INVALID_TENANT_CONTEXT":
    "요청한 워크스페이스가 올바르지 않습니다.",
  "errors.code.TENANT_MEMBERSHIP_REQUIRED":
    "이 워크스페이스의 구성원이 아닙니다.",
  "errors.code.TENANT_REGISTRATION_DISABLED":
    "이 비공개 워크스페이스는 자체 가입을 허용하지 않습니다.",
  "errors.code.TENANT_MANAGEMENT_NOT_FOUND": "테넌트를 찾을 수 없습니다.",
  "errors.code.TENANT_INACTIVE": "테넌트가 비활성 상태입니다.",
  "errors.code.TENANT_SLUG_ALREADY_EXISTS":
    "이 식별자를 쓰는 테넌트가 이미 있습니다.",
  "errors.code.TENANT_DOMAIN_ALREADY_EXISTS":
    "이 호스트는 이미 테넌트에 할당되어 있습니다.",
  "errors.code.TENANT_DOMAIN_NOT_FOUND": "테넌트 도메인을 찾을 수 없습니다.",
  "errors.code.TENANT_MEMBER_NOT_FOUND": "멤버십을 찾을 수 없습니다.",
  "errors.code.TENANT_MEMBER_ALREADY_EXISTS":
    "이 사람은 이미 테넌트의 구성원입니다.",
  "errors.code.TENANT_USER_NOT_FOUND": "이 이메일로 된 계정이 없습니다.",
  "errors.code.TENANT_USER_INACTIVE":
    "멤버십을 활성화하기 전에 계정이 인증되고 활성 상태여야 합니다.",
  "errors.code.AGENT_ACTIONS_INVALID":
    "액션 유형은 비어 있지 않은 서로 다른 이름으로 최대 100개까지입니다.",
  "errors.code.AGENT_ACTION_TYPES_TOO_MANY":
    "허용할 수 있는 액션 유형은 최대 {max}개입니다.",
  "errors.code.AGENT_ACTION_TYPE_UNKNOWN":
    "'{actionType}'은(는) {ontology} v{version}의 액션 유형이 아닙니다.",
  "errors.code.AGENT_AUTOMATION_EVENT_MESSAGE_REQUIRED":
    "이벤트에는 메시지가 필요합니다.",
  "errors.code.AGENT_AUTOMATION_INITIAL_MESSAGE_REQUIRED":
    "자동화에서 실행하려면 에이전트에 첫 메시지가 필요합니다.",
  "errors.code.AGENT_CHAT_ANSWERS_INVALID":
    "질문은 최대 {maxFields}개, 각 답변은 최대 {maxLength}자입니다.",
  "errors.code.AGENT_CHAT_APPROVALS_DUPLICATE":
    "대기 중인 각 도구 호출은 한 번만 결정해 주세요.",
  "errors.code.AGENT_DEFAULT_MODEL_ONE":
    "선택한 모델 중 정확히 하나를 기본으로 지정해야 합니다.",
  "errors.code.AGENT_EVALUATION_FUNCTIONS_INVALID":
    "예상 함수는 {functions} 중 하나여야 합니다.",
  "errors.code.AGENT_EVALUATION_MODEL_COUNT_INVALID":
    "에이전트의 모델을 1~{max}개 선택해 주세요.",
  "errors.code.AGENT_EVALUATION_MODEL_NOT_OFFERED":
    "에이전트가 제공하는 모델을 선택해 주세요.",
  "errors.code.AGENT_EVALUATION_NO_CASES":
    "평가 모음을 실행하기 전에 사례를 추가해 주세요.",
  "errors.code.AGENT_EVALUATION_PASS_SCORE_INVALID":
    "합격 점수는 0.1~1이며 소수점 둘째 자리까지입니다.",
  "errors.code.AGENT_EVALUATION_PHRASES_INVALID":
    "예상 문구는 최대 20개, 각 200자 이내입니다.",
  "errors.code.AGENT_EVALUATION_QUESTION_INVALID":
    "사례에는 4,000자 이내의 질문이 필요합니다.",
  "errors.code.AGENT_EVALUATION_RUBRIC_TOO_LONG":
    "채점 기준은 최대 2,000자입니다.",
  "errors.code.AGENT_EVALUATION_SUITE_NAME_INVALID":
    "평가 모음에는 200자 이내의 이름이 필요합니다.",
  "errors.code.AGENT_EVALUATION_TOO_MANY_CASES":
    "평가 모음에는 최대 {max}개의 사례를 넣을 수 있습니다.",
  "errors.code.AGENT_FUNCTIONS_INVALID":
    "함수는 알려진 서로 다른 이름이어야 합니다.",
  "errors.code.AGENT_GROUP_MEMBER_COUNT_INVALID":
    "그룹에는 에이전트 {min}~{max}개가 필요합니다.",
  "errors.code.AGENT_GROUP_MEMBER_DUPLICATE":
    "각 에이전트는 그룹에 한 번만 참여할 수 있습니다.",
  "errors.code.AGENT_GROUP_MESSAGE_INVALID": "메시지는 1~10,000자여야 합니다.",
  "errors.code.AGENT_GROUP_NAME_INVALID": "그룹 이름은 1~120자여야 합니다.",
  "errors.code.AGENT_GROUP_TOO_MANY_ATTACHMENTS":
    "서로 다른 파일을 최대 {max}개까지 첨부할 수 있습니다.",
  "errors.code.AGENT_KNOWLEDGE_CONTENT_TYPE_UNSUPPORTED":
    "이 유형의 파일은 지원되지 않습니다.",
  "errors.code.AGENT_MAX_TOKENS_INVALID":
    "토큰 한도를 지정할 때는 0보다 커야 합니다.",
  "errors.code.AGENT_MEMBER_PERMISSIONS_REQUIRED":
    "권한(또는 역할)을 지정해 주세요.",
  "errors.code.AGENT_MEMBER_PERMISSION_UNKNOWN":
    "알 수 없는 에이전트 권한입니다.",
  "errors.code.AGENT_MODEL_DUPLICATE": "각 모델은 한 번만 선택할 수 있습니다.",
  "errors.code.AGENT_ONTOLOGIES_REQUIRED":
    "에이전트의 온톨로지를 나열해 주세요. 빈 목록이면 모두 제거됩니다.",
  "errors.code.AGENT_ONTOLOGIES_TOO_MANY":
    "에이전트는 최대 {max}개의 온톨로지를 읽을 수 있습니다.",
  "errors.code.AGENT_ONTOLOGY_DUPLICATE":
    "각 온톨로지는 한 번만 선택할 수 있습니다.",
  "errors.code.AGENT_ONTOLOGY_ID_REQUIRED": "각 온톨로지에는 ID가 필요합니다.",
  "errors.code.AGENT_PROVIDER_NAME_VOICE_ONLY":
    "공급자 에이전트 이름은 음성일 때만 설정할 수 있습니다.",
  "errors.code.AGENT_PROVIDER_UNSUPPORTED": "이 공급자는 지원되지 않습니다.",
  "errors.code.AGENT_PROVIDER_VERSION_VOICE_ONLY":
    "공급자 에이전트 버전은 음성일 때만 설정할 수 있습니다.",
  "errors.code.AGENT_TEMPERATURE_INVALID": "온도는 0~2 사이여야 합니다.",
  "errors.code.AGENT_VOICE_CACHED_PRICE_TOO_HIGH":
    "캐시 입력 가격은 텍스트 입력 가격보다 높을 수 없습니다.",
  "errors.code.AGENT_VOICE_PRICES_INVALID":
    "음성 가격은 100만 토큰당 0~10,000 USD이며 소수점 8자리까지입니다.",
  "errors.code.AGENT_VOICE_PRICES_VOICE_ONLY":
    "음성 가격은 음성일 때만 설정할 수 있습니다.",
  "errors.code.AI_MODEL_CACHED_PRICE_TOO_HIGH":
    "캐시 입력 가격은 입력 가격보다 높을 수 없습니다.",
  "errors.code.AI_MODEL_CACHE_WRITE_NOT_VOICE":
    "음성 모델은 캐시 쓰기 요금이 없습니다. 캐시 쓰기 가격은 비워 두세요.",
  "errors.code.AI_MODEL_AUDIO_PRICE_VOICE_ONLY":
    "오디오 가격은 음성 모델에만 있습니다.",
  "errors.code.AI_MODEL_CACHED_AUDIO_PRICE_TOO_HIGH":
    "캐시된 오디오 입력 가격은 오디오 입력 가격보다 높을 수 없습니다.",
  "errors.code.AI_MODEL_AUDIO_PRICE_REQUIRED":
    "오디오 입력 및 출력 가격을 입력하세요.",
  "errors.code.AI_MODEL_DEPLOYMENT_NAME_INVALID":
    "기존 Microsoft Foundry 배포의 정확한 이름을 입력해 주세요.",
  "errors.code.AI_MODEL_INPUT_PRICE_REQUIRED":
    "100만 토큰당 입력 가격을 설정해 주세요.",
  "errors.code.AI_MODEL_METADATA_SECRET":
    "메타데이터에 비밀 정보를 넣으면 안 됩니다.",
  "errors.code.AI_MODEL_OUTPUT_PRICE_REQUIRED":
    "100만 토큰당 출력 가격을 설정해 주세요.",
  "errors.code.AI_MODEL_PRICE_INVALID":
    "가격은 100만 토큰당 0~{max} USD여야 합니다.",
  "errors.code.AI_MODEL_REASONING_CHAT_ONLY":
    "추론 강도는 채팅 모델에만 적용됩니다.",
  "errors.code.AI_USAGE_RANGE_INVALID":
    "사용 보고서 기간은 최대 367일이며 시작일이 종료일보다 앞서야 합니다.",
  "errors.code.AUDIT_LOG_DATE_RANGE_INVALID":
    "종료일은 시작일보다 앞설 수 없습니다.",
  "errors.code.BILLING_BUDGET_INVALID":
    "한도는 0.01~10,000 USD이며 소수점 넷째 자리까지입니다.",
  "errors.code.BILLING_CAMPAIGN_END_REQUIRED":
    "캠페인에는 종료일이 필요합니다.",
  "errors.code.BILLING_CAMPAIGN_NO_CODE":
    "캠페인은 자동으로 적용되며 코드가 없습니다.",
  "errors.code.BILLING_COUPON_CODE_INVALID":
    "쿠폰 코드는 영문자, 숫자, '-', '_'로 3~32자이며 영문자나 숫자로 시작해야 합니다.",
  "errors.code.BILLING_GRANT_ACCOUNT_REQUIRED":
    "사용자 ID 또는 이메일로 계정을 선택해 주세요.",
  "errors.code.BILLING_GRANT_AMOUNT_INVALID":
    "받은 금액은 0 이상이며 소수점 둘째 자리까지입니다.",
  "errors.code.BILLING_GRANT_CURRENCY_INVALID": "USD 또는 VND를 사용해 주세요.",
  "errors.code.BILLING_GRANT_EXPIRY_INVALID":
    "결제 만료일은 미래이며 {years}년 이내여야 합니다.",
  "errors.code.BILLING_GRANT_EXPIRY_REQUIRED":
    "요금제 결제 만료일을 선택해 주세요.",
  "errors.code.BILLING_GRANT_REASON_INVALID":
    "요금제를 직접 지정하는 이유를 적어 주세요(3~{max}자).",
  "errors.code.BILLING_LIMITS_REQUIRED": "사용 한도를 입력해 주세요.",
  "errors.code.BILLING_LONG_PRICE_TOO_HIGH":
    "6개월 또는 12개월 가격은 모두 {max} USD 이하여야 합니다.",
  "errors.code.BILLING_MONTHLY_PRICE_INVALID":
    "월 요금은 {min}~{max} USD이며 소수점 둘째 자리까지입니다.",
  "errors.code.BILLING_MULTIPLIERS_INCOMPLETE":
    "Free, Max, Ultra의 배수를 각각 한 번씩 입력해 주세요. Pro는 보낼 경우 1로 유지됩니다.",
  "errors.code.BILLING_MULTIPLIER_INVALID":
    "배수는 {min}~{max}이며 소수점 둘째 자리까지입니다.",
  "errors.code.BILLING_PLANS_INCOMPLETE":
    "세 가지 요금제를 각각 한 번씩 입력해 주세요.",
  "errors.code.BILLING_PLAN_ONE_ENABLED": "요금제를 하나 이상 켜 두세요.",
  "errors.code.BILLING_PROMOTION_END_BEFORE_START":
    "종료는 시작 이후여야 합니다.",
  "errors.code.BILLING_PROMOTION_PLANS_REQUIRED":
    "요금제를 하나 이상 선택해 주세요.",
  "errors.code.BILLING_TAX_REQUIRED": "세금 설정을 입력해 주세요.",
  "errors.code.BILLING_TIERS_INCOMPLETE":
    "Pro, Max, Ultra를 각각 한 번씩 입력해 주세요.",
  "errors.code.BILLING_TIER_ONE_ON_SALE":
    "유료 요금제를 하나 이상 판매 중으로 두세요.",
  "errors.code.BILLING_VAT_INVALID": "VAT는 0~{max}%여야 합니다.",
  "errors.code.BILLING_VND_RATE_INVALID":
    "VND 환율은 {min}~{max}이며 소수점 둘째 자리까지입니다.",
  "errors.code.BILLING_WEEKLY_BELOW_SESSION":
    "주간 한도는 세션 한도 이상이어야 합니다.",
  "errors.code.CONTENT_TRANSLATION_KEYS_DUPLICATE": "키는 중복될 수 없습니다.",
  "errors.code.CONTENT_TRANSLATION_KEY_REQUIRED":
    "각 텍스트에는 키가 필요합니다.",
  "errors.code.CONTENT_TRANSLATION_NOTHING": "번역할 내용이 없습니다.",
  "errors.code.CONTENT_TRANSLATION_SOURCE_REQUIRED":
    "원본 언어를 선택해 주세요.",
  "errors.code.CONTENT_TRANSLATION_TARGETS_REQUIRED":
    "번역할 언어를 선택해 주세요.",
  "errors.code.CONTENT_TRANSLATION_TOO_LONG":
    "내용이 너무 길어 한 번에 번역할 수 없습니다.",
  "errors.code.CONTENT_TRANSLATION_TOO_MANY":
    "한 번에 최대 {max}개의 텍스트를 번역할 수 있습니다.",
  "errors.code.CRON_DAY_OF_MONTH_OUT_OF_RANGE":
    "일은(는) {min}~{max} 사이여야 합니다.",
  "errors.code.CRON_DAY_OF_MONTH_STEP_INVALID":
    "일 간격 '{step}'은(는) 양수가 아닙니다.",
  "errors.code.CRON_DAY_OF_MONTH_VALUE_INVALID":
    "일 값 '{value}'이(가) 올바르지 않습니다.",
  "errors.code.CRON_DAY_OF_WEEK_OUT_OF_RANGE":
    "요일은(는) {min}~{max} 사이여야 합니다.",
  "errors.code.CRON_DAY_OF_WEEK_STEP_INVALID":
    "요일 간격 '{step}'은(는) 양수가 아닙니다.",
  "errors.code.CRON_DAY_OF_WEEK_VALUE_INVALID":
    "요일 값 '{value}'이(가) 올바르지 않습니다.",
  "errors.code.CRON_FIELD_COUNT":
    "일정은 분 시 일 월 요일의 다섯 항목으로 지정합니다({timeZone}).",
  "errors.code.CRON_HOUR_OUT_OF_RANGE": "시은(는) {min}~{max} 사이여야 합니다.",
  "errors.code.CRON_HOUR_STEP_INVALID":
    "시 간격 '{step}'은(는) 양수가 아닙니다.",
  "errors.code.CRON_HOUR_VALUE_INVALID":
    "시 값 '{value}'이(가) 올바르지 않습니다.",
  "errors.code.CRON_MINUTE_OUT_OF_RANGE":
    "분은(는) {min}~{max} 사이여야 합니다.",
  "errors.code.CRON_MINUTE_STEP_INVALID":
    "분 간격 '{step}'은(는) 양수가 아닙니다.",
  "errors.code.CRON_MINUTE_VALUE_INVALID":
    "분 값 '{value}'이(가) 올바르지 않습니다.",
  "errors.code.CRON_MONTH_OUT_OF_RANGE":
    "월은(는) {min}~{max} 사이여야 합니다.",
  "errors.code.CRON_MONTH_STEP_INVALID":
    "월 간격 '{step}'은(는) 양수가 아닙니다.",
  "errors.code.CRON_MONTH_VALUE_INVALID":
    "월 값 '{value}'이(가) 올바르지 않습니다.",
  "errors.code.CRON_TOO_FREQUENT":
    "일정은 최소 {minutes}분 간격으로만 실행할 수 있습니다.",
  "errors.code.EMAIL_CAMPAIGN_AUDIENCE_TOO_LARGE":
    "부서와 사람은 각각 최대 500까지입니다. 더 많으면 '모두'를 사용해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_DEPARTMENT_NOT_FOUND":
    "선택한 부서가 이 워크스페이스에 없습니다.",
  "errors.code.EMAIL_CAMPAIGN_KIND_INVALID":
    "프로모션 또는 공지를 선택해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_NAME_REQUIRED": "캠페인 이름을 입력해 주세요.",
  "errors.code.EMAIL_CAMPAIGN_NAME_TOO_LONG": "이름은 최대 200자입니다.",
  "errors.code.EMAIL_CAMPAIGN_PERSON_NOT_MEMBER":
    "선택한 사람이 이 워크스페이스의 구성원이 아닙니다.",
  "errors.code.EMAIL_CAMPAIGN_TEST_NOT_SENT":
    "테스트 이메일을 보내지 못했습니다({reason}).",
  "errors.code.EMAIL_CAMPAIGN_TEST_RATE_LIMITED":
    "워크스페이스가 분당 이메일 한도에 도달했습니다. 1분 후 다시 시도해 주세요.",
  "errors.code.EMAIL_CODE_EXPIRED": "인증 코드가 만료되었습니다.",
  "errors.code.EMAIL_CODE_TEMPLATE_UNKNOWN":
    "일회용 코드용 이메일 템플릿을 알 수 없습니다.",
  "errors.code.EMAIL_LAYOUT_BODY_ONCE":
    "레이아웃에는 {slot}이(가) 정확히 한 번 들어가야 합니다.",
  "errors.code.EMAIL_LAYOUT_EMPTY": "레이아웃이 비어 있습니다.",
  "errors.code.EMAIL_LAYOUT_NOTE_TOO_LONG": "메모는 최대 200자입니다.",
  "errors.code.EMAIL_LAYOUT_TOO_LONG": "레이아웃은 최대 100,000자입니다.",
  "errors.code.EMAIL_LAYOUT_UNKNOWN_SLOT":
    "{slot}은(는) 레이아웃 자리가 아닙니다.",
  "errors.code.EMAIL_SETTINGS_ACCENT_COLOR_INVALID":
    "강조 색상은 #rrggbb 형식으로 입력해 주세요.",
  "errors.code.EMAIL_SETTINGS_EMAIL_INVALID":
    "유효한 이메일 주소를 입력해 주세요.",
  "errors.code.EMAIL_SETTINGS_FOOTER_TOO_LONG": "바닥글은 최대 500자입니다.",
  "errors.code.EMAIL_SETTINGS_LOCAL_PART_INVALID":
    "@ 앞부분에는 영문자, 숫자, 마침표, - _ +만 쓸 수 있습니다.",
  "errors.code.EMAIL_SETTINGS_RATE_INVALID":
    "분당 1~1,000통으로 설정해 주세요.",
  "errors.code.EMAIL_SETTINGS_REPLY_TO_INVALID":
    "유효한 회신 주소를 입력해 주세요.",
  "errors.code.EMAIL_SETTINGS_RETENTION_INVALID":
    "로그는 7~730일 동안 보관하도록 설정해 주세요.",
  "errors.code.EMAIL_SETTINGS_SENDER_ADDRESS_INCOMPLETE":
    "보내는 주소는 두 부분을 모두 입력하거나 모두 비워 두세요.",
  "errors.code.EMAIL_SETTINGS_SENDER_DOMAIN_INVALID":
    "이 서버에서 사용할 수 있는 발신 도메인을 선택해 주세요.",
  "errors.code.EMAIL_SETTINGS_SENDER_NAME_TOO_LONG":
    "보내는 사람 이름은 최대 100자입니다.",
  "errors.code.EMAIL_SETTINGS_SUPPORT_EMAIL_INVALID":
    "유효한 지원 주소를 입력해 주세요.",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_INVALID":
    "유효한 테스트 주소를 입력해 주세요.",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_REQUIRED":
    "테스트 모드에는 모든 이메일을 받을 주소가 필요합니다.",
  "errors.code.EMAIL_SUPPRESSION_NOTE_TOO_LONG": "메모는 최대 500자입니다.",
  "errors.code.EMAIL_TEMPLATE_LANGUAGES_REQUIRED":
    "번역할 언어를 선택해 주세요.",
  "errors.code.EMAIL_TEMPLATE_MISSING_VARIABLE":
    "이메일에 {variable}이(가) 있어야 합니다.",
  "errors.code.EMAIL_TEMPLATE_NAME_INVALID":
    "템플릿 이름은 1~200자로 입력해 주세요.",
  "errors.code.EMAIL_TEMPLATE_UNKNOWN_VARIABLE":
    "{variable}은(는) 이 이메일의 변수가 아닙니다.",
  "errors.code.HELP_ARTICLE_BODY_TOO_LONG":
    "본문은 언어별로 최대 {max}자입니다.",
  "errors.code.HELP_ARTICLE_CONTENT_REQUIRED":
    "최소한 영어 또는 베트남어 제목과 본문을 작성해 주세요.",
  "errors.code.HELP_ARTICLE_SLUG_INVALID":
    "주소에는 소문자, 숫자, 단일 하이픈만 사용해 주세요.",
  "errors.code.HELP_ARTICLE_SUMMARY_TOO_LONG":
    "요약은 언어별로 최대 {max}자입니다.",
  "errors.code.HELP_ARTICLE_TITLE_TOO_LONG":
    "제목은 언어별로 최대 {max}자입니다.",
  "errors.code.JOB_INVALID_CRON": "일정이 올바르지 않습니다.",
  "errors.code.NAVIGATION_GROUP_EMPTY":
    "각 그룹에는 페이지가 하나 이상 있어야 합니다.",
  "errors.code.NAVIGATION_GROUP_ID_INVALID":
    "각 그룹에는 고유 ID(영문자, 숫자, 하이픈)가 필요합니다.",
  "errors.code.NAVIGATION_GROUP_NAME_REQUIRED":
    "각 그룹에는 이름이 필요합니다.",
  "errors.code.NAVIGATION_GROUP_NAME_TOO_LONG":
    "그룹 이름은 최대 {max}자입니다.",
  "errors.code.NAVIGATION_GROUP_NAME_UNKNOWN": "알 수 없는 그룹 이름입니다.",
  "errors.code.NAVIGATION_GROUP_TOO_MANY_PAGES":
    "그룹에는 최대 {max}개의 페이지를 넣을 수 있습니다.",
  "errors.code.NAVIGATION_PAGE_ADDRESS_INVALID":
    '페이지 주소는 "/" 하나로 시작해야 합니다.',
  "errors.code.NAVIGATION_PAGE_IN_TWO_GROUPS":
    "각 페이지는 한 그룹에만 속할 수 있습니다.",
  "errors.code.NAVIGATION_TOO_MANY_GROUPS":
    "메뉴에는 최대 {max}개의 그룹을 둘 수 있습니다.",
  "errors.code.ONTOLOGY_ACTION_CRITERION_FAILED": "{message}",
  "errors.code.ONTOLOGY_ACTION_NEEDS_CONFIRMATION":
    "'{action}'은(는) 확인이 필요해 자동화로 실행할 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_NOT_ALLOWED_FOR_AGENT":
    "'{actionType}'은(는) 이 에이전트가 제안할 수 있는 액션이 아닙니다. 액션: {allowed}.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_AMBIGUOUS":
    "'{key}'은(는) {objectTypes}입니다. '{parameter}'은(는) 개체 하나를 지정해야 합니다.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_EXISTS":
    "{objectType} '{key}'이(가) 이미 있습니다.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_NOT_FOUND":
    "'{parameter}'에 대한 {objectType} '{key}'을(를) 찾을 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_PARAMETERS_NOT_OBJECT":
    "매개변수는 이름과 값으로 된 JSON 개체여야 합니다.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_INVALID": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_NOT_ALLOWED":
    "'{parameter}'은(는) {allowed} 중 하나여야 합니다.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_REQUIRED":
    "'{parameter}'({apiName})은(는) 필수입니다.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_TAKES_KEY":
    "'{parameter}'({apiName})은(는) {objectType} 키를 개체가 아닌 텍스트로 받습니다.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_VIOLATION": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_EMPTY":
    "'{property}'은(는) 비워 둘 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_INVALID": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_VIOLATION": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_SYSTEM_SOURCE_READ_ONLY":
    "시스템 소스 '{source}'은(는) 편집할 수 없습니다.",
  "errors.code.ONTOLOGY_ACTION_UNKNOWN_PARAMETER":
    "알 수 없는 매개변수 '{parameter}'입니다. 매개변수: {parameters}.",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_FOUND":
    "'{automation}'은(는) 게시된 버전의 자동화가 아닙니다.",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_SCHEDULED":
    "지금 실행할 수 있는 것은 일정 자동화뿐입니다. 나머지는 개체나 액션에서 시작됩니다.",
  "errors.code.ONTOLOGY_BINDING_COLUMNS_FAILED":
    "{objectType}({source}): {problem}",
  "errors.code.ONTOLOGY_BINDING_COLUMN_MISSING":
    "{objectType}({source}): 데이터베이스에 '{column}' 열이 없습니다. 열: {columns}.",
  "errors.code.ONTOLOGY_CREDENTIAL_HEADER_INVALID":
    "자격 증명 헤더는 HTTP 헤더 이름이어야 합니다.",
  "errors.code.ONTOLOGY_CREDENTIAL_NAME_INVALID":
    "이름은 camelCase API 이름이어야 합니다(예: erp).",
  "errors.code.ONTOLOGY_CREDENTIAL_REFERENCE_INVALID":
    "자격 증명 참조는 Connectors:Erp:ApiKey 같은 설정 키(Key Vault에 저장)이며 비밀 값 자체가 아닙니다.",
  "errors.code.ONTOLOGY_DATABASE_ERROR":
    "데이터베이스 '{database}' 응답: {detail}",
  "errors.code.ONTOLOGY_DATABASE_NOT_CONFIGURED":
    "이 서버에는 데이터베이스 소스가 설정되어 있지 않습니다.",
  "errors.code.ONTOLOGY_DATABASE_READ_ONLY":
    "데이터베이스가 변경을 거부했습니다. 온톨로지 읽기는 읽기 전용입니다.",
  "errors.code.ONTOLOGY_DATABASE_TABLE_COUNT_INVALID":
    "테이블을 1~{max}개 선택해 주세요.",
  "errors.code.ONTOLOGY_DATABASE_TABLE_UNKNOWN":
    "데이터베이스에 '{table}' 테이블이 없습니다.",
  "errors.code.ONTOLOGY_DATABASE_TIMEOUT":
    "데이터베이스가 {seconds}초를 넘겼습니다. 필터로 범위를 좁혀 주세요.",
  "errors.code.ONTOLOGY_DATABASE_UNAVAILABLE":
    "이 조직에서는 데이터베이스 '{database}'을(를) 사용할 수 없습니다. 관리자에게 설정을 요청해 주세요.",
  "errors.code.ONTOLOGY_DATABASE_UNREACHABLE":
    "데이터베이스 '{database}'에 연결할 수 없습니다.",
  "errors.code.ONTOLOGY_DATA_FILE_INVALID":
    "10MiB 이하의 .xlsx 또는 .csv 파일을 선택해 주세요.",
  "errors.code.ONTOLOGY_DEFINITION_KIND_UNKNOWN": "알 수 없는 정의 유형입니다.",
  "errors.code.ONTOLOGY_FILES_TOO_LARGE": "온톨로지 파일이 2MiB를 넘습니다.",
  "errors.code.ONTOLOGY_FILE_NOT_OBJECT":
    "온톨로지 파일은 JSON 개체여야 합니다.",
  "errors.code.ONTOLOGY_FILE_UNREADABLE":
    "온톨로지 파일을 읽을 수 없습니다: {detail}",
  "errors.code.ONTOLOGY_IMPORTS_ITSELF": "팩은 자기 자신을 가져올 수 없습니다.",
  "errors.code.ONTOLOGY_IMPORT_NAME_INVALID":
    "'{name}'은(는) 팩 API 이름이 아닙니다.",
  "errors.code.ONTOLOGY_INTEGRATION_DESCRIPTION_TOO_LONG":
    "설명이 너무 깁니다.",
  "errors.code.ONTOLOGY_INTEGRATION_HOST_INVALID":
    "api.example.com 같은 호스트 이름을 스킴이나 경로 없이 입력해 주세요.",
  "errors.code.ONTOLOGY_INTEGRATION_NAME_INVALID":
    "이름은 camelCase API 이름이어야 합니다(예: erpOrders).",
  "errors.code.ONTOLOGY_MAPPING_INVALID":
    "데이터 매핑이 올바르지 않습니다: {detail}",
  "errors.code.ONTOLOGY_MODEL_BEFORE_MAPPING":
    "매핑보다 먼저 온톨로지 모델(.ttl)을 업로드해 주세요.",
  "errors.code.ONTOLOGY_MODEL_FILE_INVALID":
    "2MiB 이하의 .ttl 파일을 선택해 주세요.",
  "errors.code.ONTOLOGY_MODEL_FIRST":
    "먼저 온톨로지 모델(.ttl)을 업로드해 주세요.",
  "errors.code.ONTOLOGY_MODEL_INVALID":
    "모델에 오류가 {count}개 있습니다: {issues}",
  "errors.code.ONTOLOGY_MODEL_MISSING": "온톨로지 모델이 없습니다.",
  "errors.code.ONTOLOGY_MODEL_UNREADABLE":
    "저장된 온톨로지 모델을 읽을 수 없습니다. 다시 업로드해 주세요.",
  "errors.code.ONTOLOGY_NOTES_TOO_LONG": "메모가 2,000자를 넘습니다.",
  "errors.code.ONTOLOGY_NO_LUMORA_DEFAULT":
    "이 온톨로지에는 Lumora 기본값이 없습니다.",
  "errors.code.ONTOLOGY_PLAN_ALREADY_LINKED":
    "{from}와(과) {to}은(는) 이미 연결되어 있습니다.",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_FAILED": "{function}: {problem}",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_VALUE_INVALID":
    "{function}: '{property}': {problem}",
  "errors.code.ONTOLOGY_PLAN_LINK_OBJECTS_REQUIRED":
    "연결의 두 개체가 모두 필요합니다.",
  "errors.code.ONTOLOGY_PLAN_LINK_PROPERTY_REQUIRED":
    "{from}와(과) {to}을(를) 연결하려면 '{property}'이(가) 필요합니다.",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED":
    "{from}와(과) {to}은(는) 연결되어 있지 않습니다.",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED_TO":
    "{to}은(는) {from}에 연결되어 있지 않습니다.",
  "errors.code.ONTOLOGY_PLAN_PARAMETER_REQUIRED":
    "이 액션에는 '{parameter}'이(가) 필요합니다.",
  "errors.code.ONTOLOGY_PLAN_PROPERTY_REQUIRED":
    "{objectType}을(를) 만들려면 '{property}'이(가) 필요합니다.",
  "errors.code.ONTOLOGY_PLAN_RULE_KIND_UNKNOWN": "알 수 없는 규칙 유형입니다.",
  "errors.code.ONTOLOGY_QUERY_AGGREGATE_NEEDS_NUMBER":
    "{function}에는 '{objectType}'의 숫자 속성이 필요합니다.",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_INVALID":
    "'{value}'은(는) '{property}'에 유효한 {valueKind} 값이 아닙니다.",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_REQUIRED":
    "'{property}' 필터에는 값이 필요합니다.",
  "errors.code.ONTOLOGY_QUERY_GROUP_BY_INVALID":
    "'{property}'은(는) '{objectType}'의 단일 값 속성이 아닙니다.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_AVERAGE":
    "인터페이스 전체에서는 평균을 쓸 수 없습니다. 합계와 개수를 사용해 주세요.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_LINKS":
    "연결은 인터페이스 '{interface}'가 아니라 개체 유형에서 따라갑니다.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_PAGES":
    "인터페이스 쿼리에는 페이지가 없습니다. 필터로 범위를 좁혀 주세요.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_PROPERTY_UNKNOWN":
    "'{property}'은(는) 인터페이스 '{interface}'의 속성이 아닙니다. 속성: {properties}.",
  "errors.code.ONTOLOGY_QUERY_IN_VALUES_INVALID":
    "In에는 값 1~{max}개의 목록이 필요합니다.",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_FOREIGN_KEY":
    "연결 '{link}'에는 외래 키 속성이 없어 따라갈 수 없습니다.",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_JOIN_TYPE":
    "다대다 연결 '{link}'에는 조인 유형이 없어 따라갈 수 없습니다.",
  "errors.code.ONTOLOGY_QUERY_LINK_UNKNOWN":
    "'{link}'은(는) '{objectType}'의 연결이 아닙니다. 연결: {links}.",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_NOT_APPLICABLE":
    "{operator}은(는) '{property}'({valueKind})에 적용되지 않습니다.",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_UNKNOWN": "알 수 없는 연산자입니다.",
  "errors.code.ONTOLOGY_QUERY_PROPERTY_UNKNOWN":
    "'{property}'은(는) '{objectType}'의 속성이 아닙니다. 속성: {properties}.",
  "errors.code.ONTOLOGY_QUERY_SORT_LIST":
    "'{property}'은(는) 목록이라 정렬할 수 없습니다.",
  "errors.code.ONTOLOGY_QUERY_TYPE_UNKNOWN":
    "'{objectType}'은(는) 이 팩의 개체 유형이 아닙니다. 유형: {objectTypes}.",
  "errors.code.ONTOLOGY_SHARED_DATABASE_NO_TENANT_COLUMN":
    "'{objectType}'은(는) 공유 데이터베이스를 읽지만 테넌트 열을 지정하지 않았습니다.",
  "errors.code.ONTOLOGY_SHARE_DEPARTMENT_INVALID":
    "이 조직의 부서만 추가할 수 있습니다.",
  "errors.code.ONTOLOGY_SHARE_NOT_MEMBER":
    "이 조직의 활성 구성원만 추가할 수 있습니다.",
  "errors.code.ONTOLOGY_SHARE_OWNER_FIXED":
    "소유자는 모든 권한을 가지며 변경할 수 없습니다.",
  "errors.code.ONTOLOGY_SHARE_PERMISSION_UNKNOWN":
    "알 수 없는 권한입니다. {permissions}을(를) 사용해 주세요.",
  "errors.code.ONTOLOGY_SHARE_SELF": "자신의 접근 권한은 변경할 수 없습니다.",
  "errors.code.ONTOLOGY_SOURCE_FILE_NAME_INVALID":
    "이름이 300자 이내인 .xlsx 또는 .csv 파일을 업로드해 주세요.",
  "errors.code.ONTOLOGY_SOURCE_FILE_SIZE_INVALID":
    "소스 파일은 1바이트~10MiB여야 합니다.",
  "errors.code.ONTOLOGY_SOURCE_FILE_TYPE_MISMATCH":
    "파일 내용이 형식과 맞지 않습니다.",
  "errors.code.ONTOLOGY_SOURCE_KIND_NOT_CONNECTED":
    "{sourceKind} 소스는 아직 연결되지 않았습니다.",
  "errors.code.ONTOLOGY_SPEC_TOO_LONG": "운영 사양이 {max}자를 넘습니다.",
  "errors.code.ONTOLOGY_SYSTEM_SOURCE_UNAVAILABLE":
    "시스템 소스 '{source}'을(를) 사용할 수 없습니다.",
  "errors.code.ONTOLOGY_THREAD_TITLE_ONLY":
    "스레드의 제목만 변경할 수 있습니다.",
  "errors.code.ONTOLOGY_TOO_MANY_IMPORTS":
    "팩은 최대 {max}개의 팩을 가져올 수 있습니다.",
  "errors.code.ONTOLOGY_TTL_INVALID":
    "Turtle 파일을 읽을 수 없습니다: {detail}",
  "errors.code.ONTOLOGY_TTL_NAME_INVALID":
    "이름이 300자 이내인 Turtle 파일(.ttl)을 업로드해 주세요.",
  "errors.code.ONTOLOGY_TTL_NOT_UTF8": "파일이 UTF-8 텍스트가 아닙니다.",
  "errors.code.ONTOLOGY_TTL_SIZE_INVALID":
    "온톨로지 파일은 1바이트~2MiB여야 합니다.",
  "errors.code.ONTOLOGY_TYPE_NOT_BOUND":
    "'{objectType}'에는 데이터 소스가 없어 개체를 읽을 수 없습니다.",
  "errors.code.OUTBOUND_HOST_NOT_ALLOWED":
    "'{host}'은(는) 테넌트의 허용 호스트 목록에 없습니다.",
  "errors.code.OUTBOUND_URL_HAS_CREDENTIALS":
    "자격 증명은 URL이 아니라 커넥터의 자격 증명 참조에 넣어 주세요.",
  "errors.code.OUTBOUND_URL_NOT_ABSOLUTE": "절대 URL을 입력해 주세요.",
  "errors.code.OUTBOUND_URL_NOT_HTTPS":
    "HTTPS를 사용해 주세요(HTTP는 로컬 루프백 호스트에만 허용됩니다).",
  "errors.code.SESSION_INPUT_NOT_DATE":
    "{label}: 날짜(YYYY-MM-DD)를 입력해 주세요.",
  "errors.code.SESSION_INPUT_NOT_NUMBER": "{label}: 숫자를 입력해 주세요.",
  "errors.code.SESSION_INPUT_NOT_YES_NO":
    "{label}: 예 또는 아니요를 선택해 주세요.",
  "errors.code.SESSION_INPUT_REQUIRED": "{label}을(를) 입력해 주세요.",
  "errors.code.SESSION_INPUT_TEXT_INVALID":
    "{label}: 한 줄에 최대 {max}자까지 입력해 주세요.",
  "errors.code.SESSION_INPUT_UNKNOWN": "에이전트에 '{input}' 입력이 없습니다.",
  "errors.code.SKILL_GITHUB_ADDRESS_INVALID":
    "https://github.com/owner/repository/tree/main/skills/name 같은 GitHub 주소를 사용해 주세요.",
  "errors.code.SKILL_GITHUB_BAD_RESPONSE":
    "GitHub가 JSON이 아닌 응답을 보냈습니다.",
  "errors.code.SKILL_GITHUB_FILE_TOO_LARGE": "파일이 너무 큽니다.",
  "errors.code.SKILL_GITHUB_LIST_FAILED":
    "저장소의 파일 목록을 가져오지 못했습니다.",
  "errors.code.SKILL_GITHUB_NOTHING_FOUND":
    "SKILL.md가 있는 폴더를 찾지 못했습니다.",
  "errors.code.SKILL_GITHUB_NOT_FOUND":
    "해당 저장소, 브랜치 또는 폴더를 찾을 수 없습니다(비공개일 수 있습니다).",
  "errors.code.SKILL_GITHUB_RATE_LIMITED":
    "GitHub는 로그인하지 않은 읽기 횟수를 제한합니다. 1시간 후 다시 시도하거나 .zip을 업로드해 주세요.",
  "errors.code.SKILL_GITHUB_REFUSED": "GitHub가 요청을 거부했습니다({status}).",
  "errors.code.SKILL_GITHUB_TIMEOUT": "GitHub가 제때 응답하지 않았습니다.",
  "errors.code.SKILL_GITHUB_TOO_MANY_FILES":
    "폴더에 파일이 너무 많습니다. 스킬 하나의 폴더를 선택해 주세요.",
  "errors.code.SKILL_GITHUB_UNREACHABLE": "GitHub에 연결할 수 없습니다.",
  "errors.code.SKILL_PACKAGE_DAMAGED":
    "압축 파일이 손상되었습니다. 표시된 크기보다 크게 풀리는 파일이 있습니다.",
  "errors.code.SKILL_PACKAGE_NOT_ZIP": "파일이 zip 압축 파일이 아닙니다.",
  "errors.code.SKILL_PACKAGE_TOO_LARGE": "압축 파일을 풀면 40MB를 넘습니다.",
  "errors.code.SKILL_PACKAGE_TOO_MANY_FILES":
    "압축 파일에 파일이 너무 많습니다.",
  "errors.code.SUPPORT_ASSIGNEE_NOT_HANDLER":
    "이 사람은 이 워크스페이스의 지원 담당자가 아닙니다.",
  "errors.code.SUPPORT_ASSIGN_ONE_HANDLER":
    "사람 또는 부서 중 하나만 선택해 주세요.",
  "errors.code.SUPPORT_BODY_REQUIRED": "도움이 필요한 내용을 적어 주세요.",
  "errors.code.SUPPORT_DEPARTMENT_NOT_FOUND":
    "이 부서는 이 워크스페이스에 없습니다.",
  "errors.code.SUPPORT_MESSAGE_REQUIRED": "메시지를 입력해 주세요.",
  "errors.code.SUPPORT_ROUTING_DUPLICATE_TOPIC":
    "각 주제에는 규칙을 하나만 둘 수 있습니다.",
  "errors.code.SUPPORT_ROUTING_HANDLER_REQUIRED":
    "규칙에는 사람 또는 부서가 필요합니다.",
  "errors.code.SUPPORT_ROUTING_UNKNOWN_TOPIC": "알 수 없는 주제입니다.",
  "errors.code.SUPPORT_SUBJECT_REQUIRED": "제목을 입력해 주세요.",
  "errors.code.TENANT_COLOR_INVALID":
    "색상은 #35695F처럼 16진수 6자리로 입력해 주세요.",
  "errors.code.TENANT_DOMAIN_HOST_INVALID":
    "유효한 도메인 또는 호스트 이름을 입력해 주세요.",
  "errors.code.TENANT_DOMAIN_PRIMARY_INACTIVE":
    "비활성 호스트는 기본 도메인이 될 수 없습니다.",
  "errors.code.TENANT_HOST_DUPLICATE":
    "각 호스트 이름은 한 번만 넣을 수 있습니다.",
  "errors.code.TENANT_HOST_INVALID":
    "각 호스트 이름은 유효한 도메인 또는 호스트여야 합니다.",
  "errors.code.TENANT_LANGUAGE_INVALID":
    "지원되는 언어 중 하나를 선택해 주세요.",
  "errors.code.TENANT_MEMBER_DEFAULT_INACTIVE":
    "활성 멤버십만 기본 테넌트가 될 수 있습니다.",
  "errors.code.TENANT_MEMBER_STATUS_INVALID":
    "멤버십 상태는 초대됨, 활성, 정지 중 하나여야 합니다.",
  "errors.code.TENANT_SLUG_INVALID":
    "식별자에는 영문자, 숫자, 단일 하이픈을 쓸 수 있습니다.",
  "errors.code.TENANT_TOO_MANY_HOSTS":
    "테넌트는 최대 {max}개의 호스트 이름으로 시작할 수 있습니다.",
  "errors.code.AI_TRANSLATION_FAILED":
    "번역을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",
  "errors.code.AI_TRANSLATOR_NOT_ASSIGNED":
    '아직 콘텐츠를 번역하는 에이전트가 없습니다. 설정 › 에이전트에서 "콘텐츠 번역"에 지정해 주세요.',
  "errors.code.BILLING_CARD_DISABLED":
    "이 워크스페이스에서는 카드 결제가 꺼져 있습니다. 다른 결제 방법을 선택해 주세요.",
  "errors.code.BILLING_CHANGE_NEEDS_TRANSFER":
    "이 요금제는 계좌이체로 결제되었습니다. 업그레이드도 계좌이체로 결제해 주세요.",
  "errors.code.BILLING_CHANGE_PAYMENT_FAILED":
    "카드 결제가 되지 않아 요금제가 변경되지 않았습니다. 카드를 업데이트하고 다시 시도해 주세요.",
  "errors.code.BILLING_CHECKOUT_EXPIRED":
    "이 결제 세션이 만료되었습니다. 새로 시작해 주세요.",
  "errors.code.BILLING_COUPON_CODE_TAKEN":
    "이 코드는 이미 다른 프로모션에서 사용 중입니다.",
  "errors.code.BILLING_COUPON_REJECTED":
    "이 쿠폰은 이 요금제에 사용할 수 없습니다. 확인하거나 제거해 주세요.",
  "errors.code.BILLING_GRANT_NOT_MEMBER":
    "이 계정은 현재 테넌트의 구성원이 아니므로 여기에는 요금제가 없습니다.",
  "errors.code.BILLING_GRANT_STRIPE_ACTIVE":
    "이 계정은 활성 Stripe 구독으로 결제 중입니다. 직접 요금제를 지정하기 전에 Stripe에서 해지해 주세요.",
  "errors.code.BILLING_NOT_CONFIGURED":
    "이 서버에는 아직 카드 결제가 설정되지 않았습니다. 관리자에게 문의해 주세요.",
  "errors.code.BILLING_NO_ACTIVE_PLAN":
    "변경할 유료 요금제가 없습니다. 요금제를 선택해 주세요.",
  "errors.code.BILLING_PERIOD_CHANGE_UNSUPPORTED":
    "하위 요금제도 결제 주기는 그대로입니다. 더 짧은 주기로 결제하려면 이번 주기가 끝난 뒤 해지하고 다시 구독해 주세요.",
  "errors.code.BILLING_PLAN_UNAVAILABLE": "이 요금제는 현재 제공되지 않습니다.",
  "errors.code.BILLING_PLAN_UNCHANGED": "이미 사용 중인 요금제입니다.",
  "errors.code.BILLING_PROMOTION_IN_USE":
    "이 프로모션은 결제에 사용되었습니다. 삭제하지 말고 비활성화해 주세요.",
  "errors.code.BILLING_PROVIDER_UNAVAILABLE":
    "결제 서비스를 지금 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.",
  "errors.code.BILLING_SUBSCRIPTION_EXISTS":
    "다른 구독을 시작하기 전에 기존 구독을 관리해 주세요.",
  "errors.code.BILLING_TENANT_SETTINGS_MISSING":
    "이 테넌트는 플랫폼의 결제 설정을 사용합니다. 먼저 이 테넌트용으로 설정해 주세요.",
  "errors.code.BILLING_TRANSFER_CLOSED":
    "이 이체는 더 이상 대기 중이 아닙니다.",
  "errors.code.BILLING_TRANSFER_UNAVAILABLE":
    "지금은 계좌이체를 사용할 수 없습니다. 카드로 결제하거나 나중에 다시 시도해 주세요.",
  "errors.code.CHANNEL_ALREADY_CONNECTED":
    "이 봇 또는 페이지는 이미 에이전트에 연결되어 있습니다.",
  "errors.code.CHANNEL_DEPARTMENT_NOT_FOUND": "부서를 찾을 수 없습니다.",
  "errors.code.CHANNEL_EMPTY_TEXT": "메시지를 입력해 주세요.",
  "errors.code.CHANNEL_INVALID_KIND":
    "Telegram 또는 Messenger를 선택해 주세요.",
  "errors.code.CHANNEL_INVALID_QUERY": "필터가 올바르지 않습니다.",
  "errors.code.CHANNEL_NOT_CONFIGURED":
    "이 채널은 아직 서버에 설정되지 않았습니다. 관리자에게 문의해 주세요.",
  "errors.code.CHANNEL_PAGE_REQUIRED": "페이지 ID를 입력해 주세요.",
  "errors.code.CHANNEL_REPLY_WINDOW_CLOSED":
    "Messenger에서는 고객의 마지막 메시지 후 24시간 동안만 답장할 수 있습니다.",
  "errors.code.CHANNEL_SEND_FAILED":
    "메시지를 전송하지 못했습니다. 다시 시도해 주세요.",
  "errors.code.CHANNEL_TEXT_TOO_LONG": "메시지가 너무 깁니다.",
  "errors.code.CHANNEL_TOKEN_REJECTED":
    "앱이 이 토큰을 받아들이지 않았습니다. 확인 후 다시 시도해 주세요.",
  "errors.code.CHANNEL_TOKEN_REQUIRED": "토큰을 입력해 주세요.",
  "errors.code.CHANNEL_LINK_INVALID":
    "이 링크는 더 이상 유효하지 않습니다. 새 링크를 요청하세요.",
  "errors.code.CHANNEL_LINK_NOT_CONFIGURED":
    "Facebook 연결이 아직 설정되지 않았습니다.",
  "errors.code.CHANNEL_CONNECT_EXPIRED":
    "Facebook 로그인이 만료되었습니다. 처음부터 다시 하세요.",
  "errors.code.CHANNEL_FACEBOOK_FAILED":
    "Facebook이 예상대로 응답하지 않았습니다. 잠시 후 다시 시도하세요.",
  "errors.code.CHANNEL_NO_PAGES":
    "이 Facebook 계정에는 연결할 수 있는 페이지가 없습니다.",
  "errors.code.CHANNEL_PAGE_NOT_ALLOWED":
    "허용한 권한으로는 이 페이지를 연결할 수 없습니다.",
  "errors.code.CHANNEL_PAGE_MISMATCH":
    "이 링크는 다른 페이지를 다시 연결하기 위한 것입니다. 그 페이지를 고르세요.",
  "errors.code.CHANNEL_AGENT_HAS_PAGE":
    "이 에이전트에는 이미 Facebook 페이지가 있습니다. 먼저 제거하거나 재연결 링크를 보내세요.",
  "errors.code.CHANNEL_WEBHOOK_FAILED":
    "앱이 웹훅을 받아들이지 않았습니다. 잠시 후 다시 시도해 주세요.",
  "errors.code.DEPARTMENT_MEMBER_ELSEWHERE":
    "일부 사람은 이미 다른 부서에 속해 있습니다. 대신 이동시켜 주세요.",
  "errors.code.DEPARTMENT_SELF_JOIN":
    "다른 관리자에게 부서에 추가해 달라고 요청해 주세요.",
  "errors.code.EMAIL_ALREADY_SUPPRESSED": "이 주소는 이미 목록에 있습니다.",
  "errors.code.EMAIL_DELIVERY_NOT_CONFIGURED":
    "이 서버에는 이메일 발송이 설정되지 않아 테스트를 보낼 수 없습니다.",
  "errors.code.EMAIL_RATE_LIMITED":
    "이 워크스페이스는 분당 이메일 한도에 도달했습니다. 1분 후 다시 시도해 주세요.",
  "errors.code.HELP_ARTICLE_INCOMPLETE":
    "게시하기 전에 영어와 베트남어 제목, 요약, 본문을 입력해 주세요.",
  "errors.code.HELP_ARTICLE_SLUG_TAKEN":
    "이 주소는 이미 다른 글에서 사용 중입니다.",
  "errors.code.JOB_ALREADY_ASSIGNED": "이 작업은 이미 할당되어 있습니다.",
  "errors.code.JOB_ALREADY_RUNNING":
    "이 작업은 지금 실행 중입니다. 끝날 때까지 기다려 주세요.",
  "errors.code.JOB_RUN_NOW_PENDING": "이 작업이 곧 실행됩니다.",
  "errors.code.LEGAL_NO_DRAFT": "게시할 초안이 없습니다.",
  "errors.code.LEGAL_NO_TENANT": "자체 문서를 편집할 테넌트를 선택해 주세요.",
  "errors.code.ROLE_HIGHER_AUTHORITY":
    "본인에게 없는 권한을 가진 역할이나 사람은 변경할 수 없습니다.",
  "errors.code.SUPPORT_TICKET_CLOSED": "이 요청은 종료되었습니다.",
  "errors.code.SUPPORT_TOO_MANY_OPEN":
    "열린 요청이 많습니다. 해결된 요청을 닫은 후 새로 보내 주세요.",
}
export default ko
