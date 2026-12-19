import type { MessageKey } from "./en"

export const vi: Record<MessageKey, string> = {
  "nav.billingAdmin": "Giá & khuyến mãi",
  "nav.help": "Trung tâm trợ giúp",
  "nav.helpAdmin": "Quản lý trợ giúp",
  "notifications.supportTitle": "Đội hỗ trợ đã trả lời yêu cầu của bạn",
  "billing.couponLabel": "Mã giảm giá",
  "billing.couponPlaceholder": "Nhập mã",
  "billing.couponApply": "Áp dụng",
  "billing.transfer.methodLabel": "Phương thức thanh toán",
  "billing.transfer.methodCard": "Thẻ quốc tế",
  "billing.transfer.methodCardHint": "Tự động gia hạn mỗi kỳ",
  "billing.transfer.methodTransfer": "Chuyển khoản ngân hàng",
  "billing.transfer.methodTransferHint": "Quét mã VietQR, thanh toán một lần",
  "billing.transfer.createQr": "Tạo mã QR chuyển khoản",
  "billing.transfer.creating": "Đang tạo…",
  "billing.transfer.oneTimeNotice":
    "Chuyển khoản thanh toán một kỳ gói {plan} và không tự gia hạn. Thời gian còn lại của bạn được giữ và cộng thêm.",
  "billing.transfer.banksNotice":
    "Dùng được với mọi ứng dụng ngân hàng Việt Nam hỗ trợ VietQR. Gói được kích hoạt vài giây sau khi tiền về.",
  "billing.transfer.dialogTitle": "Chuyển khoản để kích hoạt gói",
  "billing.transfer.dialogDescription":
    "Quét mã bằng ứng dụng ngân hàng, hoặc nhập thông tin bên dưới. Giữ nguyên nội dung chuyển khoản.",
  "billing.transfer.bank": "Ngân hàng",
  "billing.transfer.account": "Số tài khoản",
  "billing.transfer.holder": "Chủ tài khoản",
  "billing.transfer.amount": "Số tiền",
  "billing.transfer.memo": "Nội dung chuyển khoản",
  "billing.transfer.memoHint":
    "Mã này giúp hệ thống nhận ra giao dịch của bạn; thiếu mã, gói không thể kích hoạt tự động.",
  "billing.transfer.copy": "Sao chép",
  "billing.transfer.copied": "Đã sao chép",
  "billing.transfer.waiting": "Đang chờ chuyển khoản · hết hạn sau",
  "billing.transfer.expired":
    "Mã đã hết hạn. Nếu bạn đã chuyển khoản, gói vẫn được kích hoạt khi tiền về.",
  "billing.transfer.newQr": "Tạo mã mới",
  "billing.transfer.cancel": "Hủy giao dịch",
  "billing.transfer.cancelled": "Giao dịch đã được hủy.",
  "billing.transfer.paid": "Đã nhận thanh toán",
  "billing.transfer.paidDescription":
    "Gói {plan} của bạn đã được kích hoạt. Cảm ơn bạn!",
  "billing.transfer.done": "Xong",
  "billing.transfer.failed":
    "Không thể tạo giao dịch chuyển khoản. Vui lòng thử lại.",
  "billing.transfer.qrAlt": "Mã VietQR thanh toán {amount}",
  "billingAdmin.transferTitle": "Chuyển khoản ngân hàng (VietQR)",
  "billingAdmin.transferHint":
    "Người học quét mã VietQR để thanh toán một kỳ; gói được kích hoạt khi SePay báo tiền về.",
  "billingAdmin.transferEnabled": "Cho phép chuyển khoản",
  "billingAdmin.vndRate": "Tỷ giá (VND cho 1 USD)",
  "billingAdmin.vndRateHint":
    "Giá chuyển khoản = giá USD × tỷ giá, làm tròn lên 1.000 ₫. Chiến dịch và mã giảm giá được áp dụng trước.",
  "billingAdmin.transferNotConfigured":
    "Máy chủ chưa được cấu hình tài khoản nhận tiền và khóa webhook, nên người học chưa thấy phương thức này.",
  "billing.couponRemove": "Bỏ mã giảm giá",
  "billing.couponApplied": "Đã áp dụng mã cho kỳ thanh toán đầu tiên.",
  "billing.couponCampaignBetter":
    "Mã hợp lệ, nhưng chương trình khuyến mãi hiện tại đang giảm nhiều hơn.",
  "billing.couponNotFound": "Mã này không tồn tại.",
  "billing.couponNotActive": "Mã này hiện không còn hiệu lực.",
  "billing.couponNotApplicable": "Mã này không áp dụng cho gói đã chọn.",
  "billing.couponLimitReached": "Mã này đã hết lượt sử dụng.",
  "billing.couponAlreadyUsed": "Bạn đã dùng mã này rồi.",
  "billing.couponFailed": "Không kiểm tra được mã. Vui lòng thử lại.",
  "billing.regularPrice": "Giá gốc",
  "billing.firstPeriodNotice":
    "Giảm giá áp dụng cho kỳ đầu tiên. Các kỳ gia hạn sau tính {amount} cho đến khi bạn hủy.",
  "billing.trialNotice":
    "Dùng thử miễn phí {days} ngày. Hết thời gian dùng thử, thẻ của bạn sẽ bị trừ {amount} nếu bạn không hủy trước đó.",
  "billing.startTrial": "Bắt đầu dùng thử miễn phí",
  "billing.statusTrialing": "Đang dùng thử",
  "billingAdmin.tabPlans": "Gói & dùng thử",
  "billingAdmin.tabCampaigns": "Chiến dịch",
  "billingAdmin.tabCoupons": "Mã giảm giá",
  "billingAdmin.tabTransfers": "Chuyển khoản",
  "billingAdmin.receiptsTitle": "Giao dịch chuyển khoản",
  "billingAdmin.receiptsHint":
    "Mọi giao dịch tài khoản ngân hàng báo về. Kiểm tra các giao dịch không kích hoạt gói nào và liên hệ người chuyển để hoàn tiền hoặc xử lý.",
  "billingAdmin.receiptsFilter": "Lọc giao dịch",
  "billingAdmin.receiptsViewAll": "Tất cả",
  "billingAdmin.receiptsViewNeedsReview": "Cần xử lý",
  "billingAdmin.receiptsViewMatched": "Đã kích hoạt",
  "billingAdmin.receiptsViewIgnored": "Bỏ qua",
  "billingAdmin.receiptsSearch": "Tìm mã, nội dung, tham chiếu hoặc email",
  "billingAdmin.receiptsReceived": "Thời gian",
  "billingAdmin.receiptsPayer": "Người thanh toán",
  "billingAdmin.receiptsCode": "Mã thanh toán",
  "billingAdmin.receiptsAmount": "Số tiền",
  "billingAdmin.receiptsResult": "Kết quả",
  "billingAdmin.receiptsNoCode": "Không có mã",
  "billingAdmin.receiptsUnknownPayer": "Chưa rõ người chuyển",
  "billingAdmin.receiptsEmpty": "Chưa có giao dịch nào.",
  "billingAdmin.receiptsEmptyView": "Không có giao dịch nào ở mục này.",
  "billingAdmin.receiptsNoMatches": "Không có giao dịch nào khớp với tìm kiếm.",
  "billingAdmin.receiptsLoadFailed": "Không tải được giao dịch.",
  "billingAdmin.receiptsDetails": "Xem chi tiết",
  "billingAdmin.receiptsDetailTitle": "Chi tiết giao dịch",
  "billingAdmin.receiptsDue": "Số tiền cần trả",
  "billingAdmin.receiptsShortBy": "Thiếu {amount}",
  "billingAdmin.receiptsMemo": "Nội dung chuyển khoản",
  "billingAdmin.receiptsBank": "Ngân hàng",
  "billingAdmin.receiptsAccount": "Tài khoản nhận",
  "billingAdmin.receiptsReference": "Mã tham chiếu",
  "billingAdmin.receiptsTransactionId": "Mã giao dịch",
  "billingAdmin.receiptsBankTime": "Thời gian ngân hàng",
  "billingAdmin.receiptsPayment": "Đơn thanh toán",
  "billingAdmin.receiptsPlan": "Gói",
  "billingAdmin.receiptsNextStep": "Cần làm gì",
  "billingAdmin.receiptsCopyEmail": "Sao chép email",
  "billingAdmin.receiptsCopied": "Đã sao chép",
  "billingAdmin.receiptOutcome.Matched": "Đã kích hoạt",
  "billingAdmin.receiptOutcome.AlreadyPaid": "Trả hai lần",
  "billingAdmin.receiptOutcome.Underpaid": "Chuyển thiếu",
  "billingAdmin.receiptOutcome.Unmatched": "Không khớp mã",
  "billingAdmin.receiptOutcome.PaymentClosed": "Đơn đã đóng",
  "billingAdmin.receiptOutcome.Ignored": "Bỏ qua",
  "billingAdmin.receiptGuide.Matched":
    "Số tiền đủ và gói đã được kích hoạt. Không cần làm gì.",
  "billingAdmin.receiptGuide.AlreadyPaid":
    "Mã này đã được thanh toán trước đó, người dùng đã chuyển hai lần. Hãy hoàn lại giao dịch này.",
  "billingAdmin.receiptGuide.Underpaid":
    "Số tiền ít hơn số cần trả nên gói chưa được kích hoạt. Hãy hoàn lại giao dịch này; người dùng có thể thanh toán lại bằng mã mới.",
  "billingAdmin.receiptGuide.Unmatched":
    "Nội dung chuyển khoản không có mã thanh toán hợp lệ. Tìm người chuyển qua nội dung hoặc mã tham chiếu, rồi hoàn tiền hoặc xử lý.",
  "billingAdmin.receiptGuide.PaymentClosed":
    "Đơn thanh toán đã bị huỷ hoặc được thay bằng đơn mới trước khi tiền về. Hãy hoàn lại giao dịch này.",
  "billingAdmin.receiptGuide.Ignored":
    "Tiền ra, hoặc vào tài khoản khác. Chỉ lưu để đối chiếu.",
  "billingAdmin.plansTitle": "Giá các gói",
  "billingAdmin.plansHint":
    "Giá tính bằng USD, áp dụng cho đăng ký mới. Người đang đăng ký giữ nguyên giá lúc mua.",
  "billingAdmin.priceLabel": "Giá (USD)",
  "billingAdmin.planOffered": "Đang bán",
  "billingAdmin.savingVsMonthly": "rẻ hơn {percent}% so với gói tháng",
  "billingAdmin.trialTitle": "Dùng thử miễn phí",
  "billingAdmin.trialHint":
    "Tài khoản mới nhập thẻ và được dùng miễn phí vài ngày trước lần thanh toán đầu tiên. Mỗi tài khoản chỉ được dùng thử một lần.",
  "billingAdmin.trialEnabled": "Bật dùng thử",
  "billingAdmin.trialDays": "Số ngày dùng thử",
  "billingAdmin.invalidPlans":
    "Giá phải từ 5 đến 10.000 USD, ít nhất một gói đang bán và số ngày dùng thử từ 1 đến 90.",
  "billingAdmin.saved": "Đã lưu. Các lần thanh toán mới sẽ dùng cấu hình này.",
  "billingAdmin.saveFailed": "Không lưu được. Hãy tải lại và thử lại.",
  "billingAdmin.loadFailed": "Không tải được dữ liệu giá.",
  "billingAdmin.retry": "Thử lại",
  "billingAdmin.campaignHint":
    "Chiến dịch tự áp dụng cho các gói đã chọn trong khoảng thời gian chạy. Chỉ giảm giá kỳ thanh toán đầu tiên.",
  "billingAdmin.couponHint":
    "Người học nhập mã khi thanh toán. Mã không cộng dồn với chiến dịch: mức giảm lớn hơn sẽ được áp dụng.",
  "billingAdmin.newCampaign": "Tạo chiến dịch",
  "billingAdmin.newCoupon": "Tạo mã giảm giá",
  "billingAdmin.editCampaign": "Sửa chiến dịch",
  "billingAdmin.editCoupon": "Sửa mã giảm giá",
  "billingAdmin.noCampaigns": "Chưa có chiến dịch nào.",
  "billingAdmin.noCoupons": "Chưa có mã giảm giá nào.",
  "billingAdmin.name": "Tên",
  "billingAdmin.code": "Mã",
  "billingAdmin.percent": "Giảm (%)",
  "billingAdmin.plans": "Gói áp dụng",
  "billingAdmin.window": "Thời gian",
  "billingAdmin.uses": "Lượt dùng",
  "billingAdmin.startsAt": "Bắt đầu",
  "billingAdmin.endsAt": "Kết thúc",
  "billingAdmin.endsAtOptional": "Kết thúc (không bắt buộc)",
  "billingAdmin.noEnd": "không giới hạn",
  "billingAdmin.maxRedemptions": "Giới hạn lượt dùng",
  "billingAdmin.unlimited": "Không giới hạn",
  "billingAdmin.active": "Đang bật",
  "billingAdmin.immutableHint":
    "Không thể đổi mã và mức giảm sau khi tạo để giá đã bán luôn đối chiếu được. Hãy tắt và tạo cái mới.",
  "billingAdmin.firstPeriodOnly":
    "Áp dụng cho kỳ thanh toán đầu tiên của đăng ký mới. Mỗi tài khoản dùng một khuyến mãi một lần.",
  "billingAdmin.errorName": "Hãy nhập tên.",
  "billingAdmin.errorCode":
    "Mã gồm 3–32 ký tự chữ, số, '-' hoặc '_' và bắt đầu bằng chữ hoặc số.",
  "billingAdmin.errorPercent": "Mức giảm phải là số nguyên từ 1 đến 90.",
  "billingAdmin.errorPlans": "Chọn ít nhất một gói.",
  "billingAdmin.errorStart": "Chọn ngày bắt đầu.",
  "billingAdmin.errorEndRequired": "Chiến dịch cần có ngày kết thúc.",
  "billingAdmin.errorWindow": "Thời điểm kết thúc phải sau thời điểm bắt đầu.",
  "billingAdmin.errorMax": "Giới hạn lượt dùng phải từ 1 đến 1.000.000.",
  "billingAdmin.stateLive": "Đang chạy",
  "billingAdmin.stateScheduled": "Sắp diễn ra",
  "billingAdmin.stateEnded": "Đã kết thúc",
  "billingAdmin.stateInactive": "Đã tắt",
  "billingAdmin.stateLimitReached": "Hết lượt",
  "billingAdmin.planShort1": "1 tháng",
  "billingAdmin.planShort6": "6 tháng",
  "billingAdmin.planShort12": "12 tháng",
  "billingAdmin.deleteHint":
    "Xóa vĩnh viễn khuyến mãi này? Chỉ xóa được khuyến mãi chưa từng được dùng khi thanh toán.",
  "billingAdmin.deleteUsedHint":
    "Đã được dùng khi thanh toán; hãy tắt thay vì xóa.",
  "billingAdmin.deleteFailed": "Không xóa được khuyến mãi.",
  "help.heroTitle": "Chúng tôi có thể giúp gì cho bạn?",
  "help.heroSubtitle":
    "Tìm trong các bài hướng dẫn, hoặc gửi yêu cầu và đội ngũ sẽ trả lời ngay tại đây.",
  "help.searchLabel": "Tìm bài hướng dẫn",
  "help.searchPlaceholder": "Tìm kiếm, ví dụ: thanh toán, lên cấp, luyện nói",
  "help.tabArticles": "Hướng dẫn",
  "help.tabRequests": "Yêu cầu của tôi",
  "help.newRequest": "Gửi yêu cầu",
  "help.newRequestHint":
    "Hãy mô tả vấn đề của bạn. Chúng tôi sẽ trả lời trong ứng dụng và gửi thông báo cho bạn.",
  "help.category": "Chủ đề",
  "help.categoryGettingStarted": "Bắt đầu",
  "help.categoryLearning": "Học tập",
  "help.categoryAiTutors": "Gia sư AI",
  "help.categoryBilling": "Thanh toán",
  "help.categoryAccount": "Tài khoản",
  "help.categorySchools": "Trường & trung tâm",
  "help.subject": "Tiêu đề",
  "help.message": "Nội dung",
  "help.privacyHint": "Không ghi mật khẩu hay số thẻ.",
  "help.send": "Gửi",
  "help.sendFailed": "Không gửi được. Vui lòng thử lại.",
  "help.loadFailed": "Không tải được trung tâm trợ giúp.",
  "help.retry": "Thử lại",
  "help.noArticles":
    "Chưa có bài hướng dẫn. Hãy gửi yêu cầu, chúng tôi sẽ hỗ trợ.",
  "help.noResults": "Không có bài hướng dẫn phù hợp.",
  "help.askSupport": "Hỏi đội hỗ trợ",
  "help.noRequests": "Bạn chưa gửi yêu cầu nào.",
  "help.backToHelp": "Trung tâm trợ giúp",
  "help.backToRequests": "Yêu cầu của tôi",
  "help.articleMissing": "Bài hướng dẫn này không còn.",
  "help.requestMissing": "Không tìm thấy yêu cầu này.",
  "help.shownInEnglish": "Hiển thị bằng ngôn ngữ khác",
  "help.related": "Bài liên quan",
  "help.stillNeedHelp": "Vẫn cần hỗ trợ?",
  "help.statusOpen": "Chờ hỗ trợ",
  "help.statusAnswered": "Đã trả lời",
  "help.statusClosed": "Đã đóng",
  "help.createdOn": "gửi lúc",
  "help.supportTeam": "Đội hỗ trợ",
  "help.you": "Bạn",
  "help.replyLabel": "Trả lời",
  "help.reopenLabel": "Trả lời để mở lại yêu cầu",
  "help.markSolved": "Đánh dấu đã giải quyết",
  "help.closeRequest": "Đóng yêu cầu",
  "help.closedNotice": "Yêu cầu đã đóng. Người học có thể trả lời để mở lại.",
  "helpAdmin.tabRequests": "Yêu cầu",
  "helpAdmin.tabArticles": "Bài hướng dẫn",
  "helpAdmin.queueEmpty": "Không có yêu cầu nào.",
  "helpAdmin.backToQueue": "Danh sách yêu cầu",
  "helpAdmin.newArticle": "Viết bài mới",
  "helpAdmin.editArticle": "Sửa bài hướng dẫn",
  "helpAdmin.editorHint":
    "Viết bằng Markdown. Cần tiếng Anh và tiếng Việt để xuất bản; ngôn ngữ khác sẽ hiển thị tiếng Anh nếu thiếu.",
  "helpAdmin.slug": "Đường dẫn",
  "helpAdmin.slugHint": "Dùng chữ thường, số và dấu gạch ngang đơn.",
  "helpAdmin.order": "Thứ tự",
  "helpAdmin.title": "Tiêu đề",
  "helpAdmin.summary": "Tóm tắt",
  "helpAdmin.body": "Nội dung",
  "helpAdmin.preview": "Xem trước",
  "helpAdmin.edit": "Chỉnh sửa",
  "helpAdmin.markdownHint":
    "Hỗ trợ tiêu đề, danh sách, liên kết, bảng và code.",
  "helpAdmin.published": "Đã xuất bản",
  "helpAdmin.draft": "Bản nháp",
  "helpAdmin.publishNeeds": "Cần đủ tiếng Anh và tiếng Việt để xuất bản",
  "helpAdmin.baseNeeded":
    "Hãy viết ít nhất tiêu đề và nội dung tiếng Anh hoặc tiếng Việt.",
  "helpAdmin.missing": "Còn thiếu",
  "helpAdmin.missingList": "Còn thiếu: {locales}",
  "helpAdmin.allTranslated": "Đủ ngôn ngữ",
  "helpAdmin.translations": "Bản dịch",
  "helpAdmin.noArticles": "Chưa có bài hướng dẫn nào.",
  "helpAdmin.saveFailed": "Không lưu được bài hướng dẫn.",
  "helpAdmin.deleteHint": "Xóa vĩnh viễn bài hướng dẫn này?",
  "devices.title": "Thiết bị và phiên tin cậy",
  "devices.description":
    "Trình duyệt tin cậy duy trì đăng nhập kể cả khi bật 2FA. Quyền tin cậy hết hạn sau {days} ngày không sử dụng. Xóa cookie hoặc đổi trình duyệt sẽ cần đăng nhập lại.",
  "devices.confirmTitle": "Tin cậy thiết bị này?",
  "devices.confirmDescription":
    "Duy trì đăng nhập trên trình duyệt này mà không cần nhập lại mật khẩu hoặc mã 2FA. Mỗi lần gia hạn phiên sẽ kéo dài quyền tin cậy thêm {days} ngày.",
  "devices.sharedWarning":
    "Chỉ xác nhận trên thiết bị cá nhân. Không tin cậy máy công cộng hoặc dùng chung. Đăng xuất hoặc thu hồi thiết bị sẽ kết thúc quyền tin cậy.",
  "devices.trust": "Tin cậy thiết bị này",
  "devices.notNow": "Không trên thiết bị này",
  "devices.current": "Thiết bị hiện tại",
  "devices.trusted": "Đã tin cậy",
  "devices.sessionOnly": "Chỉ phiên trình duyệt",
  "devices.lastSeen": "Hoạt động phiên gần nhất",
  "devices.expires": "Hết hạn",
  "devices.revoke": "Đăng xuất thiết bị",
  "devices.revokeAll": "Đăng xuất tất cả thiết bị",
  "devices.revokeDescription":
    "Các phiên đã chọn sẽ kết thúc ngay và bị thu hồi quyền tin cậy. Đăng nhập lại cần mật khẩu và mã 2FA nếu đã bật.",
  "devices.confirmRevoke": "Xác nhận đăng xuất",
  "devices.loadFailed": "Không thể tải danh sách thiết bị.",
  "devices.actionFailed": "Không thể cập nhật quyền tin cậy. Vui lòng thử lại.",
  "devices.empty": "Không có phiên thiết bị đang hoạt động.",
  "devices.reauthRequired":
    "Để tin cậy thiết bị này, hãy xác nhận danh tính bằng cách đăng nhập lại.",
  "devices.signInAgain": "Đăng nhập lại",
  "devices.retry": "Thử lại",
  "invitation.invite": "Mời người dùng",
  "invitation.description":
    "Mời email vào không gian làm việc hiện tại với quyền Thành viên. Link có hạn 48 giờ. Bạn có thể gửi lại hoặc thu hồi lời mời trong tab Lời mời.",
  "invitation.queued":
    "Đã xếp hàng gửi email mời. Email được gửi ở nền; người nhận có thể chấp nhận khi email đến.",
  "invitation.saving": "Đang lưu...",
  "invitation.failed": "Không thể hoàn tất yêu cầu lời mời. Vui lòng thử lại.",
  "invitation.title": "Tham gia không gian làm việc",
  "invitation.invalid":
    "Lời mời không hợp lệ, đã hết hạn hoặc đã được chấp nhận. Hãy nhờ quản trị viên gửi lời mời mới.",
  "invitation.existing":
    "Đăng nhập đúng tài khoản được mời, xác thực hai bước nếu có, rồi chấp nhận. Mật khẩu hiện tại không thay đổi.",
  "invitation.newAccount": "Nhập tên và đặt mật khẩu mới để chấp nhận lời mời.",
  "invitation.accept": "Chấp nhận lời mời",
  "invitation.accepted": "Đã chấp nhận lời mời",
  "invitation.acceptedDescription":
    "Bạn đã có quyền tham gia không gian làm việc. Đăng nhập để vào ứng dụng.",
  "invitation.enter": "Vào không gian làm việc",
  "invitation.wrongAccount":
    "Bạn đang đăng nhập tài khoản khác. Hãy đăng xuất trước khi chấp nhận lời mời này.",
  "invitation.switchAccount": "Đăng xuất để dùng tài khoản được mời",
  "invitations.tab": "Lời mời",
  "invitations.count": "lời mời",
  "invitations.statusFilter": "Lọc theo trạng thái",
  "invitations.status.all": "Tất cả trạng thái",
  "invitations.status.pending": "Đang chờ",
  "invitations.status.accepted": "Đã vào qua lời mời",
  "invitations.status.expired": "Hết hạn",
  "invitations.invitedAt": "Ngày mời",
  "invitations.acceptedOn": "Vào workspace qua link mời lúc",
  "invitations.expiredOn": "Hết hạn lúc",
  "invitations.expiresOn": "Link còn hạn đến",
  "invitations.sending": "Đang gửi email…",
  "invitations.resend": "Gửi lại lời mời",
  "invitations.resent": "Đã gửi lời mời mới tới {email}.",
  "invitations.revoke": "Thu hồi lời mời",
  "invitations.revoked": "Đã thu hồi lời mời gửi {email}.",
  "invitations.revokeHelp":
    "Link mời sẽ không dùng được nữa và lời mời bị xóa khỏi danh sách này. Bạn có thể mời lại email này sau.",
  "invitations.actionFailed": "Không thể cập nhật lời mời.",
  "invitations.loadFailed": "Không tải được danh sách lời mời.",
  "invitations.empty":
    "Chưa có lời mời nào. Mời ai đó vào không gian làm việc để thấy họ ở đây.",
  "invitations.noMatch":
    "Không có lời mời nào khớp với tìm kiếm hoặc trạng thái này.",
  "invitations.status.joined": "Đã là thành viên",
  "invitations.joinedOn": "Là thành viên từ",
  "invitations.joinedWithoutLink": "Đã là thành viên của workspace",
  "invitations.column.email": "Email được mời",
  "invitations.column.status": "Trạng thái lời mời",
  "invitations.remove": "Xóa khỏi danh sách",
  "invitations.removed": "Đã xóa lời mời gửi {email} khỏi danh sách.",
  "invitations.removeHelp":
    "Người này đã là thành viên của workspace nên lời mời không còn cần nữa. Xóa lời mời không ảnh hưởng tới tài khoản hay quyền thành viên của họ.",
  "settings.agentMapping.title": "Gán agent cho chức năng",
  "settings.agentMapping.scope":
    "Chọn agent phụ trách từng chức năng. Chức năng chưa được gán agent sẽ bị ẩn với học viên.",
  "settings.agentMapping.loadFailed": "Không tải được cấu hình gán agent.",
  "settings.agentMapping.saveFailed": "Không lưu được cấu hình gán agent.",
  "settings.agentMapping.saved": "Đã lưu cấu hình gán agent.",
  "settings.agentMapping.conflict":
    "Người khác vừa thay đổi cấu hình này. Hãy tải lại rồi thử lại.",
  "settings.agentMapping.reload": "Tải lại",
  "settings.agentMapping.empty":
    "Chưa gán agent cho chức năng nào. Bấm Gán agent để bật một chức năng.",
  "settings.agentMapping.noAgents":
    "Chưa có agent nào. Hãy tạo và xuất bản agent trước.",
  "settings.agentMapping.agent": "Agent",
  "settings.agentMapping.model": "Model",
  "settings.agentMapping.defaultModel": "Model mặc định của agent",
  "settings.agentMapping.modelInUse": "Đang dùng {model}",
  "settings.agentMapping.none": "Chưa gán",
  "settings.agentMapping.confirmRemove":
    "Xóa mapping này? Chức năng sẽ bị ẩn với học viên.",
  "settings.agentMapping.remove": "Bỏ gán",
  "settings.agentMapping.allMapped": "Tất cả chức năng đều đã có agent.",
  "settings.agentMapping.chooseAgent": "Chọn agent",
  "settings.agentMapping.chooseKey": "Chọn chức năng",
  "settings.agentMapping.key": "Chức năng",
  "settings.agentMapping.addConfirm": "Lưu",
  "settings.agentMapping.addTitle": "Gán agent cho chức năng",
  "settings.agentMapping.add": "Gán agent",
  "settings.agentMapping.notReady": "chưa sẵn sàng",
  "settings.agentMapping.status.active": "Đang hoạt động",
  "settings.agentMapping.status.unusable": "Agent không dùng được",
  "settings.agentMapping.status.unassigned": "Chưa gán",
  "settings.agentMapping.unusableHint":
    "Agent đã gán chưa sẵn sàng hoặc không còn dùng đúng chế độ, nên chức năng đang bị ẩn.",
  "settings.agentMapping.unassignedHint.generic":
    "Chức năng này bị ẩn cho đến khi gán agent.",
  "lifecycle.restore": "Khôi phục",
  "lifecycle.agentRestoreHelp":
    "Khôi phục về Ready, chưa publish. Giữ nguyên lịch sử; không tạo lại tài nguyên provider.",
  "lifecycle.builtInRole": "Không thể xóa vai trò hệ thống.",
  "lifecycle.roleStatusHelp":
    "Giữ nguyên người dùng và bộ quyền đã gán. Vai trò bị khóa không cấp quyền, kể cả với phiên hiện có. Thao tác làm mất quản trị viên cuối cùng có quyền khôi phục sẽ bị chặn.",
  "lifecycle.activate": "Kích hoạt",
  "lifecycle.deactivate": "Vô hiệu hóa",
  "lifecycle.status": "Trạng thái",
  "lifecycle.unverified": "Chờ xác minh",
  "lifecycle.failed": "Không thể hoàn tất thao tác.",
  "lifecycle.selfBlocked": "Bạn không thể vô hiệu hóa, gỡ hay xóa chính mình.",
  "lifecycle.deactivateFirst": "Vô hiệu hóa trước khi xóa.",
  "lifecycle.userDeleteHelp":
    "Chỉ xóa tài khoản không hoạt động, không còn membership hoặc dữ liệu cần lưu giữ. Không tự động xóa lịch sử.",
  "lifecycle.userStatusHelp":
    "Chỉ thay đổi quyền truy cập vào workspace này. Tài khoản và các workspace khác của họ giữ nguyên; lịch sử được giữ lại.",
  "lifecycle.modelDeleteHelp":
    "Chỉ xóa đăng ký model đã tắt. Model đang gán cho agent hoặc có lịch sử không thể xóa. Không xóa tài nguyên provider.",
  "lifecycle.disableFirst": "Tắt model trước khi xóa.",
  "lifecycle.tenantStatusHelp":
    "Đổi trạng thái truy cập workspace, giữ nguyên domain, thành viên và lịch sử.",
  "lifecycle.saved": "Đã cập nhật trạng thái.",
  "lifecycle.removeFromTenantHelp":
    "Họ mất quyền truy cập workspace này và các vai trò ở đây. Tài khoản, các workspace khác và lịch sử của họ vẫn giữ nguyên. Có thể mời lại sau.",
  "lifecycle.removeFromTenant": "Gỡ khỏi workspace",
  "lifecycle.deleteAccount": "Xóa tài khoản",
  "lifecycle.suspended": "Đã vô hiệu hóa ở đây",
  "lifecycle.invited": "Đã mời",
  "agents.modelPermissionRequired":
    "Cần quyền CAN_VIEW_AI_MODEL để tải danh sách, chọn và lưu model trong biểu mẫu này.",
  "dashboard.loadFailed": "Không thể tải dữ liệu không gian làm việc.",
  "dashboard.noDataAccess":
    "Vai trò của bạn chưa có quyền xem dữ liệu tổng hợp. Hãy dùng các lối tắt được cấp quyền.",
  "brand.name": "Lumora",
  "auth.pageTitle.login": "Đăng nhập",
  "auth.pageTitle.register": "Đăng ký",
  "auth.pageTitle.forgotPassword": "Quên mật khẩu",
  "auth.pageTitle.verifyEmail": "Xác minh email",
  "auth.pageTitle.acceptInvitation": "Nhận lời mời",
  "nav.billing": "Thanh toán",
  "billing.subtitle": "Gói Premium, gia hạn và phương thức thanh toán của bạn.",
  "billing.currentPlan": "Gói hiện tại",
  "billing.free": "Miễn phí",
  "billing.inactive": "Chưa có gói đang hoạt động",
  "billing.expiresAt": "Ngày hết hạn",
  "billing.notApplicable": "Không áp dụng",
  "billing.oneMonth": "Một tháng",
  "billing.sixMonths": "Sáu tháng",
  "billing.oneYear": "Một năm",
  "billing.choosePlan": "Chọn gói",
  "billing.personalPlanNotice":
    "Gói cá nhân cho nội dung học Premium. Không tính tiền theo tin nhắn, không tự thu phí vượt mức. Quyền chat AI hiện tại không thay đổi; đây không phải cam kết AI không giới hạn.",
  "billing.loadFailed": "Không tải được gói đăng ký.",
  "billing.statusActive": "Đang hoạt động",
  "billing.statusPastDue": "Quá hạn thanh toán",
  "billing.statusUnpaid": "Chưa thanh toán",
  "billing.statusIncomplete": "Đang chờ thanh toán",
  "billing.statusPaused": "Tạm dừng",
  "billing.statusCanceled": "Đã hủy",
  "billing.renewsOn": "Gia hạn vào",
  "billing.endsOn": "Hết quyền truy cập vào",
  "billing.paymentMethod": "Thanh toán",
  "billing.billedByStripe": "Thẻ qua Stripe",
  "billing.cancelScheduled":
    "Đã tắt tự động gia hạn. Gói vẫn hoạt động đến hết kỳ đã trả.",
  "billing.paymentIssue":
    "Stripe không thu được tiền từ thẻ. Hãy cập nhật phương thức thanh toán để giữ gói.",
  "billing.manageBilling": "Quản lý thanh toán",
  "billing.manageHint":
    "Đổi thẻ, tải hóa đơn hoặc hủy tự động gia hạn trong cổng Stripe.",
  "billing.redirecting": "Đang chuyển đến Stripe…",
  "billing.testMode": "Chế độ thử nghiệm",
  "billing.billedMonthly": "Thanh toán hằng tháng",
  "billing.billedEverySixMonths": "Thanh toán mỗi 6 tháng",
  "billing.billedYearly": "Thanh toán hằng năm",
  "billing.perMonth": "/ tháng",
  "billing.autoRenewNotice":
    "Tự động gia hạn với cùng mức giá cho đến khi bạn hủy. Bạn có thể hủy bất cứ lúc nào trong Quản lý thanh toán.",
  "billing.notConfigured":
    "Workspace này hiện không hỗ trợ thanh toán bằng thẻ. Vui lòng liên hệ quản trị viên.",
  "billing.alreadySubscribed":
    "Bạn đã có gói. Dùng Quản lý thanh toán để đổi hoặc huỷ.",
  "billing.continueToCheckout": "Tiếp tục đến trang thanh toán an toàn",
  "billing.acceptedCards":
    "Hỗ trợ Visa và Mastercard, xử lý bởi Stripe. Thông tin thẻ được nhập trên Stripe và không đi qua Lumora.",
  "billing.testCards":
    "Thẻ thử: 4242 4242 4242 4242 (Visa) hoặc 5555 5555 5555 4444 (Mastercard), ngày hết hạn bất kỳ trong tương lai, CVC bất kỳ.",
  "billing.checkoutFailed":
    "Không thể bắt đầu thanh toán. Thử lại sẽ dùng lại cùng yêu cầu một cách an toàn.",
  "billing.portalFailed": "Không thể mở cổng quản lý thanh toán.",
  "billing.confirming": "Đang xác nhận thanh toán với Stripe…",
  "billing.confirmed": "Đã xác nhận thanh toán. Gói của bạn đã hoạt động.",
  "billing.processing":
    "Stripe vẫn đang xử lý thanh toán. Vui lòng tải lại trang sau giây lát.",
  "billing.cancelled": "Bạn đã hủy thanh toán. Bạn chưa bị trừ tiền.",
  "billing.returnInvalid":
    "Liên kết thanh toán không hợp lệ. Hãy bắt đầu thanh toán mới.",
  "billing.confirmFailed":
    "Chưa thể xác nhận thanh toán. Vui lòng tải lại trang sau giây lát.",
  "brand.caption": "Làm việc cùng AI nhẹ nhàng hơn",
  "locale.english": "Tiếng Anh",
  "locale.vietnamese": "Tiếng Việt",
  "locale.japanese": "Tiếng Nhật",
  "locale.chinese": "Tiếng Trung",
  "locale.korean": "Tiếng Hàn",
  "common.search": "Tìm kiếm",
  "common.all": "Tất cả",
  "common.status": "Trạng thái",
  "common.actions": "Thao tác",
  "common.moreActions": "Thêm thao tác",
  "common.description": "Mô tả",
  "common.save": "Lưu thay đổi",
  "common.cancel": "Hủy",
  "common.create": "Tạo mới",
  "common.chooseFile": "Chọn tệp",
  "common.noFileChosen": "Chưa chọn tệp",
  "common.edit": "Chỉnh sửa",
  "common.delete": "Xóa",
  "common.archive": "Lưu trữ",
  "common.publish": "Phát hành",
  "common.users": "người dùng",
  "common.loading": "Đang tải không gian làm việc…",
  "common.chooseLanguage": "Chọn ngôn ngữ",
  "common.attach": "Đính kèm tệp",
  "common.time.now": "Vừa xong",
  "common.time.fiveMinutes": "5 phút trước",
  "common.time.eighteenMinutes": "18 phút trước",
  "common.time.fortyTwoMinutes": "42 phút trước",
  "common.time.oneHour": "1 giờ trước",
  "common.time.yesterday": "Hôm qua",
  "common.time.twoDays": "2 ngày trước",
  "common.pageOne": "Trang 1 / 1",
  "common.rowsPerPage": "Số dòng mỗi trang",
  "common.previous": "Trước",
  "common.next": "Tiếp",
  "common.showingRange": "Đang hiển thị {from}–{to} / {total}",
  "common.invite": "Mời",
  "common.export": "Xuất dữ liệu",
  "common.viewAll": "Xem tất cả",
  "common.active": "Đang hoạt động",
  "common.disabled": "Đã vô hiệu hóa",
  "common.pending": "Đang chờ",
  "common.public": "Công khai",
  "common.private": "Riêng tư",
  "common.role": "Vai trò",
  "common.email": "Email",
  "common.apiDraft":
    "Tiến độ học được lưu trên thiết bị cho đến khi dịch vụ học tập được bật.",
  "auth.login.eyebrow": "Không gian làm việc của bạn",
  "auth.login.title": "Chào mừng trở lại",
  "auth.login.description": "Đăng nhập để tiếp tục vào không gian AI của bạn.",
  "auth.email": "Email công việc",
  "auth.emailPlaceholder": "ban@congty.com",
  "auth.password": "Mật khẩu",
  "auth.passwordPlaceholder": "Nhập mật khẩu",
  "auth.forgot": "Quên mật khẩu?",
  "auth.submit": "Đăng nhập",
  "auth.or": "hoặc tiếp tục với",
  "auth.google": "Google",
  "auth.facebook": "Facebook",
  "auth.microsoft": "Microsoft",
  "auth.noAccount": "Chưa dùng Lumora?",
  "auth.createAccount": "Tạo tài khoản",
  "auth.hasAccount": "Đã có tài khoản?",
  "auth.signIn": "Đăng nhập",
  "auth.register.title": "Tạo tài khoản",
  "auth.register.description":
    "Bắt đầu bằng email. Chúng tôi sẽ gửi mã một lần để xác minh.",
  "auth.firstName": "Tên",
  "auth.lastName": "Họ",
  "auth.confirmPassword": "Xác nhận mật khẩu",
  "auth.sendCode": "Gửi mã xác minh",
  "auth.otp.title": "Kiểm tra hộp thư",
  "auth.verifyUnavailable":
    "Hãy mở trang này từ bước đăng ký để hệ thống biết email cần xác minh.",
  "auth.verificationDescription": "Nhập mã 6 chữ số đã gửi đến",
  "auth.codeLabel": "Mã xác minh",
  "auth.verifying": "Đang xác minh…",
  "auth.verifyFailed": "Không thể xác minh mã này.",
  "auth.resendFailed": "Không thể gửi mã mới.",
  "auth.codeSent": "Đã gửi mã mới.",
  "auth.resendCountdown": "Có thể gửi lại sau {seconds}s",
  "auth.resendAvailable": "Bạn có thể yêu cầu mã mới.",
  "auth.resending": "Đang gửi…",
  "auth.otp.description": "Nhập mã 6 chữ số đã gửi đến",
  "auth.verify": "Xác minh email",
  "auth.resend": "Gửi lại mã",
  "auth.backLogin": "Quay lại đăng nhập",
  "auth.external.signingIn": "Đang hoàn tất đăng nhập…",
  "auth.external.failed":
    "Không thể đăng nhập bằng nhà cung cấp này. Hãy thử lại hoặc dùng email và mật khẩu.",
  "auth.external.cancelled": "Bạn đã hủy đăng nhập.",
  "auth.external.expired": "Lượt đăng nhập này đã hết hạn. Hãy bắt đầu lại.",
  "auth.external.signInFirst":
    "Hãy đăng nhập trước, rồi liên kết tài khoản trong Cài đặt.",
  "auth.external.emailNotVerified":
    "Đã có tài khoản dùng email này. Hãy đăng nhập như bình thường, rồi liên kết nhà cung cấp này trong Cài đặt → Bảo mật.",
  "auth.external.emailMissing":
    "Nhà cung cấp này không chia sẻ địa chỉ email của bạn. Hãy cho phép truy cập email, hoặc dùng cách đăng nhập khác.",
  "auth.external.linkedElsewhere":
    "Tài khoản này của nhà cung cấp đã được liên kết với người dùng khác.",
  "auth.external.providerAlreadyLinked":
    "Một tài khoản khác của nhà cung cấp này đã được liên kết. Hãy gỡ nó trước.",
  "auth.external.lastSignInMethod":
    "Đây là cách đăng nhập duy nhất của bạn. Hãy liên kết tài khoản khác trước khi gỡ.",
  "linkedAccounts.title": "Tài khoản đã liên kết",
  "linkedAccounts.description":
    "Đăng nhập bằng Google, Facebook hoặc Microsoft thay cho mật khẩu.",
  "linkedAccounts.connected": "Đã liên kết",
  "linkedAccounts.notConnected": "Chưa liên kết",
  "linkedAccounts.noEmail": "Không chia sẻ email",
  "linkedAccounts.linkedOn": "liên kết ngày",
  "linkedAccounts.link": "Liên kết",
  "linkedAccounts.unlink": "Gỡ",
  "linkedAccounts.unlinkTitle": "Gỡ {provider}?",
  "linkedAccounts.unlinkDescription":
    "Bạn sẽ không thể đăng nhập bằng tài khoản này nữa. Bạn có thể liên kết lại sau.",
  "linkedAccounts.linked": "Đã liên kết {provider}.",
  "linkedAccounts.unlinked": "Đã gỡ {provider}.",
  "linkedAccounts.actionFailed": "Không thể cập nhật tài khoản liên kết.",
  "linkedAccounts.loadFailed": "Không tải được danh sách tài khoản liên kết.",
  "linkedAccounts.noPassword":
    "Tài khoản của bạn chưa có mật khẩu, nên tài khoản liên kết là cách đăng nhập duy nhất.",
  "auth.security": "Thông tin xác thực không được lưu trong trình duyệt.",
  "auth.side.title": "Làm việc cùng AI, nhẹ nhàng hơn.",
  "auth.side.description":
    "Một không gian cho agent, con người và dữ liệu của bạn, với đầy đủ phân quyền cho cả nhóm.",
  "auth.side.point1": "Trò chuyện với agent hiểu dữ liệu của chính bạn",
  "auth.side.point2": "Người dùng, vai trò và quyền ở cùng một nơi",
  "auth.side.point3":
    "Đăng nhập hai lớp, thiết bị tin cậy và nhật ký kiểm toán",
  "auth.showPassword": "Hiện mật khẩu",
  "auth.hidePassword": "Ẩn mật khẩu",
  "auth.requiredFields": "Vui lòng điền các trường bắt buộc.",
  "auth.invalidEmail": "Vui lòng nhập email hợp lệ.",
  "auth.passwordMismatch": "Hai mật khẩu không khớp.",
  "auth.passwordLength": "Mật khẩu cần ít nhất 8 ký tự.",
  "auth.signingIn": "Đang đăng nhập…",
  "auth.signInTooManyAttempts":
    "Bạn đã thử đăng nhập quá nhiều lần. Vui lòng đợi ít phút rồi thử lại, hoặc đặt lại mật khẩu.",
  "auth.signInFailed":
    "Không thể đăng nhập. Hãy kiểm tra thông tin và thử lại.",
  "auth.signOutFailed":
    "Phiên local đã kết thúc nhưng backend không thể thu hồi refresh token.",
  "auth.signingUp": "Đang tạo tài khoản…",
  "auth.signUpFailed":
    "Không thể tạo tài khoản. Hãy kiểm tra biểu mẫu và thử lại.",
  "auth.signupSuccess": "Tài khoản đã được tạo.",
  "auth.signupSuccessDescription":
    "Hãy kiểm tra hộp thư để lấy mã xác minh 6 chữ số trước khi đăng nhập.",
  "auth.signupNote":
    "Mật khẩu chỉ được gửi tới endpoint signup và không được trình duyệt lưu lại.",
  "auth.invalidOtp": "Mã xác minh không hợp lệ.",
  "nav.workspace": "Không gian làm việc",
  "nav.management": "Quản trị",
  "nav.dashboard": "Tổng quan",
  "nav.users": "Người dùng",
  "nav.permissions": "Vai trò & quyền",
  "nav.agents": "Agent",
  "nav.chat": "Trò chuyện với agent",
  "nav.settings": "Cài đặt",
  "shell.teamWorkspace": "KHÔNG GIAN NHÓM",
  "shell.tenantLoading": "Đang tải tenant…",
  "shell.tenantUnavailable": "Không thể tải thông tin tenant",
  "shell.switchTenant": "Chuyển tenant",
  "shell.closeNavigation": "Đóng điều hướng",
  "shell.openNavigation": "Mở điều hướng",
  "shell.footerWorkspace": "Không gian Lumora",
  "shell.search": "Tìm trong không gian...",
  "shell.breadcrumb": "Điều hướng trang",
  "shell.roles": "Vai trò",
  "shell.roleUnavailable": "Backend chưa trả về vai trò",
  "shell.admin": "Quản trị viên cao nhất",
  "shell.manager": "Quản lý",
  "shell.learner": "Người học",
  "roles.builtin.superAdmin": "Super Admin",
  "roles.builtin.admin": "Admin",
  "roles.builtin.member": "Thành viên",
  "theme.appearance": "Giao diện",
  "theme.system": "Theo hệ thống",
  "theme.light": "Sáng",
  "theme.dark": "Tối",
  "theme.systemDescription": "Theo chế độ giao diện của thiết bị",
  "theme.palette.title": "Màu chủ đạo",
  "theme.palette.custom": "Màu tùy chỉnh",
  "theme.palette.forest": "Xanh rừng",
  "theme.palette.ocean": "Xanh đại dương",
  "theme.palette.cobalt": "Xanh cobalt",
  "theme.palette.berry": "Đỏ berry",
  "theme.palette.terracotta": "Đất nung",
  "theme.palette.amber": "Hổ phách",
  "theme.palette.teal": "Xanh teal",
  "theme.palette.slate": "Xanh đá",
  "shell.signOut": "Đăng xuất",
  "shell.notifications": "Thông báo",
  "shell.noAccess": "Bạn không có quyền mở trang này.",
  "shell.backDashboard": "Về tổng quan",
  "dashboard.chart.conversations": "Cuộc trò chuyện",
  "dashboard.chart.tasks": "Nhiệm vụ hoàn tất",
  "dashboard.weekday.mon": "T2",
  "dashboard.weekday.tue": "T3",
  "dashboard.weekday.wed": "T4",
  "dashboard.weekday.thu": "T5",
  "dashboard.weekday.fri": "T6",
  "dashboard.weekday.sat": "T7",
  "dashboard.weekday.sun": "CN",
  "dashboard.admin.title": "Chào buổi sáng, Alex",
  "dashboard.admin.subtitle":
    "Tình hình mới nhất trong không gian làm việc của bạn.",
  "dashboard.user.title": "Không gian học tập của bạn",
  "dashboard.user.subtitle":
    "Tiếp tục bài đang học hoặc bắt đầu cuộc trò chuyện mới.",
  "dashboard.metric.users": "Người dùng trong workspace",
  "dashboard.workspaceMetrics": "Chỉ số workspace",
  "dashboard.metric.active": "Hoạt động tuần này",
  "dashboard.metric.agents": "Agent đã phát hành",
  "dashboard.metric.sessions": "Phiên hôm nay",
  "dashboard.chart.title": "Hoạt động workspace",
  "dashboard.chart.subtitle": "Cuộc trò chuyện với agent · 7 ngày qua",
  "dashboard.chart.range": "7 ngày qua",
  "dashboard.metric.trend.agents": "+3 trong tháng này",
  "dashboard.quick.description": "Cùng nhóm hoàn thành việc tiếp theo.",
  "dashboard.activity.title": "Hoạt động gần đây",
  "dashboard.activity.published": "đã phát hành một agent",
  "dashboard.activity.joined": "đã tham gia workspace",
  "dashboard.activity.started": "đã bắt đầu cuộc trò chuyện",
  "dashboard.activity.updated": "đã cập nhật vai trò",
  "dashboard.activity.time.now": "Vừa xong",
  "dashboard.activity.time.minutes": "phút trước",
  "dashboard.activity.time.hour": "giờ trước",
  "dashboard.activity.time.yesterday": "Hôm qua",
  "dashboard.activity.time.days": "ngày trước",
  "dashboard.activity.action.published": "đã phát hành một agent",
  "dashboard.activity.action.joined": "đã tham gia workspace",
  "dashboard.activity.action.started": "đã bắt đầu cuộc trò chuyện",
  "dashboard.activity.action.updated": "đã cập nhật vai trò",
  "dashboard.quick.title": "Thao tác nhanh",
  "dashboard.quick.invite": "Mời thành viên",
  "dashboard.quick.agent": "Tạo agent",
  "dashboard.quick.permissions": "Xem quyền truy cập",
  "users.title": "Quản lý người dùng",
  "users.subtitle": "Mọi người trong workspace này và vai trò của họ ở đây.",
  "users.loading": "Đang tải người dùng và vai trò…",
  "users.loadFailed": "Không thể tải người dùng và vai trò.",
  "users.retry": "Thử lại",
  "users.roles": "Vai trò",
  "users.actions": "Thao tác",
  "users.empty": "Không có người dùng phù hợp.",
  "users.loadingRoles": "Đang tải vai trò…",
  "users.rolesUnavailable": "Không tải được vai trò",
  "users.noRoles": "Chưa được gán vai trò",
  "users.manageRoles": "Quản lý vai trò",
  "users.manageRolesTitle": "Quản lý vai trò người dùng",
  "users.manageRolesDescription": "Chọn các vai trò gán cho {user}.",
  "users.rolesLoadFailed": "Không thể tải vai trò của người dùng này.",
  "users.saveRoles": "Lưu vai trò",
  "users.savingRoles": "Đang lưu vai trò…",
  "users.rolesSaved": "Đã lưu vai trò.",
  "users.rolesSaveFailed": "Không thể lưu vai trò của người dùng này.",
  "users.platformRoles": "Vai trò nền tảng (cả tài khoản)",
  "users.tenantRoles": "Vai trò trong workspace này",
  "users.roleAboveYou":
    "Vai trò này có quyền mà bạn không có, nên bạn không gán hay gỡ được.",
  "users.personAboveYou":
    "Người này có quyền mà bạn không có, nên bạn chỉ xem được vai trò của họ.",
  "users.invite": "Mời người dùng",
  "users.name": "Tên",
  "users.lastActive": "Hoạt động gần nhất",
  "users.assignRole": "Gán vai trò",
  "users.disable": "Vô hiệu hóa tài khoản",
  "users.enable": "Kích hoạt tài khoản",
  "users.inviteTitle": "Mời thành viên",
  "users.inviteDescription":
    "Tài khoản này không thể gửi email mời người dùng.",
  "users.team": "Nhóm",
  "users.team.product": "Sản phẩm",
  "users.team.people": "Nhân sự",
  "users.team.learning": "Học tập",
  "users.team.research": "Nghiên cứu",
  "users.team.operations": "Vận hành",
  "users.team.newMember": "Thành viên mới",
  "users.pageSummary": "Đang hiển thị {shown}/{total} người dùng",
  "users.tableTeam": "Nhóm",
  "users.newMemberTeam": "Thành viên mới",
  "users.team.header": "Nhóm",
  "permissions.title": "Vai trò & quyền",
  "permissions.subtitle":
    "Tạo vai trò trong workspace, sau đó chọn quyền mà từng vai trò được sử dụng.",
  "permissions.loading": "Đang tải vai trò và quyền…",
  "permissions.loadFailed": "Không thể tải vai trò và quyền.",
  "permissions.retry": "Thử lại",
  "permissions.saved": "Đã lưu vai trò.",
  "permissions.saveFailed": "Không thể lưu vai trò này.",
  "permissions.deleted": "Đã xóa vai trò.",
  "permissions.deleteFailed": "Không thể xóa vai trò này.",
  "permissions.readOnly": "Chỉ đọc",
  "permissions.notHeld":
    "Bạn không có quyền này nên không cấp được cho vai trò.",
  "permissions.platformRoleHelp":
    "Áp dụng cho cả tài khoản ở mọi workspace và chỉ nhận quyền nền tảng. Bỏ chọn nếu đây là vai trò của workspace này.",
  "permissions.platformRole": "Vai trò nền tảng",
  "permissions.sharedReadOnly": "Dùng chung cho mọi workspace",
  "permissions.platform": "Nền tảng",
  "permissions.code": "Mã quyền",
  "permissions.groupHint": "Chọn một vai trò để xem các quyền backend trả về.",
  "permissions.area": "Phân hệ",
  "permissions.access": "Truy cập",
  "permissions.add": "Tạo vai trò",
  "permissions.editTitle": "Sửa vai trò",
  "permissions.newTitle": "Tạo vai trò",
  "permissions.permissionName": "Tên vai trò",
  "permissions.permissionCode": "Quyền",
  "permissions.permissionArea": "Nhóm quyền",
  "permissions.noEditApi": "Thay đổi vai trò và quyền được lưu qua backend.",
  "permissions.rolesSummary": "Vai trò workspace",
  "permissions.permissionSummary": "Quyền khả dụng",
  "permissions.assignedSummary": "Lượt gán vai trò",
  "permissions.roleMembers": "Người dùng được gán",
  "permissions.permissionCount": "Quyền",
  "permissions.roleType": "Loại vai trò",
  "permissions.builtIn": "Mặc định",
  "permissions.custom": "Tùy chỉnh",
  "permissions.searchRole": "Tìm vai trò",
  "permissions.searchPermissions": "Tìm quyền",
  "permissions.selectAll": "Chọn tất cả quyền",
  "permissions.selectGroup": "Chọn tất cả quyền trong nhóm",
  "permissions.chooseRole": "Chọn vai trò",
  "permissions.selectRoleHint": "Chọn một vai trò để xem và gán quyền.",
  "permissions.noRoles": "Không tìm thấy vai trò phù hợp.",
  "permissions.noPermissions": "Không tìm thấy quyền phù hợp.",
  "permissions.permissionAssigned": "Đã gán quyền",
  "permissions.permissionRemoved": "Đã gỡ quyền",
  "permissions.roleSaved": "Vai trò đã được lưu vào backend.",
  "permissions.roleDeleted": "Vai trò đã được xóa khỏi backend.",
  "permissions.roleInUse": "Vai trò còn người dùng được gán nên không thể xóa.",
  "permissions.systemRoleProtected": "Không thể xóa vai trò mặc định.",
  "permissions.deleteConfirm":
    "Xóa {role}? Người dùng đang gán vào vai trò không thể bị bỏ trống vai trò.",
  "permissions.group.users": "Người dùng",
  "permissions.group.roles": "Vai trò & truy cập",
  "permissions.group.agents": "Agent",
  "permissions.group.learning": "Học tập",
  "permissions.defaultAdminDescription":
    "Quản lý quyền truy cập, vai trò và agent trong workspace.",
  "permissions.defaultSuperAdminDescription":
    "Quản lý quyền truy cập, tenant, vai trò và agent trên toàn workspace.",
  "permissions.defaultManagerDescription":
    "Điều phối thành viên, agent và hoạt động học tập.",
  "permissions.defaultMemberDescription":
    "Sử dụng agent và công cụ học tập trong workspace.",
  "permissions.defaultLearnerDescription":
    "Tập trung vào việc học và các cuộc trò chuyện.",
  "agents.title": "Thư viện agent",
  "agents.subtitle": "Tạo trợ lý chuyên biệt cho cách nhóm của bạn làm việc.",
  "agents.loading": "Đang tải agent…",
  "agents.loadFailed": "Không thể tải agent.",
  "agents.retry": "Thử lại",
  "agents.empty": "Không có agent phù hợp.",
  "agents.liveCount": "Bản ghi thật theo tenant",
  "agents.totalAgents": "Tổng số agent",
  "agents.updated": "Cập nhật",
  "agents.notAvailable": "Chưa có",
  "agents.actionSaved": "Đã cập nhật trạng thái agent.",
  "agents.publishFailed": "Không thể phát hành agent.",
  "agents.publishRequiresReady":
    "Hãy khởi tạo agent trước. Chỉ agent sẵn sàng mới có thể phát hành.",
  "agents.chatRequiresReady":
    "Hãy khởi tạo agent trước. Chỉ agent sẵn sàng mới có thể trò chuyện.",
  "agents.agentReady": "Agent đã sẵn sàng",
  "agents.archiveFailed": "Không thể lưu trữ agent.",
  "agents.deleteTitle": "Xóa agent",
  "agents.deleteConfirm":
    "Chỉ xóa agent chưa sử dụng. Có lịch sử chat, tệp đính kèm hoặc usage thì phải archive thay vì xóa. Tài nguyên tri thức/provider chưa sử dụng được dọn trước khi xóa.",
  "agents.deleteFailed": "Không thể xóa agent.",
  "agents.deleted": "Đã xóa agent.",
  "agents.editUnavailable":
    "Chi tiết agent được tải từ trình chỉnh sửa backend.",
  "agents.editorDescription":
    "Tạo hoặc cập nhật metadata agent và chọn deployment chat đang bật trong catalog.",
  "agents.saveFailed": "Không thể lưu agent.",
  "agents.tableSummary": "{shown}/{total} agent",
  "agents.inviteRole.use": "Có thể sử dụng agent",
  "agents.inviteRole.manage": "Có thể quản lý agent",
  "agents.newAgent": "Tạo agent",
  "agents.name": "Tên agent",
  "agents.category": "Danh mục",
  "agents.visibility": "Phạm vi",
  "agents.owner": "Người tạo",
  "agents.createAgent": "Agent mới",
  "agents.agentDescription": "Vai trò & chuyên môn",
  "agents.agentDescriptionPlaceholder":
    "Ví dụ: Quản lý dự án – lập kế hoạch, chia việc và giao cho thành viên. Không tra cứu được internet.",
  "agents.agentDescriptionHint":
    "Agent điều phối của nhóm đọc phần này để quyết định giao việc. Hãy nêu rõ agent làm được gì và không làm được gì.",
  "agents.instructions": "Hướng dẫn",
  "agents.instructionsWrite": "Soạn",
  "agents.instructionsPreview": "Xem trước",
  "agents.instructionsEmptyPreview": "Chưa có nội dung để xem trước.",
  "agents.instructionsTemplate": "Chèn mẫu",
  "agents.instructionsPolicy": "Chính sách",
  "agents.instructionsCount": "{count} / {max}",
  "agents.inviteRole": "Vai trò thành viên",
  "agents.inviteRole.owner": "Chủ sở hữu: quản lý, xóa và mời",
  "agents.visibility.private": "Riêng tư",
  "agents.visibility.public": "Công khai",
  "agents.visibilityDescription":
    "Agent công khai hiển thị trong chat cho mọi người trong workspace. Agent riêng tư chỉ bạn và người được mời mới thấy.",
  "agents.display.functions": "Hiện các hàm agent đang chạy",
  "agents.display.functionsHint":
    "Người dùng thấy từng lần gọi hàm phía trên câu trả lời: tên, truy vấn, trạng thái, thời gian và chi tiết. Tắt đi chỉ là ẩn khỏi màn hình chat.",
  "agents.members": "Thành viên",
  "agents.membersTitle": "Thành viên agent",
  "agents.inviteMember": "Mời",
  "agents.noCandidates": "Không có thành viên workspace phù hợp.",
  "agents.noMembers": "Chưa mời ai.",
  "agents.removeMember": "Xóa thành viên",
  "agents.leaveAgent": "Rời agent",
  "agents.memberAdded": "Đã mời thành viên.",
  "agents.memberRoleChanged": "Đã cập nhật quyền.",
  "agents.memberRemoved": "Đã xóa thành viên.",
  "agents.memberActionFailed": "Không lưu được thay đổi thành viên.",
  "agents.membersLoadFailed": "Không tải được danh sách thành viên agent.",
  "agents.membersReadOnly":
    "Chỉ chủ sở hữu agent mới có thể mời hoặc thay đổi thành viên.",
  "agents.selectedModels": "Model của agent",
  "agents.selectedModelsDescription":
    "Model chat trả lời khi trò chuyện bằng văn bản. Model giọng nói, nếu chọn, trả lời khi trò chuyện bằng giọng nói.",
  "agents.functions": "Hàm LumoraOntology",
  "agents.functionsDescription":
    "Chọn những gì agent được phép làm khi trả lời. Một hàm chỉ được dùng khi có thể hoạt động, ví dụ khi có tệp tri thức hoặc tệp đính kèm trong chat.",
  "agents.functionsLoading": "Đang tải hàm…",
  "agents.functionsLoadFailed":
    "Không tải được danh sách hàm. Khi lưu, lựa chọn hiện tại được giữ nguyên.",
  "agents.functionsNone":
    "Chưa chọn hàm nào: agent chỉ trả lời dựa trên hướng dẫn và cuộc trò chuyện.",
  "agents.function.knowledgeSearch": "Tìm kiếm tri thức",
  "agents.function.knowledgeSearchDescription":
    "Tìm trong tệp tri thức của agent và trích dẫn đoạn đã dùng.",
  "agents.function.filesAnalyze": "Tệp và mã",
  "agents.function.filesAnalyzeDescription":
    "Chạy Python trong sandbox để phân tích tệp đính kèm trong chat như Excel và CSV, và tạo tệp để tải về như PDF, Word hoặc Excel.",
  "agents.session.type.text": "Văn bản",
  "agents.session.type.number": "Số",
  "agents.session.type.date": "Ngày",
  "agents.session.type.boolean": "Có / không",
  "agents.session.type.object": "Khoá đối tượng",
  "agents.session.title": "Thiết lập phiên",
  "agents.session.description":
    "Các input khi bắt đầu phiên, dữ liệu đọc sẵn từ ontology trước khi agent trả lời, và các loại đối tượng agent được đọc. Dữ liệu luôn đọc bằng quyền của người dùng; biến không bao giờ thay đổi dữ liệu.",
  "agents.session.initialMessage": "Tin nhắn khởi đầu",
  "agents.session.initialMessageHint":
    "Nhiệm vụ khi phiên bắt đầu mà không có tin nhắn nhập tay, ví dụ từ bài kiểm thử hoặc automation.",
  "agents.session.inputs": "Input",
  "agents.session.addInput": "Thêm input",
  "agents.session.noInputs": "Chưa có input.",
  "agents.session.inputName": "Tên (dùng như {{input.name}})",
  "agents.session.inputLabel": "Nhãn hiển thị cho người dùng",
  "agents.session.inputType": "Kiểu",
  "agents.session.required": "Bắt buộc",
  "agents.session.remove": "Xoá",
  "agents.session.objectType": "Loại đối tượng",
  "agents.session.variables": "Biến",
  "agents.session.addQuery": "Thêm truy vấn đối tượng",
  "agents.session.addLink": "Thêm đối tượng liên kết",
  "agents.session.variablesHint":
    "Các biến chạy theo thứ tự trước mỗi câu trả lời. Giá trị lọc $input.name lấy giá trị input đó; bộ lọc theo input không bắt buộc mà không được nhập sẽ bị bỏ qua.",
  "agents.session.placeholders": "Dùng trong instructions:",
  "agents.session.variableName": "Tên",
  "agents.session.fromVariable": "Bắt đầu từ",
  "agents.session.link": "Link",
  "agents.session.limit": "Số đối tượng tối đa",
  "agents.session.hidden": "Ẩn",
  "agents.session.hiddenHint":
    "Biến ẩn không hiện cho agent; chỉ dùng cho biến sau hoặc Object query.",
  "agents.session.property": "Thuộc tính",
  "agents.session.operator": "Toán tử",
  "agents.session.value": "Giá trị",
  "agents.session.valueHint": "Giá trị, $input.name hoặc JSON",
  "agents.session.removeFilter": "Xoá bộ lọc",
  "agents.session.addFilter": "Thêm bộ lọc",
  "agents.session.properties": "Thuộc tính",
  "agents.session.propertiesHint":
    "Các thuộc tính cần lấy, cách nhau bằng dấu phẩy (để trống: tất cả)",
  "agents.session.limitScope": "Giới hạn loại đối tượng agent được đọc",
  "agents.session.scopeHint":
    "Không giới hạn thì agent đọc được mọi loại trong ontology. Danh sách thuộc tính thu hẹp từng loại; khoá chính và tiêu đề luôn đọc được.",
  "agents.session.addObjectType": "Thêm loại đối tượng",
  "agents.session.objectKeyHint": "Khoá chính của đối tượng",
  "agents.session.previewTitle": "Chạy thử phiên",
  "agents.session.previewDescription":
    "Chạy input và biến đã lưu bằng quyền của bạn, không gọi model. Hãy lưu thay đổi trước.",
  "agents.session.runPreview": "Chạy thử",
  "agents.session.previewFailed": "Không chạy thử được.",
  "agents.session.noVariables": "Chưa có biến.",
  "agents.session.unavailable": "Không dùng được",
  "agents.session.objects": "đối tượng",
  "agents.session.instructionsPreview": "Instructions agent sẽ nhận",
  "agents.session.noInstructions": "Chưa có instructions.",
  "chat.session.inputsTitle": "Trước khi bắt đầu",
  "chat.session.inputsHint":
    "Agent này cần các giá trị sau cho cuộc trò chuyện mới.",
  "chat.session.start": "Bắt đầu",
  "chat.session.inputs": "Input của phiên",
  "chat.question.yes": "Có",
  "chat.question.no": "Không",
  "chat.question.other": "Khác",
  "chat.question.otherPlaceholder": "Nhập câu trả lời của bạn",
  "chat.question.required": "Vui lòng trả lời câu này.",
  "chat.question.submit": "Gửi",
  "chat.question.count": "{count} câu hỏi · cuộn để xem hết",
  "agents.sessions.asOf": "Tại thời điểm",
  "agents.sessions.now": "Hiện tại",
  "agents.sessions.all": "Tất cả",
  "agents.sessions.search": "Tìm phiên",
  "agents.sessions.noMatch": "Không có phiên nào khớp.",
  "chat.session.timeline": "Dòng thời gian phiên",
  "chat.session.timelineDescription":
    "Những gì đã diễn ra trong cuộc trò chuyện này theo thứ tự: câu hỏi, câu trả lời, quyết định, kết quả và thay đổi phiên bản.",
  "chat.session.result": "Kết quả",
  "chat.session.emptyResult": "Agent không trả về trường nào.",
  "chat.session.waiting":
    "Agent đang hỏi bạn; tin nhắn tiếp theo của bạn là câu trả lời.",
  "chat.session.completed":
    "Phiên này đã hoàn tất. Mở cuộc trò chuyện mới để chạy lại tác vụ.",
  "chat.session.olderVersion":
    "Cuộc trò chuyện này dùng phiên bản {current} của agent; đã có phiên bản {latest}.",
  "chat.session.useLatest": "Dùng phiên bản {latest}",
  "chat.session.versionFailed": "Không thể đổi phiên bản.",
  "chat.session.question": "Câu hỏi từ agent",
  "chat.session.answerPlaceholder": "Trả lời câu hỏi của agent",
  "agents.session.type.enum": "Một giá trị trong danh sách",
  "agents.session.endsWithOutput": "Kết thúc phiên bằng một kết quả",
  "agents.session.outputHint":
    "Agent làm theo tin nhắn khởi đầu và kết thúc phiên bằng cách trả về các trường này. Nếu không có, phiên vẫn là một cuộc trò chuyện.",
  "agents.session.outputName": "Tên trường",
  "agents.session.outputDescription": "Nội dung của trường",
  "agents.session.outputValues":
    "Các giá trị cho phép, cách nhau bằng dấu phẩy",
  "agents.session.addOutputField": "Thêm trường",
  "agents.function.clarificationRequest": "Đặt câu hỏi",
  "agents.function.clarificationRequestDescription":
    "Tạm dừng phiên để hỏi người dùng điều agent cần, rồi tiếp tục với câu trả lời.",
  "agents.function.webSearch": "Tìm trên web",
  "agents.function.webSearchDescription":
    "Tìm trên internet thông tin mới như tin tức, giá cả hoặc tài liệu, và dẫn link các trang đã dùng. Mỗi lần tìm tốn thêm phí và câu tìm kiếm được gửi ra ngoài tổ chức.",
  "agents.sessions.open": "Phiên chạy",
  "agents.sessions.title": "Phiên chạy",
  "agents.sessions.description":
    "Các phiên do automation khởi chạy với agent này. Cuộc trò chuyện riêng của mọi người luôn được giữ kín.",
  "agents.sessions.back": "Tất cả phiên",
  "agents.sessions.loading": "Đang tải phiên…",
  "agents.sessions.loadFailed": "Không thể tải phiên.",
  "agents.sessions.refresh": "Làm mới",
  "agents.sessions.empty":
    "Chưa có automation nào khởi chạy phiên với agent này.",
  "agents.sessions.session": "Phiên",
  "agents.sessions.version": "Phiên bản",
  "agents.sessions.state.idle": "Đang mở",
  "agents.sessions.state.waiting": "Đang chờ trả lời",
  "agents.sessions.state.completed": "Hoàn tất",
  "agents.sessions.event.started": "Phiên bắt đầu",
  "agents.sessions.event.userMessage": "Tin nhắn",
  "agents.sessions.event.assistantMessage": "Agent trả lời",
  "agents.sessions.event.clarificationAsked": "Agent đặt câu hỏi",
  "agents.sessions.event.clarificationAnswered": "Đã trả lời câu hỏi",
  "agents.sessions.event.proposalDecided": "Đã quyết định đề xuất",
  "agents.sessions.event.eventReceived": "Sự kiện từ automation",
  "agents.sessions.event.outputReturned": "Đã trả kết quả",
  "agents.sessions.event.versionChanged": "Đổi phiên bản",
  "agents.sessions.event.runFailed": "Lần chạy thất bại",
  "agents.function.objectsQuery": "Truy vấn đối tượng",
  "agents.function.objectsQueryDescription":
    "Đọc, lọc, đếm và liên kết các đối tượng trong gói ontology của agent.",
  "agents.function.actionsPropose": "Đề xuất hành động",
  "agents.function.actionsProposeDescription":
    "Đề xuất thay đổi qua các loại hành động của gói. Không có gì thay đổi cho đến khi một người xác nhận. Mặc định tắt.",
  "agents.loadingModels": "Đang tải deployment khả dụng…",
  "agents.modelsLoadFailed": "Không thể tải deployment chat khả dụng.",
  "agents.noAvailableModels":
    "Không có deployment chat Microsoft Foundry nào đang bật và hiển thị. Hãy thêm hoặc bật deployment trong mục Mô hình AI trước.",
  "agents.defaultModel": "Model mặc định",
  "agents.defaultModelPlaceholder": "Chọn model mặc định",
  "agents.noVoiceModels":
    "Chưa có model giọng nói nào đang bật và hiển thị với admin. Thêm model loại Giọng nói trong mục Mô hình AI để agent trò chuyện được bằng giọng nói.",
  "agents.noVoiceModelHint": "Chat không hiện nút trò chuyện bằng giọng nói.",
  "agents.noVoiceModel": "Không dùng giọng nói",
  "agents.voiceModelHint":
    "Chọn một model cho trò chuyện bằng giọng nói, hoặc không dùng.",
  "agents.voiceModel": "Giọng nói",
  "agents.chatModelsHint":
    "Chọn một hoặc nhiều model, rồi chọn model mặc định.",
  "agents.chatModels": "Chat",
  "agents.selectDefaultModel":
    "Hãy chọn ít nhất một model và đặt model mặc định.",
  "agents.saveAgent": "Lưu agent",
  "agents.draft": "Bản nháp",
  "agents.published": "Đã phát hành",
  "agents.ready": "Sẵn sàng",
  "agents.provisioning": "Đang khởi tạo",
  "agents.archived": "Đã lưu trữ",
  "agents.failed": "Thất bại",
  "chat.title": "Trò chuyện với agent",
  "chat.activity.thinking": "Đang suy nghĩ…",
  "chat.activity.thoughtFor": "Đã suy nghĩ {seconds} giây",
  "chat.activity.title": "Hoạt động",
  "chat.activity.ranIn": "chạy trong {duration}",
  "chat.activity.showDetails": "Xem chi tiết",
  "chat.activity.hideDetails": "Ẩn chi tiết",
  "chat.activity.status.running": "Đang chạy",
  "chat.activity.status.succeeded": "Xong",
  "chat.activity.status.failed": "Lỗi",
  "chat.activity.status.cancelled": "Đã dừng",
  "chat.activity.input": "Đầu vào",
  "chat.activity.output": "Kết quả",
  "chat.activity.code": "Mã",
  "chat.activity.error": "Lỗi",
  "chat.activity.loadingDetails": "Đang tải chi tiết…",
  "chat.activity.detailsFailed": "Không tải được chi tiết.",
  "chat.citation.source": "Nguồn",
  "chat.citation.consulted": "Nguồn đã tham khảo",
  "chat.citation.openObject": "Mở đối tượng",
  "chat.citation.web": "Nguồn web",
  "chat.citation.openPage": "Mở trang",
  "chat.knowledge.add": "Thêm vào kiến thức",
  "chat.knowledge.addNamed": "Thêm {name} vào kiến thức của agent",
  "chat.knowledge.inKnowledge": "Đã thêm vào kiến thức",
  "chat.knowledge.added":
    "Đã thêm {name} vào kiến thức của agent; quá trình lập chỉ mục sẽ sớm bắt đầu.",
  "chat.knowledge.failed": "Không thể thêm tệp vào kiến thức của agent.",
  "chat.action.proposed": "Hành động được đề xuất",
  "chat.action.confirm": "Xác nhận",
  "chat.action.approve": "Phê duyệt",
  "chat.action.reject": "Từ chối",
  "chat.action.withdraw": "Rút lại",
  "chat.action.waitingForYou": "Không có gì thay đổi cho đến khi bạn xác nhận.",
  "chat.action.waitingForOwner": "Đang chờ chủ sở hữu ontology phê duyệt.",
  "chat.action.appliedBy": "Đã áp dụng bởi {name}.",
  "chat.action.rejectedBy": "Bị từ chối bởi {name}.",
  "chat.action.failed": "Không thể xử lý đề xuất.",
  "chat.subtitle": "Chọn trợ lý và cùng phát triển ý tưởng tiếp theo.",
  "chat.newChat": "Cuộc trò chuyện mới",
  "chat.rename": "Đổi tên cuộc trò chuyện",
  "chat.renameDescription": "Đặt tiêu đề cho cuộc trò chuyện này.",
  "chat.threadTitle": "Tiêu đề cuộc trò chuyện",
  "chat.archive": "Lưu trữ cuộc trò chuyện",
  "chat.restore": "Khôi phục cuộc trò chuyện",
  "chat.archived": "Đã lưu trữ",
  "chat.archivedNotice":
    "Cuộc trò chuyện đã được lưu trữ. Khôi phục để tiếp tục nhắn tin.",
  "chat.delete": "Xóa cuộc trò chuyện",
  "chat.deleteConfirm":
    "Ẩn cuộc trò chuyện và tin nhắn, đồng thời xóa tệp đính kèm riêng tư. Không thể hoàn tác tại đây.",
  "chat.deleteAll": "Xóa tất cả cuộc trò chuyện",
  "chat.deleteAllConfirm":
    "Xóa toàn bộ cuộc trò chuyện của bạn với agent này, bao gồm tin nhắn và tệp đính kèm. Không thể hoàn tác.",
  "chat.save": "Lưu",
  "chat.cancel": "Hủy",
  "chat.manageFailed": "Không thể cập nhật cuộc trò chuyện.",
  "chat.attach": "Đính kèm tệp",
  "chat.fileLimits":
    "Tối đa 5 tệp mỗi tin nhắn, mỗi tệp 10 MB: ảnh (JPG, PNG, WebP; thu nhỏ còn 2400 px), PDF, Word, PowerPoint, Excel, CSV, văn bản, Markdown, HTML, JSON, XML, CSS, JS và TS. Bạn cũng có thể kéo thả hoặc dán tệp vào đây.",
  "chat.filesDuplicate": "Đã bỏ qua {count} tệp đã đính kèm trước đó.",
  "chat.filesOverLimit":
    "{count} tệp chưa được thêm: mỗi tin nhắn tối đa {max} tệp.",
  "chat.fileRejected": "loại tệp hoặc dung lượng này không được hỗ trợ.",
  "chat.imageSize": "ảnh phải có mỗi cạnh từ 10 đến 10.000 pixel.",
  "chat.imageUnreadable": "không đọc được ảnh; có thể tệp bị hỏng.",
  "chat.dropFiles": "Thả tệp vào đây để đính kèm",
  "chat.uploading": "Đang tải lên",
  "chat.uploadFailed":
    "Không thể tải lên hoặc xác minh tệp. Kiểm tra định dạng và giới hạn dung lượng.",
  "chat.removeAttachment": "Gỡ tệp đính kèm",
  "chat.downloadFailed": "Không thể tải tệp đính kèm.",
  "chat.sheetsAsCsv": "Các sheet dạng CSV",
  "chat.sheetsLoading": "Đang tải các sheet…",
  "chat.sheetsNone": "Tệp này không có sheet đọc được.",
  "chat.sheetsFailed": "Không thể tải danh sách sheet.",
  "chat.closePreview": "Đóng ảnh xem trước",
  "chat.cleanup": "Thử lại dọn tệp không dùng",
  "chat.cleanupFailed": "Không thể dọn tệp không dùng. Vui lòng thử lại.",
  "chat.chooseAgent": "Chọn agent",
  "chat.chooseModel": "Mô hình",
  "chat.thinking": "Đang suy nghĩ",
  "chat.stop": "Dừng",
  "chat.voice.title": "Giọng nói",
  "chat.voice.start": "Bắt đầu trò chuyện bằng giọng nói",
  "chat.voice.connecting": "Đang kết nối…",
  "chat.voice.listening": "Đang nghe…",
  "chat.voice.speaking": "Đang nói…",
  "chat.voice.thinking": "Đang chờ trả lời…",
  "chat.voice.lookingUp": "Đang tra cứu…",
  "chat.voice.muted": "Đã tắt micro",
  "chat.voice.error": "Đã tạm dừng giọng nói",
  "chat.voice.mute": "Tắt micro",
  "chat.voice.unmute": "Bật micro",
  "chat.voice.interrupt": "Ngắt câu trả lời",
  "chat.voice.exit": "Kết thúc trò chuyện giọng nói",
  "chat.voice.language": "Ngôn ngữ nói",
  "chat.voice.consent":
    "Giọng nói của bạn được gửi đến dịch vụ AI để agent nghe và trả lời. Lumora lưu cuộc trò chuyện dưới dạng chữ, không lưu âm thanh.",
  "chat.voice.unsupported":
    "Chưa hỗ trợ giọng nói. Hãy dùng Chrome hoặc Safari có hỗ trợ qua HTTPS hoặc localhost. Bạn vẫn có thể chat bằng chữ.",
  "chat.voice.permission":
    "Quyền micro bị từ chối. Hãy cho phép trong cài đặt trình duyệt rồi thử lại.",
  "chat.voice.device":
    "Không tìm thấy micro. Hãy kiểm tra thiết bị âm thanh rồi thử lại.",
  "chat.voice.network":
    "Kết nối giọng nói bị ngắt. Hãy kiểm tra mạng rồi thử lại.",
  "chat.voice.playback":
    "Không phát được âm thanh. Câu trả lời vẫn có trong cuộc trò chuyện. Hãy thử lại để tiếp tục voice.",
  "chat.voice.unavailable":
    "Agent này hiện chưa hỗ trợ giọng nói. Bạn vẫn có thể chat bằng chữ.",
  "chat.voice.agentNotReady": "Agent chưa sẵn sàng. Hãy thử lại sau ít phút.",
  "chat.voice.providerUnavailable":
    "Chưa thể bắt đầu trò chuyện bằng giọng nói. Hãy thử lại sau ít phút hoặc tiếp tục chat bằng chữ.",
  "chat.voice.usageLimit":
    "Bạn đã dùng hết hạn mức chat của gói nên cuộc trò chuyện giọng nói đã kết thúc. Xem gói của bạn để biết khi nào hạn mức đặt lại.",
  "chat.stopped":
    "Đã dừng phản hồi. Nội dung dở dang không được lưu vào lịch sử.",
  "chat.history": "Cuộc trò chuyện",
  "chat.messages": "Tin nhắn",
  "chat.loadingOlder": "Đang tải tin nhắn cũ...",
  "chat.scrollToBottom": "Về tin nhắn mới nhất",
  "chat.loadingChat": "Đang tải trò chuyện…",
  "chat.loadingHistory": "Đang tải cuộc trò chuyện…",
  "chat.historyFailed": "Không thể tải lịch sử trò chuyện.",
  "chat.noHistory": "Chưa có cuộc trò chuyện nào.",
  "chat.olderThreads": "Cuộc trò chuyện cũ hơn",
  "chat.recentThreads": "Về gần đây",
  "chat.olderMessages": "Tải tin nhắn cũ hơn",
  "chat.retry": "Thử lại",
  "chat.modelsFailed": "Không thể tải danh sách mô hình.",
  "chat.noModels":
    "Gán mô hình Chat đang bật cho agent này để bắt đầu trò chuyện.",
  "chat.copy": "Sao chép tin nhắn",
  "chat.copied": "Đã sao chép",
  "chat.copyFailed": "Không thể sao chép tin nhắn.",
  "chat.popup.open": "Mở chat nhanh",
  "chat.popup.move":
    "Bấm để chat. Kéo để di chuyển, hoặc dùng Alt + phím mũi tên.",
  "chat.popup.minimize": "Thu gọn chat",
  "chat.emptyTitle": "Bạn muốn bắt đầu từ đâu?",
  "chat.emptyDescription": "Chọn agent, sau đó gửi câu hỏi hoặc nhiệm vụ.",
  "chat.placeholder": "Nhắn tin cho agent...",
  "chat.composerDisclaimer":
    "Lumora Chat có thể mắc lỗi. Hãy kiểm tra thông tin quan trọng.",
  "chat.send": "Gửi tin nhắn",
  "chat.plugins.button": "Dùng plugin",
  "chat.plugins.label": "Plugin",
  "chat.plugins.title": "Plugin của agent này",
  "chat.plugins.none": "Chưa có plugin nào cho cuộc trò chuyện này.",
  "chat.plugins.connectFirst": "Cần kết nối trong Cài đặt › Plugin trước",
  "chat.plugins.connect": "Kết nối",
  "chat.plugins.picked": "Đã chọn",
  "chat.plugins.manage": "Quản lý plugin của bạn",
  "chat.plugins.pickedList": "Plugin cho tin nhắn này",
  "chat.plugins.remove": "Bỏ plugin",
  "chat.plugins.turnOn": "Bật",
  "chat.plugins.allowHere": "Cho phép ở agent này",
  "chat.plugins.blocked": "Agent này chưa cho dùng plugin riêng",
  "chat.plugins.off": "Đang tắt trong Cài đặt › Plugin",
  "chat.plugins.mine": "Plugin của bạn",
  "chat.loadingAgents": "Đang tải agent…",
  "chat.loadFailed": "Không thể tải danh sách agent.",
  "chat.noReadyAgents":
    "Chưa có agent nào sẵn sàng để trò chuyện. Quản trị viên tạo và bật agent trong mục AI và agent.",
  "chat.sendFailed": "Không thể gửi tin nhắn. Vui lòng thử lại.",
  "chat.codeRunFailed":
    "Lần chạy code bị lỗi hoặc bị ngắt giữa chừng. Hãy thử lại hoặc chia yêu cầu thành bước nhỏ hơn.",
  "chat.modelBusy":
    "Model đang quá tải (đã chạm giới hạn tốc độ). Đợi khoảng một phút rồi thử lại.",
  "chat.sending": "Đang gửi…",
  "chat.role.user": "Bạn",
  "chat.role.assistant": "Agent",
  "chat.today": "Hôm nay",
  "chat.yesterday": "Hôm qua",
  "workspace.inbox": "Trò chuyện",
  "workspace.search": "Tìm agent và nhóm",
  "workspace.agents": "Agent",
  "workspace.groups": "Nhóm",
  "workspace.newGroup": "Nhóm mới",
  "workspace.loadingAgents": "Đang tải agent…",
  "workspace.agentsFailed": "Không thể tải danh sách agent.",
  "workspace.noAgents": "Chưa có agent nào sẵn sàng để trò chuyện.",
  "workspace.loadingGroups": "Đang tải nhóm…",
  "workspace.groupsFailed": "Không thể tải danh sách nhóm.",
  "workspace.noGroups":
    "Chưa có nhóm nào. Tạo nhóm để trò chuyện cùng lúc với nhiều agent.",
  "workspace.noResults": "Không có agent hoặc nhóm nào khớp với “{query}”.",
  "workspace.memberCount": "{count} thành viên",
  "workspace.coordinatorBadge": "Điều phối: {name}",
  "workspace.back": "Quay lại danh sách",
  "workspace.aiLabel": "AI",
  "groupChat.loading": "Đang tải nhóm…",
  "groupChat.notFound":
    "Nhóm này không tồn tại hoặc bạn không còn quyền truy cập.",
  "groupChat.loadFailed": "Không thể tải nhóm.",
  "groupChat.loadingMessages": "Đang tải tin nhắn…",
  "groupChat.messagesFailed": "Không thể tải tin nhắn.",
  "groupChat.conversationNotFound": "Cuộc trò chuyện này không còn tồn tại.",
  "groupChat.emptyTitle": "Bắt đầu trò chuyện với {name}",
  "groupChat.emptyDescription":
    "Hãy mô tả việc bạn cần. Agent điều phối sẽ chia việc và giao cho thành viên phù hợp.",
  "groupChat.emptyHint": "Gõ @ để gửi riêng cho một thành viên.",
  "groupChat.settings": "Cài đặt nhóm",
  "groupChat.coordinator": "Điều phối",
  "groupChat.unknownAgent": "Agent",
  "groupChat.messages": "Tin nhắn nhóm",
  "groupChat.olderFailed": "Không thể tải tin nhắn cũ hơn.",
  "groupChat.loadOlder": "Tải tin nhắn cũ hơn",
  "groupChat.toAgent": "Gửi @{name}",
  "groupChat.assignmentLabel": "{from} giao việc cho {to}",
  "groupChat.kind.question": "Câu hỏi cho bạn",
  "groupChat.kind.final": "Tổng kết",
  "groupChat.kind.declined": "Từ chối nhiệm vụ",
  "groupChat.retry": "Thử lại",
  "groupChat.retryFailed": "Không thể chạy lại.",
  "groupChat.stopFailed": "Không thể dừng lượt chạy.",
  "groupChat.typing": "{agent} đang nhập",
  "groupChat.run.waitingForUser":
    "Agent điều phối cần câu trả lời của bạn để tiếp tục.",
  "groupChat.run.failed": "Nhóm chưa hoàn thành được yêu cầu này.",
  "groupChat.run.stopped": "Đã dừng lượt chạy.",
  "groupChat.run.reconnecting": "Đang kết nối lại…",
  "groupChat.archivedNotice":
    "Cuộc trò chuyện đã được lưu trữ. Hãy khôi phục để tiếp tục.",
  "groupChat.sendFailed": "Không gửi được tin nhắn. Hãy thử lại.",
  "groupChat.composer": "Nhắn cho nhóm",
  "groupChat.mentionPicker": "Thành viên nhóm",
  "groupChat.placeholder": "Nhắn cho nhóm, gõ @ để nhắc thành viên",
  "groupChat.send": "Gửi",
  "groupChat.characterCount": "{count}/{max}",
  "groupChat.history": "Cuộc trò chuyện của nhóm",
  "groupChat.newConversation": "Cuộc trò chuyện mới",
  "groupChat.noConversations": "Chưa có cuộc trò chuyện nào.",
  "groupChat.deleteConversationConfirm":
    "Xóa cuộc trò chuyện này cùng toàn bộ tin nhắn? Thao tác không thể hoàn tác.",
  "groupChat.deleteAllConversations": "Xóa tất cả cuộc trò chuyện",
  "groupChat.deleteAllConversationsConfirm":
    "Xóa toàn bộ cuộc trò chuyện của nhóm này cùng tất cả tin nhắn? Các phản hồi đang chạy sẽ bị dừng. Không thể hoàn tác.",
  "groupDialog.createTitle": "Tạo nhóm agent",
  "groupDialog.editTitle": "Cài đặt nhóm",
  "groupDialog.description":
    "Chọn các agent làm việc cùng nhau. Agent điều phối lập kế hoạch và giao việc cho thành viên.",
  "groupDialog.name": "Tên nhóm",
  "groupDialog.namePlaceholder": "VD: Nhóm ra mắt sản phẩm",
  "groupDialog.groupDescription": "Mô tả",
  "groupDialog.descriptionPlaceholder":
    "Nhóm này hỗ trợ việc gì (không bắt buộc)",
  "groupDialog.members": "Thành viên",
  "groupDialog.membersHint": "Đã chọn {count} · chọn từ 2 đến {max} agent",
  "groupDialog.coordinator": "Agent điều phối",
  "groupDialog.chooseCoordinator": "Chọn agent điều phối",
  "groupDialog.coordinatorHint":
    "Agent điều phối trao đổi với bạn, lập kế hoạch và giao việc cho các thành viên khác.",
  "groupDialog.rolesFromProfile":
    "Vai trò của mỗi agent lấy từ mục “Vai trò & chuyên môn” trong hồ sơ agent. Chỉnh sửa tại trang Agents.",
  "groupDialog.missingRoles":
    "Chưa mô tả vai trò: {names}. Agent điều phối có thể giao nhầm việc.",
  "groupDialog.save": "Lưu thay đổi",
  "groupDialog.create": "Tạo nhóm",
  "groupDialog.delete": "Xóa nhóm",
  "groupDialog.deleteTitle": "Xóa nhóm này?",
  "groupDialog.deleteConfirm":
    "Nhóm “{name}” và toàn bộ cuộc trò chuyện sẽ bị xóa. Thao tác không thể hoàn tác.",
  "groupDialog.saveFailed": "Không thể lưu nhóm.",
  "groupDialog.deleteFailed": "Không thể xóa nhóm.",
  "groupDialog.error.nameRequired": "Hãy nhập tên nhóm.",
  "groupDialog.error.nameTooLong": "Tối đa {max} ký tự.",
  "groupDialog.error.descriptionTooLong": "Tối đa {max} ký tự.",
  "groupDialog.error.membersRange": "Hãy chọn từ 2 đến {max} agent.",
  "groupDialog.error.coordinatorMissing":
    "Hãy chọn agent điều phối trong số thành viên đã chọn.",
  "settings.notifications": "Thông báo",
  "settings.notificationsDescription": "Chọn nội dung cập nhật bạn muốn nhận.",
  "settings.emailSummary": "Tổng kết hoạt động qua email",
  "settings.emailSummaryDescription":
    "Tóm tắt ngắn về hoạt động trong workspace.",
  "settings.productAnnouncements": "Thông báo sản phẩm",
  "settings.productAnnouncementsDescription":
    "Tính năng mới và ghi chú phát hành.",
  "settings.notIssued": "Đã cấp trong memory",
  "settings.uiSessionOnly": "Chỉ trong memory",
  "settings.securityNotice":
    "Vai trò của bạn chỉ có quyền xem cài đặt bảo mật. Liên hệ quản trị viên nếu cần thay đổi.",
  "settings.twoFactorTitle": "Xác thực hai lớp",
  "settings.twoFactorDescription":
    "Tăng cường bảo vệ tài khoản bằng mã từ ứng dụng xác thực.",
  "settings.twoFactorEnabled": "Đã bật",
  "settings.twoFactorDisabled": "Chưa bật",
  "settings.twoFactorEnable": "Bật xác thực hai lớp",
  "settings.twoFactorDisable": "Tắt xác thực hai lớp",
  "settings.twoFactorLoading": "Đang tải...",
  "settings.twoFactorRetry": "Thử lại",
  "settings.twoFactorUnavailable": "Không khả dụng",
  "settings.twoFactorSetupTitle": "Thiết lập xác thực hai lớp",
  "settings.twoFactorSetupInstructions":
    "Quét mã QR bằng ứng dụng xác thực hoặc nhập thủ công khóa thiết lập.",
  "settings.twoFactorManualKey": "Khóa thiết lập thủ công",
  "settings.twoFactorCopy": "Sao chép",
  "settings.twoFactorCopied": "Đã sao chép",
  "settings.twoFactorCopyFailed": "Không thể sao chép khóa thiết lập.",
  "settings.twoFactorCode": "Mã xác minh gồm 6 chữ số",
  "settings.twoFactorEnableConfirm": "Xác minh và bật",
  "settings.twoFactorDisableTitle": "Tắt xác thực hai lớp",
  "settings.twoFactorDisableInstructions":
    "Nhập mã hiện tại từ ứng dụng xác thực để xác nhận.",
  "settings.twoFactorDisableConfirm": "Xác nhận và tắt",
  "settings.twoFactorCancel": "Hủy",
  "settings.twoFactorInvalidCode":
    "Mã xác minh không đúng, đã hết hạn hoặc challenge đã hết hạn. Hãy đăng nhập lại nếu cần.",
  "settings.twoFactorStatusLoadError": "Không thể tải trạng thái bảo mật.",
  "settings.twoFactorSetupError":
    "Không thể bắt đầu thiết lập xác thực hai lớp.",
  "settings.twoFactorGenericError": "Không thể cập nhật cài đặt bảo mật.",
  "settings.twoFactorLoginTitle": "Xác minh danh tính",
  "settings.twoFactorLoginDescription":
    "Nhập mã 6 chữ số từ ứng dụng xác thực. Thử thách đăng nhập sẽ sớm hết hạn.",
  "settings.twoFactorVerify": "Xác minh",
  "settings.twoFactorVerifying": "Đang xác minh...",
  "settings.twoFactorBackToLogin": "Quay lại đăng nhập bằng mật khẩu",
  "settings.sessionStarted": "Phiên bắt đầu lúc {time}",
  "settings.apiTarget": "API mục tiêu",
  "settings.profileTodoShort": "Bạn có thể sửa thông tin ở trang hồ sơ.",
  "settings.accountDetails": "Thông tin hồ sơ tài khoản của bạn.",
  "settings.notificationsPrompt": "Chọn nội dung cập nhật bạn muốn nhận.",
  "settings.emailSummaryLabel": "Tổng kết hoạt động qua email",
  "settings.emailSummaryHelp": "Tóm tắt ngắn về hoạt động trong workspace.",
  "settings.productAnnouncementsLabel": "Thông báo sản phẩm",
  "settings.productAnnouncementsHelp": "Tính năng mới và ghi chú phát hành.",
  "settings.securityBoundary": "Ranh giới bảo mật đã xác thực",
  "dashboard.quick.heading": "Thao tác nhanh",
  "dashboard.metric.trend.sessions": "-2.4%",
  "settings.title": "Cài đặt",
  "settings.subtitle": "Quản lý hồ sơ, tùy chọn và bảo mật phiên làm việc.",
  "settings.general": "Chung",
  "settings.profile": "Hồ sơ",
  "settings.language": "Ngôn ngữ",
  "settings.security": "Bảo mật và phiên",
  "shell.collapseNavigation": "Thu gọn điều hướng",
  "shell.expandNavigation": "Mở rộng điều hướng",
  "nav.tenants": "Tenant",
  "nav.notifications": "Thông báo",
  "nav.statistics": "Thống kê",
  "statistics.title": "Thống kê",
  "statistics.period": "Khoảng thời gian",
  "statistics.days": "{days} ngày",
  "statistics.kpi.aiRequests": "Lượt dùng AI",
  "statistics.kpi.activeUsers": "Người dùng AI",
  "statistics.kpi.cost": "Chi phí model ước tính",
  "statistics.kpi.newMembers": "Thành viên mới",
  "statistics.costHint": "Ước tính theo giá từng model, chưa gồm thuế.",
  "statistics.change": "{change} so với {days} ngày trước",
  "statistics.noPrevious": "Kỳ trước chưa có số liệu",
  "statistics.daily.title": "Lượt dùng AI mỗi ngày",
  "statistics.daily.description":
    "Mỗi lần agent gọi model: trả lời chat, giọng nói, đánh giá và tính năng sản phẩm.",
  "statistics.daily.empty": "Chưa có lượt dùng AI trong khoảng này.",
  "statistics.topAgents": "Agent được dùng nhiều nhất",
  "statistics.topPeople": "Người dùng AI nhiều nhất",
  "statistics.requestsShort": "{count} lượt",
  "statistics.deletedAgent": "Agent đã xoá",
  "statistics.unknownPerson": "Người dùng đã xoá",
  "statistics.noTop": "Chưa có dữ liệu.",
  "statistics.members.title": "Thành viên theo gói",
  "statistics.members.description": "{count} thành viên đang hoạt động",
  "statistics.plan.free": "Miễn phí",
  "statistics.support.title": "Yêu cầu hỗ trợ",
  "statistics.support.waiting": "Đang chờ",
  "statistics.support.opened": "Gửi trong kỳ",
  "statistics.support.closed": "Đóng trong kỳ",
  "statistics.support.open": "Mở quản lý trợ giúp",
  "statistics.loadFailed": "Không tải được thống kê.",
  "dashboard.aiActivity.title": "Hoạt động AI",
  "dashboard.aiActivity.description":
    "Lượt dùng model trong workspace {days} ngày qua.",
  "dashboard.aiActivity.open": "Xem thống kê",
  "agents.page.channels": "Kênh",
  "nav.inbox": "Hộp thư khách hàng",
  "notifications.customerHandoffTitle": "{customer} cần người hỗ trợ",
  "notifications.channelConnectedTitle": "{page} đã kết nối với {agent}",
  "channels.title": "Kênh nhắn tin",
  "channels.description":
    "Agent trả lời khách hàng trên Telegram và Facebook Messenger. Khi khách cần người, cuộc trò chuyện chuyển sang Hộp thư khách hàng.",
  "channels.connect": "Kết nối kênh",
  "channels.empty":
    "Chưa có kênh nào. Kết nối một bot Telegram hoặc một Facebook Page để agent trả lời khách.",
  "channels.kind.Telegram": "Telegram",
  "channels.kind.Messenger": "Messenger",
  "channels.enabled": "Đang bật",
  "channels.paused": "Tạm dừng",
  "channels.lastEvent": "Tin gần nhất {time}",
  "channels.noEvents": "Chưa có tin nhắn",
  "channels.owner": "Người kết nối: {name}",
  "channels.lastError": "Lỗi gửi gần nhất: {error}",
  "channels.handoff": "Chuyển cho",
  "channels.handoffEveryone": "Mọi người dùng hộp thư",
  "channels.pause": "Tạm dừng",
  "channels.resume": "Bật lại",
  "channels.remove": "Gỡ kênh",
  "channels.actions": "Thao tác kênh",
  "channels.saved": "Đã lưu",
  "channels.saveFailed": "Không lưu được kênh.",
  "channels.removed": "Đã gỡ kênh",
  "channels.loadFailed": "Không tải được danh sách kênh.",
  "channels.safety":
    "Trên kênh, agent chỉ dùng tri thức của nó và tìm kiếm web: không đọc dữ liệu ontology, không chạy hành động hay plugin, không ghi nhớ khách. Agent chạy bằng quyền và hạn mức AI của người kết nối kênh.",
  "channels.removeTitle": "Gỡ {name}?",
  "channels.removeDescription":
    "Agent ngừng trả lời trên kênh này, và các cuộc trò chuyện của kênh bị xoá.",
  "channels.connected": "Đã kết nối {name}",
  "channels.dialog.title": "Kết nối kênh",
  "channels.dialog.description":
    "Chọn ứng dụng và dán token. Token được mã hoá và không hiển thị lại.",
  "channels.dialog.app": "Ứng dụng",
  "channels.unavailable.telegram":
    "Máy chủ chưa có địa chỉ công khai để nhận tin Telegram.",
  "channels.unavailable.messenger":
    "Máy chủ chưa cấu hình Messenger (app secret và verify token của app Meta).",
  "channels.telegram.step1": "Trên Telegram, mở @BotFather và gửi /newbot.",
  "channels.telegram.step2":
    "Đặt tên và username cho bot (kết thúc bằng “bot”).",
  "channels.telegram.step3":
    "Chép token BotFather gửi lại (dạng 123456789:AA…) và dán vào bên dưới.",
  "channels.messenger.step1":
    "Trong Meta for Developers, quản trị máy chủ đặt webhook Messenger của app là địa chỉ bên dưới và đăng ký sự kiện messages.",
  "channels.messenger.step2":
    "Tạo Page access token cho Page của bạn trong phần Messenger của app.",
  "channels.messenger.step3":
    "Nhập ID của Page (trong phần Giới thiệu của Page) và token bên dưới.",
  "channels.messenger.webhook": "Địa chỉ webhook:",
  "channels.messenger.pageId": "ID của Page",
  "channels.telegram.token": "Token của bot",
  "channels.messenger.token": "Page access token",
  "channels.invalidPageId": "ID của Page chỉ gồm chữ số.",
  "channels.invalidToken": "Token không đúng dạng của ứng dụng này.",
  "channels.tokenHint": "Token được kiểm tra với ứng dụng khi kết nối.",
  "channels.link.mode": "Cách kết nối",
  "channels.link.modeLink": "Gửi link cho khách",
  "channels.link.modePaste": "Dán token",
  "channels.link.intro":
    "Gửi link này cho chủ Page. Họ đăng nhập Facebook và chọn Page của mình; bạn không cần mật khẩu hay token của họ.",
  "channels.link.create": "Tạo link kết nối",
  "channels.link.reconnect": "Tạo link kết nối lại",
  "channels.link.reconnectNote":
    "Agent này đã có Page. Link mới chỉ kết nối lại đúng Page đó và thay quyền truy cập; hội thoại và cài đặt được giữ nguyên.",
  "channels.link.urlLabel": "Link kết nối",
  "channels.link.copy": "Sao chép link",
  "channels.link.copied": "Đã sao chép link",
  "channels.link.copyFailed":
    "Không sao chép được link. Hãy chọn và sao chép thủ công.",
  "channels.link.expires": "Dùng được một lần, đến {time}.",
  "channels.link.shownOnce":
    "Link chỉ hiện lần này. Nếu làm mất, hãy tạo link mới; link cũ sẽ ngừng hoạt động.",
  "channels.link.pending": "Đang chờ khách kết nối",
  "channels.link.pendingDetail": "Link của {name}, dùng được đến {time}",
  "channels.link.revoke": "Thu hồi",
  "channels.link.revoked": "Đã thu hồi link",
  "channels.link.failed": "Không tạo được link.",
  "channels.link.unavailable":
    "Máy chủ chưa thiết lập kết nối bằng Facebook. Hãy dán token.",
  "channels.link.done": "Xong",
  "inbox.title": "Hộp thư khách hàng",
  "inbox.filters": "Cuộc trò chuyện",
  "inbox.filter.needsPerson": "Cần người",
  "inbox.filter.agent": "Agent đang trả lời",
  "inbox.filter.closed": "Đã đóng",
  "inbox.filter.all": "Tất cả",
  "inbox.search": "Tìm khách hoặc tin nhắn",
  "inbox.loadFailed": "Không tải được hộp thư.",
  "inbox.emptyNeedsPerson": "Không có khách nào đang chờ người.",
  "inbox.empty": "Không có cuộc trò chuyện nào.",
  "inbox.pick": "Chọn một cuộc trò chuyện để xem.",
  "inbox.waiting": "Đang chờ trả lời",
  "inbox.back": "Danh sách",
  "inbox.sendFailed": "Không gửi được tin nhắn.",
  "inbox.status.Agent": "Agent đang trả lời",
  "inbox.status.Human": "Người đang xử lý",
  "inbox.status.Closed": "Đã đóng",
  "inbox.assignee": "phụ trách: {name}",
  "inbox.reason": "Lý do chuyển: {reason}",
  "inbox.takeOver": "Tiếp quản",
  "inbox.returnToAgent": "Trả lại cho agent",
  "inbox.close": "Đóng",
  "inbox.windowClosed":
    "Messenger chỉ cho trả lời trong 24 giờ sau tin cuối của khách.",
  "inbox.reply": "Trả lời",
  "inbox.replyPlaceholder": "Nhập câu trả lời…",
  "inbox.replyHint": "Gửi trả lời sẽ tạm dừng agent trong cuộc trò chuyện này.",
  "inbox.lastCustomerMessage": "Tin cuối của khách {time}",
  "inbox.send": "Gửi",
  "inbox.author.customer": "Khách",
  "inbox.author.agent": "Agent",
  "inbox.author.staff": "Nhân viên",
  "inbox.failed": "Không gửi được",
  "inbox.failure.token":
    "kết nối kênh không còn hợp lệ (token bị đổi hoặc hết hạn), hãy kết nối lại kênh",
  "inbox.failure.blocked": "khách đã chặn hoặc không nhận tin từ kênh này",
  "inbox.failure.rateLimited":
    "gửi quá nhanh nên bị tạm chặn, thử lại sau ít phút",
  "inbox.failure.window":
    "đã quá 24 giờ từ tin cuối của khách, Messenger không cho trả lời nữa",
  "inbox.failure.network": "không kết nối được tới nền tảng, thử lại sau",
  "inbox.failure.rejected": "nền tảng từ chối tin nhắn",
  "inbox.attachment": "[Khách gửi tệp hoặc nhãn dán]",
  "inbox.attachmentPreview": "[Tệp đính kèm]",
  "inbox.fileNotKept.Unsupported":
    "không lưu: loại tệp này không mở được ở đây",
  "inbox.fileNotKept.TooLarge": "không lưu: lớn hơn 10 MB",
  "inbox.fileNotKept.Failed": "không lưu: tải về không thành công",
  "inbox.fileKind.photo": "Ảnh",
  "inbox.fileKind.file": "Tệp",
  "inbox.fileKind.sticker": "Nhãn dán",
  "inbox.fileKind.video": "Video",
  "inbox.fileKind.audio": "Âm thanh",
  "inbox.fileKind.voice": "Tin nhắn thoại",
  "inbox.handoff.agentAsked": "Agent đề nghị chuyển cho người",
  "inbox.handoff.empty": "Agent không đưa ra câu trả lời",
  "inbox.handoff.noModel": "Agent chưa có model để trả lời",
  "inbox.handoff.allowance": "Hạn mức AI của người kết nối kênh đã hết",
  "inbox.handoff.ownerAccess": "Người kết nối kênh không còn quyền dùng agent",
  "inbox.handoff.agentUnavailable": "Agent không còn hoạt động",
  "inbox.handoff.retries": "Agent không trả lời được sau nhiều lần thử",
  "inbox.handoff.failed": "Agent không trả lời được ({code})",
  "inbox.note.tookOver": "{name} đã tiếp quản",
  "inbox.note.returned": "{name} đã trả lại cho agent",
  "inbox.note.closed": "{name} đã đóng cuộc trò chuyện",
  "inbox.handoff.pageReply": "Có người trả lời từ hộp thư Page",
  "inbox.author.page": "Hộp thư Page",
  "inbox.customerFallback": "Khách {app} …{ref}",
  "nav.auditLogs": "Nhật ký kiểm toán",
  "profile.title": "Hồ sơ của tôi",
  "profile.fullName": "Họ và tên",
  "profile.unknownUser": "Người dùng đã xác thực",
  "profile.saved": "Đã cập nhật hồ sơ.",
  "profile.saveFailed": "Không thể cập nhật hồ sơ.",
  "profile.passwordTitle": "Đổi mật khẩu",
  "profile.passwordDescription": "Nhập mật khẩu hiện tại để đặt mật khẩu mới.",
  "profile.currentPassword": "Mật khẩu hiện tại",
  "profile.newPassword": "Mật khẩu mới",
  "profile.changePassword": "Đổi mật khẩu",
  "profile.passwordLength": "Mật khẩu mới phải có ít nhất 8 ký tự.",
  "profile.passwordSaved": "Đã đổi mật khẩu.",
  "profile.passwordFailed": "Không thể đổi mật khẩu.",
  "profile.signOutTitle": "Kết thúc phiên này",
  "profile.signOutDescription":
    "Đăng xuất khỏi Lumora trên thiết bị này. Bạn cần đăng nhập lại để quay lại.",
  "tenants.title": "Quản lý tenant",
  "tenants.subtitle":
    "Xem thông tin định danh, chế độ truy cập, thương hiệu và các bản ghi liên quan.",
  "tenants.createDescription":
    "Đặt tên tenant, chọn ai được đăng ký và thêm các tên miền mà tenant mở trên đó.",
  "tenants.loading": "Đang resolve tenant hiện tại…",
  "tenants.loadFailed": "Không thể resolve tenant hiện tại.",
  "tenants.resolveFallback":
    "Host này chưa ánh xạ tới tenant đang hoạt động. Đang hiển thị tenant đã chọn cho tài khoản này.",
  "tenants.retry": "Thử lại",
  "tenants.host": "Host hiện tại",
  "tenants.primaryDomain": "Domain chính",
  "tenants.tenantId": "Tenant ID",
  "tenants.notConfigured": "Chưa cấu hình",
  "tenants.membershipUnavailable":
    "Backend không trả về membership tenant đang hoạt động.",
  "tenants.membershipsTitle": "Các tenant của bạn",
  "tenants.membershipsDescription":
    "Chỉ chuyển giữa các membership đang hoạt động do backend trả về.",
  "tenants.current": "Hiện tại",
  "tenants.switch": "Chuyển",
  "tenants.search": "Tìm tenant",
  "tenants.listTitle": "Tenant",
  "tenants.overview": "Tổng quan",
  "tenants.backToList": "Quay lại danh sách tenant",
  "tenants.listEmpty": "Không có tenant phù hợp với tìm kiếm.",
  "tenants.emptyTitle": "Chưa chọn tenant",
  "tenants.emptyDescription":
    "Chọn tenant trong danh sách hoặc tạo tenant mới để bắt đầu.",
  "tenants.edit": "Chỉnh sửa tenant",
  "tenants.activate": "Kích hoạt",
  "tenants.deactivate": "Vô hiệu hóa",
  "tenants.accessPublicHelp":
    "Mọi người có thể đăng ký trên các domain đã cấu hình của tenant này.",
  "tenants.accessPrivateHelp":
    "Chỉ người dùng có membership đang hoạt động mới có thể đăng nhập.",
  "tenants.registrationPrivate":
    "Tenant này ở chế độ riêng tư. Hãy liên hệ quản trị viên nếu bạn cần quyền truy cập.",
  "tenants.registrationUnavailable":
    "Không thể tự đăng ký vì host này chưa được ánh xạ tới tenant Public đang hoạt động.",
  "tenants.resolvingTenant": "Đang kiểm tra quyền truy cập tenant…",
  "tenants.validationFailed": "Vui lòng kiểm tra thông tin tenant và thử lại.",
  "tenants.saveFailed": "Không thể lưu tenant.",
  "tenants.tenantCreated": "Đã tạo tenant.",
  "tenants.tenantUpdated": "Đã cập nhật tenant.",
  "tenants.tenantDeactivated": "Đã vô hiệu hóa tenant.",
  "tenants.domainSection": "Domain",
  "tenants.addDomain": "Thêm domain",
  "tenants.hostName": "Tên host",
  "tenants.domainEmpty": "Chưa cấu hình domain nào.",
  "tenants.domainAdded": "Đã thêm domain.",
  "tenants.domainUpdated": "Đã cập nhật domain.",
  "tenants.domainRemoved": "Đã xóa domain.",
  "tenants.domainSaveFailed": "Không thể lưu domain.",
  "tenants.removeDomain": "Xóa domain",
  "tenants.primary": "Chính",
  "tenants.setPrimary": "Đặt làm domain chính",
  "tenants.membersSection": "Membership",
  "tenants.addMember": "Thêm thành viên",
  "tenants.accountDeactivated": "Tài khoản đã vô hiệu hóa",
  "tenants.membersAdded": "Đã thêm {count} người.",
  "tenants.addMembersCount": "Thêm {count}",
  "tenants.noCandidates": "Không tìm thấy tài khoản nào.",
  "tenants.searchAccounts": "Tìm tài khoản theo tên hoặc email…",
  "tenants.addPeople": "Thêm người",
  "tenants.memberEmail": "Email của người dùng hiện có",
  "tenants.memberEmpty": "Chưa có membership nào.",
  "tenants.memberAdded": "Đã thêm thành viên.",
  "tenants.memberUpdated": "Đã cập nhật membership.",
  "tenants.memberRemoved": "Đã xóa thành viên.",
  "tenants.memberSaveFailed": "Không thể cập nhật membership này.",
  "tenants.invited": "Đã mời",
  "tenants.suspended": "Tạm ngưng",
  "tenants.removed": "Đã xóa",
  "tenants.defaultTenant": "Mặc định",
  "tenants.makeDefault": "Đặt làm mặc định",
  "tenants.suspend": "Tạm ngưng",
  "tenants.activateMember": "Kích hoạt membership",
  "tenants.removeMember": "Xóa thành viên",
  "tenants.pendingVerification": "Đang chờ người dùng xác minh email.",
  "tenants.verified": "Đã xác minh",
  "tenants.unverified": "Chưa xác minh",
  "tenants.confirmDeactivateTitle": "Vô hiệu hóa tenant?",
  "tenants.confirmDeactivateDescription":
    "Thao tác này chặn đăng nhập và truy cập tenant cho đến khi tenant được kích hoạt lại.",
  "tenants.confirmDeactivate": "Vô hiệu hóa tenant",
  "tenants.create": "Tạo tenant",
  "tenants.name": "Tên",
  "tenants.slug": "Slug",
  "tenants.displayName": "Tên hiển thị",
  "tenants.description": "Mô tả",
  "tenants.accessMode": "Chế độ truy cập",
  "tenants.logo": "Logo tenant",
  "tenants.logoContainer": "Blob container của logo",
  "tenants.logoBlobName": "Tên blob logo",
  "tenants.primaryColor": "Màu chính",
  "tenants.metadata": "JSON metadata",
  "tenants.metadataHint":
    "JSON object tùy chọn được lưu trong metadata của tenant.",
  "tenants.agentTab": "Agent",
  "tenants.agentLoading": "Đang tải cài đặt agent…",
  "tenants.agentLoadFailed": "Không tải được cài đặt agent.",
  "tenants.agentRetry": "Thử lại",
  "tenants.agentSaveFailed": "Không lưu được. Hãy thử lại.",
  "tenants.agentCategories": "Danh mục agent",
  "tenants.agentCategoriesHint":
    "Các danh mục để xếp agent của tenant này, theo thứ tự hiển thị.",
  "tenants.agentNoCategories":
    "Chưa có danh mục. Agent sẽ không thuộc danh mục nào.",
  "tenants.agentCategoryName": "Tên danh mục",
  "tenants.agentCount": "{count} agent",
  "tenants.agentNew": "Mới",
  "tenants.agentMoveUp": "Đưa lên",
  "tenants.agentMoveDown": "Đưa xuống",
  "tenants.agentNewCategory": "Tên danh mục mới",
  "tenants.agentAdd": "Thêm",
  "tenants.agentRemovedWarning": "{count} agent sẽ không còn danh mục.",
  "tenants.agentUnsaved": "Có thay đổi chưa lưu.",
  "tenants.agentDiscard": "Huỷ thay đổi",
  "tenants.agentSaveCategories": "Lưu danh mục",
  "tenants.agentFunctions": "Công cụ của agent",
  "tenants.agentFunctionsHint":
    "Các tool mà agent của tenant này được gọi. Tool bị tắt ở đây vẫn nằm trong agent nhưng sẽ không được dùng nữa.",
  "tenants.agentNoFunctions": "Không có tool nào được cung cấp.",
  "tenants.agentAllowAll": "Cho phép mọi tool, kể cả tool thêm sau này",
  "tenants.agentNoToolsWarning":
    "Không chọn tool nào thì agent chỉ trả lời dựa trên hướng dẫn.",
  "tenants.agentFunctionsUnsaved": "Có thay đổi chưa lưu.",
  "tenants.agentSaveFunctions": "Lưu tool",
  "tenants.agentTooMany": "Mỗi tenant tối đa 50 danh mục.",
  "tenants.agentNameInvalid": "Mỗi danh mục cần có tên, tối đa 60 ký tự.",
  "tenants.agentNameDuplicate": "Mỗi tên danh mục chỉ dùng một lần.",
  "agents.categoryNone": "Không có danh mục",
  "agents.functionNotOffered": "không còn được cung cấp",
  "nav.departments": "Phòng ban",
  "nav.emailTemplates": "Mẫu email",
  "profile.avatar": "Ảnh đại diện",
  "branding.upload": "Tải ảnh lên",
  "branding.replace": "Thay ảnh",
  "branding.remove": "Gỡ ảnh",
  "branding.avatarHint": "PNG, JPEG hoặc WebP. Bạn tự chọn vùng ảnh hiển thị.",
  "branding.logoHint": "PNG, JPEG hoặc WebP, nên có nền trong suốt.",
  "branding.unsupported": "Hãy chọn ảnh PNG, JPEG hoặc WebP.",
  "branding.crop.title": "Căn chỉnh ảnh đại diện",
  "branding.crop.description":
    "Kéo để di chuyển ảnh và dùng thanh trượt để phóng to. Vòng tròn là phần người khác nhìn thấy.",
  "branding.crop.area":
    "Vùng ảnh. Dùng phím mũi tên để di chuyển, + hoặc − để phóng to, thu nhỏ.",
  "branding.crop.zoom": "Thu phóng",
  "branding.crop.zoomIn": "Phóng to",
  "branding.crop.zoomOut": "Thu nhỏ",
  "branding.crop.save": "Lưu ảnh",
  "branding.tooLarge": "Ảnh vẫn quá lớn sau khi thu nhỏ (tối đa 1 MB).",
  "branding.uploadFailed": "Không tải ảnh lên được.",
  "branding.removeFailed": "Không gỡ ảnh được.",
  "tenants.hostNames": "Tên miền",
  "tenants.hostNamesHelp":
    "Mọi địa chỉ dùng để mở workspace này, ví dụ localhost và staging. Tên miền đầu tiên là tên miền chính. Có thể thêm sau ở tab Domains.",
  "tenants.hostNamesInvalid":
    "Mỗi tên miền phải có dạng staging.example.com hoặc localhost.",
  "tenants.primaryIs": "Chính: {host}",
  "tenants.emailLanguage": "Ngôn ngữ email",
  "tenants.emailLanguageHelp":
    "Email gửi cho người trong workspace dùng ngôn ngữ này nếu mẫu đã được dịch, nếu không thì dùng tiếng Anh.",
  "departments.subtitle":
    "Chia người trong workspace thành các phòng ban; một người có thể thuộc nhiều phòng ban.",
  "departments.create": "Thêm phòng ban",
  "departments.createTitle": "Thêm phòng ban",
  "departments.editTitle": "Sửa phòng ban",
  "departments.editorDescription":
    "Phòng ban có thể nằm dưới một phòng ban khác, nhiều cấp tuỳ ý.",
  "departments.name": "Tên",
  "departments.nameRequired": "Hãy nhập tên.",
  "departments.parent": "Phòng ban cấp trên",
  "departments.topLevel": "Không có (cấp cao nhất)",
  "departments.description": "Mô tả",
  "departments.saveFailed": "Không lưu được phòng ban.",
  "departments.saved": "Đã lưu phòng ban.",
  "departments.deleted": "Đã xoá phòng ban.",
  "departments.deleteFailed": "Không xoá được phòng ban.",
  "departments.deleteHint":
    "{count} thành viên sẽ được gỡ khỏi phòng ban; họ vẫn ở trong workspace. Agent, ontology và luật hỗ trợ đang chia sẻ cho phòng ban này sẽ không còn chia sẻ cho họ nữa.",
  "departments.deleteHasChildren":
    "Hãy chuyển hoặc xoá các phòng ban con trước",
  "departments.edit": "Chỉnh sửa",
  "departments.addChild": "Thêm phòng ban con",
  "departments.addMembers": "Thêm người",
  "departments.addMembersTitle": "Thêm người vào {name}",
  "departments.addMembersDescription":
    "Tìm thành viên của workspace và chọn bao nhiêu người cũng được.",
  "departments.addCount": "Thêm {count} người",
  "departments.addFailed": "Không thêm được những người này.",
  "departments.membersAdded": "Đã thêm {count} người.",
  "departments.searchPeople": "Tìm theo tên hoặc email",
  "departments.searchMembers": "Tìm thành viên",
  "departments.selected": "Người đã chọn",
  "departments.unselect": "Bỏ chọn",
  "departments.noMatches": "Không có ai khớp tìm kiếm.",
  "departments.everyoneAdded":
    "Mọi người đều đã có phòng ban. Bật công tắc phía trên để chuyển người sang.",
  "departments.noMembers": "Phòng ban chưa có ai.",
  "departments.empty": "Chưa có phòng ban nào.",
  "departments.startHint": "Tạo phòng ban đầu tiên để bắt đầu chia nhóm.",
  "departments.loadFailed": "Không tải được phòng ban.",
  "departments.retry": "Thử lại",
  "departments.memberCount": "{count} thành viên",
  "departments.childCount": "{count} phòng ban con",
  "departments.person": "Người",
  "departments.addedAt": "Ngày thêm",
  "departments.removeMember": "Gỡ khỏi phòng ban",
  "departments.removeConfirm":
    "{person} sẽ rời {name}; họ vẫn ở trong workspace và các phòng ban khác.",
  "departments.remove": "Gỡ",
  "departments.removeFailed": "Không gỡ được người này.",
  "emailTemplates.subtitle":
    "Mọi email Lumora gửi, theo từng ngôn ngữ, cùng phiên bản riêng của workspace này.",
  "emailTemplates.scope": "Mẫu áp dụng cho",
  "emailTemplates.scopeTenant": "Workspace này",
  "emailTemplates.scopeDefault": "Mặc định nền tảng",
  "emailTemplates.scopeTenantHint":
    "Thay đổi ở đây chỉ áp dụng cho workspace này. Ngôn ngữ chưa sửa sẽ dùng mặc định của nền tảng.",
  "emailTemplates.scopeDefaultHint":
    "Mẫu mặc định mọi workspace dùng khi chưa có phiên bản riêng.",
  "emailTemplates.search": "Tìm mẫu email",
  "emailTemplates.template": "Mẫu",
  "emailTemplates.languages": "Ngôn ngữ",
  "emailTemplates.status": "Trạng thái",
  "emailTemplates.lastModified": "Sửa lần cuối",
  "emailTemplates.open": "Mở",
  "emailTemplates.noMatches": "Không có mẫu nào khớp tìm kiếm.",
  "emailTemplates.loadFailed": "Không tải được mẫu email.",
  "emailTemplates.retry": "Thử lại",
  "emailTemplates.customisedCount": "{count} ngôn ngữ đã tuỳ chỉnh",
  "emailTemplates.draftCount": "{count} bản nháp chưa xuất bản",
  "emailTemplates.usesDefault": "Dùng mặc định nền tảng",
  "emailTemplates.usesBuiltIn": "Dùng nội dung có sẵn",
  "emailTemplates.unpublishedChanges": "có thay đổi chưa xuất bản",
  "emailTemplates.state.BuiltIn": "Có sẵn",
  "emailTemplates.state.Inherited": "Mặc định",
  "emailTemplates.state.Draft": "Bản nháp",
  "emailTemplates.state.Published": "Đã xuất bản",
  "emailTemplates.back": "Quay lại mẫu email",
  "emailTemplates.useDefault": "Dùng mặc định",
  "emailTemplates.useDefaultHint":
    "Phiên bản {language} riêng của workspace và lịch sử của nó sẽ bị xoá; email sẽ dùng lại mặc định nền tảng.",
  "emailTemplates.usingDefault": "Ngôn ngữ này đã dùng lại mặc định.",
  "emailTemplates.discard": "Huỷ thay đổi",
  "emailTemplates.saveDraft": "Lưu nháp",
  "emailTemplates.publish": "Xuất bản",
  "emailTemplates.draftSaved": "Đã lưu nháp.",
  "emailTemplates.published": "Đã xuất bản. Email mới sẽ dùng phiên bản này.",
  "emailTemplates.draftDiscarded": "Đã huỷ bản nháp.",
  "emailTemplates.restored":
    "Phiên bản đã được đưa vào bản nháp; hãy xuất bản để dùng.",
  "emailTemplates.saveFailed": "Không lưu được mẫu email.",
  "emailTemplates.unsaved": "Có thay đổi chưa lưu",
  "emailTemplates.workspaceLanguage":
    "Email của workspace này được gửi bằng {language} nếu đã có bản dịch.",
  "emailTemplates.languageHint":
    "Email được gửi bằng ngôn ngữ email của workspace nếu đã dịch, nếu không thì bằng tiếng Anh.",
  "emailTemplates.tabContent": "Nội dung",
  "emailTemplates.tabPreview": "Xem trước & gửi thử",
  "emailTemplates.tabVersions": "Lịch sử phiên bản",
  "emailTemplates.inheritedHint":
    "Ngôn ngữ này đang dùng mặc định nền tảng. Khi lưu sẽ tạo phiên bản riêng cho workspace.",
  "emailTemplates.builtInHint":
    "Ngôn ngữ này vẫn đang dùng nội dung có sẵn của Lumora.",
  "emailTemplates.subject": "Tiêu đề",
  "emailTemplates.preheader": "Dòng xem trước",
  "emailTemplates.preheaderHint":
    "Dòng hộp thư hiển thị sau tiêu đề. Nếu để trống, hộp thư sẽ lấy những chữ đầu của nội dung.",
  "emailTemplates.body": "Nội dung",
  "emailTemplates.bodyHint":
    "Chỉ phần nội dung: bố cục chung sẽ thêm khung, thẻ, tên workspace và chân trang.",
  "emailTemplates.unknownVariables": "Không phải biến của email này: {names}",
  "emailTemplates.missingVariables": "Email phải có {names}",
  "emailTemplates.variables": "Biến",
  "emailTemplates.clickToInsert": "Bấm để chèn",
  "emailTemplates.mustAppear": "Bắt buộc có trong email",
  "emailTemplates.required": "Luôn có giá trị",
  "emailTemplates.optional": "Tuỳ chọn",
  "emailTemplates.desktop": "Máy tính",
  "emailTemplates.mobile": "Điện thoại",
  "emailTemplates.rerender": "Hiển thị lại",
  "emailTemplates.previewTitle": "Xem trước email",
  "emailTemplates.previewHint":
    "Được dựng bằng chính mã gửi email, với dữ liệu mẫu bên phải.",
  "emailTemplates.previewFailed": "Không hiển thị được bản xem trước.",
  "emailTemplates.sendTest": "Gửi thử",
  "emailTemplates.recipients": "Người nhận",
  "emailTemplates.addAddress": "Thêm địa chỉ…",
  "emailTemplates.testHint":
    "Tối đa 5 địa chỉ. Email thử là email thật dùng dữ liệu mẫu, có đánh dấu [Test].",
  "emailTemplates.deliveryNotConfigured":
    "Máy chủ này chưa cấu hình gửi email nên không gửi thử được. Bản xem trước vẫn dùng được.",
  "emailTemplates.sendTestButton": "Gửi thử",
  "emailTemplates.testSent": "Đã gửi thử đến {count} địa chỉ.",
  "emailTemplates.testFailed": "Không gửi thử được.",
  "emailTemplates.sampleData": "Dữ liệu mẫu",
  "emailTemplates.noVersions":
    "Ngôn ngữ này chưa có phiên bản nào được xuất bản.",
  "emailTemplates.version": "Phiên bản",
  "emailTemplates.publishedBy": "Người xuất bản",
  "emailTemplates.current": "Đang dùng",
  "emailTemplates.restoreToDraft": "Khôi phục vào nháp",
  "tenants.language.en": "Tiếng Anh",
  "emailTemplates.language.en": "Tiếng Anh",
  "tenants.language.vi": "Tiếng Việt",
  "emailTemplates.language.vi": "Tiếng Việt",
  "tenants.language.ja": "Tiếng Nhật",
  "emailTemplates.language.ja": "Tiếng Nhật",
  "tenants.language.ko": "Tiếng Hàn",
  "emailTemplates.language.ko": "Tiếng Hàn",
  "tenants.language.zh": "Tiếng Trung",
  "emailTemplates.language.zh": "Tiếng Trung",
  "emailTemplates.event.userInvited": "Lời mời vào workspace",
  "emailTemplates.event.emailVerification": "Mã xác thực email",
  "emailTemplates.event.passwordReset": "Mã đặt lại mật khẩu",
  "departments.includeAssigned":
    "Hiện cả người đang ở phòng ban khác (để chuyển sang)",
  "departments.currentlyIn": "Đang ở {name}",
  "departments.willTransfer":
    "{count} người sẽ được chuyển sang {name} và rời phòng ban hiện tại.",
  "departments.membersAddedMoved":
    "Đã thêm {count} người và chuyển {moved} người.",
  "departments.transfer": "Chuyển phòng ban",
  "departments.transferTitle": "Chuyển {person}",
  "departments.transferDescription":
    "Mỗi người chỉ thuộc một phòng ban; người này sẽ rời {name}.",
  "departments.transferTo": "Chuyển sang",
  "departments.chooseDepartment": "Chọn phòng ban",
  "departments.noOtherDepartments": "Chưa có phòng ban nào khác.",
  "departments.transferFailed": "Không chuyển được người này.",
  "departments.transferred": "Đã chuyển {person} sang {name}.",
  "tenants.members": "Thành viên",
  "tenants.agents": "Agent",
  "tenants.domains": "Tên miền",
  "tenants.jobs": "Tác vụ",
  "tenants.deleteBlocked":
    "Không thể xóa khi còn bản ghi liên quan: {members} thành viên, {agents} agent, {domains} tên miền, {jobs} tác vụ.",
  "tenants.deleteTitle": "Xóa tenant?",
  "tenants.deleteConfirm": "Xóa {name} khỏi workspace này?",
  "tenants.deleteReady": "Workspace này không có bản ghi liên quan.",
  "tenants.invalidMetadata": "Metadata phải là JSON hợp lệ.",
  "tenants.saved":
    "Thay đổi tenant được giữ trong workspace cho đến khi bật quản lý tenant.",
  "tenants.updated": "Cập nhật",
  "tenants.slugExists": "Slug này đã được sử dụng.",
  "agents.knowledgeFiles": "Tệp kiến thức",
  "agents.knowledgeDescription": "Thêm tài liệu tham khảo cho agent này.",
  "agents.uploadFiles": "Tải tệp lên",
  "agents.fileTypes": "PDF, Word, PowerPoint, Markdown, TXT và JSON",
  "agents.fileUploadApiNote":
    "Tệp được lưu riêng tư và Microsoft Foundry sẽ lập chỉ mục trước khi agent tra cứu.",
  "agents.knowledgeArchived":
    "Agent đã lưu trữ không thể thêm tệp kiến thức. Hãy khôi phục agent để thêm tệp.",
  "agents.fileUploadQueued": "Đã tải tệp lên. Foundry đang lập chỉ mục.",
  "agents.fileUploadFailed": "Không thể tải tệp lên.",
  "agents.fileListFailed": "Không thể tải trạng thái tệp kiến thức.",
  "agents.knowledgeDelete": "Gỡ bỏ",
  "agents.knowledgeDeleteNamed": "Gỡ {name} khỏi tri thức của agent",
  "agents.knowledgeDeleteTitle": "Gỡ tệp tri thức",
  "agents.knowledgeDeleteConfirm":
    "Agent sẽ không tìm kiếm trong tệp này nữa. Bản đính kèm trong cuộc trò chuyện vẫn được giữ.",
  "agents.knowledgeDeleteWhileIndexing":
    "Hãy chờ lập chỉ mục xong rồi mới gỡ tệp này.",
  "agents.knowledgeDeleteFailed": "Không thể gỡ tệp khỏi tri thức của agent.",
  "agents.noFiles": "Chưa thêm tệp kiến thức.",
  "agents.fileStatusUploaded": "Đã tải lên",
  "agents.fileStatusQueued": "Đang chờ",
  "agents.fileStatusIngesting": "Đang lập chỉ mục",
  "agents.fileStatusIndexed": "Sẵn sàng chat",
  "agents.fileStatusFailed": "Lập chỉ mục thất bại",
  "agents.fileStatusDeleted": "Đã xóa",
  "agents.fileFailure.upload":
    "Microsoft Foundry không nhận tệp. Quản trị viên cần kiểm tra quyền truy cập của Foundry, rồi tải tệp lên lại.",
  "agents.fileFailure.indexing":
    "Foundry không đọc được nội dung tệp. Hãy kiểm tra tệp rồi tải lên lại.",
  "agents.fileFailure.timeout":
    "Lập chỉ mục mất quá nhiều thời gian. Hãy tải tệp lên lại.",
  "agents.fileFailure.notConfigured":
    "Kết nối Microsoft Foundry chưa được cấu hình. Hãy liên hệ quản trị viên.",
  "agents.fileFailure.storeNotReady":
    "Kho kiến thức của agent chưa sẵn sàng. Hãy thử lại sau ít phút.",
  "agents.fileFailure.unsupportedAgent":
    "Loại agent này không dùng tệp kiến thức.",
  "agents.fileFailure.fileMissing":
    "Không tìm thấy bản lưu của tệp. Hãy tải tệp lên lại.",
  "agents.fileFailure.unknown":
    "Không lập chỉ mục được tệp. Hãy gỡ tệp rồi tải lên lại.",
  "agents.viewFile": "Xem tệp",
  "agents.renameFile": "Đổi tên tệp",
  "agents.deleteFile": "Gỡ tệp",
  "agents.fileName": "Tên tệp",
  "agents.fileQueued": "Tệp cục bộ",
  "notifications.title": "Thông báo",
  "notifications.subtitle": "Cập nhật và hoạt động gần đây của tài khoản.",
  "notifications.all": "Tất cả",
  "notifications.approvalRequestedTitle": "Cần phê duyệt: {summary}",
  "notifications.approvalRequestedBody":
    "{person} muốn thực hiện việc này trong {pack}. Hãy duyệt hoặc từ chối ở tab Actions của pack.",
  "notifications.approvalApprovedTitle": "Đã duyệt: {summary}",
  "notifications.approvalApprovedBody":
    "{person} đã duyệt yêu cầu của bạn trong {pack}.",
  "notifications.approvalRejectedTitle": "Đã từ chối: {summary}",
  "notifications.approvalRejectedBody":
    "{person} đã từ chối yêu cầu của bạn trong {pack}.",
  "notifications.unread": "Chưa đọc",
  "notifications.markAllRead": "Đánh dấu đã đọc tất cả",
  "notifications.markRead": "Đánh dấu đã đọc",
  "notifications.empty": "Không có thông báo trong mục này.",
  "notifications.loadFailed": "Không thể tải thông báo.",
  "notifications.welcomeTitle": "Chào mừng đến với Lumora",
  "notifications.welcomeBody":
    "Tài khoản của bạn đã sẵn sàng. Hãy bắt đầu khám phá không gian học tập.",
  "notifications.seeMore": "Xem thêm",
  "notifications.loadMore": "Tải thêm",
  "notifications.showingCount": "Đang hiển thị {loaded}/{total} thông báo",
  "notifications.preferencesTitle": "Tùy chọn thông báo",
  "notifications.preferencesDescription":
    "Chọn các kênh nhận thông báo trong tương lai.",
  "audit.title": "Nhật ký kiểm toán",
  "audit.subtitle":
    "Theo dõi hoạt động hệ thống và lịch sử kiểm toán thanh toán của workspace.",
  "audit.loadFailed": "Không thể tải nhật ký kiểm toán.",
  "audit.retry": "Thử lại",
  "audit.invalidDates": "Ngày kết thúc không được trước ngày bắt đầu.",
  "audit.source": "Nguồn log",
  "audit.source.all": "Tất cả nguồn",
  "audit.source.system": "Audit hệ thống",
  "audit.source.payment": "Audit thanh toán",
  "audit.outcome": "Kết quả",
  "audit.outcome.all": "Tất cả kết quả",
  "audit.outcome.succeeded": "Thành công",
  "audit.outcome.failed": "Thất bại",
  "audit.outcome.denied": "Bị từ chối",
  "audit.outcome.pending": "Đang chờ",
  "audit.search": "Tìm actor, hành động, entity hoặc correlation ID",
  "audit.dateFrom": "Từ ngày",
  "audit.dateTo": "Đến ngày",
  "audit.clearFilters": "Xóa bộ lọc",
  "audit.systemCount": "Sự kiện hệ thống",
  "audit.paymentCount": "Sự kiện thanh toán",
  "audit.exceptionCount": "Thất bại hoặc bị từ chối",
  "audit.timestamp": "Thời điểm",
  "audit.actor": "Người thực hiện",
  "audit.action": "Hành động",
  "audit.entity": "Đối tượng",
  "audit.result": "Kết quả",
  "audit.correlation": "Correlation ID",
  "audit.details": "Xem chi tiết",
  "audit.noResults": "Không có log phù hợp với bộ lọc.",
  "audit.systemActor": "Hệ thống / ẩn danh",
  "audit.tenantId": "Tenant ID",
  "audit.userId": "User ID",
  "audit.entityType": "Loại entity",
  "audit.entityId": "Entity ID",
  "audit.ipAddress": "Địa chỉ IP",
  "audit.userAgent": "User agent",
  "audit.metadata": "Metadata",
  "audit.paymentId": "Payment ID",
  "audit.idempotencyKey": "Idempotency key",
  "audit.fromStatus": "Trạng thái trước",
  "audit.toStatus": "Trạng thái mới",
  "audit.message": "Thông điệp",
  "audit.detailTitle": "Chi tiết audit log",
  "audit.recordId": "Audit log ID",
  "audit.schemaSystem": "Các trường AuditLogEntity",
  "audit.schemaPayment": "Các trường PaymentAuditLogEntity",
  "audit.paymentStatus.pending": "Đang chờ",
  "audit.paymentStatus.succeeded": "Thành công",
  "audit.paymentStatus.failed": "Thất bại",
  "common.close": "Đóng",
  "nav.aiModels": "Mô hình AI",
  "aiModels.eyebrow": "VẬN HÀNH AI",
  "aiModels.title": "Catalog model deployment",
  "aiModels.subtitle":
    "Đăng ký deployment Microsoft Foundry hiện có để Agent có thể chọn.",
  "aiModels.add": "Thêm deployment",
  "aiModels.loading": "Đang tải deployment mô hình…",
  "aiModels.loadFailed": "Không thể tải deployment mô hình.",
  "aiModels.retry": "Thử lại",
  "aiModels.empty":
    "Chưa có deployment mô hình. Hãy thêm các deployment Foundry đã cấu hình trong AI project.",
  "aiModels.saved": "Đã lưu deployment mô hình.",
  "aiModels.saveFailed": "Không thể lưu deployment mô hình.",
  "aiModels.statusSaved": "Đã cập nhật trạng thái deployment mô hình.",
  "aiModels.statusSaveFailed":
    "Không thể thay đổi trạng thái deployment mô hình.",
  "aiModels.validationFailed": "Hãy kiểm tra các giá trị và thử lại.",
  "aiModels.filters": "Bộ lọc catalog",
  "aiModels.filterDescription": "Lọc catalog deployment Foundry dùng chung.",
  "aiModels.count": "deployment",
  "aiModels.all": "Tất cả",
  "aiModels.allTypes": "Tất cả loại",
  "aiModels.enabledFilter": "Trạng thái bật",
  "aiModels.visibleToAdmins": "Hiển thị với admin",
  "aiModels.visibleToUsers": "Hiển thị với user",
  "aiModels.visible": "Hiển thị",
  "aiModels.hidden": "Ẩn",
  "aiModels.enabled": "Đang bật",
  "aiModels.disabled": "Đã tắt",
  "aiModels.default": "Mặc định",
  "aiModels.agentSelectable": "Mô hình chat của agent",
  "aiModels.systemInternal": "Hệ thống / nội bộ",
  "aiModels.view": "Xem chi tiết",
  "aiModels.enable": "Bật",
  "aiModels.disable": "Tắt",
  "aiModels.yes": "Có",
  "aiModels.no": "Không",
  "aiModels.notAvailable": "Chưa có",
  "aiModels.adminsShort": "Admin",
  "aiModels.usersShort": "User",
  "aiModels.name": "Tên",
  "aiModels.displayName": "Tên hiển thị",
  "aiModels.typeLabel": "Loại mô hình",
  "aiModels.provider": "Provider",
  "aiModels.modelName": "Tên mô hình",
  "aiModels.deploymentName": "Tên deployment",
  "aiModels.deploymentNameHint":
    "Nhập chính xác tên deployment đã được tạo trong Microsoft Foundry.",
  "aiModels.region": "Region",
  "aiModels.version": "Phiên bản",
  "aiModels.modelAndDeployment": "Mô hình / deployment",
  "aiModels.regionAndVersion": "Region / phiên bản",
  "aiModels.status": "Trạng thái",
  "aiModels.visibility": "Phạm vi hiển thị",
  "aiModels.createdAt": "Tạo lúc",
  "aiModels.updatedAt": "Cập nhật lúc",
  "aiModels.isDefault": "Deployment mặc định",
  "aiModels.isEnabled": "Đang bật",
  "aiModels.enabledManagedSeparately": "Trạng thái bật được quản lý riêng",
  "aiModels.identitySection": "Thông tin deployment",
  "aiModels.visibilitySection": "Trạng thái và hiển thị",
  "aiModels.metadataSection": "Metadata catalog",
  "aiModels.capabilities": "Capabilities",
  "aiModels.noCapabilities": "Không có capability",
  "aiModels.embeddingSystemHint":
    "Embedding deployment là model nội bộ/hệ thống dùng cho knowledge/RAG. Không thể chọn làm model chat của Agent.",
  "aiModels.advancedOptions": "Tùy chọn catalog nâng cao",
  "aiModels.optionalFields": "Các trường catalog không bắt buộc",
  "aiModels.maxInputTokens": "Input token tối đa",
  "aiModels.maxOutputTokens": "Output token tối đa",
  "aiModels.pricingMetadata": "Pricing metadata JSON",
  "aiModels.pricingAdvanced": "Pricing metadata nâng cao",
  "aiModels.pricingMetadataHint":
    "Metadata nâng cao không bắt buộc. Chỉ thêm thông tin giá dạng JSON khi cần; trường này không bắt buộc để đăng ký deployment.",
  "aiModels.modelId": "Model ID",
  "aiModels.deployment": "Deployment",
  "aiModels.deploymentHint": "Tên deployment chính xác trên Microsoft Foundry.",
  "aiModels.reasoningEffort": "Mức suy luận",
  "aiModels.reasoningDefault": "Mặc định của model",
  "aiModels.reasoningClear": "Bỏ chọn mức suy luận",
  "aiModels.reasoningHint":
    "Chỉ dành cho model suy luận. Khi đặt, agent sẽ không gửi temperature.",
  "aiModels.reasoningWarning":
    "Mỗi model nhận một bộ mức khác nhau, và có mức không dùng được cùng công cụ của agent: Tối thiểu bị lỗi với Tệp và mã hoặc Tìm trên web. Đặt sai thì chat chỉ báo không hoàn thành được câu trả lời. Không chắc thì để mặc định của model.",
  "aiModels.reasoningSummaryHint":
    "Hiện tóm tắt suy nghĩ: chỉ bật cho model suy luận. Model khác có thể từ chối yêu cầu và chat sẽ báo lỗi.",
  "aiModels.reasoning.None": "Không suy luận",
  "aiModels.reasoning.Minimal": "Tối thiểu",
  "aiModels.reasoning.Low": "Thấp",
  "aiModels.reasoning.Medium": "Trung bình",
  "aiModels.reasoning.High": "Cao",
  "aiModels.reasoning.XHigh": "Rất cao",
  "aiModels.inputPrice": "Input (USD / 1 triệu token)",
  "aiModels.cachedInputPrice": "Input có cache (USD / 1 triệu token)",
  "aiModels.outputPrice": "Output (USD / 1 triệu token)",
  "aiModels.pricingSection": "Giá token",
  "aiModels.pricingHint":
    "Lấy giá theo bảng giá của nhà cung cấp. Giá dùng để ước tính chi phí sử dụng; nếu để trống giá cache, token cache được tính theo giá input.",
  "aiModels.priceRequired": "Nhập giá input và output.",
  "aiModels.priceInvalid":
    "Giá phải là số từ 0 đến 10.000, tối đa 8 chữ số thập phân.",
  "aiModels.cachedAboveInput": "Giá input cache không được cao hơn giá input.",
  "aiModels.priceColumn": "Giá / 1M token",
  "aiModels.priceInOut": "Vào {input} · Ra {output}",
  "aiModels.unpriced": "Chưa có giá",
  "aiModels.statusSection": "Loại và trạng thái",
  "aiModels.metadata": "Metadata JSON",
  "aiModels.metadataHint":
    "JSON tuỳ chọn cho các cờ năng lực bổ sung. Không chấp nhận key, token, mật khẩu hay connection string.",
  "aiModels.invalidJson": "Hãy nhập JSON hợp lệ.",
  "aiModels.secretsNotAllowed": "Không được đưa secret vào metadata mô hình.",
  "aiModels.createTitle": "Thêm model deployment",
  "aiModels.createDescription":
    "Thêm một deployment đã có trên Microsoft Foundry để agent sử dụng.",
  "aiModels.editTitle": "Sửa model deployment",
  "aiModels.editDescription":
    "Cập nhật thông tin và giá của deployment. Bật hoặc tắt deployment ngay trong danh sách.",
  "aiModels.detailsTitle": "Chi tiết deployment mô hình AI",
  "aiModels.capability.vision": "Vision",
  "aiModels.capability.tools": "Tools",
  "aiModels.capability.streaming": "Streaming",
  "aiModels.capability.jsonMode": "JSON mode",
  "aiModels.capability.audioInput": "Audio input",
  "aiModels.capability.audioOutput": "Audio output",
  "aiModels.type.chat": "Chat",
  "aiModels.type.embedding": "Embedding",
  "aiModels.type.image": "Image",
  "aiModels.type.transcription": "Transcription",
  "aiModels.type.textToSpeech": "Text to speech",
  "aiModels.type.realtimeAudio": "Giọng nói (thời gian thực)",
  "aiModels.type.moderation": "Moderation",
  "errors.forbiddenTitle": "Không có quyền truy cập",
  "errors.forbiddenDescription":
    "Bạn không có quyền xem trang này. Nếu cho rằng đây là nhầm lẫn, hãy liên hệ quản trị viên.",
  "errors.notFoundTitle": "Không tìm thấy trang",
  "errors.notFoundDescription":
    "Trang bạn tìm kiếm không tồn tại hoặc có thể đã được chuyển đi.",
  "errors.maintenanceTitle": "Đang bảo trì",
  "errors.maintenanceDescription":
    "Chúng tôi đang thực hiện một vài cải tiến. Vui lòng quay lại sau ít phút.",
  "errors.maintenanceStatusUnavailable":
    "Tạm thời không thể lấy trạng thái hệ thống. Vui lòng thử lại.",
  "errors.retry": "Thử lại",
  "errors.backDashboard": "Về trang tổng quan",
  "errors.startedAt": "Bắt đầu",
  "errors.estimatedEndAt": "Dự kiến kết thúc",
  "dashboard.welcome": "Chào mừng trở lại, {name}",
  "dashboard.roles": "Vai trò của bạn",
  "dashboard.retry": "Thử lại",
  "dashboard.more": "+{count} nữa",
  "dashboard.hint.total": "Tổng {count}",
  "dashboard.view.label": "Chế độ xem tổng quan",
  "dashboard.view.admin": "Quản trị",
  "dashboard.view.member": "Không gian của tôi",
  "dashboard.metric.agentsTotal": "Agent",
  "dashboard.metric.agentsHint": "{count} sẵn sàng trò chuyện",
  "dashboard.metric.agentsFailed": "{count} lỗi khi khởi tạo",
  "dashboard.metric.models": "Mô hình AI đang bật",
  "dashboard.metric.modelsHint": "trên {total} triển khai",
  "dashboard.metric.rolesHint": "{count} đang hoạt động",
  "dashboard.metric.audit": "Sự kiện kiểm toán",
  "dashboard.metric.auditAttention": "{count} thất bại hoặc bị từ chối",
  "dashboard.metric.auditBreakdown": "{system} hệ thống · {payment} thanh toán",
  "dashboard.agentStatus.title": "Agent theo trạng thái",
  "dashboard.agentStatus.description":
    "Vòng đời hiện tại của từng agent trong workspace.",
  "dashboard.agentStatus.empty": "Chưa có agent nào",
  "dashboard.agentStatus.emptyHint":
    "Tạo agent để theo dõi vòng đời của nó tại đây.",
  "dashboard.activity.description": "Nhật ký hệ thống và thanh toán mới nhất.",
  "dashboard.activity.empty": "Chưa có hoạt động",
  "dashboard.activity.emptyHint":
    "Các bản ghi kiểm toán sẽ xuất hiện khi mọi người sử dụng workspace.",
  "dashboard.users.description": "Những người có quyền truy cập workspace này.",
  "dashboard.users.empty": "Chưa có người dùng để hiển thị.",
  "dashboard.tenants.description": "Các workspace bạn có thể quản trị.",
  "dashboard.tenants.empty": "Chưa có tenant để hiển thị.",
  "dashboard.notifications.description":
    "Cập nhật mới nhất cho tài khoản của bạn.",
  "dashboard.chat.title": "Trò chuyện với agent",
  "dashboard.chat.description":
    "Bắt đầu cuộc trò chuyện với một agent đã sẵn sàng.",
  "dashboard.chat.start": "Bắt đầu trò chuyện",
  "dashboard.chat.metric": "Agent có thể trò chuyện",
  "users.views": "Chế độ xem người dùng",
  "users.view.accounts": "Tất cả người dùng",
  "nav.ontology": "Ontology",
  "agents.ontology": "Dữ liệu agent đọc được (ontology)",
  "agents.ontologyDescription":
    "Chọn các ontology để agent trả lời câu hỏi về dữ liệu. Agent chỉ đọc; mọi thay đổi đều cần người xác nhận.",
  "agents.ontologyVersion": "Phiên bản",
  "agents.ontologyLatest": "Bản phát hành mới nhất",
  "agents.ontologyLoadFailed":
    "Không tải được danh sách ontology. Khi lưu, lựa chọn hiện tại được giữ nguyên.",
  "agents.actionTypes": "Các action agent được đề xuất",
  "agents.actionTypesHint":
    "Áp dụng khi agent được phép đề xuất action. Mọi đề xuất vẫn cần một người xác nhận.",
  "agents.actionTypesAll": "Tất cả action của ontology này",
  "agents.actionTypesLoadFailed":
    "Không tải được các action của pack. Khi lưu, lựa chọn hiện tại được giữ nguyên.",
  "agents.ontologyUnavailable": "{name} (bạn không có quyền xem)",
  "ontology.title": "Ontology",
  "ontology.area.label": "Khu vực ontology",
  "ontology.area.ontologies": "Ontology",
  "ontology.area.ontology": "Ontology",
  "ontology.area.objectsDescription":
    "Xem các object của một ontology đã phát hành, đúng như agent đọc.",
  "ontology.area.actionsDescription":
    "Chạy các loại action của ontology đã phát hành, duyệt yêu cầu và xem nhật ký action.",
  "ontology.area.automationsDescription":
    "Các automation chạy action hoặc gọi ra ngoài khi object thay đổi, cùng các tích hợp mà chúng dùng.",
  "ontology.area.noPublishedPacks":
    "Chưa có ontology nào được phát hành. Hãy phát hành ở mục Versions của ontology.",
  "ontology.editPack": "Sửa ontology",
  "ontology.visibility.private": "Riêng tư",
  "ontology.visibility.shared": "Đã chia sẻ",
  "ontology.moreActions": "Thao tác khác",
  "ontology.list.title": "Danh sách ontology",
  "ontology.list.search": "Tìm ontology…",
  "ontology.list.name": "Tên",
  "ontology.list.noMatch": "Không có ontology nào khớp.",
  "ontology.description.page":
    "Ontology mô tả dữ liệu của bạn (khách hàng, đơn hàng, thành viên…) để agent trả lời được câu hỏi về nó. Mở một ontology để xem dữ liệu, cấu trúc và agent đang dùng.",
  "ontology.description": "Mô tả",
  "ontology.loading": "Đang tải…",
  "ontology.loadFailed": "Không tải được ontology.",
  "ontology.saveFailed": "Không lưu được thay đổi.",
  "ontology.retry": "Thử lại",
  "ontology.close": "Đóng",
  "ontology.role.viewer": "Viewer",
  "ontology.role.editor": "Editor",
  "ontology.role.owner": "Owner",
  "ontology.newPack": "Gói mới",
  "ontology.newPackHint":
    "Gói bắt đầu bằng một bản nháp rỗng. Thêm định nghĩa rồi phát hành.",
  "ontology.packApiNameHint":
    "Chữ, số và dấu gạch dưới, bắt đầu bằng chữ cái. Không đổi được về sau. Ví dụ: Estimates_Demo.",
  "ontology.noPacks": "Chưa có ontology nào.",
  "ontology.lumora.title": "Mặc định của Lumora",
  "ontology.lumora.hint":
    "Ontology này đi kèm Lumora. Bạn tuỳ chỉnh thoải mái: bản cập nhật của Lumora giữ nguyên phần bạn đã đổi, và bạn khôi phục mặc định lúc nào cũng được.",
  "ontology.lumora.follows":
    "Đang dùng nguyên mặc định của Lumora; bản mới của Lumora được áp dụng tự động.",
  "ontology.lumora.customized": "{count} mục khác với mặc định của Lumora.",
  "ontology.lumora.restore": "Khôi phục",
  "ontology.lumora.restoreAll": "Khôi phục toàn bộ",
  "ontology.lumora.restored":
    "Đã khôi phục trong bản nháp v{number}. Phát hành để áp dụng.",
  "ontology.lumora.restoredAll":
    "Đã khôi phục mặc định của Lumora trong bản nháp v{number}. Phát hành để áp dụng.",
  "ontology.lumora.updateAvailable": "Lumora có bản cập nhật ({count} mục).",
  "ontology.lumora.apply": "Áp dụng cập nhật",
  "ontology.lumora.applyHint":
    "Phần bạn đã đổi được giữ nguyên. Mục nào cả bạn và Lumora cùng đổi thì giữ bản của bạn và liệt kê để bạn xem lại. Kết quả là một bản nháp để bạn phát hành.",
  "ontology.lumora.applied":
    "Đã gộp cập nhật vào bản nháp v{number}. Xem lại rồi phát hành.",
  "ontology.lumora.conflicts":
    "{count} mục bị cả bạn và Lumora cùng đổi; đã giữ bản của bạn. Hãy kiểm tra trước khi phát hành.",
  "ontology.lumora.change.added": "Thêm mới",
  "ontology.lumora.change.changed": "Đã sửa",
  "ontology.lumora.change.removed": "Đã xoá",
  "ontology.lumora.item.spec": "Đặc tả vận hành",
  "ontology.lumora.item.imports": "Ontology được import",
  "ontology.lumora.draftNote":
    "Đang có bản nháp: phần so sánh ở đây dùng bản nháp cho tới khi bạn phát hành hoặc bỏ nó.",
  "ontology.pack.tab.overview": "Tổng quan",
  "ontology.pack.tab.data": "Dữ liệu",
  "ontology.pack.tab.structure": "Cấu trúc",
  "ontology.pack.tab.advanced": "Nâng cao",
  "ontology.pack.advanced.sources": "Nguồn dữ liệu",
  "ontology.pack.advanced.more": "Hàm & đặc tả",
  "ontology.pack.viewingDraft": "Đang xem bản nháp v{number}",
  "ontology.pack.viewingVersion": "Đang xem v{number}",
  "ontology.pack.noDescription": "Chưa có mô tả.",
  "ontology.pack.overview.status": "Trạng thái",
  "ontology.pack.overview.published":
    "Agent đang đọc phiên bản {number} (phát hành {date}).",
  "ontology.pack.overview.notPublished":
    "Chưa phát hành: agent chưa đọc được cho tới khi bạn phát hành.",
  "ontology.pack.overview.draft":
    "Bản nháp v{number} có thay đổi mà agent chưa thấy.",
  "ontology.pack.overview.startEditing": "Chỉnh sửa (tạo bản nháp)",
  "ontology.pack.overview.agents": "Agent đang dùng ontology này",
  "ontology.pack.overview.noAgents":
    "Chưa agent nào dùng. Chọn nó trong tab Hàm & ontology của agent.",
  "ontology.pack.overview.types": "Agent trả lời được về ({count})",
  "ontology.pack.overview.noTypes":
    "Chưa có gì. Hãy tạo từ cơ sở dữ liệu, hoặc tải mô hình lên ở Nâng cao › Nguồn dữ liệu.",
  "ontology.pack.overview.fields": "{count} trường",
  "ontology.pack.overview.seeData": "Xem dữ liệu",
  "ontology.pack.overview.seeStructure": "Cấu trúc",
  "ontology.pack.overview.sources": "Đọc từ:",
  "ontology.pack.source.database": "Cơ sở dữ liệu",
  "ontology.pack.source.file": "File tải lên",
  "ontology.pack.source.lumora": "Lumora",
  "ontology.pack.source.connector": "Kết nối ngoài",
  "ontology.pack.source.native": "Nhập trong Lumora",
  "ontology.list.showArchived": "Hiện đã lưu trữ ({count})",
  "agents.ontologyNeedsQuery":
    "Agent chưa đọc được dữ liệu: chưa bật Truy vấn đối tượng.",
  "agents.ontologyEnableQuery": "Bật Truy vấn đối tượng",
  "agents.ontologyImports": "+ {name}",
  "agents.ontologyNoTypes": "Ontology này chưa có loại dữ liệu nào.",
  "agents.ontologyEmpty": "Chưa có ontology nào được chia sẻ cho bạn.",
  "agents.ontologyConflict": "Không dùng chung được các ontology này:",
  "agents.ontologyTruncated":
    "Phần mô tả dài hơn chỗ dành cho model. Agent chỉ nhận được một phần của: {names}.",
  "agents.ontologyAccessNote":
    "Người chat chỉ đọc được dữ liệu của ontology đã chia sẻ cho họ (quản trị viên đọc được tất cả).",
  "agents.ontologyAccessLink": "Chia sẻ ở trang Ontology",
  "ontology.database.button": "Từ cơ sở dữ liệu",
  "ontology.database.title": "Tạo ontology từ cơ sở dữ liệu",
  "ontology.database.hint":
    "Chọn các bảng cần mô tả. Lumora tạo bản nháp: mỗi bảng một loại đối tượng, liên kết từ khoá ngoại và câu truy vấn; cột trông giống bí mật được bỏ qua. Đặt tên và mô tả lại trước khi phát hành.",
  "ontology.database.none":
    "Chưa có cơ sở dữ liệu nào được cấu hình cho tổ chức này. Quản trị viên thêm trong cấu hình máy chủ (OntologyDatabases).",
  "ontology.database.database": "Cơ sở dữ liệu",
  "ontology.database.tables": "Bảng",
  "ontology.database.chosen": "Đã chọn {count}",
  "ontology.database.columns": "{count} cột",
  "ontology.database.sensitive":
    "Bỏ qua {count} cột trông giống dữ liệu bí mật",
  "ontology.database.schemaFailed":
    "Không đọc được các bảng của cơ sở dữ liệu.",
  "ontology.database.failed": "Không tạo được ontology.",
  "ontology.database.create": "Tạo bản nháp",
  "ontology.system.badge": "Lumora",
  "ontology.system.hint":
    "Đi kèm Lumora và đọc trực tiếp dữ liệu của chính Lumora. Không sửa được ở đây; hãy import vào ontology của bạn để mở rộng.",
  "ontology.imports.title": "Ontology được import",
  "ontology.imports.hint":
    "Các loại đối tượng và liên kết của chúng được đọc cùng ontology này và bạn có thể liên kết tới; chúng không bị sao chép và không sửa được ở đây. Tối đa 5.",
  "ontology.imports.saved": "Đã lưu import. Hãy kiểm tra bản nháp để xác nhận.",
  "ontology.imports.none": "Không có ontology đã phát hành nào khác để import.",
  "ontology.column.published": "Đã phát hành",
  "ontology.column.sharedWith": "Chia sẻ với",
  "ontology.sharing.none": "Chưa chia sẻ",
  "ontology.sharing.one": "1 người",
  "ontology.sharing.many": "{count} người",
  "ontology.sharing.departmentMany": "{count} phòng ban",
  "ontology.sharing.departmentOne": "1 phòng ban",
  "ontology.column.details": "Chi tiết",
  "ontology.column.actions": "Thao tác",
  "ontology.notPublished": "Chưa phát hành",
  "ontology.versionLabel": "v{number}",
  "ontology.import": "Nhập",
  "ontology.importTitle": "Nhập gói ontology",
  "ontology.importDescription":
    "Nhập tệp lumora.ontology/v1. Tệp trở thành một bản nháp mới; các bản đã phát hành không bao giờ thay đổi.",
  "ontology.ontologyFile": "Tệp ontology (JSON)",
  "ontology.mappingFile": "Tệp mapping (không bắt buộc, JSON)",
  "ontology.fileInvalid": "Tệp không phải là một đối tượng JSON.",
  "ontology.fileTooLarge": "Tệp lớn hơn 2 MB.",
  "ontology.importFailed": "Không nhập được gói.",
  "ontology.imported": "Đã nhập thành bản nháp phiên bản {number}.",
  "ontology.openPack": "Mở gói",
  "ontology.backToOntology": "Ontology",
  "ontology.version": "Phiên bản",
  "ontology.noVersions": "Gói này chưa có phiên bản. Hãy tạo bản nháp.",
  "ontology.status.draft": "Bản nháp",
  "ontology.status.published": "Đã phát hành",
  "ontology.status.archived": "Đã lưu trữ",
  "ontology.newDraft": "Bản nháp mới",
  "ontology.validate": "Kiểm tra",
  "ontology.publish": "Phát hành",
  "ontology.published": "Đã phát hành phiên bản {number}.",
  "ontology.publishConfirmTitle": "Phát hành phiên bản {number}?",
  "ontology.publishConfirmDescription":
    "Bản đã phát hành không thể thay đổi nữa. Agent theo bản mới nhất sẽ dùng nó từ câu trả lời tiếp theo.",
  "ontology.discardDraft": "Huỷ bản nháp",
  "ontology.discardConfirmTitle": "Huỷ bản nháp này?",
  "ontology.discardConfirmDescription":
    "Các thay đổi trong bản nháp sẽ bị xoá. Các bản đã phát hành không bị ảnh hưởng.",
  "ontology.export": "Xuất",
  "ontology.archivePack": "Lưu trữ gói",
  "ontology.archived": "Đã lưu trữ gói.",
  "ontology.purgePack": "Xóa dữ liệu pack",
  "ontology.purgeConfirmTitle": "Xóa dữ liệu của pack này?",
  "ontology.purgeConfirmDescription":
    "Các tệp đã tải lên, object, chỉnh sửa và đề xuất sẽ bị xóa vĩnh viễn. Định nghĩa và nhật ký action được giữ lại. Các agent phải chuyển sang pack khác trước.",
  "ontology.purged":
    "Đã xóa {files} tệp và {objects} object. Định nghĩa và nhật ký action được giữ lại.",
  "ontology.archiveConfirmTitle": "Lưu trữ gói này?",
  "ontology.archiveConfirmDescription":
    "Agent vẫn giữ phiên bản đã chọn, nhưng gói không thể sửa hay chọn thêm.",
  "ontology.readOnlyPublished":
    "Bản đã phát hành chỉ đọc. Hãy tạo bản nháp mới để thay đổi.",
  "ontology.readOnlyRole":
    "Bạn chỉ xem được gói này. Editor sửa bản nháp; Owner phát hành.",
  "ontology.readOnlyArchived": "Gói này đã lưu trữ và chỉ đọc.",
  "ontology.tab.overview": "Tổng quan",
  "ontology.tab.data": "Dữ liệu",
  "ontology.tab.objects": "Đối tượng",
  "ontology.tab.actions": "Hành động",
  "ontology.actions.title": "Hành động",
  "ontology.actions.viewOnly":
    "Cần vai trò Editor trên ontology này để chạy hành động.",
  "ontology.actions.run": "Chạy hành động",
  "ontology.actions.request": "Gửi yêu cầu phê duyệt",
  "ontology.actions.approvalHint":
    "Chủ sở hữu ontology phê duyệt trước khi có thay đổi.",
  "ontology.actions.revertibleHint":
    "Hành động được ghi nhật ký và có thể hoàn tác ở tab Hành động.",
  "ontology.actions.finalHint":
    "Hành động được ghi nhật ký và không thể hoàn tác.",
  "ontology.actions.optional": "(không bắt buộc)",
  "ontology.actions.choose": "Chọn…",
  "ontology.actions.keyOf": "Khóa của {type}",
  "ontology.actions.required": "Bắt buộc.",
  "ontology.actions.notNumber": "Hãy nhập một số.",
  "ontology.actions.failed": "Không thể hoàn tất hành động.",
  "ontology.actions.applied": "Đã áp dụng: {summary}.",
  "ontology.actions.requested":
    "Đã gửi yêu cầu: {summary}. Chủ sở hữu ontology phê duyệt ở trang Hành động.",
  "ontology.actions.pendingTitle": "Chờ phê duyệt",
  "ontology.actions.pendingHint":
    "Các hành động mọi người yêu cầu cần chủ sở hữu ontology phê duyệt. Chủ sở hữu phê duyệt hoặc từ chối; người yêu cầu có thể rút lại.",
  "ontology.actions.noPending": "Không có yêu cầu nào đang chờ.",
  "ontology.actions.approvalRequest": "Yêu cầu phê duyệt",
  "ontology.actions.requestedBy": "Yêu cầu bởi {name}.",
  "ontology.actions.approved": "Đã phê duyệt: {summary}.",
  "ontology.actions.rejected": "Đã từ chối: {summary}.",
  "ontology.actions.logTitle": "Nhật ký hành động",
  "ontology.actions.logHint":
    "Mọi hành động đã áp dụng và hoàn tác, mới nhất trước, kèm giá trị trước và sau.",
  "ontology.actions.refreshLog": "Làm mới nhật ký hành động",
  "ontology.actions.noLog": "Chưa có hành động nào được chạy.",
  "ontology.actions.column.changes": "Thay đổi",
  "ontology.actions.kind.Revert": "Hoàn tác",
  "ontology.actions.reverted": "Đã hoàn tác",
  "ontology.actions.byAgent": "Agent",
  "ontology.actions.operation.Created": "đã tạo",
  "ontology.actions.operation.Modified": "đã sửa",
  "ontology.actions.operation.Deleted": "đã xóa",
  "ontology.actions.someone": "Một người có quyền truy cập",
  "ontology.actions.approvedBy": "Phê duyệt bởi {name}",
  "ontology.actions.revert": "Hoàn tác",
  "ontology.actions.revertTitle": "Hoàn tác “{summary}”?",
  "ontology.actions.revertDescription":
    "Các đối tượng trở lại giá trị trước hành động này. Chỉ thực hiện được nếu chưa có gì thay đổi chúng; việc hoàn tác cũng được ghi nhật ký.",
  "ontology.actions.revertedNotice": "Đã hoàn tác: {summary}.",
  "ontology.actions.logPages": "Trang nhật ký hành động",
  "ontology.actions.newer": "Mới hơn",
  "ontology.actions.older": "Cũ hơn",
  "ontology.actions.status.Pending": "Đang chờ",
  "ontology.actions.status.Applied": "Đã áp dụng",
  "ontology.actions.status.Rejected": "Đã từ chối",
  "ontology.actions.status.Expired": "Đã hết hạn",
  "ontology.actions.status.Failed": "Thất bại",
  "ontology.actions.status.Cancelled": "Đã hủy",
  "ontology.field.foreignKey": "Khóa ngoại",
  "ontology.foreignKeyHint":
    "Thuộc tính của kiểu đích chứa khóa của đối tượng nguồn. Cần có để đi theo liên kết.",
  "ontology.noForeignKey": "Không có",
  "ontology.data.title": "Tệp nguồn",
  "ontology.data.hint":
    "Tải lên các tệp Excel hoặc CSV mà các datasource đã xuất bản đọc. Mỗi lần tải lên sẽ thay tệp cùng tên và được lập chỉ mục ngay.",
  "ontology.data.upload": "Tải tệp lên",
  "ontology.data.uploading": "Đang tải lên…",
  "ontology.data.uploaded":
    "Đã lập chỉ mục {name}: {objects} đối tượng, {errors} lỗi dòng.",
  "ontology.data.uploadedWithErrors":
    "Không thể lập chỉ mục {name} ({errors} lỗi).",
  "ontology.data.uploadFailed": "Không thể tải tệp lên.",
  "ontology.data.reindex": "Lập chỉ mục lại",
  "ontology.data.reindexed":
    "Đã lập chỉ mục lại {name}: {objects} đối tượng, {errors} lỗi dòng.",
  "ontology.data.deleted": "Đã xóa {name} và các đối tượng của tệp.",
  "ontology.data.deleteTitle": "Xóa {name}?",
  "ontology.data.deleteDescription":
    "Tệp và mọi đối tượng được lập chỉ mục từ tệp sẽ bị xóa. Agent sẽ không đọc được chúng nữa.",
  "ontology.data.noPublished":
    "Hãy xuất bản một phiên bản trước; tệp được lập chỉ mục bằng phiên bản đã xuất bản mới nhất.",
  "ontology.data.expected": "Các tệp mà phiên bản đã xuất bản cần",
  "ontology.data.present": "Đã tải lên",
  "ontology.data.missing": "Còn thiếu",
  "ontology.data.empty": "Chưa có tệp nguồn.",
  "ontology.data.file": "Tệp",
  "ontology.data.status": "Trạng thái",
  "ontology.data.objects": "Đối tượng",
  "ontology.data.errors": "Lỗi dòng",
  "ontology.data.indexedAt": "Lập chỉ mục lúc",
  "ontology.data.showErrors": "Xem {count} lỗi",
  "ontology.data.moreErrors": "Còn {count} lỗi không được hiển thị.",
  "ontology.data.row": "dòng {row}",
  "ontology.data.problem.type": "Chỉ tải lên được tệp .xlsx và .csv.",
  "ontology.data.problem.size": "Tệp lớn hơn 10 MB.",
  "ontology.data.problem.empty": "Tệp trống.",
  "ontology.data.statusValue.Uploaded": "Đã tải lên",
  "ontology.data.statusValue.Indexed": "Đã lập chỉ mục",
  "ontology.data.statusValue.Failed": "Thất bại",
  "ontology.data.statusValue.Queued": "Đang chờ",
  "ontology.data.statusValue.Indexing": "Đang lập chỉ mục…",
  "ontology.data.queued":
    "Đã tải lên {name}. Tệp lớn nên được lập chỉ mục ở chế độ nền; danh sách sẽ tự cập nhật khi xong.",
  "ontology.objects.title": "Bản ghi",
  "ontology.objects.hint":
    "Đối tượng được đọc bằng phiên bản đã xuất bản v{number}, giống như agent đọc.",
  "ontology.objects.noTypes": "Phiên bản đã xuất bản chưa có kiểu đối tượng.",
  "ontology.objects.activeFilters": "Bộ lọc đang dùng",
  "ontology.objects.removeFilter": "Bỏ bộ lọc {name}",
  "ontology.objects.addFilter": "Thêm bộ lọc",
  "ontology.objects.property": "Thuộc tính",
  "ontology.objects.operator": "Toán tử",
  "ontology.objects.value": "Giá trị",
  "ontology.objects.inPlaceholder": "a, b, c",
  "ontology.objects.badValue": "Giá trị không hợp với thuộc tính kiểu {type}.",
  "ontology.objects.sortBy": "Sắp xếp theo",
  "ontology.objects.sortDefault": "Khóa (mặc định)",
  "ontology.objects.ascending": "Tăng dần",
  "ontology.objects.descending": "Giảm dần",
  "ontology.objects.refresh": "Làm mới đối tượng",
  "ontology.objects.empty":
    "Chưa có đối tượng. Hãy tải tệp nguồn lên ở tab Dữ liệu.",
  "ontology.objects.noMatches": "Không có đối tượng nào khớp bộ lọc.",
  "ontology.objects.sortedTruncated":
    "Chỉ hiển thị các kết quả đầu; hãy thu hẹp bộ lọc để xem thêm.",
  "ontology.objects.pages": "Trang đối tượng",
  "ontology.objects.page": "Trang {number}",
  "ontology.objects.previous": "Trước",
  "ontology.objects.next": "Sau",
  "ontology.objects.links": "Liên kết",
  "ontology.objects.noLinked": "Không có đối tượng liên kết.",
  "ontology.objects.unknownType":
    "Kiểu đối tượng này không có trong phiên bản đã xuất bản.",
  "ontology.operator.Equals": "bằng",
  "ontology.operator.NotEquals": "khác",
  "ontology.operator.GreaterThan": "lớn hơn",
  "ontology.operator.GreaterOrEqual": "ít nhất",
  "ontology.operator.LessThan": "nhỏ hơn",
  "ontology.operator.LessOrEqual": "nhiều nhất",
  "ontology.operator.Contains": "chứa",
  "ontology.operator.In": "là một trong",
  "ontology.operator.IsNull": "trống",
  "ontology.operator.IsNotNull": "không trống",
  "ontology.kind.objectType": "Loại đối tượng",
  "ontology.kind.linkType": "Loại liên kết",
  "ontology.kind.valueType": "Kiểu giá trị",
  "ontology.kind.actionType": "Loại hành động",
  "ontology.kind.function": "Hàm",
  "ontology.kind.datasource": "Nguồn dữ liệu",
  "ontology.addKind": "Thêm vào {kind}",
  "ontology.emptyKind": "Chưa có mục nào.",
  "ontology.edit": "Sửa",
  "ontology.view": "Xem",
  "ontology.delete": "Xoá",
  "ontology.deleteConfirmTitle": "Xoá {name}?",
  "ontology.deleteConfirmDescription":
    "Mục này bị xoá khỏi bản nháp. Hãy Kiểm tra để tìm các định nghĩa đang tham chiếu đến nó.",
  "ontology.spec": "Đặc tả vận hành",
  "ontology.specHint":
    "Markdown mô tả quy trình mà gói hỗ trợ. Agent đọc nó như dữ liệu tham khảo.",
  "ontology.write": "Soạn",
  "ontology.preview": "Xem trước",
  "ontology.saveSpec": "Lưu đặc tả",
  "ontology.specSaved": "Đã lưu.",
  "ontology.emptySpec": "Chưa có đặc tả vận hành.",
  "ontology.issuesNone": "Không có lỗi. Phiên bản này có thể phát hành.",
  "ontology.issuesErrors": "Cần sửa {count} lỗi trước khi phát hành.",
  "ontology.severity.error": "Lỗi",
  "ontology.severity.warning": "Cảnh báo",
  "ontology.definitionHint":
    "Thay đổi được kiểm tra khi lưu; tham chiếu giữa các định nghĩa được kiểm tra bằng Kiểm tra.",
  "ontology.readOnlyDefinition": "Chỉ đọc: không thể thay đổi phiên bản này.",
  "ontology.field.apiName": "Tên API",
  "ontology.field.displayName": "Tên hiển thị",
  "ontology.field.pluralDisplayName": "Tên số nhiều",
  "ontology.field.properties": "Thuộc tính",
  "ontology.field.type": "Kiểu",
  "ontology.field.required": "Bắt buộc",
  "ontology.field.list": "Danh sách",
  "ontology.field.primaryKey": "Khoá chính",
  "ontology.primaryKeyHint":
    "Thuộc tính bắt buộc, đơn trị, kiểu chuỗi hoặc số nguyên, dùng để định danh từng đối tượng.",
  "ontology.field.titleProperty": "Thuộc tính tiêu đề",
  "ontology.addProperty": "Thêm thuộc tính",
  "ontology.removeProperty": "Gỡ thuộc tính",
  "ontology.field.baseType": "Kiểu cơ sở",
  "ontology.field.pattern": "Mẫu (biểu thức chính quy)",
  "ontology.field.minimum": "Tối thiểu",
  "ontology.field.maximum": "Tối đa",
  "ontology.field.allowedValues": "Giá trị cho phép (mỗi dòng một giá trị)",
  "ontology.field.cardinality": "Bản số",
  "ontology.field.source": "Từ",
  "ontology.field.target": "Đến",
  "ontology.field.objectType": "Loại dữ liệu",
  "ontology.field.sideName": "Tên liên kết",
  "ontology.sideNameHint":
    "Tên liên kết nhìn từ phía này, ví dụ projects trên office.",
  "ontology.field.sideLabel": "Nhãn liên kết",
  "ontology.field.through": "Kiểu nối",
  "ontology.throughHint":
    "Link nhiều-nhiều được duyệt qua một object type, mỗi object của nó ghép một khóa nguồn với một khóa đích.",
  "ontology.noThrough": "Không có (không duyệt được)",
  "ontology.field.throughSourceKey": "Thuộc tính khóa nguồn",
  "ontology.field.throughTargetKey": "Thuộc tính khóa đích",
  "ontology.field.json": "Định nghĩa (JSON)",
  "ontology.jsonHint":
    "Sửa định nghĩa dưới dạng JSON theo định dạng lumora.ontology/v1. Nội dung được kiểm tra khi lưu.",
  "ontology.jsonInvalid": "Định nghĩa không phải là đối tượng JSON hợp lệ.",
  "ontology.kind.interface": "Giao diện",
  "ontology.kind.automation": "Tự động hóa",
  "ontology.tab.automations": "Tự động hóa",
  "ontology.automations.title": "Tự động hóa",
  "ontology.automations.hint":
    "Các tự động hóa của phiên bản đã xuất bản. Mỗi lần chạy thực hiện thay cho người đã xuất bản và được kiểm tra lại quyền trước khi chạy.",
  "ontology.automations.none": "Phiên bản đã xuất bản chưa có tự động hóa.",
  "ontology.automations.name": "Tự động hóa",
  "ontology.automations.trigger": "Kích hoạt",
  "ontology.automations.effect": "Tác vụ",
  "ontology.automations.nextRun": "Lần chạy tiếp (giờ địa phương)",
  "ontology.automations.off": "Tắt",
  "ontology.automations.runNow": "Chạy ngay",
  "ontology.automations.queued":
    "{name} đã vào hàng đợi; nhật ký chạy sẽ cập nhật khi xong.",
  "ontology.automations.failed": "Không thể bắt đầu tự động hóa.",
  "ontology.automations.runs": "Nhật ký chạy",
  "ontology.automations.noRuns": "Chưa có lần chạy nào.",
  "ontology.automations.when": "Thời điểm",
  "ontology.automations.cause": "Bắt đầu bởi",
  "ontology.automations.status": "Trạng thái",
  "ontology.automations.detail": "Chi tiết",
  "ontology.automations.scheduledFor": "Lịch {time}",
  "ontology.automations.depth": "bước chuỗi {depth}",
  "ontology.automations.attempts": "{count} lần thử",
  "ontology.automations.trigger.Schedule": "Theo lịch",
  "ontology.automations.trigger.ObjectChanged": "Đối tượng thay đổi",
  "ontology.automations.trigger.ActionApplied": "Hành động được áp dụng",
  "ontology.automations.effect.RunAction": "Chạy hành động",
  "ontology.automations.effect.Notify": "Thông báo",
  "ontology.automations.effect.Webhook": "Gọi webhook",
  "ontology.automations.effect.RunAgent": "Chạy agent",
  "ontology.automations.effect.SendSessionEvent": "Gửi sự kiện vào phiên agent",
  "ontology.agentEffect.title": "Hiệu ứng agent",
  "ontology.agentEffect.hint":
    'Chạy một agent, hoặc gửi sự kiện vào phiên mà automation đã khởi chạy với agent đó. "Dùng cho automation" sẽ ghi hiệu ứng vào JSON bên dưới; kiểm tra rồi lưu.',
  "ontology.agentEffect.agent": "Agent",
  "ontology.agentEffect.chooseAgent": "Chọn agent",
  "ontology.agentEffect.needsInitialMessage":
    "Agent này chưa có tin nhắn khởi đầu; hãy thêm trong phần thiết lập phiên trước khi automation chạy nó.",
  "ontology.agentEffect.noInputs": "Agent này không cần đầu vào.",
  "ontology.agentEffect.valueHint":
    "$object.property, $object, $today hoặc văn bản",
  "ontology.agentEffect.message": "Sự kiện",
  "ontology.agentEffect.messageHint":
    "Điều đã xảy ra; {object} được thay bằng tiêu đề của đối tượng",
  "ontology.agentEffect.session": "Phiên (không bắt buộc)",
  "ontology.agentEffect.sessionHint":
    "$object.property chứa id phiên; để trống: phiên mở mới nhất",
  "ontology.agentEffect.apply": "Dùng cho automation",
  "ontology.automations.status.Queued": "Đang chờ",
  "ontology.automations.status.Running": "Đang chạy",
  "ontology.automations.status.Succeeded": "Thành công",
  "ontology.automations.status.Failed": "Thất bại",
  "ontology.automations.status.Skipped": "Bỏ qua",
  "ontology.connectors.title": "Dữ liệu kết nối",
  "ontology.connectors.hint":
    "Các loại đối tượng đọc từ connector của tenant. Chúng đồng bộ sau mỗi lần xuất bản và mỗi giờ.",
  "ontology.connectors.syncNow": "Đồng bộ ngay",
  "ontology.connectors.failed": "Không thể bắt đầu đồng bộ.",
  "ontology.connectors.source": "Connector / đường dẫn",
  "ontology.connectors.objects": "Đối tượng",
  "ontology.connectors.errors": "{count} bị bỏ qua",
  "ontology.connectors.synced": "Lần đồng bộ gần nhất",
  "ontology.connectors.olderVersion": "từ phiên bản trước",
  "ontology.connectors.status.Queued": "Đang chờ",
  "ontology.connectors.status.Indexing": "Đang đồng bộ",
  "ontology.connectors.status.Indexed": "Đã đồng bộ",
  "ontology.connectors.status.Failed": "Thất bại",
  "ontology.connectors.status.Uploaded": "Đang đợi",
  "ontology.integrations.title": "Tích hợp",
  "ontology.integrations.description":
    "Nơi tự động hóa và connector được phép gọi tới. Thông tin xác thực là khóa cấu hình lưu trong Key Vault, không bao giờ là giá trị.",
  "ontology.integrations.failed": "Không thể lưu thay đổi.",
  "ontology.integrations.hosts": "Máy chủ được phép",
  "ontology.integrations.hostsHint":
    "Chỉ các máy chủ này được gọi, qua HTTPS (HTTP chỉ cho localhost). Xóa một máy chủ sẽ dừng webhook và connector của nó ngay.",
  "ontology.integrations.noHosts": "Chưa có máy chủ nào được phép.",
  "ontology.integrations.host": "Máy chủ",
  "ontology.integrations.addHost": "Cho phép máy chủ",
  "ontology.integrations.remove": "Xóa {name}",
  "ontology.integrations.webhooks": "Webhook",
  "ontology.integrations.webhooksHint":
    "Tự động hóa gọi webhook theo tên. Mỗi lần gọi được ký (X-Lumora-Signature) bằng khóa bí mật của webhook.",
  "ontology.integrations.noWebhooks": "Chưa có webhook nào.",
  "ontology.integrations.name": "Tên",
  "ontology.integrations.url": "URL",
  "ontology.integrations.addWebhook": "Thêm webhook",
  "ontology.integrations.secretOnce":
    "Khóa ký cho {name}. Hãy sao chép ngay: khóa sẽ không hiển thị lại.",
  "ontology.integrations.copySecret": "Sao chép khóa ký",
  "ontology.integrations.connectors": "Connector",
  "ontology.integrations.connectorsHint":
    "Dịch vụ REST chỉ đọc mà các loại đối tượng External đọc từ đó (GET, JSON).",
  "ontology.integrations.noConnectors": "Chưa có connector nào.",
  "ontology.integrations.baseUrl": "URL gốc",
  "ontology.integrations.credentialHeader": "Header xác thực (tùy chọn)",
  "ontology.integrations.credentialReference":
    "Khóa cấu hình xác thực (tùy chọn)",
  "ontology.integrations.addConnector": "Thêm connector",
  "ontology.integrations.credentialSet": "Đã cấu hình xác thực",
  "ontology.integrations.credentialMissing": "Thiếu thông tin xác thực",
  "agents.evaluations.open": "Đánh giá",
  "agents.evaluations.failed": "Không thể lưu thay đổi đánh giá.",
  "agents.evaluations.newSuite": "Bộ đánh giá mới",
  "agents.evaluations.noSuites":
    "Chưa có bộ đánh giá nào. Thêm một bộ để bắt đầu đo agent.",
  "agents.evaluations.noCases": "Chưa có tình huống nào.",
  "agents.evaluations.question": "Câu hỏi",
  "agents.evaluations.expectedFunctions": "Hàm agent phải gọi",
  "agents.evaluations.phrases":
    "Cụm từ câu trả lời phải có (cách nhau bằng dấu phẩy)",
  "agents.evaluations.rubric": "Tiêu chí chấm",
  "agents.evaluations.addCase": "Thêm tình huống",
  "agents.evaluations.deleteCase": "Xóa tình huống {number}",
  "agents.evaluations.fromRun": "Từ một cuộc chat",
  "agents.evaluations.runs": "Lượt chạy",
  "agents.evaluations.models": "Mô hình",
  "agents.evaluations.run": "Chạy bộ đánh giá",
  "agents.evaluations.noRuns": "Chưa có lượt chạy nào.",
  "agents.evaluations.passed": "Đạt {passed}/{total}",
  "agents.evaluations.showResults": "Xem kết quả",
  "agents.evaluations.hideResults": "Ẩn kết quả",
  "agents.evaluations.waiting": "Kết quả sẽ hiện khi từng tình huống hoàn tất.",
  "agents.evaluations.model": "Mô hình",
  "agents.evaluations.result": "Kết quả",
  "agents.evaluations.checks": "Kiểm tra",
  "agents.evaluations.answer": "Câu trả lời",
  "agents.evaluations.pass": "Đạt",
  "agents.evaluations.fail": "Không đạt",
  "agents.evaluations.status.Queued": "Đang chờ",
  "agents.evaluations.status.Running": "Đang chạy",
  "agents.evaluations.status.Completed": "Hoàn tất",
  "agents.evaluations.status.Failed": "Thất bại",
  "agents.evaluations.status.Cancelled": "Đã hủy",
  "chat.previewText": "Xem trước văn bản",
  "chat.previewTextHint":
    "Văn bản trích xuất từ tệp. Bố cục, hình ảnh và trang quét không được hiển thị.",
  "chat.textLoading": "Đang tải văn bản…",
  "chat.textFailed": "Tệp này không có văn bản để xem trước.",
  "chat.textTruncated":
    "Chỉ hiển thị phần đầu; hãy tải tệp để xem phần còn lại.",
  "ontology.integrations.rotate": "Đổi khóa ký của {name}",
  "ontology.integrations.oauthHint":
    "Với OAuth 2.0 client credentials, đặt header là OAuth2 và tham chiếu tới mục cấu hình có TokenUrl, ClientId, ClientSecret và Scope (tùy chọn).",
  "agents.evaluations.schedule": "Lịch chạy (cron UTC)",
  "agents.evaluations.saveSchedule": "Lưu lịch",
  "agents.evaluations.clearSchedule": "Xóa lịch",
  "agents.evaluations.scheduleHint":
    "Chọn mô hình ở trên và cron như 0 6 * * 1 để chạy bộ đánh giá tự động.",
  "agents.evaluations.scheduled": "Chạy theo {cron}; lần tới {time}.",
  "agents.evaluations.compareRun": "So sánh lượt chạy lúc {time}",
  "agents.evaluations.comparison": "So sánh",
  "agents.evaluations.before": "Lượt trước",
  "agents.evaluations.after": "Lượt sau",
  "agents.evaluations.change": "Thay đổi",
  "ontology.menu": "Mục ontology",
  "ontology.menu.group.model": "Mô hình dữ liệu",
  "ontology.menu.group.release": "Quản lý và phát hành",
  "ontology.advanced.hint":
    "Những gì mô hình tải lên không mô tả được: loại hành động, hàm, interface, tự động hoá, đặc tả vận hành và tệp nguồn cho liên kết File.",
  "ontology.model.objectTypes": "Loại dữ liệu",
  "ontology.model.properties": "Trường",
  "ontology.model.propertiesShort": "Thuộc tính",
  "ontology.model.linkTypes": "Liên kết",
  "ontology.model.valueTypes": "Danh sách giá trị",
  "ontology.model.model": "Sơ đồ",
  "ontology.model.lineage": "Nguồn gốc dữ liệu",
  "ontology.model.name": "Tên",
  "ontology.model.status": "Trạng thái",
  "ontology.model.group": "Nhóm",
  "ontology.model.description": "Mô tả",
  "ontology.model.datasource": "Nguồn dữ liệu",
  "ontology.model.type": "Kiểu",
  "ontology.model.unitSource": "Đơn vị · nguồn",
  "ontology.model.backingColumn": "Cột dữ liệu",
  "ontology.model.sourceTarget": "Nguồn → Đích",
  "ontology.model.pointsTo": "trỏ tới",
  "ontology.model.keyColumn": "Thuộc tính khoá",
  "ontology.model.notFollowable": "Chưa có khoá",
  "ontology.model.valueType": "Loại giá trị",
  "ontology.model.constraints": "Ràng buộc",
  "ontology.model.usedBy": "Dùng bởi",
  "ontology.model.valueTypesHint":
    "Loại giá trị là một kiểu cơ bản kèm ràng buộc (ví dụ danh sách mã) mà nhiều thuộc tính dùng chung theo tên.",
  "ontology.model.searchTypes": "Tìm loại đối tượng…",
  "ontology.model.searchProperties": "Tìm thuộc tính…",
  "ontology.model.searchLinks": "Tìm loại liên kết…",
  "ontology.model.noModel": "Chưa có mô hình",
  "ontology.model.noModelDescription":
    "Hãy tạo từ cơ sở dữ liệu ở trang Ontology, hoặc tải mô hình (.ttl) lên ở Nâng cao › Nguồn dữ liệu.",
  "ontology.model.noLinks": "Chưa có loại liên kết",
  "ontology.model.noLinksDescription":
    "Liên kết lấy từ các object property của mô hình.",
  "ontology.model.noValueTypes": "Chưa có loại giá trị",
  "ontology.model.noValueTypesDescription":
    "Danh sách mã trong mô hình (SKOS concept scheme) trở thành loại giá trị.",
  "ontology.model.noMapping": "Chưa có tệp ánh xạ",
  "ontology.model.noMappingDescription":
    "Mô hình này định nghĩa {count} loại đối tượng nhưng chưa có tệp ánh xạ R2RML, nên chưa biết bảng hay cột nào cung cấp dữ liệu cho chúng.",
  "ontology.model.uploadInSettings": "Tải lên ở phía trên",
  "ontology.model.lineageSummary":
    "{bound}/{total} loại đối tượng đã gắn với dữ liệu.",
  "ontology.model.mainQuery": "truy vấn chính",
  "ontology.model.extraQuery": "cột bổ sung",
  "ontology.model.tables": "Bảng",
  "ontology.model.key": "Khoá",
  "ontology.model.showQuery": "Xem SQL",
  "ontology.model.noDatasource": "Chưa có nguồn dữ liệu",
  "ontology.model.bound": "Đã gắn dữ liệu",
  "ontology.model.otherNames": "Tên khác",
  "ontology.model.links": "Liên kết",
  "ontology.model.statusActive": "Đang dùng",
  "ontology.model.statusExperimental": "Thử nghiệm",
  "ontology.model.statusDeprecated": "Ngừng dùng",
  "ontology.model.zoomIn": "Phóng to",
  "ontology.model.zoomOut": "Thu nhỏ",
  "ontology.model.reset": "Đặt lại bố cục",
  "ontology.model.colourBy": "Tô màu theo",
  "ontology.model.canvasLabel":
    "Sơ đồ mô hình: {types} loại đối tượng và {links} liên kết",
  "ontology.model.nodeCounts": "{properties} thuộc tính · {links} liên kết",
  "ontology.model.unboundCount": "Chưa có nguồn dữ liệu: {count}",
  "ontology.model.fit": "Vừa khung nhìn",
  "ontology.model.typesAndLinks": "Loại đối tượng và liên kết · {count}",
  "ontology.model.typeSummary":
    "Thuộc tính dữ liệu: {properties} · Liên kết: {links} · {datasource}",
  "ontology.model.sameForAll":
    "Mọi loại đều cùng {by} nên màu không phân biệt được.",
  "ontology.model.details": "Chi tiết loại đối tượng",
  "ontology.model.closeDetails": "Đóng chi tiết",
  "ontology.model.seeAllProperties": "Xem tất cả thuộc tính ({count})",
  "ontology.model.fewerProperties": "Thu gọn",
  "ontology.policies.title": "Quyền theo dòng & trường",
  "ontology.policies.hint":
    "Chính sách thuộc mô hình đang soạn: có hiệu lực sau khi phiên bản được phát hành.",
  "ontology.policies.create": "Tạo chính sách",
  "ontology.policies.empty": "Chưa có chính sách",
  "ontology.policies.emptyDescription":
    "Tạo chính sách theo dòng hoặc che thuộc tính. Có hiệu lực sau khi phiên bản tiếp theo được phát hành.",
  "ontology.policies.kind": "Loại",
  "ontology.policies.appliesTo": "Áp dụng cho",
  "ontology.policies.rule": "Quy tắc",
  "ontology.policies.rowPolicy": "Chính sách dòng",
  "ontology.policies.propertyMask": "Che thuộc tính",
  "ontology.policies.allRows": "mọi dòng",
  "ontology.policies.readOnly":
    "Chỉ người chỉnh sửa mới sửa được chính sách trong mô hình đang soạn.",
  "ontology.policies.dialogHint":
    "Chính sách dòng chỉ hiện các đối tượng khớp điều kiện; che thuộc tính ẩn thuộc tính với các vai trò không được chọn.",
  "ontology.policies.property": "Thuộc tính",
  "ontology.policies.chooseProperty": "Chọn thuộc tính",
  "ontology.policies.operator": "Toán tử",
  "ontology.policies.value": "Giá trị",
  "ontology.policies.valueHint":
    "Dùng $user.email hoặc $user.id cho người đang xem; với In, ngăn cách nhiều giá trị bằng dấu phẩy.",
  "ontology.policies.allRowsRoles": "Vai trò thấy mọi dòng",
  "ontology.policies.maskedProperties": "Thuộc tính cần ẩn",
  "ontology.policies.visibleTo": "Hiển thị cho",
  "ontology.policies.save": "Lưu chính sách",
  "ontology.versions.title": "Phiên bản",
  "ontology.versions.hint":
    "Mô hình đang soạn là bản nháp mà việc tải lên và chỉnh sửa thay đổi. Phát hành sẽ cố định nó, và agent dùng phiên bản phát hành mới nhất.",
  "ontology.versions.newDraft": "Tạo mô hình mới để soạn",
  "ontology.versions.empty": "Chưa có phiên bản.",
  "ontology.versions.version": "Phiên bản",
  "ontology.versions.created": "Tạo lúc",
  "ontology.versions.published": "Phát hành lúc",
  "ontology.versions.workingModel": "Đang soạn",
  "ontology.versions.shown": "đang xem",
  "ontology.publications.title": "Phát hành",
  "ontology.publications.hint":
    "Phiên bản phát hành mới nhất là phiên bản agent và việc đọc đối tượng sử dụng.",
  "ontology.publications.empty": "Chưa phát hành",
  "ontology.publications.emptyDescription":
    "Chưa có phiên bản nào của ontology này được phát hành. Hãy phát hành trong mục Phiên bản.",
  "ontology.publications.event": "Sự kiện",
  "ontology.publications.active": "Đang dùng",
  "ontology.publications.superseded": "Đã được thay",
  "ontology.settings.title": "File mô hình (.ttl)",
  "ontology.settings.hint":
    "Ontology được tạo từ hai tệp này. Tải lên hoặc xoá một tệp sẽ dựng lại mô hình đang soạn; chính sách, hành động và tự động hoá tạo trong Lumora vẫn giữ nguyên.",
  "ontology.settings.modelFile": "Tệp ontology",
  "ontology.settings.modelHint": "Tệp Turtle (.ttl) mô tả mô hình ontology.",
  "ontology.settings.mappingFile": "Tệp ánh xạ",
  "ontology.settings.mappingHint":
    "Tệp R2RML (.ttl) ánh xạ mô hình tới nguồn dữ liệu.",
  "ontology.settings.noFile": "Chưa tải tệp lên",
  "ontology.settings.upload": "Tải lên",
  "ontology.settings.replace": "Thay tệp",
  "ontology.settings.remove": "Xoá",
  "ontology.settings.modelFirst": "Hãy tải tệp ontology lên trước.",
  "ontology.settings.modelRead":
    "Loại đối tượng: {types} · Loại liên kết: {links} · Thuộc tính: {properties} · Loại giá trị: {valueTypes}",
  "ontology.settings.bound":
    "Loại đối tượng đã gắn dữ liệu: {bound}/{total}. Chưa có nguồn dữ liệu: {unbound}.",
  "ontology.settings.repaired": "Đã sửa {count} nhãn bị lỗi ký tự.",
  "ontology.settings.warnings": "{count} ghi chú khi đọc tệp",
  "ontology.settings.modelUploaded":
    "Đã đọc tệp ontology và dựng lại mô hình đang soạn.",
  "ontology.settings.mappingUploaded":
    "Đã đọc tệp ánh xạ và gắn các loại đối tượng với bảng dữ liệu.",
  "ontology.settings.uploadFailed": "Không dùng được tệp này.",
  "ontology.settings.removed": "Đã xoá tệp và dựng lại mô hình đang soạn.",
  "ontology.settings.removeModelTitle": "Xoá tệp ontology?",
  "ontology.settings.removeModelDescription":
    "Tệp ánh xạ cũng bị xoá, và mô hình đang soạn mất các loại đối tượng, thuộc tính và liên kết. Các phiên bản đã phát hành không đổi.",
  "ontology.settings.removeMappingTitle": "Xoá tệp ánh xạ?",
  "ontology.settings.removeMappingDescription":
    "Các loại đối tượng vẫn giữ nhưng không còn nguồn dữ liệu. Các phiên bản đã phát hành không đổi.",
  "ontology.share.button": "Chia sẻ",
  "ontology.share.title": "Chia sẻ ontology này",
  "ontology.share.description":
    "Cấp quyền truy cập ontology này cho người hoặc cả phòng ban trong tổ chức. Thành viên phòng ban nhận quyền của phòng ban, kể cả người vào sau. Chủ sở hữu luôn có toàn quyền.",
  "ontology.share.add": "Thêm người hoặc phòng ban",
  "ontology.share.searchPeople": "Tìm người hoặc phòng ban…",
  "ontology.share.noPeople": "Không tìm thấy người hay phòng ban nào.",
  "ontology.share.addPerson": "Thêm",
  "ontology.share.person": "Người hoặc phòng ban",
  "ontology.share.owner": "Chủ sở hữu",
  "ontology.share.view": "Xem",
  "ontology.share.manage": "Quản lý",
  "ontology.share.publish": "Phát hành",
  "ontology.share.delete": "Xoá",
  "ontology.share.share": "Chia sẻ",
  "ontology.share.remove": "Gỡ quyền",
  "ontology.share.empty": "Chưa chia sẻ với ai.",
  "ontology.share.addCount": "Thêm {count}",
  "ontology.share.memberOne": "1 thành viên",
  "ontology.share.memberCount": "{count} thành viên",
  "ontology.share.hint":
    "Quản lý: sửa mô hình đang soạn, tải tệp và chính sách. Phát hành: phát hành phiên bản. Xoá: lưu trữ và xoá dữ liệu. Chia sẻ: thay đổi ai có quyền. Bạn chỉ cấp được quyền mình đang có.",
  "ontology.spec.title": "Đặc tả vận hành",
  "ontology.spec.generated":
    "Đã tạo từ các tệp lúc {date}: tên ở ngôn ngữ khác, đơn vị, nguồn, danh sách mã và bảng dữ liệu, dành cho agent.",
  "ontology.spec.keptEdited":
    "Đặc tả đã được sửa tay nên lần tải lên lúc {date} giữ nguyên. Tạo lại để thay bằng bản từ các tệp.",
  "ontology.spec.regenerate": "Tạo lại",
  "ontology.spec.regenerated": "Đã tạo lại đặc tả vận hành từ các tệp.",
  "settings.retention.title": "Tệp của agent đã lưu trữ",
  "settings.retention.scope":
    "Giữ tệp đính kèm chat và tệp knowledge của agent đã lưu trữ bao lâu trước khi xoá. Cuộc trò chuyện và bản thân agent vẫn được giữ.",
  "settings.retention.label": "Xoá tệp sau",
  "settings.retention.off": "Giữ khi còn lưu trữ (tắt)",
  "settings.retention.days": "{days} ngày sau khi lưu trữ",
  "settings.retention.custom": "Tuỳ chỉnh…",
  "settings.retention.customLabel": "Số ngày (0–3650)",
  "settings.retention.invalid": "Nhập số ngày nguyên từ 0 đến 3650.",
  "settings.retention.current":
    "Hiện tại: tệp bị xoá {days} ngày sau khi agent được lưu trữ.",
  "settings.retention.currentOff":
    "Hiện tại: tệp được giữ khi agent còn lưu trữ.",
  "settings.retention.updated": "đổi lúc {date}",
  "settings.retention.saved":
    "Đã lưu: tệp của agent đã lưu trữ sẽ bị xoá sau {days} ngày.",
  "settings.retention.savedOff":
    "Đã lưu: tệp của agent đã lưu trữ được giữ lại.",
  "settings.retention.saveFailed": "Không lưu được cài đặt.",
  "settings.retention.loadFailed": "Không tải được cài đặt.",
  "settings.retention.readOnly":
    "Chỉ quản trị viên có quyền xoá agent mới đổi được mục này.",
  "chat.viewLarger": "Xem ảnh lớn",
  "chat.downloadImage": "Tải ảnh về",
  "chat.imageLoading": "Đang tải ảnh…",
  "chat.code.copy": "Sao chép",
  "chat.code.copied": "Đã sao chép",
  "chat.code.showDiagram": "Xem sơ đồ",
  "chat.code.showCode": "Xem code",
  "chat.code.diagram": "Sơ đồ",
  "chat.code.diagramHint":
    "Kéo để di chuyển sơ đồ; dùng các nút để phóng to, thu nhỏ.",
  "chat.code.diagramLoading": "Đang vẽ sơ đồ…",
  "chat.code.diagramFailed":
    "Không vẽ được sơ đồ này. Hãy xem code để kiểm tra.",
  "chat.code.downloadDiagram": "Tải sơ đồ về",
  "chat.code.fullscreen": "Toàn màn hình",
  "chat.code.zoomIn": "Phóng to",
  "chat.code.zoomOut": "Thu nhỏ",
  "chat.code.reset": "Về mặc định",
  "chat.code.panUp": "Di chuyển lên",
  "chat.code.panDown": "Di chuyển xuống",
  "chat.code.panLeft": "Di chuyển sang trái",
  "chat.code.panRight": "Di chuyển sang phải",
  "chat.jumpToMessage": "Đi tới tin nhắn của bạn",
  "common.closeNotification": "Đóng thông báo",
  "connection.offlineTitle": "Bạn đang mất kết nối mạng",
  "connection.offlineDescription":
    "Hãy kiểm tra mạng. Hệ thống sẽ tự kết nối lại.",
  "connection.serverTitle": "Không kết nối được máy chủ",
  "connection.serverDescription":
    "Mạng vẫn ổn nhưng máy chủ chưa phản hồi. Đang tự động thử lại…",
  "connection.retry": "Thử lại ngay",
  "connection.restored": "Đã kết nối lại",
  "connection.restoredDescription": "Kết nối của bạn đã được khôi phục.",
  "nav.emailSettings": "Cài đặt email",
  "nav.emailDeliveries": "Nhật ký gửi email",
  "emailSettings.saved": "Đã lưu cài đặt email.",
  "emailSettings.saveFailed": "Không lưu được cài đặt email.",
  "emailSettings.loadFailed": "Không tải được cài đặt email.",
  "emailSettings.readOnly":
    "Bạn chỉ xem được. Muốn thay đổi cần quyền quản lý mẫu email.",
  "emailSettings.invalidEmail": "Nhập địa chỉ email hợp lệ.",
  "emailSettings.charactersLeft": "Còn {count} ký tự",
  "emailSettings.notConfiguredTitle": "Máy chủ chưa được cấu hình gửi email",
  "emailSettings.notConfiguredBody":
    "Email sẽ không được gửi; mỗi email được ghi vào nhật ký với trạng thái bỏ qua. Bạn vẫn có thể chuẩn bị cài đặt bên dưới.",
  "emailSettings.tab.sender": "Người gửi & tên miền",
  "emailSettings.tab.branding": "Thương hiệu",
  "emailSettings.tab.rules": "Quy tắc gửi",
  "emailSettings.tab.suppressions": "Danh sách chặn",
  "emailSettings.tab.layout": "Bố cục",
  "emailSettings.sender.title": "Người gửi",
  "emailSettings.sender.description":
    "Email của workspace này được gửi từ ai và thư trả lời sẽ đi đâu.",
  "emailSettings.sender.fromName": "Tên người gửi",
  "emailSettings.sender.fromNamePlaceholder": "Tên workspace",
  "emailSettings.sender.fromNameHint":
    "Hiển thị trong hộp thư. Để trống sẽ dùng tên workspace.",
  "emailSettings.sender.replyTo": "Địa chỉ nhận trả lời",
  "emailSettings.sender.replyToHint":
    "Thư trả lời sẽ đến địa chỉ này thay vì địa chỉ người gửi. Không bắt buộc.",
  "emailSettings.sender.fromAddress": "Địa chỉ gửi",
  "emailSettings.sender.localPart": "Phần trước @",
  "emailSettings.sender.serverAddress": "Địa chỉ của máy chủ",
  "emailSettings.sender.willSendFrom": "Email sẽ được gửi từ {address}.",
  "emailSettings.sender.noDomains":
    "Máy chủ chưa có tên miền gửi riêng, nên email được gửi từ {address}.",
  "emailSettings.sender.localPartInvalid":
    "Chỉ dùng chữ, số, dấu chấm và - _ +, không có dấu chấm ở đầu hoặc cuối.",
  "emailSettings.dns.verified": "Đã xác minh",
  "emailSettings.dns.missing": "Chưa có",
  "emailSettings.dns.mismatch": "Sai giá trị",
  "emailSettings.dns.lookupFailed": "Không kiểm tra được",
  "emailSettings.dns.notConfigured": "Hỏi nhà cung cấp email",
  "emailSettings.dns.checkNow": "Kiểm tra DNS ngay",
  "emailSettings.dns.title": "Bản ghi tên miền",
  "emailSettings.dns.description":
    "Thêm các bản ghi TXT này ở nhà cung cấp DNS để máy chủ email tin tưởng thư từ tên miền. Trạng thái là kết quả tra DNS trực tiếp; bản ghi mới có thể mất vài giờ mới xuất hiện.",
  "emailSettings.dns.failed": "Không kiểm tra được bản ghi DNS.",
  "emailSettings.dns.ready": "Sẵn sàng",
  "emailSettings.dns.notReady": "Cần thêm bản ghi",
  "emailSettings.dns.checkedAt": "Kiểm tra lúc {time}",
  "emailSettings.dns.record": "Bản ghi",
  "emailSettings.dns.host": "Host",
  "emailSettings.dns.value": "Giá trị",
  "emailSettings.dns.status": "Trạng thái",
  "emailSettings.dns.foundInstead": "Đang có: {value}",
  "emailSettings.dns.copy": "Sao chép",
  "emailSettings.branding.title": "Thương hiệu",
  "emailSettings.branding.description":
    "Giao diện bao quanh nội dung của mọi email từ workspace này.",
  "emailSettings.branding.showLogo": "Hiển thị logo workspace",
  "emailSettings.branding.showLogoHint":
    "Hiển thị ở đầu mỗi email. Tắt thì hiển thị tên workspace.",
  "emailSettings.branding.noLogo":
    "Workspace chưa có logo nên email hiển thị tên. Quản trị nền tảng có thể thêm logo trong mục Tenant.",
  "emailSettings.branding.accent": "Màu nhấn",
  "emailSettings.branding.accentPicker": "Chọn màu nhấn",
  "emailSettings.branding.resetAccent": "Dùng mặc định",
  "emailSettings.branding.accentHint": "Dùng cho nút và liên kết.",
  "emailSettings.branding.accentInvalid":
    "Nhập màu dạng #rrggbb, ví dụ #0e7490.",
  "emailSettings.branding.support": "Địa chỉ hỗ trợ",
  "emailSettings.branding.supportHint":
    "Hiển thị ở chân email làm nơi liên hệ hỗ trợ. Không bắt buộc.",
  "emailSettings.branding.footer": "Nội dung chân email",
  "emailSettings.branding.footerPlaceholder": "Ví dụ tên và địa chỉ công ty",
  "emailSettings.branding.sample": "Xem mẫu",
  "emailSettings.branding.workspaceName": "Tên workspace",
  "emailSettings.branding.sampleHeading": "Bạn được mời",
  "emailSettings.branding.sampleButton": "Chấp nhận lời mời",
  "emailSettings.rules.testModeOnTitle": "Đang bật chế độ thử",
  "emailSettings.rules.testModeOnBody":
    "Mọi email của workspace này được gửi tới {address} thay vì người nhận thật.",
  "emailSettings.rules.title": "Quy tắc gửi",
  "emailSettings.rules.description":
    "Giới hạn và công tắc an toàn cho email của workspace này.",
  "emailSettings.rules.retention": "Giữ nhật ký gửi trong (ngày)",
  "emailSettings.rules.retentionHint":
    "Mục cũ hơn sẽ bị xóa. Từ 7 đến 730 ngày.",
  "emailSettings.rules.retentionInvalid": "Nhập số nguyên từ 7 đến 730.",
  "emailSettings.rules.perMinute": "Số email mỗi phút",
  "emailSettings.rules.perMinuteHint":
    "Vượt quá mức này, email sẽ chờ và được gửi sau ít phút.",
  "emailSettings.rules.perMinuteInvalid": "Nhập số nguyên từ 1 đến 1.000.",
  "emailSettings.rules.testMode": "Chế độ thử",
  "emailSettings.rules.testModeHint":
    "Gửi mọi email tới một địa chỉ thử thay vì người nhận thật. Tiêu đề ghi rõ email dành cho ai.",
  "emailSettings.rules.testRecipient": "Địa chỉ thử",
  "emailSettings.rules.testRecipientRequired":
    "Chế độ thử cần một địa chỉ thử.",
  "emailSettings.rules.blockUntranslated":
    "Chỉ gửi bằng ngôn ngữ của workspace",
  "emailSettings.rules.blockUntranslatedHint":
    "Bỏ qua email chưa có nội dung bằng ngôn ngữ của workspace thay vì gửi bằng tiếng Anh. Hiện mọi email của Lumora đều có đủ năm ngôn ngữ, nên tùy chọn này có tác dụng khi thêm ngôn ngữ mới.",
  "emailSettings.suppressions.title": "Danh sách chặn",
  "emailSettings.suppressions.description":
    "Những địa chỉ workspace này không bao giờ gửi email tới. Địa chỉ bị máy chủ email từ chối vĩnh viễn sẽ tự động được thêm vào.",
  "emailSettings.suppressions.add": "Thêm địa chỉ",
  "emailSettings.suppressions.search": "Tìm địa chỉ",
  "emailSettings.suppressions.loadFailed": "Không tải được danh sách.",
  "emailSettings.suppressions.noMatches": "Không có địa chỉ phù hợp.",
  "emailSettings.suppressions.empty":
    "Chưa chặn địa chỉ nào. Email được gửi tới mọi người.",
  "emailSettings.suppressions.email": "Địa chỉ email",
  "emailSettings.suppressions.reason": "Lý do",
  "emailSettings.suppressions.note": "Ghi chú",
  "emailSettings.suppressions.noteOptional": "Ghi chú (không bắt buộc)",
  "emailSettings.suppressions.added": "Ngày thêm",
  "emailSettings.suppressions.addedToast": "{email} sẽ không nhận email nữa.",
  "emailSettings.suppressions.reasonManual": "Thêm thủ công",
  "emailSettings.suppressions.reasonRejected": "Bị máy chủ email từ chối",
  "emailSettings.suppressions.bySystem": "Tự động thêm",
  "emailSettings.suppressions.remove": "Cho phép gửi lại",
  "emailSettings.suppressions.removeTitle":
    "Cho phép gửi email tới địa chỉ này lại?",
  "emailSettings.suppressions.removeBody":
    "{email} sẽ nhận lại email của workspace này.",
  "emailSettings.suppressions.removed": "{email} đã có thể nhận email lại.",
  "emailSettings.suppressions.removeFailed":
    "Không gỡ được địa chỉ khỏi danh sách.",
  "emailSettings.suppressions.addTitle": "Ngừng gửi email tới một địa chỉ",
  "emailSettings.suppressions.addDescription":
    "Workspace này sẽ bỏ qua mọi email tới địa chỉ này, kể cả lời mời.",
  "emailSettings.suppressions.addFailed": "Không thêm được địa chỉ.",
  "emailSettings.layout.loadFailed": "Không tải được bố cục.",
  "emailSettings.layout.previewFailed": "Không hiển thị được bản xem trước.",
  "emailSettings.layout.saved":
    "Bố cục phiên bản {version} đang được dùng cho mọi email.",
  "emailSettings.layout.saveFailed": "Không lưu được bố cục.",
  "emailSettings.layout.restored": "Đã khôi phục thành phiên bản {version}.",
  "emailSettings.layout.builtIn": "Bố cục có sẵn",
  "emailSettings.layout.builtInNote": "Bố cục mặc định của Lumora.",
  "emailSettings.layout.version": "Phiên bản {version}",
  "emailSettings.layout.title": "Bố cục email của nền tảng",
  "emailSettings.layout.description":
    "HTML bao quanh mọi email của mọi workspace. Thương hiệu của từng workspace sẽ điền vào các vị trí.",
  "emailSettings.layout.html": "HTML bố cục",
  "emailSettings.layout.problem.empty": "Bố cục đang trống.",
  "emailSettings.layout.problem.tooLong": "Bố cục tối đa 100.000 ký tự.",
  "emailSettings.layout.problem.unknownSlot":
    "Có vị trí không tồn tại. Chỉ dùng các vị trí bên dưới.",
  "emailSettings.layout.problem.body": "Bố cục phải có {{body}} đúng một lần.",
  "emailSettings.layout.ok": "Bố cục hợp lệ.",
  "emailSettings.layout.slots": "Vị trí điền",
  "emailSettings.layout.slot.body": "Nội dung email (bắt buộc, một lần)",
  "emailSettings.layout.slot.subject": "Tiêu đề",
  "emailSettings.layout.slot.preheader": "Đoạn xem trước sau tiêu đề",
  "emailSettings.layout.slot.brand": "Logo, hoặc tên workspace",
  "emailSettings.layout.slot.workspaceName": "Tên workspace",
  "emailSettings.layout.slot.accentColor": "Màu nhấn, ví dụ #1a4d39",
  "emailSettings.layout.slot.supportEmail": "Địa chỉ hỗ trợ, hoặc để trống",
  "emailSettings.layout.slot.footer":
    "Chân email, địa chỉ hỗ trợ và tên workspace",
  "emailSettings.layout.slot.language": "Mã ngôn ngữ, ví dụ vi",
  "emailSettings.layout.note": "Ghi chú",
  "emailSettings.layout.notePlaceholder": "Đã thay đổi gì (không bắt buộc)",
  "emailSettings.layout.discard": "Bỏ thay đổi",
  "emailSettings.layout.save": "Lưu thành phiên bản mới",
  "emailSettings.layout.preview": "Xem trước",
  "emailSettings.layout.render": "Tạo bản xem trước",
  "emailSettings.layout.previewEmpty":
    "Tạo bản xem trước để xem email mời trong bố cục này.",
  "emailSettings.layout.previewHint":
    "Dùng HTML chưa lưu cùng thương hiệu của workspace này và dữ liệu mẫu.",
  "emailSettings.layout.versions": "Các phiên bản bố cục",
  "emailSettings.layout.versionsDescription":
    "Mỗi lần lưu đều được giữ lại. Khôi phục bản cũ sẽ lưu lại nó thành bản mới nhất.",
  "emailSettings.layout.versionColumn": "Phiên bản",
  "emailSettings.layout.savedBy": "Người lưu",
  "emailSettings.layout.current": "Đang dùng",
  "emailSettings.layout.restore": "Khôi phục",
  "emailDeliveries.reason.suppressed": "Địa chỉ nằm trong danh sách chặn",
  "emailDeliveries.reason.notConfigured": "Máy chủ chưa cấu hình gửi email",
  "emailDeliveries.reason.untranslated":
    "Chưa có nội dung bằng ngôn ngữ của workspace",
  "emailDeliveries.reason.renderFailed": "Không tạo được nội dung email",
  "emailDeliveries.reason.rejected": "Máy chủ email từ chối địa chỉ",
  "emailDeliveries.reason.smtpError":
    "Không kết nối được hoặc máy chủ email báo lỗi",
  "emailDeliveries.reason.other": "Lý do khác",
  "emailDeliveries.status.Sent": "Đã gửi",
  "emailDeliveries.status.Failed": "Thất bại",
  "emailDeliveries.status.Skipped": "Bỏ qua",
  "emailDeliveries.exportFailed": "Không xuất được nhật ký.",
  "emailDeliveries.export": "Xuất CSV",
  "emailDeliveries.subtitle":
    "Mọi email Lumora đã thử gửi, kèm lý do nếu không gửi được. Lưu trong {days} ngày.",
  "emailDeliveries.scope": "Email của",
  "emailDeliveries.scopePlatform": "Email của nền tảng",
  "emailDeliveries.statusFilter": "Trạng thái",
  "emailDeliveries.all": "Tất cả",
  "emailDeliveries.search": "Tìm kiếm",
  "emailDeliveries.searchPlaceholder": "Người nhận hoặc tiêu đề",
  "emailDeliveries.type": "Loại email",
  "emailDeliveries.allTypes": "Tất cả email",
  "emailDeliveries.from": "Từ ngày",
  "emailDeliveries.to": "Đến ngày",
  "emailDeliveries.loadFailed": "Không tải được nhật ký gửi.",
  "emailDeliveries.noMatches": "Không có email nào khớp bộ lọc.",
  "emailDeliveries.empty": "Chưa có email nào được gửi.",
  "emailDeliveries.time": "Thời gian",
  "emailDeliveries.email": "Email",
  "emailDeliveries.recipient": "Người nhận",
  "emailDeliveries.result": "Kết quả",
  "emailDeliveries.sentTo": "Chế độ thử: đã gửi tới {address}",
  "emailDeliveries.test": "Gửi thử",
  "billing.billingPeriod": "Kỳ thanh toán",
  "billing.plansTitle": "Chọn gói",
  "billing.plansSubtitle":
    "Học và chat trong một gói. Nâng cấp hoặc đổi gói bất cứ lúc nào; giá chưa gồm thuế.",
  "billing.period.label": "Kỳ thanh toán",
  "billing.period.month": "Theo tháng",
  "billing.period.sixMonths": "6 tháng",
  "billing.period.year": "Theo năm",
  "billing.billedAmountMonthly": "Thanh toán {amount} mỗi tháng",
  "billing.billedAmountSixMonths": "Thanh toán {amount} mỗi 6 tháng",
  "billing.billedAmountYearly": "Thanh toán {amount} mỗi năm",
  "billing.firstPeriodThenRegular": "{amount} cho kỳ đầu, sau đó {regular}",
  "billing.currentPlanBadge": "Gói hiện tại",
  "billing.freeAlwaysAvailable": "Luôn có sẵn",
  "billing.freeForever": "Miễn phí mãi mãi, không cần thẻ",
  "billing.perMonthShort": "/ tháng",
  "billing.freeTagline": "Dùng thử Lumora và học theo nhịp của bạn",
  "billing.freeIncludes": "Bao gồm",
  "billing.recommended": "Đề xuất",
  "billing.premium": "Premium",
  "billing.premiumTagline": "Mọi bài học, để tiến bộ đều đặn",
  "billing.premiumIncludes": "Premium có thêm",
  "billing.everythingInFree": "Mọi thứ trong gói Miễn phí",
  "billing.saveVsMonthly": "Tiết kiệm {percent}% so với trả theo tháng",
  "billing.trialBadge": "Dùng thử miễn phí {days} ngày",
  "billing.notIncluded": "Không bao gồm",
  "billing.startTrialDays": "Dùng thử miễn phí {days} ngày",
  "billing.upgrade": "Nâng cấp lên Premium",
  "billing.extendPremium": "Gia hạn Premium",
  "billing.paidByTransfer": "Thanh toán một lần (không tự gia hạn)",
  "billing.noPermissionToSubscribe":
    "Vai trò của bạn không thể mua gói. Hãy hỏi quản trị workspace.",
  "billing.plansFootnote":
    "Giá chưa gồm thuế. Giới hạn chat tự đặt lại; không tính phí theo từng tin nhắn.",
  "billing.checkoutTitle": "Nâng cấp lên Premium",
  "billing.checkoutDescription":
    "Chọn kỳ thanh toán, thêm mã giảm giá nếu có, rồi thanh toán bằng thẻ hoặc chuyển khoản.",
  "billing.feature.agentChat": "Trò chuyện với các agent AI của workspace",
  "billing.feature.helpCenter": "Trung tâm trợ giúp và gửi yêu cầu hỗ trợ",
  "settings.tab.account": "Tài khoản",
  "settings.tab.workspace": "Workspace",
  "settings.emailSummaryHint":
    "Một email ngắn tóm tắt hoạt động gần đây của bạn.",
  "settings.productAnnouncementsHint":
    "Tính năng mới và thay đổi, hiển thị trong mục Thông báo.",
  "settings.workspaceIntro":
    "Các cài đặt này áp dụng cho mọi người trong workspace.",
  "nav.legal": "Tài liệu pháp lý",
  "legal.privacy": "Chính sách quyền riêng tư",
  "legal.terms": "Điều khoản sử dụng",
  "legal.versionUpdated": "Phiên bản {version} · Cập nhật {date}",
  "legal.builtInVersion": "Phiên bản tiêu chuẩn",
  "legal.fallbackNotice":
    "Tài liệu này chưa có bằng ngôn ngữ của bạn nên đang hiển thị tiếng Anh.",
  "legal.loadFailed": "Không tải được tài liệu.",
  "legal.contents": "Mục lục",
  "legal.backToLumora": "Quay lại Lumora",
  "legal.agreeSentence": "Tôi đã đọc và đồng ý với {terms} và {privacy}.",
  "legal.mustAgree":
    "Vui lòng đồng ý với Điều khoản sử dụng và Chính sách quyền riêng tư để tiếp tục.",
  "legal.acceptFailed": "Không lưu được sự đồng ý của bạn. Hãy thử lại.",
  "legal.gateTitle": "Vui lòng xem điều khoản của chúng tôi",
  "legal.gateDescription":
    "Để tiếp tục dùng Lumora, hãy đọc và đồng ý với các tài liệu sau.",
  "legal.gateUpdatedTitle": "Chúng tôi đã cập nhật điều khoản",
  "legal.gateUpdatedDescription":
    "Vui lòng xem nội dung thay đổi và đồng ý để tiếp tục.",
  "legal.signOutInstead": "Đăng xuất",
  "legal.accept": "Đồng ý và tiếp tục",
  "legal.admin.intro":
    "Các tài liệu mọi người dùng đồng ý khi đăng ký. Sửa từng ngôn ngữ rồi xuất bản phiên bản mới; bạn có thể yêu cầu mọi người đồng ý lại. Nên nhờ luật sư xem lại nội dung trước khi áp dụng chính thức.",
  "legal.admin.currentVersion": "Phiên bản {version} đang công khai",
  "legal.admin.draftLanguages": "Có thay đổi chưa xuất bản: {languages}",
  "legal.admin.noDrafts": "Không có thay đổi chưa xuất bản.",
  "legal.admin.viewPublic": "Xem trang công khai",
  "legal.admin.publish": "Xuất bản",
  "legal.admin.hasDraft": "Có thay đổi chưa xuất bản",
  "legal.admin.versions": "Các phiên bản đã xuất bản",
  "legal.admin.versionsHint":
    "Mỗi phiên bản được lưu kèm ngày và người xuất bản; sự đồng ý của người dùng gắn với một phiên bản.",
  "legal.admin.version": "Phiên bản",
  "legal.admin.note": "Điểm thay đổi",
  "legal.admin.acceptance": "Đồng ý",
  "legal.admin.published": "Đã xuất bản",
  "legal.admin.current": "Đang công khai",
  "legal.admin.askedAgain": "Đã yêu cầu đồng ý lại",
  "legal.admin.notAsked": "Không yêu cầu lại",
  "legal.admin.noVersions":
    "Chưa xuất bản phiên bản nào: đang hiển thị nội dung tiêu chuẩn.",
  "legal.admin.draftSaved": "Đã lưu bản nháp. Hãy xuất bản để công khai.",
  "legal.admin.saveFailed": "Không lưu được bản nháp.",
  "legal.admin.draft": "Bản nháp",
  "legal.admin.title": "Tiêu đề",
  "legal.admin.write": "Soạn",
  "legal.admin.preview": "Xem trước",
  "legal.admin.body": "Nội dung",
  "legal.admin.markdownHint":
    "Markdown: ## cho tiêu đề mục, - cho danh sách, **in đậm**.",
  "legal.admin.saveDraft": "Lưu nháp",
  "legal.admin.undoChanges": "Hoàn tác",
  "legal.admin.discardDraft": "Bỏ bản nháp",
  "legal.admin.publishedToast": "Phiên bản {version} đã được công khai.",
  "legal.admin.publishFailed": "Không xuất bản được tài liệu.",
  "legal.admin.publishTitle": "Xuất bản phiên bản {version}",
  "legal.admin.publishDescription":
    "Bản nháp ở {languages} sẽ được công khai. Các ngôn ngữ khác giữ nguyên nội dung hiện tại.",
  "legal.admin.notePlaceholder":
    "Hiển thị cho người dùng khi được yêu cầu đồng ý lại",
  "legal.admin.askAgain": "Yêu cầu mọi người đồng ý lại",
  "legal.admin.askAgainHint":
    "Dành cho thay đổi quan trọng: người dùng phải đồng ý phiên bản này ở lần mở Lumora tiếp theo.",
  "emailSettings.layout.slot.privacyUrl":
    "Địa chỉ Chính sách quyền riêng tư, hoặc để trống",
  "emailSettings.layout.slot.termsUrl":
    "Địa chỉ Điều khoản sử dụng, hoặc để trống",
  "settings.agents.tabs": "Thiết lập agent",
  "settings.agents.tab.categories": "Danh mục",
  "settings.agents.tab.tools": "Công cụ",
  "settings.agents.tab.plugins": "Plugin",
  "settings.agents.tab.functions": "Gán chức năng",
  "settings.agents.title": "Danh mục và công cụ",
  "settings.agents.description":
    "Các danh mục để xếp agent và các function tool mà agent trong workspace này được gọi.",
  "settings.agents.allTools": "Cho phép mọi tool, kể cả tool thêm sau này.",
  "settings.agents.pluginLimitFailed": "Không lưu được giới hạn.",
  "settings.agents.pluginLimitSaved": "Đã lưu giới hạn plugin",
  "settings.agents.pluginLimitHint":
    "Chỉ tính plugin người dùng tự thêm, không tính plugin gắn sẵn trong agent. 0 là tắt plugin riêng; tối đa 10. Mỗi tin nhắn gọi được tối đa 10 dịch vụ, plugin gắn sẵn của agent được ưu tiên.",
  "settings.agents.pluginLimit": "Số plugin riêng mỗi người được bật",
  "settings.agents.editTitle": "Sửa cài đặt agent",
  "settings.agents.editDescription":
    "Thay đổi áp dụng cho mọi người trong workspace. Trình sửa agent chỉ hiện các tool được cho phép ở đây.",
  "tenants.agentSearchTools": "Tìm tool",
  "tenants.agentNoToolMatches": "Không có tool phù hợp.",
  "markdown.editor": "Trình soạn Markdown",
  "markdown.formatting": "Định dạng",
  "markdown.bold": "In đậm",
  "markdown.italic": "In nghiêng",
  "markdown.heading": "Tiêu đề",
  "markdown.quote": "Trích dẫn",
  "markdown.code": "Mã",
  "markdown.link": "Liên kết",
  "markdown.bulletList": "Danh sách dấu chấm",
  "markdown.numberedList": "Danh sách đánh số",
  "markdown.taskList": "Danh sách việc cần làm",
  "markdown.copy": "Sao chép nội dung",
  "markdown.copied": "Đã sao chép",
  "markdown.view": "Chế độ xem",
  "markdown.write": "Soạn",
  "markdown.preview": "Xem trước",
  "markdown.split": "Song song",
  "markdown.expand": "Toàn màn hình",
  "markdown.collapse": "Thoát toàn màn hình",
  "markdown.empty": "Chưa có nội dung để xem trước.",
  "markdown.supported": "Hỗ trợ Markdown",
  "markdown.placeholderText": "nội dung",
  "settings.group.personal": "Cá nhân",
  "settings.group.workspace": "Workspace",
  "settings.area.accountDescription":
    "Hồ sơ, mật khẩu và mức sử dụng gói của bạn.",
  "settings.area.securityDescription":
    "Các thiết bị đang đăng nhập và đăng nhập hai bước.",
  "settings.area.notificationsDescription": "Những gì Lumora gửi cho bạn.",
  "settings.area.plugins": "Plugin",
  "settings.area.pluginsDescription":
    "Plugin bạn dùng với agent, và công cụ luôn cho phép.",
  "settings.area.agents": "Agent",
  "settings.area.agentsDescription":
    "Cách xếp agent, công cụ agent được dùng, plugin và agent phụ trách từng chức năng.",
  "settings.area.general": "Chung",
  "settings.area.generalDescription":
    "Các cài đặt khác áp dụng cho mọi người trong workspace.",
  "nav.group.people": "Con người",
  "nav.group.ai": "AI và agent",
  "nav.group.email": "Email",
  "shell.accountNavigation": "Menu cài đặt",
  "shell.accountMenu": "Tài khoản của bạn",
  "shell.department": "Phòng ban",
  "shell.accountSettings": "Cài đặt tài khoản",
  "settings.area.menu": "Menu",
  "settings.area.menuDescription":
    "Cách menu bên trái gom các trang cho mọi người trong workspace này.",
  "navigation.title": "Nhóm trong menu",
  "navigation.description":
    "Các trang trong một nhóm được gập dưới một mục. Trang không thuộc nhóm nào vẫn nằm riêng.",
  "navigation.default": "Mặc định",
  "navigation.custom": "Đã sắp xếp riêng",
  "navigation.noGroups": "Không có nhóm: mọi trang nằm riêng.",
  "navigation.loadFailed": "Không tải được nhóm menu.",
  "navigation.editTitle": "Sắp xếp nhóm menu",
  "navigation.editDescription":
    "Thay đổi áp dụng cho mọi người trong workspace này. Nhóm hiện ở vị trí trang đầu tiên của nó, và mỗi người chỉ thấy trang họ được mở.",
  "navigation.groupName": "Tên nhóm",
  "navigation.groupNumber": "Nhóm {number}",
  "navigation.removeGroup": "Xoá nhóm {name}",
  "navigation.removePage": "Bỏ {name} khỏi nhóm",
  "navigation.addPage": "Thêm trang",
  "navigation.addPageTo": "Thêm trang vào {name}",
  "navigation.addGroup": "Thêm nhóm",
  "navigation.restoreDefault": "Khôi phục mặc định",
  "navigation.saved": "Đã lưu nhóm menu.",
  "navigation.restored": "Đã khôi phục menu mặc định.",
  "navigation.saveFailed": "Không lưu được nhóm menu.",
  "navigation.needName": "Nhóm nào cũng cần có tên.",
  "navigation.needPages": "Nhóm nào cũng cần ít nhất một trang.",
  "settings.subtitleByApp":
    "Cài đặt của workspace này, gom theo nơi sử dụng. Bạn chỉ thấy các mục vai trò của bạn được mở.",
  "settings.group.platform": "Nền tảng",
  "settings.group.ai": "AI",
  "settings.area.email": "Email",
  "settings.area.emailDescription":
    "Email của workspace này được gửi từ ai, trông như thế nào và quy tắc gửi.",
  "settings.updatedBy": "Cập nhật {time} bởi {name}",
  "settings.updatedAt": "Cập nhật {time}",
  "settings.email.delivery": "Gửi email",
  "settings.email.deliveryReady": "Đã kết nối máy chủ email",
  "settings.email.deliveryOff": "Chưa cấu hình máy chủ email",
  "settings.email.yes": "Có",
  "settings.email.no": "Không",
  "settings.email.off": "Tắt",
  "settings.email.testModeTo": "Bật: mọi email gửi tới {address}",
  "settings.email.open": "Mở cài đặt email",
  "billing.tier.pro": "Pro",
  "billing.tier.max": "Max",
  "billing.tier.ultra": "Ultra",
  "billing.tier.freeTagline": "Dùng thử Lumora với hạn mức chat nhỏ hơn",
  "billing.tier.proTagline": "Cho nhu cầu dùng đều đặn mỗi ngày",
  "billing.tier.maxTagline": "Cho nhu cầu dùng nhiều mỗi ngày",
  "billing.tier.ultraTagline": "Cho nhu cầu dùng nhiều nhất",
  "billing.tier.proUsage":
    "Chat với hạn mức mỗi phiên {hours} giờ và hạn mức hằng tuần",
  "billing.tier.multipleUsage":
    "Gấp {times} lần Pro mỗi {hours} giờ và mỗi tuần",
  "billing.tier.shareUsage":
    "{times} mức dùng của Pro mỗi {hours} giờ và mỗi tuần",
  "billing.tier.splitUsage":
    "{session} Pro mỗi phiên {hours} giờ · {week} Pro mỗi tuần",
  "billing.tier.everythingInPro": "Mọi thứ trong Pro",
  "billing.perMonthTax": "/ tháng + thuế",
  "billing.upgradeTo": "Nâng cấp lên {plan}",
  "billing.switchAtRenewal": "Chuyển sang {plan} khi gia hạn",
  "billing.renewAs": "Gia hạn bằng gói {plan}",
  "billing.startsOn": "Bắt đầu {date}",
  "billing.included": "Có",
  "billing.comparePlans": "So sánh tất cả các gói",
  "billing.compareFeature": "Quyền lợi",
  "billing.otherPlansTitle": "Các gói khác",
  "billing.otherPlansHint":
    "Nâng cấp có hiệu lực ngay và bạn chỉ trả phần chênh lệch cho thời gian còn lại của kỳ này. Gói thấp hơn bắt đầu từ lần gia hạn tiếp theo.",
  "billing.scheduledChange": "Chuyển sang {plan} vào {date}.",
  "billing.extendPlan": "Gia hạn",
  "billing.extendPlanTitle": "Gia hạn {plan}",
  "billing.extendHint":
    "Gói này không tự gia hạn. Gia hạn là thanh toán thêm một kỳ: thời gian mới được cộng tiếp sau ngày {date}, nên bạn không mất ngày nào.",
  "billing.renewLaterHint":
    "Gói này thanh toán một lần và không tự gia hạn. Từ ngày {date} (7 ngày trước khi hết hạn), nút Gia hạn sẽ hiện ở đây để bạn thanh toán thêm một kỳ; thời gian mới được cộng tiếp sau ngày hết hạn hiện tại.",
  "billing.extendDescription":
    "Thanh toán thêm một kỳ cho gói hiện tại. Thời gian mới bắt đầu sau ngày hết hạn hiện tại, nên bạn không mất ngày nào.",
  "billing.paidManually": "Do quản trị viên thiết lập",
  "billing.usage.title": "Mức sử dụng",
  "billing.usage.hint":
    "Chat, voice và các bài được AI chấm đều dùng hạn mức của gói; model lớn và voice dùng hết nhanh hơn.",
  "billing.usage.session": "Phiên hiện tại",
  "billing.usage.week": "Tuần này",
  "billing.usage.percentUsed": "Đã dùng {percent}%",
  "billing.usage.resets": "Đặt lại lúc {time}",
  "billing.usage.startsWithNext": "Bắt đầu từ tin nhắn tiếp theo",
  "billing.usage.loadFailed": "Không tải được mức sử dụng.",
  "billing.usage.limitReached": "Bạn đã đạt giới hạn chat.",
  "billing.usage.limitReachedUntil":
    "Bạn đã đạt giới hạn chat. Giới hạn đặt lại lúc {time}.",
  "billing.usage.nearSession":
    "Đã dùng {percent}% giới hạn phiên này · đặt lại lúc {time}",
  "billing.usage.nearWeek":
    "Đã dùng {percent}% giới hạn tuần này · đặt lại lúc {time}",
  "billing.usage.seePlans": "Xem các gói",
  "billing.change.upgradeDescription":
    "Gói mới có hiệu lực ngay. Bạn chỉ trả phần chênh lệch cho thời gian còn lại của kỳ này.",
  "billing.change.downgradeTitle": "Chuyển sang {plan}",
  "billing.change.downgradeDescription":
    "Gói hiện tại được giữ đến hết kỳ này. Không thu phí ngay.",
  "billing.change.dueNow": "Thanh toán ngay",
  "billing.change.startsOn": "Gói mới bắt đầu",
  "billing.change.now": "Ngay bây giờ",
  "billing.change.prorationNote":
    "Thu vào thẻ cho số ngày còn lại của kỳ này, chưa gồm thuế. Các kỳ gia hạn sau tính theo giá gói mới.",
  "billing.change.transferNote":
    "Thanh toán bằng chuyển khoản cho số ngày còn lại của kỳ này. Ngày kết thúc giữ nguyên.",
  "billing.change.downgradeNote":
    "Bạn giữ gói hiện tại đến {date}, sau đó gói mới gia hạn theo giá của nó.",
  "billing.change.confirmUpgrade": "Nâng cấp ngay",
  "billing.change.confirmDowngrade": "Chuyển khi gia hạn",
  "billing.change.payByTransfer": "Thanh toán bằng chuyển khoản",
  "billing.change.working": "Đang xử lý…",
  "billing.change.previewFailed": "Không tính được giá cho thay đổi này.",
  "billing.change.failed": "Không đổi được gói.",
  "billing.change.upgraded": "Bạn đã chuyển sang {plan}.",
  "billing.change.scheduled": "{plan} sẽ bắt đầu vào {date}.",
  "billingAdmin.tiersTitle": "Các gói",
  "billingAdmin.tiersHint":
    "Giá theo tháng của mỗi gói trả phí, chưa gồm thuế. Kỳ dài hơn dùng mức giảm bên dưới.",
  "billingAdmin.monthlyPrice": "Giá mỗi tháng",
  "billingAdmin.periodsTitle": "Kỳ thanh toán",
  "billingAdmin.periodsHint":
    "Kỳ nào được bán, và trả trước 6 hoặc 12 tháng tiết kiệm bao nhiêu.",
  "billingAdmin.noDiscount": "Giá gốc",
  "billingAdmin.periodDiscount": "Giảm giá",
  "billingAdmin.limitsTitle": "Giới hạn chat",
  "billingAdmin.limitsHint":
    "Mọi gói, kể cả Free, có hạn mức theo phiên và theo tuần. Đặt hạn mức của Pro bằng USD chi phí model; các gói khác là bội số của Pro. Phần học không bao giờ bị giới hạn.",
  "billingAdmin.allowanceTier": "Gói",
  "billingAdmin.allowanceSession": "Mỗi phiên (× Pro)",
  "billingAdmin.allowanceWeek": "Mỗi tuần (× Pro)",
  "billingAdmin.allowanceResult": "Hạn mức (phiên · tuần)",
  "billingAdmin.allowanceBase": "mốc",
  "billingAdmin.freeCost":
    "Một tài khoản Free tốn tối đa {amount} chi phí model mỗi tháng.",
  "billingAdmin.sessionHours": "Độ dài phiên",
  "billingAdmin.proSessionBudget": "Hạn mức Pro mỗi phiên",
  "billingAdmin.proWeeklyBudget": "Hạn mức Pro mỗi tuần",
  "billingAdmin.budgetHint":
    "Chi phí model tính bằng USD (token input, cached và output theo giá từng model). Người dùng chỉ thấy %.",
  "billingAdmin.multiplier": "{plan} × Pro mỗi {window}",
  "billingAdmin.marginTitle": "Kiểm tra chi phí",
  "billingAdmin.marginHint":
    "Doanh thu mỗi tháng của từng gói bên cạnh chi phí model nếu người dùng dùng hết hạn mức mỗi tuần. Trên 70% sẽ bị đánh dấu.",
  "billingAdmin.marginPlan": "Gói",
  "billingAdmin.marginRevenue": "Doanh thu / tháng",
  "billingAdmin.marginCost": "Chi phí model tối đa / tháng",
  "billingAdmin.marginShare": "Tỷ lệ chi phí",
  "billingAdmin.marginFlagged": "{count} dòng vượt 70%",
  "billingAdmin.taxTitle": "Thuế",
  "billingAdmin.taxHint":
    "Giá hiển thị chưa gồm thuế. Stripe Tax cộng thuế khi thanh toán thẻ; chuyển khoản cộng VAT theo tỷ lệ cố định.",
  "billingAdmin.stripeTax": "Stripe Tax khi thanh toán thẻ",
  "billingAdmin.stripeTaxHint":
    "Cần bật Stripe Tax trong tài khoản Stripe; khi thanh toán sẽ hỏi địa chỉ thanh toán.",
  "billingAdmin.transferVat": "Cộng VAT vào chuyển khoản",
  "billingAdmin.transferVatPercent": "Thuế suất VAT",
  "billingAdmin.invalidSettings":
    "Kiểm tra lại các giá trị: giá 5–10.000 USD, giảm giá 0–50%, hạn mức tuần không nhỏ hơn hạn mức phiên.",
  "billingAdmin.tabSubscribers": "Người dùng có gói",
  "billingAdmin.subscribersTitle": "Tài khoản trả phí",
  "billingAdmin.subscribersHint":
    "Tài khoản đang hoặc đã từng có gói trả phí. Cấp gói bằng tay khi người dùng trả theo cách khác, ví dụ tiền mặt.",
  "billingAdmin.subscribersAll": "Tất cả",
  "billingAdmin.subscribersEnded": "Đã hết hạn",
  "billingAdmin.subscribersFilter": "Lọc theo gói",
  "billingAdmin.subscribersSearch": "Tìm email hoặc tên",
  "billingAdmin.subscribersAccount": "Tài khoản",
  "billingAdmin.subscribersUntil": "Hạn đến",
  "billingAdmin.subscribersMethod": "Thanh toán bằng",
  "billingAdmin.subscribersEndedOn": "Hết hạn {date}",
  "billingAdmin.subscribersEmpty": "Chưa có tài khoản trả phí.",
  "billingAdmin.subscribersNoMatches": "Không có tài khoản phù hợp.",
  "billingAdmin.method.Stripe": "Thẻ (Stripe)",
  "billingAdmin.method.BankTransfer": "Chuyển khoản",
  "billingAdmin.method.Manual": "Cấp bằng tay",
  "billingAdmin.method.Simulated": "Thanh toán thử",
  "billingAdmin.grantTitle": "Cấp gói bằng tay",
  "billingAdmin.grantSetPlan": "Cấp gói",
  "billingAdmin.grantDescription":
    "Dành cho khoản thanh toán theo cách khác, ví dụ tiền mặt. Lý do được lưu trong lịch sử thanh toán và audit log.",
  "billingAdmin.grantAccountPlaceholder": "Tìm thành viên theo tên hoặc email",
  "billingAdmin.grantAccountNone":
    "Không có thành viên đang hoạt động nào khớp.",
  "billingAdmin.grantAccountLoadFailed": "Không tải được danh sách thành viên.",
  "billingAdmin.grantEmail": "Tài khoản",
  "billingAdmin.grantPlan": "Gói",
  "billingAdmin.grantUntil": "Hạn đến",
  "billingAdmin.grantAmount": "Số tiền đã nhận (không bắt buộc)",
  "billingAdmin.grantCurrency": "Tiền tệ",
  "billingAdmin.grantReason": "Lý do",
  "billingAdmin.grantReasonPlaceholder":
    "Đã trả 1.200.000 VND tiền mặt tại văn phòng",
  "billingAdmin.grantReasonHint":
    "Bắt buộc. Được lưu cùng lần cấp gói và hiện trong lịch sử của tài khoản.",
  "billingAdmin.grantSubmit": "Cấp gói",
  "billingAdmin.grantSaved": "Đã cấp gói {plan}.",
  "billingAdmin.grantEnded": "Đã kết thúc gói trả phí.",
  "billingAdmin.grantFailed": "Không cấp được gói.",
  "billingAdmin.grantStripeBlocked":
    "Đang trả bằng thẻ qua Stripe; hãy huỷ ở Stripe trước.",
  "billingAdmin.adjustTitle": "Điều chỉnh gói",
  "billingAdmin.adjustSubmit": "Lưu thay đổi",
  "billingAdmin.planUntil": "{plan} · đến {date}",
  "billingAdmin.grantCurrent": "Hiện tại",
  "billingAdmin.grantAfter": "Sau khi lưu",
  "billingAdmin.grantDowngradeWarning": "Gói bị hạ từ {from} xuống {to}.",
  "billingAdmin.grantShortenWarning":
    "Quyền sử dụng kết thúc sớm hơn hạn hiện tại, {date}.",
  "billingAdmin.grantScheduledWarning": "Thay đổi gói đã hẹn trước sẽ bị huỷ.",
  "billingAdmin.revokeTitle": "Thu hồi gói",
  "billingAdmin.revokeSubmit": "Thu hồi gói",
  "billingAdmin.revokeHint": "Tài khoản trở về Free ngay.",
  "billingAdmin.revokeReasonPlaceholder": "Cấp nhầm tài khoản",
  "billingAdmin.revokeReasonHint":
    "Bắt buộc. Được lưu cùng lần thu hồi và hiện trong lịch sử của tài khoản.",
  "billingAdmin.revokeFailed": "Không thu hồi được gói.",
  "billingAdmin.historyTitle": "Lịch sử thanh toán",
  "billingAdmin.historyDescription":
    "Các khoản thanh toán và gói cấp bằng tay, mới nhất trước.",
  "billingAdmin.historyEmpty": "Chưa có thanh toán nào.",
  "billingAdmin.recordedBy": "Ghi nhận bởi {email}",
  "billingAdmin.window.session": "phiên",
  "billingAdmin.window.week": "tuần",
  "auth.continueWithProvider": "Tiếp tục với {provider}",
  "auth.reset.title": "Quên mật khẩu",
  "auth.reset.description":
    "Nhập email công việc, chúng tôi sẽ gửi mã 6 số để bạn đặt mật khẩu mới.",
  "auth.reset.invalidEmail": "Nhập địa chỉ email hợp lệ.",
  "auth.reset.sendCode": "Gửi mã",
  "auth.reset.sendFailed": "Không gửi được mã. Vui lòng thử lại sau ít phút.",
  "auth.reset.newPasswordTitle": "Đặt mật khẩu mới",
  "auth.reset.codeSentTo":
    "Nếu có tài khoản dùng email này, mã đã được gửi tới",
  "auth.reset.newPassword": "Mật khẩu mới",
  "auth.reset.confirmPassword": "Nhập lại mật khẩu mới",
  "auth.reset.passwordHint": "Ít nhất {count} ký tự.",
  "auth.reset.passwordTooShort": "Mật khẩu cần ít nhất {count} ký tự.",
  "auth.reset.passwordMismatch": "Hai mật khẩu không khớp.",
  "auth.reset.save": "Lưu mật khẩu mới",
  "auth.reset.saving": "Đang lưu…",
  "auth.reset.failed": "Không đổi được mật khẩu.",
  "auth.reset.changeEmail": "Dùng email khác",
  "auth.reset.done":
    "Mật khẩu đã được đổi và bạn đã được đăng xuất trên các thiết bị khác. Hãy đăng nhập bằng mật khẩu mới.",
  "auth.reset.codeInvalid":
    "Mã không đúng hoặc đã hết hạn. Hãy kiểm tra email mới nhất hoặc gửi mã mới.",
  "auth.reset.wait":
    "Mã vừa được gửi. Vui lòng đợi một chút trước khi yêu cầu mã mới.",
  "help.messageCount": "{count} tin nhắn",
  "help.conversation": "Cuộc trao đổi",
  "help.replyPlaceholder": "Viết trả lời cho đội hỗ trợ…",
  "help.replyPlaceholderSupport": "Viết câu trả lời cho người gửi…",
  "help.sendShortcut": "⌘/Ctrl + Enter để gửi",
  "help.details": "Thông tin yêu cầu",
  "help.status": "Trạng thái",
  "help.requester": "Người gửi",
  "help.createdAt": "Gửi lúc",
  "help.lastActivity": "Hoạt động gần nhất",
  "help.closedAt": "Đóng lúc",
  "helpAdmin.settings": "Thiết lập",
  "helpAdmin.owner": "Người phụ trách",
  "helpAdmin.unassigned": "Chưa giao",
  "helpAdmin.ownerAll": "Tất cả",
  "helpAdmin.ownerMine": "Giao cho tôi",
  "helpAdmin.ownerPeople": "Người hỗ trợ",
  "helpAdmin.ownerDepartments": "Phòng ban",
  "helpAdmin.ownerUnknown": "Không còn hỗ trợ",
  "helpAdmin.assigned": "Đã giao yêu cầu",
  "helpAdmin.unassignedDone": "Đã bỏ người phụ trách",
  "helpAdmin.assignFailed": "Không giao được yêu cầu.",
  "helpAdmin.waitingHint": "Yêu cầu đang chờ hỗ trợ",
  "helpAdmin.queueEmptyMine":
    "Không có yêu cầu nào giao cho bạn hoặc phòng ban của bạn.",
  "nav.waitingCount": "{count} đang chờ",
  "notifications.supportRequestedTitle": "{person} đã gửi yêu cầu hỗ trợ",
  "notifications.supportRepliedTitle": "{person} đã trả lời yêu cầu hỗ trợ",
  "notifications.supportAssignedTitle": "Bạn được giao một yêu cầu hỗ trợ",
  "notifications.supportMessageBody": "{subject}: {message}",
  "notifications.supportAssignedBody": "{subject} · giao bởi {person}",
  "helpRouting.title": "Định tuyến yêu cầu mới",
  "helpRouting.description":
    "Chọn người hoặc phòng ban nhận yêu cầu mới theo từng chủ đề. Chủ đề chưa có người phụ trách sẽ báo cho mọi người hỗ trợ.",
  "helpRouting.everyone": "Tất cả người hỗ trợ",
  "helpRouting.saved": "Đã lưu định tuyến",
  "helpRouting.saveFailed": "Không lưu được định tuyến.",
  "helpRouting.loadFailed": "Không tải được định tuyến.",
  "settings.area.help": "Trợ giúp & hỗ trợ",
  "settings.area.helpDescription":
    "Ai nhận yêu cầu hỗ trợ mới, theo từng chủ đề",
  "settings.area.helpOpenQueue": "Mở danh sách yêu cầu",
  "emailTemplates.event.supportRequestCreated": "Yêu cầu hỗ trợ mới",
  "emailTemplates.event.supportRequestReplied": "Người gửi đã trả lời",
  "emailTemplates.event.supportRequestAssigned": "Yêu cầu hỗ trợ được giao",
  "audit.phrase": "{verb} {subject}",
  "audit.subject.tenant": "không gian làm việc",
  "audit.subject.tenantDomain": "tên miền",
  "audit.subject.tenantUser": "thành viên",
  "audit.subject.tenantAgentCategories": "danh mục agent",
  "audit.subject.tenantAgentFunctions": "function tool của agent",
  "audit.subject.user": "người dùng",
  "audit.subject.userInvitation": "lời mời",
  "audit.subject.agent": "agent",
  "audit.subject.agentRetentionSettings": "thời gian lưu tệp agent",
  "audit.subject.agentProviderProvisioning": "thiết lập agent",
  "audit.subject.agentKnowledgeFile": "tệp kiến thức",
  "audit.subject.agentKnowledgeFileIngestion": "xử lý tệp kiến thức",
  "audit.subject.agentFunctionMapping": "gán agent cho chức năng",
  "audit.subject.agentMember": "thành viên agent",
  "audit.subject.agentDepartment": "phòng ban của agent",
  "audit.subject.department": "phòng ban",
  "audit.subject.departmentMember": "thành viên phòng ban",
  "audit.subject.ingestionJob": "tác vụ xử lý",
  "audit.subject.chatSession": "cuộc trò chuyện",
  "audit.subject.learningUnit": "bài học",
  "audit.subject.course": "khoá học",
  "audit.subject.level": "cấp độ",
  "audit.subject.unit": "chương",
  "audit.subject.lesson": "bài học",
  "audit.subject.workbook": "bài tập",
  "audit.subject.grammarTopic": "chủ đề ngữ pháp",
  "audit.subject.studyPath": "lộ trình học",
  "audit.subject.studyLearningSettings": "cấu hình học tập",
  "audit.subject.studyLesson": "bài học",
  "audit.subject.studyQuestion": "câu hỏi",
  "audit.subject.readingListeningLesson": "bài đọc nghe",
  "audit.subject.integratedStudyLevel": "cấp độ học tích hợp",
  "audit.subject.integratedStudyUnit": "chương học tích hợp",
  "audit.subject.integratedStudyQuestion": "câu hỏi học tích hợp",
  "audit.subject.leaderboard": "bảng xếp hạng",
  "audit.subject.leaderboardSchedule": "lịch cập nhật bảng xếp hạng",
  "audit.subject.leaderboardRefresh": "cập nhật bảng xếp hạng",
  "audit.subject.billingSettings": "cấu hình thanh toán",
  "audit.subject.billingPromotion": "khuyến mãi",
  "audit.subject.subscription": "gói đăng ký",
  "audit.subject.payment": "thanh toán",
  "audit.subject.helpArticle": "bài hướng dẫn",
  "audit.subject.supportTicket": "yêu cầu hỗ trợ",
  "audit.subject.supportRouting": "định tuyến hỗ trợ",
  "audit.subject.workspace": "không gian (cũ)",
  "audit.subject.workspaceMember": "thành viên không gian (cũ)",
  "audit.subject.ontologyPack": "gói ontology",
  "audit.subject.ontologyPackVersion": "phiên bản ontology",
  "audit.subject.ontologyVersion": "phiên bản ontology",
  "audit.subject.ontologyModelFile": "tệp dữ liệu ontology",
  "audit.subject.ontologyAction": "thao tác ontology",
  "audit.subject.ontologyActionProposal": "đề xuất thao tác",
  "audit.subject.ontologyActionLogEntry": "nhật ký thao tác",
  "audit.subject.platform": "nền tảng",
  "audit.subject.rolePermission": "quyền của vai trò",
  "audit.subject.userRole": "vai trò của người dùng",
  "audit.subject.role": "vai trò",
  "audit.verb.created": "Đã tạo",
  "audit.verb.updated": "Đã cập nhật",
  "audit.verb.deleted": "Đã xoá",
  "audit.verb.archived": "Đã lưu trữ",
  "audit.verb.published": "Đã xuất bản",
  "audit.verb.unpublished": "Đã ngừng xuất bản",
  "audit.verb.added": "Đã thêm",
  "audit.verb.removed": "Đã gỡ",
  "audit.verb.roleChanged": "Đã đổi vai trò",
  "audit.verb.imported": "Đã nhập",
  "audit.verb.uploaded": "Đã tải lên",
  "audit.verb.shared": "Đã chia sẻ",
  "audit.verb.applied": "Đã thực hiện",
  "audit.verb.requested": "Đã yêu cầu",
  "audit.verb.approved": "Đã duyệt",
  "audit.verb.rejected": "Đã từ chối",
  "audit.verb.reverted": "Đã hoàn tác",
  "audit.verb.reordered": "Đã sắp xếp lại",
  "audit.verb.granted": "Đã cấp",
  "audit.verb.answered": "Đã trả lời",
  "audit.verb.closed": "Đã đóng",
  "audit.verb.assigned": "Đã giao",
  "audit.verb.succeeded": "Thành công:",
  "audit.verb.failed": "Thất bại:",
  "audit.verb.started": "Đã bắt đầu",
  "audit.verb.completed": "Đã hoàn thành",
  "audit.verb.resent": "Đã gửi lại",
  "audit.verb.revoked": "Đã thu hồi",
  "audit.verb.dataPurged": "Đã xoá dữ liệu",
  "audit.verb.loggedIn": "Đã đăng nhập:",
  "audit.verb.loggedOut": "Đã đăng xuất:",
  "audit.verb.registered": "Đã đăng ký",
  "audit.verb.resolved": "Đã mở",
  "audit.verb.accessDenied": "Bị từ chối truy cập:",
  "audit.verb.queued": "Đã xếp hàng",
  "audit.verb.upserted": "Đã lưu",
  "audit.verb.moved": "Đã chuyển",
  "audit.verb.deactivated": "Đã tắt",
  "audit.verb.activated": "Đã bật",
  "audit.whole.platformSystemEvent": "Sự kiện hệ thống",
  "audit.whole.manualGrant": "Cấp gói thủ công",
  "agents.inUse": "Đang dùng",
  "chat.feedback.helpful": "Hữu ích",
  "chat.feedback.notHelpful": "Không hữu ích",
  "chat.feedback.failed": "Không lưu được đánh giá. Hãy thử lại.",
  "chat.starters": "Câu hỏi mẫu",
  "agents.session.conversation": "Bắt đầu trò chuyện",
  "agents.session.conversationHint":
    "Những gì chat trống hiển thị: gợi ý trong ô nhập tin nhắn và tối đa bốn câu hỏi mẫu để người dùng bấm vào bắt đầu.",
  "agents.session.inputPlaceholder": "Gợi ý trong ô nhập tin nhắn",
  "agents.session.starterPrompt": "Câu hỏi mẫu",
  "agents.session.addStarter": "Thêm câu hỏi mẫu",
  "agents.session.skills": "Kỹ năng",
  "agents.session.skillsHint":
    "Hướng dẫn cho từng loại việc. Agent chỉ thấy tên và lúc nào dùng mỗi kỹ năng, và chỉ đọc phần hướng dẫn khi yêu cầu cần đến, nên quy trình dài không tốn token ở mọi tin nhắn.",
  "agents.session.addSkill": "Thêm kỹ năng",
  "agents.session.skillName": "Tên, ví dụ check-damage",
  "agents.session.skillDescription": "Khi nào dùng",
  "agents.session.skillContent": "Hướng dẫn (Markdown)",
  "agents.evaluations.runCase": "Chạy case {number}",
  "agents.evaluations.feedback": "Phản hồi từ chat",
  "agents.evaluations.feedbackNone": "Chưa có câu trả lời nào được đánh giá.",
  "agents.evaluations.feedbackRate": "{rate} hữu ích",
  "agents.evaluations.feedbackRecent":
    "{days} ngày gần nhất: {helpful} hữu ích, {notHelpful} không hữu ích ({rate})",
  "agents.evaluations.feedbackPrivacy":
    "Chỉ có số đếm: nội dung hội thoại vẫn riêng tư.",
  "agents.evaluations.passScore": "Điểm đạt",
  "agents.evaluations.passScoreHint":
    "Điểm rubric từ mức này trở lên là đạt (0,1 đến 1).",
  "agents.evaluations.myNotHelpful": "Câu trả lời bạn đánh giá không hữu ích",
  "agents.evaluations.noRatedAnswers":
    "Chưa có. Hãy đánh giá câu trả lời trong chat bằng nút 👍/👎.",
  "agents.evaluations.addAsCase": "Thêm thành case",
  "agents.evaluations.added": "Đã thêm",
  "aiModels.cacheWritePrice": "Ghi cache (USD / 1 triệu token)",
  "aiModels.cacheWriteHint":
    "GPT-5.6 trở lên có thể tính phí token ghi vào prompt cache. Để trống: tính như input.",
  "aiModels.audioInputPrice": "Âm thanh vào (USD / 1 triệu token)",
  "aiModels.audioOutputPrice": "Âm thanh ra (USD / 1 triệu token)",
  "aiModels.audioPriceHint":
    "Trò chuyện bằng giọng nói được tính phí theo âm thanh model nghe và nói. Lấy các giá này từ bảng giá Azure của model; để trống giá có cache thì tính theo giá âm thanh vào.",
  "aiModels.audioPriceRequired": "Nhập giá âm thanh vào và ra.",
  "aiModels.cachedAudioAboveInput":
    "Giá âm thanh vào có cache không được cao hơn giá âm thanh vào.",
  "aiModels.cachedAudioInputPrice":
    "Âm thanh vào có cache (USD / 1 triệu token)",
  "aiModels.audioPrices": "Âm thanh",
  "aiModels.textPricesHint":
    "Giọng nói vẫn dùng token văn bản: hướng dẫn của agent, kết quả công cụ, lời thoại được đọc lại và văn bản agent viết.",
  "aiModels.textPrices": "Văn bản",
  "agents.page.sections": "Các mục của agent",
  "agents.page.notFound": "Agent này không tồn tại hoặc bạn không có quyền mở.",
  "nav.jobSchedule": "Lịch chạy job",
  "jobs.tabJobs": "Job",
  "jobs.tabHistory": "Lịch sử",
  "jobs.title": "Job chạy nền",
  "jobs.hint": "Đặt thời điểm các job chạy nền. Thay đổi có hiệu lực ngay.",
  "jobs.timesIn": "Giờ hiển thị theo {zone}.",
  "jobs.timeZone": "Múi giờ",
  "jobs.assign": "Gán job",
  "jobs.searchLabel": "Tìm job",
  "jobs.searchPlaceholder": "Tìm theo job hoặc tính năng",
  "jobs.statusFilter": "Trạng thái job",
  "jobs.filter.all": "Tất cả",
  "jobs.col.job": "Job",
  "jobs.col.schedule": "Lịch chạy",
  "jobs.col.status": "Trạng thái",
  "jobs.col.nextRun": "Lần chạy tới",
  "jobs.col.lastRun": "Lần chạy gần nhất",
  "jobs.status.onSchedule": "Theo lịch",
  "jobs.status.off": "Tắt",
  "jobs.status.running": "Đang chạy",
  "jobs.status.overtime": "Quá giờ",
  "jobs.status.starting": "Sắp chạy…",
  "jobs.startedAt": "Bắt đầu {time}",
  "jobs.never": "Chưa chạy",
  "jobs.today": "Hôm nay {time}",
  "jobs.tomorrow": "Ngày mai {time}",
  "jobs.yesterday": "Hôm qua {time}",
  "jobs.empty": "Chưa có job nào được gán. Hãy gán một job để chạy theo lịch.",
  "jobs.noMatches": "Không có job nào khớp.",
  "jobs.loadFailed": "Không tải được danh sách job.",
  "jobs.action.runNow": "Chạy ngay",
  "jobs.action.edit": "Sửa lịch chạy",
  "jobs.action.history": "Xem lịch sử",
  "jobs.action.unassign": "Bỏ gán",
  "jobs.runningHint": "Job đang chạy.",
  "jobs.startingHint": "Job sắp được chạy.",
  "jobs.runNowStarted": "{job} sẽ chạy trong giây lát.",
  "jobs.runNowFailed": "Không chạy được job.",
  "jobs.unassignTitle": "Bỏ gán {job}?",
  "jobs.unassignHint":
    "Job sẽ ngừng chạy và rời khỏi danh sách. Lịch sử vẫn được giữ, bạn có thể gán lại sau.",
  "jobs.unassignRunningHint": "Lần chạy hiện tại vẫn chạy xong.",
  "jobs.unassignFailed": "Không bỏ gán được job.",
  "jobs.unassignedNotice": "Đã bỏ gán {job}.",
  "jobs.repeat.everyMinutes": "Mỗi {count} phút",
  "jobs.repeat.everyHour": "Mỗi giờ vào phút :{minute}",
  "jobs.repeat.everyHours": "Mỗi {count} giờ vào phút :{minute}",
  "jobs.repeat.daily": "Hằng ngày lúc {times}",
  "jobs.repeat.weekly": "{days} lúc {time}",
  "jobs.repeat.weekdays": "Thứ Hai–Thứ Sáu lúc {time}",
  "jobs.repeat.monthly": "Hằng tháng ngày {day} lúc {time}",
  "jobs.repeat.custom": "Lịch tùy chỉnh",
  "jobs.editTitle": "Sửa lịch chạy: {job}",
  "jobs.runOnSchedule": "Chạy theo lịch",
  "jobs.runOnScheduleHint": "Tắt: job chỉ chạy khi có người bấm Chạy ngay.",
  "jobs.howToSet": "Cách đặt lịch",
  "jobs.quickPick": "Chọn nhanh",
  "jobs.enterCron": "Nhập cron",
  "jobs.repeat": "Lặp lại",
  "jobs.mode.minutes": "Mỗi vài phút",
  "jobs.mode.hours": "Mỗi vài giờ",
  "jobs.mode.daily": "Hằng ngày",
  "jobs.mode.weekly": "Hằng tuần",
  "jobs.mode.monthly": "Hằng tháng",
  "jobs.interval": "Khoảng cách",
  "jobs.everyHourOption": "Mỗi giờ",
  "jobs.everyHoursOption": "Mỗi {count} giờ",
  "jobs.atMinute": "Vào phút",
  "jobs.time": "Giờ",
  "jobs.days": "Các ngày",
  "jobs.dayOfMonth": "Ngày trong tháng",
  "jobs.dayOfMonthHint":
    "Tháng không có ngày này sẽ được bỏ qua (ví dụ ngày 31 tháng 4).",
  "jobs.problem.time": "Nhập giờ theo dạng HH:MM.",
  "jobs.problem.weekdays": "Chọn ít nhất một ngày.",
  "jobs.problem.day": "Chọn ngày từ 1 đến 31.",
  "jobs.cron": "Cron",
  "jobs.cronHint":
    "Năm trường: phút giờ ngày tháng thứ, tính theo {zone}. Hai lần chạy cách nhau ít nhất {minutes} phút.",
  "jobs.cronInvalid":
    "Lịch này không hợp lệ. Dùng năm trường, cách nhau ít nhất {minutes} phút.",
  "jobs.cronToSave": "Cron sẽ lưu",
  "jobs.inZone": "Theo {zone}",
  "jobs.nextRuns": "{count} lần chạy tới",
  "jobs.noNextRuns": "Lịch này không bao giờ chạy.",
  "jobs.offPreviewHint": "Khi đang tắt, các lần chạy này sẽ bị bỏ qua.",
  "jobs.maxDuration": "Thời lượng tối đa (phút)",
  "jobs.maxDurationPlaceholder": "Mặc định: {minutes}",
  "jobs.maxDurationHint":
    "Để trống để dùng mặc định của job ({minutes} phút). Từ 5 đến 720. Lần chạy lâu hơn vẫn tiếp tục và được đánh dấu Quá giờ trong Lịch sử.",
  "jobs.maxDurationInvalid": "Nhập số từ 5 đến 720, hoặc để trống.",
  "jobs.recentRuns": "Các lần chạy gần đây",
  "jobs.noRecentRuns": "Chưa có lần chạy nào.",
  "jobs.updatedBy": "Cập nhật {time} bởi {name}",
  "jobs.updatedBySystem": "Lumora gán lúc {time}",
  "jobs.saved": "Đã lưu lịch chạy của {job}.",
  "jobs.saveFailed": "Không lưu được lịch chạy.",
  "jobs.assignTitle": "Gán job",
  "jobs.assignHint": "Chọn job, rồi chọn thời điểm chạy.",
  "jobs.feature": "Tính năng",
  "jobs.job": "Job",
  "jobs.featureCount": "còn {open}/{total}",
  "jobs.featureAllAssigned": "Mọi job của tính năng này đã được gán.",
  "jobs.noUnassigned": "Mọi job đều đã được gán.",
  "jobs.defaultSchedule": "Mặc định: {schedule}",
  "jobs.assignAction": "Gán",
  "jobs.assignedNotice": "Đã gán {job}.",
  "jobs.assignFailed": "Không gán được job.",
  "jobs.timeZoneTitle": "Múi giờ",
  "jobs.timeZoneHint":
    "Mọi lịch chạy đều tính theo múi giờ này và trang này hiển thị giờ theo nó. Lần chạy tới thay đổi ngay.",
  "jobs.timeZoneSearch": "Tìm múi giờ",
  "jobs.timeZoneNone": "Không có múi giờ nào khớp.",
  "jobs.timeZoneMore": "Gõ thêm để thu hẹp danh sách.",
  "jobs.timeZoneSaved": "Đã đổi múi giờ sang {zone}.",
  "jobs.timeZoneFailed": "Không đổi được múi giờ.",
  "jobs.name.expireActionProposals": "Hết hạn đề xuất hành động",
  "jobs.description.expireActionProposals":
    "Đánh dấu hết hạn các đề xuất hành động của agent đã chờ quá 24 giờ.",
  "jobs.name.releaseArchivedFiles": "Giải phóng tệp của agent đã lưu trữ",
  "jobs.description.releaseArchivedFiles":
    "Giải phóng tệp của các agent đã lưu trữ lâu hơn thời hạn lưu giữ của workspace.",
  "jobs.name.purgeRunHistory": "Dọn lịch sử job",
  "jobs.description.purgeRunHistory":
    "Xóa các lần chạy job cũ hơn {days} ngày. Lịch sử thay đổi lịch được giữ lại.",
  "jobs.name.resumeBackgroundWork": "Tiếp tục việc chạy nền",
  "jobs.description.resumeBackgroundWork":
    "Gửi một thông báo cho mỗi hàng đợi việc chạy nền, để việc còn dở sau khi khởi động lại hoặc mất tin nhắn được làm tiếp.",
  "jobs.name.queueScheduledAutomations": "Chạy tự động hóa theo lịch",
  "jobs.description.queueScheduledAutomations":
    "Bắt đầu các tự động hóa ontology đã đến lịch.",
  "jobs.name.queueScheduledEvaluations": "Chạy đánh giá theo lịch",
  "jobs.description.queueScheduledEvaluations":
    "Bắt đầu các bộ đánh giá agent đã đến lịch.",
  "jobs.name.queueConnectorSyncs": "Làm mới dữ liệu kết nối",
  "jobs.description.queueConnectorSyncs":
    "Xếp lịch làm mới các nguồn dữ liệu bên ngoài đã thay đổi hoặc cũ hơn một giờ.",
  "jobs.feature.ontology": "Ontology",
  "jobs.feature.agents": "Agent",
  "jobs.feature.jobs": "Lịch chạy job",
  "jobs.feature.background": "Việc chạy nền",
  "jobs.duration.underSecond": "< 1 giây",
  "jobs.duration.seconds": "{count} giây",
  "jobs.duration.minutes": "{minutes} phút {seconds} giây",
  "jobs.result.Running": "Đang chạy",
  "jobs.result.Succeeded": "Thành công",
  "jobs.result.Failed": "Thất bại",
  "jobs.result.Interrupted": "Bị gián đoạn",
  "jobs.result.Overtime": "Quá giờ",
  "jobs.trigger.Schedule": "Theo lịch",
  "jobs.trigger.RunNow": "Chạy ngay",
  "jobs.change.Assigned": "Đã gán",
  "jobs.change.ScheduleChanged": "Đổi lịch",
  "jobs.change.TurnedOn": "Bật",
  "jobs.change.TurnedOff": "Tắt",
  "jobs.change.MaxDurationChanged": "Đổi thời lượng tối đa",
  "jobs.change.Unassigned": "Bỏ gán",
  "jobs.change.TimeZoneChanged": "Đổi múi giờ",
  "jobs.history.view": "Chế độ xem lịch sử",
  "jobs.history.runs": "Lần chạy",
  "jobs.history.changes": "Thay đổi lịch",
  "jobs.history.export": "Xuất CSV",
  "jobs.history.exportFailed": "Không xuất được lịch sử.",
  "jobs.history.allFeatures": "Tất cả tính năng",
  "jobs.history.allJobs": "Tất cả job",
  "jobs.history.allJobsRow": "Tất cả job",
  "jobs.history.result": "Kết quả",
  "jobs.history.allResults": "Tất cả kết quả",
  "jobs.history.trigger": "Kích hoạt",
  "jobs.history.allTriggers": "Mọi kiểu kích hoạt",
  "jobs.history.change": "Thay đổi",
  "jobs.history.allChanges": "Tất cả thay đổi",
  "jobs.history.from": "Từ ngày",
  "jobs.history.to": "Đến ngày",
  "jobs.history.col.time": "Thời gian",
  "jobs.history.col.trigger": "Kích hoạt",
  "jobs.history.col.result": "Kết quả",
  "jobs.history.col.duration": "Thời lượng",
  "jobs.history.col.output": "Kết quả chạy",
  "jobs.history.col.person": "Người thực hiện",
  "jobs.history.col.change": "Thay đổi",
  "jobs.history.col.detail": "Chi tiết",
  "jobs.history.system": "Lumora",
  "jobs.history.systemHint": "Lịch mặc định",
  "jobs.history.on": "Bật",
  "jobs.history.defaultDuration": "Mặc định",
  "jobs.history.minutes": "{count} phút",
  "jobs.history.stopped": "Ngừng chạy theo lịch",
  "jobs.history.emptyRuns": "Chưa có lần chạy nào.",
  "jobs.history.emptyChanges": "Chưa có thay đổi lịch nào.",
  "jobs.history.noMatches": "Không có mục nào khớp bộ lọc.",
  "jobs.history.loadFailed": "Không tải được lịch sử.",
  "jobs.output.nothing": "Không có gì cần xử lý",
  "jobs.output.expired": "Đã hết hạn {count}",
  "jobs.output.deleted": "Đã xóa {count}",
  "jobs.output.agents": "Đã xử lý {count} agent",
  "jobs.output.queues": "Đã báo {count} hàng đợi",
  "jobs.output.started": "Đã bắt đầu {count}",
  "jobs.output.queued": "Đã xếp {count}",
  "agents.page.general": "Chung",
  "agents.page.tools": "Hàm & ontology",
  "agents.members.inviteTitle": "Mời",
  "agents.members.inviteHint":
    "Chọn người hoặc cả phòng ban và những gì họ được làm với agent này.",
  "agents.members.whom": "Người hoặc phòng ban",
  "agents.members.whomPlaceholder": "Tìm theo tên, email hoặc phòng ban",
  "agents.members.inviteCount": "Mời {count}",
  "agents.members.invited": "Đã mời {count}",
  "agents.members.departmentHint":
    "Mỗi người hoặc phòng ban được thêm với quyền Sử dụng; tick thêm quyền trong bảng bên dưới.",
  "agents.members.departments": "Phòng ban",
  "agents.members.people": "Người",
  "agents.permission.hint":
    "Sử dụng: trò chuyện với agent. Quản lý: sửa thiết lập, tệp kiến thức và hàm. Phát hành: phát hành phiên bản. Xoá: xoá agent. Chia sẻ: mời người và phòng ban. Thành viên phòng ban nhận quyền của phòng ban, kể cả người vào sau. Bạn chỉ cấp được quyền mình đang có.",
  "agents.permission.share": "Chia sẻ",
  "agents.permission.delete": "Xoá",
  "agents.permission.publish": "Phát hành",
  "agents.permission.manage": "Quản lý",
  "agents.permission.use": "Sử dụng",
  "agents.members.whoColumn": "Người hoặc phòng ban",
  "agents.members.departmentCount": "{count} thành viên",
  "agents.evaluations.howTitle": "Cách đánh giá hoạt động",
  "agents.evaluations.how1":
    "Viết tình huống: một câu hỏi agent cần xử lý và câu trả lời tốt phải có gì.",
  "agents.evaluations.how2":
    "Chạy chúng với một hoặc vài model mỗi khi bạn sửa hướng dẫn hoặc đổi model.",
  "agents.evaluations.how3":
    "Xem kết quả: tình huống nào đạt, vì sao, và so sánh hai lần chạy.",
  "agents.evaluations.suite": "Bộ đánh giá",
  "agents.evaluations.suiteOption": "{name} ({count} tình huống)",
  "agents.evaluations.settings": "Cài đặt bộ",
  "agents.evaluations.suiteHint":
    "Một bộ gom các tình huống bạn chạy cùng nhau, ví dụ mỗi chủ đề một bộ.",
  "agents.evaluations.suiteName": "Tên bộ",
  "agents.evaluations.suiteNamePlaceholder": "Ví dụ: Giá thuê xe",
  "agents.evaluations.casesTab": "Tình huống ({count})",
  "agents.evaluations.runsTab": "Chạy & kết quả",
  "agents.evaluations.casesHint":
    "▶ chạy riêng một tình huống với các model đã chọn ở tab Chạy (nếu chưa chọn thì dùng model mặc định).",
  "agents.evaluations.caseHint":
    "Mọi điều kiện bạn thêm đều phải đạt thì tình huống mới đạt.",
  "agents.evaluations.questionPlaceholder":
    "Ví dụ: Thuê xe đạp thành phố cả ngày giá bao nhiêu?",
  "agents.evaluations.functionsHint":
    "Câu trả lời phải đến từ các hàm này, ví dụ tìm trong tệp kiến thức.",
  "agents.evaluations.phrasesPlaceholder": "12 euro, mũ bảo hiểm",
  "agents.evaluations.phrasesHint":
    "Cách nhau bằng dấu phẩy; không phân biệt hoa thường.",
  "agents.evaluations.rubricPlaceholder":
    "Ví dụ: Nêu giá theo ngày và nói rằng có kèm mũ bảo hiểm.",
  "agents.evaluations.rubricHint":
    "Một model chấm điểm câu trả lời từ 0 đến 1 theo tiêu chí này; điểm đạt của bộ quyết định đạt hay không.",
  "agents.function.memoryUpdate": "Bộ nhớ",
  "agents.function.memoryUpdateDescription":
    "Ghi nhớ những điều lâu dài mỗi người chia sẻ (tên, vai trò, sở thích) qua các cuộc chat với agent này. Mỗi người chỉ xem và xoá được của chính mình.",
  "aiModels.reasoningSummary": "Hiện tóm tắt suy nghĩ",
  "connectors.title": "Plugin",
  "connectors.description":
    "Dịch vụ bên ngoài (MCP server) và skill mà workspace hỗ trợ: gắn sẵn cho agent, hoặc mỗi người tự thêm ở Cài đặt › Plugin. Nhà cung cấp AI gọi server qua internet, nên server phải truy cập công khai được.",
  "connectors.add": "Thêm kết nối",
  "connectors.addTitle": "Thêm kết nối MCP",
  "connectors.editTitle": "Sửa kết nối MCP",
  "connectors.dialogDescription":
    "Agent chọn kết nối ở tab Hàm. Các lần gọi chạy luôn, không hỏi xác nhận, nên chỉ mở những công cụ bạn tin tưởng.",
  "connectors.empty": "Chưa có kết nối nào.",
  "connectors.loadFailed": "Không tải được danh sách kết nối.",
  "connectors.name": "Tên",
  "connectors.label": "Nhãn",
  "connectors.labelHint":
    "Tên model dùng để gọi, ví dụ docs: chữ thường, số và _.",
  "connectors.url": "Địa chỉ server",
  "connectors.urlHint": "Endpoint MCP dạng https, truy cập được từ internet.",
  "connectors.purpose": "Dùng để làm gì",
  "connectors.purposeHint":
    "Được gửi cho model để nó biết khi nào dùng dịch vụ này.",
  "connectors.token": "Access token (tuỳ chọn)",
  "connectors.tokenKeep": "Đã lưu token; để trống để giữ nguyên",
  "connectors.tokenRemove": "Xoá token đã lưu",
  "connectors.readOnly": "Chỉ công cụ chỉ đọc",
  "connectors.readOnlyHint":
    "Nên bật: agent chỉ dùng được các công cụ mà server đánh dấu chỉ đọc. Tắt đi để tự liệt kê công cụ được dùng, kể cả công cụ thay đổi dữ liệu.",
  "connectors.tools": "Công cụ được dùng",
  "connectors.toolsOptional": "Giới hạn trong các công cụ này (tuỳ chọn)",
  "connectors.toolsHint":
    "Tên công cụ đúng như server liệt kê, mỗi dòng một tên.",
  "connectors.toolsRequired":
    "Hãy liệt kê công cụ được dùng, hoặc chỉ mở công cụ chỉ đọc.",
  "connectors.enabled": "Đang bật",
  "connectors.off": "Đã tắt",
  "connectors.readOnlyBadge": "Chỉ đọc",
  "connectors.toolsBadge": "{count} công cụ",
  "connectors.tokenBadge": "Token",
  "connectors.saved": "Đã lưu kết nối",
  "connectors.saveFailed": "Không lưu được kết nối.",
  "connectors.deleted": "Đã xoá kết nối",
  "connectors.deleteTitle": "Xoá kết nối?",
  "connectors.deleteConfirm": "Các agent đã chọn {name} sẽ không dùng nó nữa.",
  "connectors.fieldTitle": "Plugin",
  "connectors.fieldDescription":
    "Gắn sẵn cho agent này, tối đa 5: ai chat với agent cũng có (loại cần đăng nhập thì mỗi người tự kết nối). Quản trị viên thêm ở Cài đặt › Agent.",
  "connectors.fieldNone": "Workspace chưa có kết nối nào.",
  "connectors.fieldMax": "Mỗi agent gắn sẵn tối đa 5 plugin.",
  "connectors.removed": "Kết nối đã bị xoá",
  "connectors.personalSwitchHint":
    "Chat riêng có thêm các plugin người dùng đã bật ở Cài đặt › Plugin. Nên tắt nếu agent đọc dữ liệu không được gửi ra dịch vụ ngoài.",
  "connectors.personalSwitch": "Cho người dùng dùng thêm plugin của họ",
  "connectors.allToolsBadge": "Tất cả công cụ",
  "chat.memory.button": "Bộ nhớ",
  "chat.memory.title": "{agent} nhớ gì về bạn",
  "chat.memory.description":
    "Chỉ bạn thấy được. Agent dùng trong các cuộc chat với bạn; nó ghi nhớ khi bạn chia sẻ hoặc nhờ nó nhớ.",
  "chat.memory.empty": "Chưa ghi nhớ gì.",
  "chat.memory.forget": "Quên",
  "chat.memory.forgetAll": "Quên tất cả",
  "chat.memory.forgotten": "Đã quên",
  "chat.memory.forgetFailed": "Không xoá được. Hãy thử lại.",
  "chat.memory.loadFailed": "Không tải được bộ nhớ.",
  "chat.approval.titleOne": "Agent muốn dùng một công cụ",
  "chat.approval.titleMany": "Agent muốn dùng các công cụ này",
  "chat.approval.hint":
    "Kiểm tra nội dung sẽ gửi trước khi cho phép. Luôn cho phép sẽ không hỏi lại với công cụ này.",
  "chat.approval.allow": "Cho phép",
  "chat.approval.always": "Luôn cho phép",
  "chat.approval.deny": "Từ chối",
  "chat.approval.send": "Gửi quyết định",
  "chat.approval.allowed": "Đã cho phép",
  "chat.approval.denied": "Đã từ chối",
  "chat.approval.note": "Đang chờ bạn cho phép dùng: {tools}.",
  "connectors.approval": "Khi nào cần người dùng cho phép",
  "connectors.approvalAssisted": "Tự đánh giá",
  "connectors.approvalAssistedHint":
    "Công cụ chỉ đọc (do server đánh dấu) chạy ngay; công cụ có thể thay đổi dữ liệu phải chờ người dùng cho phép trong chat.",
  "connectors.approvalAsk": "Hỏi mỗi lần",
  "connectors.approvalAskHint":
    "Mọi lần gọi đều chờ người dùng, trừ công cụ họ đã chọn Luôn cho phép.",
  "connectors.approvalAllowAll": "Cho phép tất cả",
  "connectors.approvalAllowAllHint":
    "Không bao giờ hỏi, kể cả công cụ thay đổi dữ liệu. Chỉ dùng cho dịch vụ bạn hoàn toàn tin tưởng.",
  "connectors.recommended": "Khuyên dùng",
  "accounts.connect": "Kết nối",
  "accounts.disconnect": "Ngắt kết nối",
  "accounts.notConnected": "Chưa kết nối",
  "allowedTools.title": "Công cụ luôn cho phép",
  "allowedTools.description":
    "Các công cụ bạn đã chọn Luôn cho phép trong chat. Xoá đi thì agent sẽ hỏi lại trước khi dùng.",
  "allowedTools.empty": "Chưa có.",
  "allowedTools.remove": "Hỏi lại",
  "allowedTools.removed": "Agent sẽ hỏi lại",
  "allowedTools.failed": "Không tải hoặc thay đổi được danh sách.",
  "plugins.fromCatalog": "Thêm từ danh mục",
  "plugins.catalogTitle": "Danh mục plugin",
  "plugins.catalogDescription":
    "Các MCP server công khai đã biết chạy được với Lumora. Thêm vào, xem lại cấu hình, rồi chọn ở tab Hàm của agent.",
  "plugins.by": "Của {publisher}",
  "plugins.add": "Thêm",
  "plugins.added": "Đã thêm",
  "plugins.personalBadge": "Mỗi người tự đăng nhập",
  "plugins.needsApp": "Cần đăng ký app trước",
  "plugins.noSignIn": "Không cần đăng nhập",
  "plugins.skillsBadge": "{count} skill",
  "plugins.redirectHint":
    "Với dịch vụ cần đăng ký app trước, dùng địa chỉ chuyển hướng này:",
  "plugins.publisher": "Bên cung cấp",
  "plugins.category": "Danh mục",
  "plugins.icon": "Địa chỉ icon",
  "plugins.signIn": "Cách đăng nhập",
  "plugins.signInPersonal": "Mỗi người tự đăng nhập",
  "plugins.signInPersonalHint":
    "Mỗi người bấm Kết nối và đăng nhập dịch vụ bằng tài khoản của mình; agent chỉ dùng trong chat của chính họ.",
  "plugins.signInShared": "Dùng chung",
  "plugins.signInSharedHint":
    "Không cần đăng nhập, hoặc một token dùng chung cho cả workspace.",
  "plugins.scopes": "Quyền cần xin (scope)",
  "plugins.scopesAll": "Để trống: xin mọi scope dịch vụ liệt kê",
  "plugins.scopesHint":
    "Cách nhau bằng dấu cách. Nên bắt đầu với scope chỉ đọc; người dùng thấy chúng ở trang đồng ý của dịch vụ.",
  "nav.pluginCatalog": "Danh mục plugin",
  "pluginCatalog.description":
    "Các plugin mọi workspace có thể thêm từ Cài đặt › Agent › Plugin. Sửa hoặc xoá một mục không ảnh hưởng đến plugin workspace đã thêm.",
  "pluginCatalog.listTitle": "Plugin dùng chung",
  "pluginCatalog.appsTitle": "Ứng dụng đăng nhập (cấu hình máy chủ)",
  "pluginCatalog.appsHint":
    "Dịch vụ không cho Lumora tự đăng ký cần một app đăng ký trước ở dịch vụ đó. Client ID và secret nằm trong cấu hình máy chủ (Key Vault khi chạy thật, user secrets hoặc biến môi trường khi dev), không bao giờ ở trang này hay trong cơ sở dữ liệu. Mỗi mục chỉ ghi tên app.",
  "pluginCatalog.appsConfigured": "Đã cấu hình trên máy chủ:",
  "pluginCatalog.appsNone": "chưa có",
  "pluginCatalog.loadFailed": "Không tải được danh mục plugin.",
  "pluginCatalog.empty":
    "Danh mục đang trống. Hãy thêm các plugin workspace được dùng.",
  "pluginCatalog.appBadge": "App: {name}",
  "pluginCatalog.appMissingBadge": "Chưa cấu hình app {name}",
  "pluginCatalog.hiddenBadge": "Đang ẩn",
  "pluginCatalog.hide": "Ẩn với workspace",
  "pluginCatalog.show": "Hiện cho workspace",
  "pluginCatalog.hidden": "Đã ẩn với workspace",
  "pluginCatalog.shown": "Đã hiện cho workspace",
  "pluginCatalog.deleted": "Đã xoá mục khỏi danh mục",
  "pluginCatalog.saved": "Đã lưu mục danh mục",
  "pluginCatalog.saveFailed": "Không lưu được mục danh mục.",
  "pluginCatalog.deleteTitle": "Xoá mục này khỏi danh mục?",
  "pluginCatalog.deleteConfirm":
    "{name} sẽ rời danh mục. Workspace đã thêm plugin này vẫn giữ nguyên.",
  "pluginCatalog.add": "Thêm mục",
  "pluginCatalog.addTitle": "Thêm mục vào danh mục",
  "pluginCatalog.editTitle": "Sửa mục danh mục",
  "pluginCatalog.dialogDescription":
    "Một MCP server từ xa mà workspace có thể thêm làm plugin.",
  "pluginCatalog.key": "Mã",
  "pluginCatalog.appFieldHint":
    "Cho dịch vụ không cho Lumora tự đăng ký: tên app trong AgentPlugins:Apps (ví dụ google). Để trống nếu Lumora tự đăng ký được.",
  "pluginCatalog.visible": "Hiện cho workspace",
  "plugins.app": "Ứng dụng đăng nhập",
  "plugins.appAuto": "Lumora tự đăng ký",
  "plugins.appHint":
    "Dịch vụ không cho Lumora tự đăng ký dùng app trong cấu hình máy chủ (AgentPlugins:Apps), đăng ký ở dịch vụ với địa chỉ chuyển hướng này:",
  "plugins.appMissing":
    'Quản trị nền tảng chưa cấu hình app đăng nhập "{name}".',
  "plugins.appMissingShort": "{name} (chưa cấu hình)",
  "plugins.skills": "Skills",
  "plugins.skillsHint":
    "Hướng dẫn agent nạp khi yêu cầu cần đến. Plugin có thể chỉ có skill mà không cần server.",
  "plugins.mineTitle": "Plugin của bạn",
  "plugins.mineDescription":
    "Plugin agent được dùng trong chat riêng của bạn. Tắt thì vẫn giữ đăng nhập; gỡ thì xoá đăng nhập.",
  "plugins.mineEmpty":
    "Bạn chưa thêm plugin nào. Bấm Thêm plugin để chọn trong danh sách workspace hỗ trợ.",
  "plugins.connectedState": "Đã kết nối",
  "plugins.connected": "Đã kết nối plugin",
  "plugins.cancelled": "Đã huỷ kết nối",
  "plugins.disconnected": "Đã ngắt kết nối plugin",
  "plugins.connectFailed": "Không kết nối được plugin. Hãy thử lại.",
  "plugins.changeFailed": "Không thay đổi được plugin.",
  "plugins.usedBy": "Dùng bởi: {agents}",
  "plugins.worksNowhere":
    "Chưa agent nào cho dùng plugin riêng nên các plugin này chưa chạy. Người quản lý agent bật ở Agent › tab Công cụ.",
  "plugins.worksWith": "Plugin của bạn dùng được với: {agents}",
  "plugins.builtInHint":
    "Bạn không cần thêm. Tắt đi thì không agent nào dùng nó trong chat riêng của bạn.",
  "plugins.builtInTitle": "Có sẵn trong agent",
  "plugins.overLimit":
    "Giới hạn hiện là {limit}: chỉ {limit} plugin bật lâu nhất được dùng. Hãy tắt bớt.",
  "plugins.limitOff": "Workspace này đã tắt plugin riêng.",
  "plugins.limitReached": "Bạn đã bật đủ {limit} plugin. Hãy tắt bớt trước.",
  "plugins.switchLabel": "Bật {name}",
  "plugins.removeConfirm":
    "{name} rời khỏi danh sách của bạn và đăng nhập của bạn bị xoá.",
  "plugins.removeTitle": "Gỡ plugin này?",
  "plugins.removed": "Đã gỡ {name}",
  "plugins.remove": "Gỡ plugin",
  "plugins.turnedOff": "Đã tắt {name}",
  "plugins.turnedOn": "Đã bật {name}",
  "plugins.addedOff":
    "Đã thêm {name} ở trạng thái tắt vì bạn đã bật đủ {limit} plugin.",
  "plugins.addedOn": "Đã thêm {name}",
  "plugins.addMineEmpty":
    "Không còn plugin nào để thêm: các plugin khác đã có sẵn trong agent.",
  "plugins.addMineDescription": "Các plugin workspace này hỗ trợ.",
  "plugins.addMineTitle": "Thêm plugin của bạn",
  "plugins.addMine": "Thêm plugin",
  "plugins.onCount": "Đang bật {count}/{limit}",
  "skills.importButton": "Nhập skill",
  "skills.importTitle": "Nhập skill",
  "skills.importDescription":
    "Một skill là một thư mục có SKILL.md (tên, khi nào dùng và hướng dẫn) cùng các file đi kèm. Mỗi skill trở thành một plugin để agent chọn dùng.",
  "skills.gitHubLabel": "Thư mục GitHub công khai",
  "skills.preview": "Xem trước",
  "skills.orUpload": "hoặc",
  "skills.upload": "Tải lên .zip hoặc .skill",
  "skills.trustHint":
    "Skill là hướng dẫn mà agent sẽ làm theo, và script của nó có thể chạy trong sandbox code. Chỉ nhập skill từ nguồn bạn tin cậy và xem kỹ licence.",
  "skills.found": "Skill tìm thấy",
  "skills.foundFrom": "{count} skill từ {publisher}",
  "skills.replaces": "Thay bản đã cài",
  "skills.files": "{count} file",
  "skills.skipped": "bỏ qua {count} (nhị phân hoặc quá lớn)",
  "skills.importCount": "Nhập {count}",
  "skills.imported": "Đã nhập {count} skill",
  "skills.previewFailed": "Không đọc được skill.",
  "skills.importFailed": "Không nhập được skill.",
  "skills.licensed": "Licence",
  // Deletion and retention (2026-11-26).
  "retention.area": "Lưu giữ dữ liệu",
  "retention.areaDescription":
    "Giữ dữ liệu đã xóa bao lâu, thùng rác và xóa vĩnh viễn",
  "retention.keepUntilDeleted": "Giữ đến khi xóa tay",
  "retention.days": "{days} ngày",
  "retention.loadFailed": "Không tải được thiết lập lưu giữ.",
  "retention.saved": "{kind}: giữ {period}",
  "retention.saveFailed": "Không lưu được thời gian lưu giữ.",
  "retention.periodFor": "Thời gian lưu giữ cho {kind}",
  "retention.periods.title": "Thời gian lưu giữ",
  "retention.periods.description":
    "Mục bị xóa sẽ vào thùng rác trước. Hết thời gian này, mục đó bị xóa vĩnh viễn cùng mọi dữ liệu liên quan.",
  "retention.periods.kind": "Loại",
  "retention.periods.scope": "Phạm vi",
  "retention.periods.period": "Giữ trong thùng rác",
  "retention.periods.inTrash": "Trong thùng rác",
  "retention.periods.personal": "Do chính chủ xóa; không hiện trong thùng rác",
  "retention.scope.tenant": "Workspace này",
  "retention.scope.platform": "Toàn hệ thống",
  "retention.trash.title": "Thùng rác",
  "retention.trash.description":
    "Khôi phục một mục, hoặc xóa vĩnh viễn ngay cùng mọi dữ liệu liên quan.",
  "retention.trash.filter": "Loại",
  "retention.trash.all": "Tất cả các loại",
  "retention.trash.empty": "Thùng rác trống.",
  "retention.trash.search": "Tìm theo tên",
  "retention.trash.noMatch":
    "Không có mục nào trong thùng rác khớp với “{search}”.",
  "retention.trash.name": "Tên",
  "retention.trash.kind": "Loại",
  "retention.trash.deleted": "Đã xóa",
  "retention.trash.deletesAt": "Xóa vĩnh viễn",
  "retention.trash.by": "bởi {name}",
  "retention.trash.actionsFor": "Thao tác cho {name}",
  "retention.trash.restore": "Khôi phục",
  "retention.trash.restored": "Đã khôi phục {name}",
  "retention.trash.restoreFailed": "Không khôi phục được.",
  "retention.trash.deletePermanently": "Xóa vĩnh viễn",
  "agents.page.identity": "Thông tin",
  "agents.page.identityHint":
    "Cách mọi người và agent khác nhận ra agent này, và ai được thấy nó.",
  "agents.page.chat": "Trong khi trò chuyện",
  "agents.page.chatHint": "Những gì người dùng nhìn thấy khi agent trả lời.",
  "agents.page.instructionsHint":
    "Vai trò, quy tắc và phong cách agent tuân theo trong mọi cuộc trò chuyện.",
  "retention.purge.empty": "Chưa có mục nào bị xoá vĩnh viễn.",
  "settings.account.details": "Thông tin cá nhân",
  "settings.account.detailsHint":
    "Ảnh và tên mọi người nhìn thấy trong các không gian làm việc của bạn.",
  "settings.account.viewPlan": "Xem gói của bạn",
  "retention.purge.title": "Xóa vĩnh viễn",
  "retention.purge.description": "Việc xóa vĩnh viễn chạy nền.",
  "retention.purge.requested": "Yêu cầu lúc",
  "retention.purge.statusLabel": "Trạng thái",
  "retention.purge.showAll": "Xem tất cả {count}",
  "retention.purge.status.Queued": "Đang chờ",
  "retention.purge.status.Running": "Đang xóa",
  "retention.purge.status.Done": "Đã xóa",
  "retention.purge.status.Failed": "Thất bại",
  "retention.delete.title": "Xóa vĩnh viễn: {name}",
  "retention.delete.description":
    "Mục này sẽ bị xóa vĩnh viễn cùng mọi dữ liệu liên quan. Không thể hoàn tác.",
  "retention.delete.impactsTitle": "Sẽ xóa cùng:",
  "retention.delete.nothingElse": "Không có dữ liệu liên quan nào khác.",
  "retention.delete.typeName": "Gõ {name} để xác nhận",
  "retention.delete.confirm": "Xóa vĩnh viễn",
  "retention.delete.queued": "Đang xóa {name} ở chế độ nền",
  "retention.delete.failed": "Không xóa được.",
  "retention.delete.loadFailed": "Không tải được dữ liệu liên quan.",
  "retention.trashDialog.title": "Xóa {name}?",
  "retention.trashDialog.description":
    "Mục này sẽ vào thùng rác và có thể khôi phục ở Cài đặt → Lưu giữ dữ liệu.",
  "retention.trashDialog.descriptionDays":
    "Mục này sẽ vào thùng rác và có thể khôi phục ở Cài đặt → Lưu giữ dữ liệu trong {days} ngày. Sau đó sẽ bị xóa vĩnh viễn cùng mọi dữ liệu liên quan.",
  "retention.trashDialog.descriptionKeep":
    "Mục này sẽ vào thùng rác và nằm đó cho đến khi có người xóa vĩnh viễn ở Cài đặt → Lưu giữ dữ liệu.",
  "retention.trashDialog.confirm": "Chuyển vào thùng rác",
  "retention.trashDialog.done": "Đã chuyển {name} vào thùng rác",
  "retention.trashDialog.failed": "Không chuyển vào thùng rác được.",
  "retention.blocker.unknown": "Hiện chưa xóa được.",
  "retention.blocker.activeSubscription":
    "Gói trả phí vẫn còn hạn. Có thể xóa sau khi gói hết hạn.",
  "retention.blocker.systemPack":
    "Đây là gói mặc định của Lumora. Hãy khôi phục mặc định thay vì xóa.",
  "retention.blocker.self":
    "Bạn không thể xóa tài khoản của chính mình hoặc workspace đang làm việc.",
  "retention.blocker.purgeQueued": "Mục này đang được xóa vĩnh viễn.",
  "retention.kind.agents": "Agent",
  "retention.kind.ontology-packs": "Gói ontology",
  "retention.kind.evaluation-suites": "Bộ đánh giá",
  "retention.kind.conversations": "Cuộc trò chuyện đã xóa",
  "retention.kind.agent-groups": "Nhóm agent đã xóa",
  "retention.kind.users": "Tài khoản",
  "retention.kind.tenants": "Tenant",
  "retention.kind.ai-models": "Model AI",
  "retention.impact.members": "{count} thành viên",
  "retention.impact.agents": "{count} agent",
  "retention.impact.agentGroups": "{count} nhóm agent",
  "retention.impact.conversations": "{count} cuộc trò chuyện",
  "retention.impact.messages": "{count} tin nhắn",
  "retention.impact.files": "{count} tệp",
  "retention.impact.knowledgeFiles": "{count} tệp kiến thức",
  "retention.impact.ontologyPacks": "{count} gói ontology",
  "retention.impact.versions": "{count} phiên bản",
  "retention.impact.objects": "{count} đối tượng",
  "retention.impact.runs": "{count} lượt chạy",
  "retention.impact.evaluationCases": "{count} câu đánh giá",
  "retention.impact.usageRecords": "{count} bản ghi sử dụng",
  "retention.impact.payments": "{count} thanh toán",
  "retention.impact.supportTickets": "{count} yêu cầu hỗ trợ",
  "retention.impact.tenants": "{count} lần tham gia workspace",
  "retention.impact.agentsUnlinked":
    "{count} agent sẽ không dùng gói này nữa (vẫn hoạt động)",
  // Email campaigns (2026-11-28).
  "nav.emailCampaigns": "Chiến dịch",
  "retention.kind.email-campaigns": "Chiến dịch email",
  "retention.impact.emailRecipients": "Người nhận: {count}",
  "emailCampaigns.subtitle":
    "Soạn một email gửi cho mọi người trong workspace, hoặc cho phòng ban và từng người: email quảng bá hoặc thông báo.",
  "emailCampaigns.new": "Chiến dịch mới",
  "emailCampaigns.newHint": "Một email quảng bá hoặc thông báo, soạn một lần.",
  "emailCampaigns.all": "Tất cả",
  "emailCampaigns.statusFilter": "Trạng thái",
  "emailCampaigns.search": "Tìm chiến dịch",
  "emailCampaigns.searchPeople": "Tìm người",
  "emailCampaigns.loadFailed": "Không tải được danh sách chiến dịch.",
  "emailCampaigns.retry": "Thử lại",
  "emailCampaigns.empty":
    "Chưa có chiến dịch nào. Hãy soạn email quảng bá hoặc thông báo đầu tiên.",
  "emailCampaigns.noMatches": "Không có chiến dịch phù hợp.",
  "emailCampaigns.campaign": "Chiến dịch",
  "emailCampaigns.audience": "Người nhận",
  "emailCampaigns.statusColumn": "Trạng thái",
  "emailCampaigns.results": "Kết quả",
  "emailCampaigns.updated": "Cập nhật",
  "emailCampaigns.sentOf": "Đã gửi {sent}/{total}",
  "emailCampaigns.failedCount": "{count} lỗi",
  "emailCampaigns.edit": "Chỉnh sửa",
  "emailCampaigns.open": "Mở",
  "emailCampaigns.duplicate": "Nhân bản",
  "emailCampaigns.duplicated": "Đã nhân bản thành bản nháp mới.",
  "emailCampaigns.copyName": "{name} (bản sao)",
  "emailCampaigns.cancel": "Hủy gửi",
  "emailCampaigns.cancelOnlyActive":
    "Chỉ hủy được chiến dịch đã lên lịch hoặc đang gửi.",
  "emailCampaigns.delete": "Xóa",
  "emailCampaigns.deleteSending": "Hãy hủy gửi trước khi xóa.",
  "emailCampaigns.cancelTitle": "Hủy gửi {name}?",
  "emailCampaigns.cancelSendingHelp":
    "Email đã gửi thì vẫn giữ nguyên. Những người còn đang chờ sẽ không nhận được.",
  "emailCampaigns.cancelScheduledHelp":
    "Chiến dịch sẽ không được gửi. Bạn có thể sửa và lên lịch lại.",
  "emailCampaigns.keep": "Giữ lại",
  "emailCampaigns.cancelled": "Đã hủy gửi.",
  "emailCampaigns.status.Draft": "Bản nháp",
  "emailCampaigns.status.Scheduled": "Đã lên lịch",
  "emailCampaigns.status.Sending": "Đang gửi",
  "emailCampaigns.status.Sent": "Đã gửi",
  "emailCampaigns.status.Cancelled": "Đã hủy",
  "emailCampaigns.recipientStatus.Waiting": "Đang chờ",
  "emailCampaigns.recipientStatus.Sent": "Đã gửi",
  "emailCampaigns.recipientStatus.Failed": "Lỗi",
  "emailCampaigns.recipientStatus.Skipped": "Bỏ qua",
  "emailCampaigns.kind.Promotion": "Quảng bá",
  "emailCampaigns.kind.Announcement": "Thông báo",
  "emailCampaigns.kindHint.Promotion":
    "Tin tức và ưu đãi. Người nhận có thể hủy nhận, mỗi email đều có link hủy nhận.",
  "emailCampaigns.kindHint.Announcement":
    "Thông tin mọi người được chọn cần biết, như thay đổi hay sự kiện. Không ai hủy nhận được.",
  "emailCampaigns.everyone": "Mọi người trong workspace",
  "emailCampaigns.departmentCount": "{count} phòng ban",
  "emailCampaigns.personCount": "{count} người",
  "emailCampaigns.noAudience": "Chưa chọn ai",
  "emailCampaigns.memberCount": "{count} thành viên",
  "emailCampaigns.reason.opted_out": "Đã hủy nhận quảng bá",
  "emailCampaigns.reason.cancelled": "Chiến dịch đã bị hủy",
  "emailCampaigns.reason.no_longer_member": "Không còn là thành viên",
  "emailCampaigns.reason.suppressed": "Nằm trong danh sách không gửi email",
  "emailCampaigns.reason.not_configured": "Chưa cài đặt gửi email",
  "emailCampaigns.reason.untranslated": "Chưa có bản dịch",
  "emailCampaigns.reason.render_failed": "Không dựng được email",
  "emailCampaigns.reason.recipient_rejected": "Địa chỉ bị từ chối",
  "emailCampaigns.reason.smtp_error": "Máy chủ mail bị lỗi",
  "emailCampaigns.back": "Quay lại danh sách chiến dịch",
  "emailCampaigns.saveDraft": "Lưu nháp",
  "emailCampaigns.saved": "Đã lưu.",
  "emailCampaigns.saveFailed": "Không lưu được chiến dịch.",
  "emailCampaigns.sendTest": "Gửi thử cho tôi",
  "emailCampaigns.testSent": "Đã gửi thử tới {email}.",
  "emailCampaigns.testFailed": "Không gửi thử được.",
  "emailCampaigns.sendOrSchedule": "Gửi…",
  "emailCampaigns.cancelSchedule": "Hủy lịch gửi",
  "emailCampaigns.scheduledFor": "Đã lên lịch gửi lúc {date}.",
  "emailCampaigns.scheduledEditHint":
    "Nếu chỉnh sửa, chiến dịch sẽ quay về bản nháp.",
  "emailCampaigns.basics": "Thông tin chung",
  "emailCampaigns.basicsHint": "Chỉ người quản lý chiến dịch thấy tên này.",
  "emailCampaigns.name": "Tên chiến dịch",
  "emailCampaigns.namePlaceholder": "Ưu đãi mùa xuân cho thành viên",
  "emailCampaigns.type": "Loại email",
  "emailCampaigns.audienceHint":
    "Ai sẽ nhận email. Phòng ban tính các thành viên trực tiếp.",
  "emailCampaigns.everyoneLabel": "Mọi người trong workspace",
  "emailCampaigns.everyoneHint":
    "Tất cả thành viên đang hoạt động, kể cả người tham gia sau này.",
  "emailCampaigns.pickAudience": "Phòng ban và người nhận",
  "emailCampaigns.pickAudiencePlaceholder": "Chọn phòng ban hoặc người",
  "emailCampaigns.noPeopleMatch": "Không có phòng ban hoặc người phù hợp.",
  "emailCampaigns.departmentRule":
    "Phòng ban được tính theo thành viên trực tiếp lúc bắt đầu gửi. Một người nằm ở nhiều lựa chọn chỉ nhận một email.",
  "emailCampaigns.noAudienceYet": "Hãy chọn người nhận.",
  "emailCampaigns.reaches": "Sẽ gửi tới {count} người",
  "emailCampaigns.optedOutCount": "{count} người đã hủy nhận quảng bá",
  "emailCampaigns.alsoNotify": "Hiện cả trên chuông thông báo",
  "emailCampaigns.alsoNotifyHint":
    "Mỗi người nhận cũng thấy tiêu đề này trong Lumora.",
  "emailCampaigns.alsoNotifyShort": "Có trên chuông thông báo",
  "emailCampaigns.promotionRule":
    "Email quảng bá bỏ qua người đã hủy nhận và luôn kèm link hủy nhận.",
  "emailCampaigns.subject": "Tiêu đề",
  "emailCampaigns.preview": "Xem trước",
  "emailCampaigns.previewEmpty": "Nhập tiêu đề và nội dung để xem trước.",
  "emailCampaigns.previewFailed": "Không hiển thị được bản xem trước.",
  "emailCampaigns.previewHint":
    "Như bạn sẽ nhận được, với tên của bạn ở chỗ các biến.",
  "emailCampaigns.sendTitle": "Gửi chiến dịch",
  "emailCampaigns.sendHintPromotion":
    "Email được gửi theo lô trong giới hạn gửi của workspace. Người đã hủy nhận quảng bá sẽ được bỏ qua.",
  "emailCampaigns.sendHintAnnouncement":
    "Email được gửi theo lô trong giới hạn gửi của workspace.",
  "emailCampaigns.recipients": "Người nhận",
  "emailCampaigns.sendNow": "Gửi ngay",
  "emailCampaigns.sendLater": "Lên lịch gửi sau",
  "emailCampaigns.scheduleAt": "Gửi lúc",
  "emailCampaigns.scheduleHint":
    "Theo giờ của bạn. Danh sách người nhận được chốt khi bắt đầu gửi.",
  "emailCampaigns.schedule": "Lên lịch",
  "emailCampaigns.scheduledToast": "Đã lên lịch.",
  "emailCampaigns.sendingToast": "Đã bắt đầu gửi.",
  "emailCampaigns.sendFailed": "Không gửi được chiến dịch.",
  "emailCampaigns.startedAt": "Bắt đầu",
  "emailCampaigns.completedAt": "Hoàn tất",
  "emailCampaigns.cancelledAt": "Đã hủy lúc",
  "emailCampaigns.sentBy": "Người gửi",
  "emailCampaigns.theEmail": "Email đã gửi",
  "emailCampaigns.noRecipients": "Không có ai.",
  "emailCampaigns.person": "Người nhận",
  "emailCampaigns.detail": "Chi tiết",
  "emailCampaigns.sentAt": "Gửi lúc",
  "emailCampaigns.promotionsLabel": "Email quảng bá",
  "emailCampaigns.promotionsHint":
    "Ưu đãi và tin tức từ {workspace}. Email thông báo vẫn luôn được gửi tới bạn.",
  "emailCampaigns.promotionsOn": "Bạn sẽ nhận lại email quảng bá.",
  "emailCampaigns.promotionsOff": "Bạn sẽ không nhận email quảng bá nữa.",
  "emailUnsubscribe.title": "Hủy nhận email quảng bá của {workspace}?",
  "emailUnsubscribe.body":
    "{email} sẽ không nhận email quảng bá từ {workspace} nữa. Email thông báo vẫn được gửi tới bạn.",
  "emailUnsubscribe.doneTitle": "Bạn đã hủy nhận",
  "emailUnsubscribe.doneBody":
    "{email} sẽ không nhận email quảng bá từ {workspace} nữa.",
  "emailUnsubscribe.confirm": "Hủy nhận",
  "emailUnsubscribe.resubscribe": "Nhận lại email quảng bá",
  "emailUnsubscribe.home": "Về Lumora",
  "emailUnsubscribe.note":
    "Bạn cũng có thể đổi lựa chọn này trong Cài đặt › Thông báo sau khi đăng nhập.",
  "emailUnsubscribe.invalidTitle": "Link này không dùng được",
  "emailUnsubscribe.invalid": "Link không hợp lệ hoặc đã hết hiệu lực.",
  "emailUnsubscribe.failed": "Không lưu được lựa chọn của bạn.",
  "connectMessenger.title": "Kết nối Page Facebook của bạn",
  "connectMessenger.intro":
    "{workspace} mời bạn kết nối một Page Facebook với trợ lý “{agent}”. Trợ lý sẽ trả lời tin nhắn khách gửi đến Page và chuyển cho nhân viên khi cần.",
  "connectMessenger.reconnectIntro":
    "{workspace} nhờ bạn kết nối lại Page “{page}” với trợ lý “{agent}”.",
  "connectMessenger.privacyTitle": "Lumora được những gì",
  "connectMessenger.privacy1":
    "Danh sách Page bạn quản lý, để bạn chọn một Page.",
  "connectMessenger.privacy2":
    "Chỉ với Page bạn chọn: tin nhắn khách gửi đến và quyền trả lời.",
  "connectMessenger.privacy3":
    "Không có mật khẩu hay các Page khác của bạn. Bạn có thể gỡ quyền trong cài đặt Facebook bất cứ lúc nào.",
  "connectMessenger.privacyLink": "Chính sách quyền riêng tư",
  "connectMessenger.continue": "Tiếp tục với Facebook",
  "connectMessenger.starting": "Đang mở Facebook…",
  "connectMessenger.expires": "Link dùng được đến {time}.",
  "connectMessenger.inAppHint":
    "Nếu không mở được đăng nhập Facebook, ví dụ trong Zalo hoặc Messenger, hãy mở link này bằng Chrome hoặc Safari.",
  "connectMessenger.copyLink": "Sao chép link",
  "connectMessenger.linkCopied": "Đã sao chép link",
  "connectMessenger.invalidTitle": "Link không dùng được",
  "connectMessenger.invalid":
    "Link không hợp lệ hoặc đã hết hiệu lực. Hãy xin link mới.",
  "connectMessenger.failed": "Có lỗi xảy ra. Hãy thử lại.",
  "connectMessenger.retry": "Thử lại",
  "connectMessenger.loadingPages": "Đang đọc danh sách Page…",
  "connectMessenger.cancelledTitle": "Bạn đã hủy",
  "connectMessenger.cancelled":
    "Chưa có gì được kết nối. Bạn có thể thử lại khi sẵn sàng.",
  "connectMessenger.missingLinkTitle": "Hãy mở lại link",
  "connectMessenger.missingLink":
    "Trình duyệt này không còn giữ link bạn đã mở. Hãy mở lại link bạn nhận được.",
  "connectMessenger.chooseTitle": "Chọn Page để kết nối",
  "connectMessenger.chooseIntro": "Chọn một Page. Chỉ Page này được kết nối.",
  "connectMessenger.pagesLabel": "Page của bạn",
  "connectMessenger.search": "Tìm Page",
  "connectMessenger.noMatch": "Không có Page nào khớp.",
  "connectMessenger.truncated":
    "Bạn quản lý nhiều Page hơn mức hiển thị; đang hiện {count} Page đầu.",
  "connectMessenger.reason.missingTasks":
    "Vai trò của bạn trên Page này không trả lời tin nhắn được.",
  "connectMessenger.reason.notReconnectPage":
    "Link này dùng để kết nối lại Page khác.",
  "connectMessenger.reason.alreadyConnected": "Đã kết nối với trợ lý khác.",
  "connectMessenger.connect": "Kết nối Page này",
  "connectMessenger.doneTitle": "Đã kết nối",
  "connectMessenger.done":
    "“{page}” giờ trả lời bằng “{agent}”. Bạn có thể đóng trang này.",
  "connectMessenger.reconnectedDone":
    "“{page}” đã được kết nối lại với “{agent}”. Bạn có thể đóng trang này.",
  "connectMessenger.startAgain": "Bắt đầu lại",
  "emailCampaigns.templateMissing": "Mẫu đã bị xóa",
  "emailCampaigns.templateHint":
    "Email sẽ được gửi: một trong các mẫu của workspace.",
  "emailCampaigns.template": "Mẫu email",
  "emailCampaigns.noTemplates":
    "Chưa có mẫu nào. Hãy soạn mẫu trong Mẫu email, xuất bản rồi chọn ở đây.",
  "emailCampaigns.createTemplate": "Tạo mẫu",
  "emailCampaigns.chooseTemplate": "Mẫu",
  "emailCampaigns.chooseTemplatePlaceholder": "Chọn mẫu",
  "emailCampaigns.templateNotPublished": "Chưa xuất bản",
  "emailCampaigns.publishedIn":
    "Đã xuất bản: {languages}. Gửi bằng ngôn ngữ của workspace nếu có.",
  "emailCampaigns.templateNotPublishedHint":
    "Hãy xuất bản mẫu ở ít nhất một ngôn ngữ trước khi gửi.",
  "emailCampaigns.editTemplate": "Sửa mẫu",
  "emailCampaigns.templateMissingHint": "Mẫu đã bị xóa. Hãy chọn mẫu khác.",
  "emailCampaigns.templateFooter": "Soạn và xuất bản mẫu trong",
  "emailCampaigns.manageTemplates": "Mẫu email › Mẫu của bạn",
  "emailTemplates.customTab": "Mẫu của bạn",
  "emailTemplates.customEditorHint":
    "Mẫu do workspace tự soạn để gửi chiến dịch email.",
  "emailTemplates.customHint":
    "Các mẫu bạn tự soạn cho chiến dịch email. Xuất bản một ngôn ngữ để có thể gửi.",
  "emailTemplates.createCustom": "Tạo mẫu",
  "emailTemplates.customEmpty":
    "Chưa có mẫu nào. Tạo mẫu, soạn nội dung và xuất bản để dùng trong chiến dịch.",
  "emailTemplates.renameCustom": "Đổi tên mẫu",
  "emailTemplates.customCreateHint":
    "Tên để nhóm của bạn nhận biết; người nhận thấy tiêu đề bạn viết trong mẫu.",
  "emailTemplates.customName": "Tên mẫu",
  "emailTemplates.customNamePlaceholder": "Bản tin mùa xuân",
  "emailTemplates.saveName": "Lưu tên",
  "emailTemplates.createAndEdit": "Tạo và soạn",
  "emailTemplates.editContent": "Sửa nội dung",
  "emailTemplates.deleteCustom": "Xóa mẫu",
  "emailTemplates.customRenamed": "Đã đổi tên mẫu.",
  "emailTemplates.customCreated": "Đã tạo mẫu.",
  "emailTemplates.customStarterHint":
    "Chưa soạn: mẫu bắt đầu bằng một lời chào ngắn. Hãy soạn và xuất bản để gửi trong chiến dịch.",
  "emailTemplates.state.NotWritten": "Chưa soạn",
  "retention.kind.email-templates": "Mẫu email",
  "emailTemplates.customPublished": "Đã xuất bản {count} ngôn ngữ",
  "emailTemplates.customNotPublished": "Chưa xuất bản",
  // AI translation (2026-11-28).
  "settings.agentMapping.function.contentTranslator": "Dịch nội dung",
  "settings.agentMapping.functionHint.contentTranslator":
    "Dịch nội dung nhiều ngôn ngữ bằng AI: mẫu email, bài viết Trung tâm trợ giúp và bài học. Cần một agent văn bản đã sẵn sàng.",
  "settings.agentMapping.unassignedHint.contentTranslator":
    'Các nút "Dịch bằng AI" sẽ báo cần gán agent ở đây trước.',
  "aiTranslation.button": "Dịch bằng AI",
  "aiTranslation.title": "Dịch bằng AI",
  "aiTranslation.from": "Từ {language}",
  "aiTranslation.into": "Sang",
  "aiTranslation.replace": "Thay chữ đã có",
  "aiTranslation.working": "Đang dịch… có thể mất khoảng một phút.",
  "aiTranslation.notAssigned": "Chưa có agent nào được gán để dịch nội dung.",
  "aiTranslation.assign": "Gán agent trong Cài đặt › Agent.",
  "aiTranslation.failed": "Chưa dịch xong được. Hãy thử lại sau ít phút.",
  "aiTranslation.translate": "Dịch",
  "aiTranslation.emailDescription":
    "AI dịch ngôn ngữ này và lưu kết quả thành bản nháp. Bạn xem lại rồi xuất bản từng ngôn ngữ.",
  "aiTranslation.emailReplaceHint":
    "Tắt: giữ nguyên các ngôn ngữ đã có nội dung riêng.",
  "aiTranslation.emailDone":
    "Đã có bản nháp cho {languages}. Hãy xem lại và xuất bản.",
  "aiTranslation.skipped": "Giữ nguyên: {languages}.",
  "aiTranslation.someFailed":
    "Một số đoạn ở {languages} chưa dịch an toàn được; hãy kiểm tra các ngôn ngữ đó.",
  "aiTranslation.formDescription":
    "AI điền các ngôn ngữ khác của biểu mẫu từ ngôn ngữ bạn đang soạn. Xem lại rồi lưu.",
  "aiTranslation.formReplaceHint": "Tắt: chỉ điền các ngôn ngữ còn trống.",
  "aiTranslation.formDone":
    "Đã dịch sang {languages}. Xem lại nội dung rồi lưu.",
  "emailTemplates.event.billingPlanActivated": "Gói đã được kích hoạt",
  "emailTemplates.event.billingPlanRenewed": "Đã gia hạn gói",
  "emailTemplates.event.billingPlanUpgraded": "Đã nâng cấp gói",
  "emailTemplates.event.billingPlanChangeScheduled": "Đổi gói theo lịch",
  "emailTemplates.event.billingPlanCanceled": "Đã tắt gia hạn gói",
  "emailTemplates.event.billingPaymentFailed":
    "Thanh toán gia hạn không thành công",
  "emailTemplates.event.billingPlanGranted": "Quản trị viên đặt gói",
  "emailTemplates.event.billingExpiringSoon": "Gói sắp hết hạn",
  "emailTemplates.event.billingPlanExpired": "Gói đã kết thúc",
  "jobs.feature.billing": "Thanh toán",
  "jobs.name.billingReminders": "Gửi nhắc về gói",
  "jobs.description.billingReminders":
    "Gửi email cho người có gói sắp hết hạn trong {days} ngày (không tự gia hạn) và người có gói vừa kết thúc.",
  "jobs.output.sent": "Đã gửi {count}",
  "billingAdmin.cardTitle": "Thẻ (Stripe)",
  "billingAdmin.cardHint":
    "Người dùng trả bằng thẻ trên trang thanh toán của Stripe; gói tự gia hạn mỗi kỳ.",
  "billingAdmin.cardEnabled": "Cho phép thanh toán bằng thẻ",
  "billingAdmin.cardNotConfigured":
    "Máy chủ chưa có khóa Stripe, nên người dùng chưa thấy phương thức này.",
  "billingAdmin.cardOffNote":
    "Tắt thẻ chỉ dừng các lần mua mới bằng thẻ: gói đang trả bằng thẻ vẫn tự gia hạn và vẫn quản lý được.",
  "billingAdmin.noPaymentMethod":
    "Đang tắt cả thẻ lẫn chuyển khoản: người dùng chưa mua được gói. Quản trị viên vẫn cấp gói bằng tay được.",
  "billing.noPaymentMethod":
    "Workspace này hiện chưa nhận thanh toán trực tuyến. Vui lòng liên hệ quản trị viên.",
  "errors.api.unauthorized": "Phiên đăng nhập đã hết. Vui lòng đăng nhập lại.",
  "errors.api.forbidden": "Bạn không có quyền thực hiện thao tác này.",
  "errors.api.notFound": "Không tìm thấy mục này. Có thể nó đã bị xóa.",
  "errors.api.concurrency":
    "Có người vừa sửa mục này cùng lúc. Hãy tải lại rồi thử lại.",
  "errors.api.rateLimited":
    "Bạn thao tác quá nhanh. Vui lòng đợi một lát rồi thử lại.",
  "errors.api.timeout": "Máy chủ phản hồi quá lâu. Vui lòng thử lại.",
  "errors.api.maintenance": "Hệ thống đang bảo trì. Vui lòng thử lại sau.",
  "errors.api.network":
    "Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.",
  "errors.api.withReference": "{message} (Mã tham chiếu: {id})",
  "errors.code.AUTH_REAUTHENTICATION_REQUIRED":
    "Hãy đăng nhập lại trước khi tin cậy thiết bị này.",
  "errors.code.AUTH_INVALID_CREDENTIALS": "Email hoặc mật khẩu không đúng.",
  "errors.code.AUTH_EMAIL_TAKEN": "Email này đã có tài khoản. Hãy đăng nhập.",
  "errors.code.AUTH_CODE_INVALID": "Mã xác minh không đúng hoặc đã hết hạn.",
  "errors.code.AUTH_CODE_COOLDOWN":
    "Vui lòng đợi một chút trước khi yêu cầu mã mới.",
  "errors.code.AUTH_EMAIL_NOT_VERIFIED":
    "Hãy xác minh email trước khi đăng nhập.",
  "errors.code.AUTH_ACCOUNT_INACTIVE":
    "Tài khoản này đã bị tắt. Vui lòng liên hệ quản trị viên.",
  "errors.code.AUTH_TWO_FACTOR_INVALID":
    "Mã xác thực hai lớp không đúng hoặc đã hết hạn.",
  "errors.code.AUTH_TWO_FACTOR_ENABLED": "Xác thực hai lớp đã được bật.",
  "errors.code.TENANT_SCOPE_TENANT_REQUIRED": "Hãy chọn một workspace trước.",
  "errors.code.TENANT_SCOPE_USER_REQUIRED": "Bạn cần đăng nhập.",
  "errors.code.TENANT_SCOPE_MEMBERSHIP_REQUIRED":
    "Bạn không còn là thành viên của workspace này.",
  "errors.code.ROLE_LAST_ADMINISTRATOR":
    "Thay đổi này sẽ khiến không còn ai quản lý được vai trò và người dùng ở đây.",
  "errors.code.ROLE_BUILT_IN": "Không thể xóa vai trò có sẵn.",
  "errors.code.ROLE_NAME_REQUIRED": "Hãy nhập tên vai trò.",
  "errors.code.ROLE_NOT_FOUND": "Không tìm thấy vai trò.",
  "errors.code.ROLE_DUPLICATE": "Đã có vai trò trùng tên.",
  "errors.code.ROLE_INVALID_PERMISSION":
    "Có quyền không hợp lệ trong danh sách.",
  "errors.code.ROLE_READ_ONLY":
    "Chỉ người có quyền quản lý vai trò nền tảng mới sửa được vai trò có sẵn và vai trò nền tảng.",
  "errors.code.ROLE_OWNER_FIXED":
    "Vai trò Chủ sở hữu luôn có mọi quyền của tenant và luôn hoạt động.",
  "errors.code.ROLE_PERMISSION_NOT_HELD":
    "Việc này cần quyền mà bạn không có: bạn chỉ cấp, sửa hay gỡ được vai trò và quyền nằm trong quyền của chính bạn.",
  "errors.code.ROLE_WRONG_SCOPE":
    "Vai trò nền tảng chỉ nhận quyền nền tảng, vai trò tenant chỉ nhận quyền tenant.",
  "errors.code.ROLE_TENANT_REQUIRED":
    "Hãy chọn tenant trước: vai trò được tạo trong một tenant.",
  "errors.code.ROLE_HAS_ASSIGNMENTS":
    "Không thể xóa vai trò khi vẫn còn người được gán.",
  "errors.code.USER_ROLE_NOT_FOUND": "Không tìm thấy việc gán vai trò này.",
  "errors.code.USER_ROLE_USER_NOT_FOUND": "Không tìm thấy người dùng.",
  "errors.code.USER_ROLE_ROLE_NOT_FOUND": "Không tìm thấy vai trò.",
  "errors.code.USER_ROLE_USER_ID_MISMATCH":
    "Người dùng trong yêu cầu không khớp.",
  "errors.code.USER_ROLE_INVALID_METADATA": "Dữ liệu kèm theo không hợp lệ.",
  "errors.code.USER_ROLE_DUPLICATE": "Người này đã có vai trò này.",
  "errors.code.USER_ROLE_NOT_MEMBER":
    "Người này không phải thành viên của tenant.",
  "errors.code.USER_ROLE_PLATFORM_ROLE_FORBIDDEN":
    "Chỉ người có quyền quản lý vai trò nền tảng mới cấp hoặc thu hồi được vai trò nền tảng.",
  "errors.code.AGENT_ACCESS_DENIED":
    "Bạn không có vai trò cần thiết trên agent này.",
  "errors.code.AGENT_ACCESS_MEMBER_NOT_FOUND":
    "Người này không có trong agent.",
  "errors.code.AGENT_ACCESS_MEMBER_ALREADY_EXISTS":
    "Người này đã có quyền dùng agent.",
  "errors.code.AGENT_ACCESS_CREATOR_IS_IMPLICIT_OWNER":
    "Người tạo agent luôn là chủ sở hữu, không thể đổi hoặc xóa.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_FOUND":
    "Không tìm thấy phòng ban trong workspace này.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_ALREADY_INVITED":
    "Phòng ban này đã có quyền dùng agent.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_INVITED":
    "Phòng ban này chưa có quyền dùng agent.",
  "errors.code.AGENT_ACCESS_INVALID_ROLE":
    "Hãy chọn Sử dụng, Quản lý hoặc Chủ sở hữu.",
  "errors.code.AGENT_ACCESS_INVITEE_NOT_TENANT_MEMBER":
    "Chỉ thành viên đang hoạt động của workspace mới được mời vào agent.",
  "errors.code.AGENT_CHAT_SESSION_COMPLETED":
    "Phiên này đã trả kết quả và không nhận thêm tin nhắn. Hãy bắt đầu phiên mới.",
  "errors.code.AGENT_CHAT_ANSWER_WITHOUT_FILES":
    "Hãy trả lời câu hỏi của agent trước; đính kèm tệp ở tin nhắn sau.",
  "errors.code.AGENT_CHAT_APPROVALS_REQUIRED":
    "Hãy cho phép hoặc từ chối từng thao tác mà agent đang chờ.",
  "errors.code.AGENT_CHAT_NO_APPROVAL_WAITING":
    "Agent không chờ quyết định nào.",
  "errors.code.AGENT_CHAT_EVENT_WHILE_WAITING":
    "Phiên đang chờ một người trả lời nên chưa nhận sự kiện lúc này.",
  "errors.code.AGENT_CHAT_PROPOSAL_NOT_DECIDED":
    "Phiên chỉ tiếp tục sau khi đề xuất trong cuộc trò chuyện này đã được quyết định.",
  "errors.code.AGENT_CHAT_INVALID_ATTACHMENT":
    "Tệp đính kèm không dùng được, chưa được kiểm tra hoặc vượt giới hạn cho phép.",
  "errors.code.AGENT_CHAT_ATTACHMENT_NOT_FOUND": "Không tìm thấy tệp đính kèm.",
  "errors.code.AGENT_CHAT_INVALID_SESSION_UPDATE":
    "Tiêu đề cần 1–200 ký tự và trạng thái phải là đang dùng hoặc đã lưu trữ.",
  "errors.code.AGENT_CHAT_SESSION_READ_ONLY":
    "Cuộc trò chuyện này đã lưu trữ hoặc không sửa được.",
  "errors.code.AGENT_CHAT_MODEL_UNAVAILABLE":
    "Hãy chọn một model trò chuyện đang bật của agent này.",
  "errors.code.AGENT_CHAT_INVALID_PAGINATION":
    "Vị trí trang hoặc số dòng mỗi trang không hợp lệ.",
  "errors.code.AGENT_CHAT_SESSION_NOT_FOUND": "Không tìm thấy cuộc trò chuyện.",
  "errors.code.AGENT_CHAT_RUN_NOT_FOUND": "Không tìm thấy lượt chạy của agent.",
  "errors.code.AGENT_CHAT_AGENT_NOT_READY":
    "Agent chưa sẵn sàng để trò chuyện.",
  "errors.code.AGENT_CHAT_UNSUPPORTED_AGENT_MODE":
    "Hiện chỉ agent dạng văn bản mới trò chuyện được.",
  "errors.code.AGENT_CHAT_PROVIDER_UNAVAILABLE":
    "Dịch vụ AI chưa trả lời được. Vui lòng thử lại.",
  "errors.code.AGENT_CHAT_GENERATED_FILE_UNAVAILABLE":
    "Không đọc được một tệp do phần phân tích tạo ra.",
  "errors.code.AGENT_CHAT_FILE_STAGING_UNAVAILABLE":
    "Chưa chuẩn bị được tệp đính kèm để phân tích.",
  "errors.code.AGENT_CHAT_KNOWLEDGE_SEARCH_UNAVAILABLE":
    "Chưa tìm được trong kiến thức của agent.",
  "errors.code.AGENT_CONNECTOR_NOT_FOUND": "Không tìm thấy kết nối.",
  "errors.code.AGENT_CONNECTOR_NAME_REQUIRED":
    "Hãy đặt tên kết nối, tối đa {max} ký tự.",
  "errors.code.AGENT_CONNECTOR_INVALID_LABEL":
    "Nhãn phải bắt đầu bằng chữ thường và chỉ gồm chữ thường, số và '_' (tối đa 40).",
  "errors.code.AGENT_CONNECTOR_LABEL_TAKEN":
    "Nhãn này đã được dùng cho kết nối khác trong workspace.",
  "errors.code.AGENT_CONNECTOR_INVALID_URL":
    "Địa chỉ máy chủ phải là URL https công khai, tối đa 500 ký tự.",
  "errors.code.AGENT_CONNECTOR_DESCRIPTION_TOO_LONG":
    "Mô tả tối đa {max} ký tự.",
  "errors.code.AGENT_CONNECTOR_TOKEN_TOO_LONG":
    "Token truy cập tối đa {max} ký tự.",
  "errors.code.AGENT_CONNECTOR_TOOLS_REQUIRED":
    "Liệt kê tối đa 50 tên công cụ, không có khoảng trắng.",
  "errors.code.AGENT_CONNECTOR_INVALID_APPROVAL_MODE":
    "Hãy chọn Hỗ trợ, Hỏi mỗi lần hoặc Cho phép tất cả.",
  "errors.code.AGENT_CONNECTOR_INVALID_DETAILS":
    "Nhà phát hành tối đa 100 ký tự, danh mục tối đa 40, biểu tượng phải là địa chỉ https công khai.",
  "errors.code.AGENT_CONNECTOR_INVALID_SIGN_IN":
    "Hãy chọn cách đăng nhập; đăng nhập theo từng người cần địa chỉ máy chủ.",
  "errors.code.AGENT_CONNECTOR_SIGN_IN_UNAVAILABLE":
    "Đăng nhập theo từng người cần địa chỉ công khai của API (AgentPlugins:PublicApiBaseUrl hoặc Email:PublicApiBaseUrl).",
  "errors.code.AGENT_CONNECTOR_NO_SIGN_IN":
    "Máy chủ này không có kiểu đăng nhập OAuth mà Lumora dùng được (MCP với PKCE). Hãy chọn Dùng chung.",
  "errors.code.AGENT_CONNECTOR_NEEDS_REGISTERED_APP":
    "Máy chủ này không cho Lumora tự đăng ký. Hãy đăng ký một ứng dụng ở dịch vụ với địa chỉ chuyển hướng {redirectUri}, đặt client ID và secret vào cấu hình máy chủ (AgentPlugins:Apps:<tên>), rồi chọn ứng dụng đăng nhập đó.",
  "errors.code.AGENT_CONNECTOR_APP_NOT_CONFIGURED":
    "Ứng dụng đăng nhập '{name}' chưa được cài trên máy chủ. Hãy đặt AgentPlugins:Apps:{name}:ClientId và ClientSecret (Key Vault, user secrets hoặc biến môi trường).",
  "errors.code.AGENT_CONNECTOR_TOO_MANY":
    "Mỗi workspace có tối đa {max} kết nối.",
  "errors.code.AGENT_DELETION_STARTED":
    "Đã bắt đầu xóa tài nguyên của agent. Hãy thử xóa lại; agent này không thể khôi phục nữa.",
  "errors.code.AGENT_RETAINED_HISTORY":
    "Agent này còn lịch sử trò chuyện hoặc sử dụng. Hãy lưu trữ thay vì xóa.",
  "errors.code.AGENT_NOT_FOUND": "Không tìm thấy agent.",
  "errors.code.AGENT_NAME_REQUIRED": "Hãy nhập tên agent.",
  "errors.code.AGENT_CATEGORY_NOT_FOUND":
    "Hãy chọn một danh mục agent của workspace này.",
  "errors.code.AGENT_FUNCTION_NOT_ALLOWED":
    "Một công cụ đã chọn không được cung cấp cho agent của workspace này.",
  "errors.code.AGENT_NAME_ALREADY_EXISTS":
    "Đã có agent trùng tên trong workspace.",
  "errors.code.AGENT_INVALID_STATE":
    "Không thể sửa agent ở trạng thái hiện tại.",
  "errors.code.AGENT_DEFAULT_MODEL_REQUIRED":
    "Hãy chọn một hoặc nhiều model trò chuyện đang bật và đúng một model mặc định.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_FOUND":
    "Không tìm thấy model đã chọn.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_DISABLED": "Model đã chọn đang tắt.",
  "errors.code.AGENT_CHAT_MODEL_REQUIRED":
    "Model đã chọn phải là model chat hoặc model giọng nói.",
  "errors.code.AGENT_VOICE_MODEL_ONE": "Chỉ chọn tối đa một model giọng nói.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_VISIBLE":
    "Model đã chọn không dùng được để cấu hình agent.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NAME_REQUIRED":
    "Model đã chọn chưa có tên triển khai.",
  "errors.code.AGENT_TEMPERATURE_NOT_SUPPORTED":
    "Model đã chọn không cho chỉnh nhiệt độ.",
  "errors.code.AGENT_UNSUPPORTED_MODEL_PROVIDER":
    "Chỉ dùng được model triển khai trên Microsoft Foundry.",
  "errors.code.AGENT_TENANT_CONTEXT_REQUIRED": "Hãy chọn một workspace trước.",
  "errors.code.AGENT_USER_CONTEXT_REQUIRED": "Bạn cần đăng nhập.",
  "errors.code.AGENT_TENANT_MEMBERSHIP_REQUIRED":
    "Bạn không còn là thành viên của workspace này.",
  "errors.code.AGENT_DELETION_CLEANUP_FAILED":
    "Chưa xóa được một số tệp hoặc cuộc trò chuyện của agent. Agent đã được lưu trữ; hãy thử xóa lại.",
  "errors.code.AGENT_PICKED_PLUGIN_NOT_READY":
    "Một plugin đã chọn chưa dùng được: hãy kết nối hoặc bật nó trong Cài đặt › Plugin trước.",
  "errors.code.AGENT_GROUP_NOT_FOUND": "Không tìm thấy nhóm agent.",
  "errors.code.AGENT_GROUP_CONVERSATION_NOT_FOUND":
    "Không tìm thấy cuộc trò chuyện nhóm.",
  "errors.code.AGENT_GROUP_RUN_NOT_FOUND": "Không tìm thấy lượt chạy của nhóm.",
  "errors.code.AGENT_GROUP_COORDINATOR_NOT_MEMBER":
    "Agent điều phối phải là thành viên của nhóm.",
  "errors.code.AGENT_GROUP_CONVERSATION_READ_ONLY":
    "Cuộc trò chuyện nhóm này đã lưu trữ.",
  "errors.code.AGENT_GROUP_INVALID_CONVERSATION_UPDATE":
    "Tiêu đề cần 1–200 ký tự và trạng thái phải là đang dùng hoặc đã lưu trữ.",
  "errors.code.AGENT_GROUP_INVALID_PAGINATION":
    "Vị trí trang, số dòng mỗi trang hoặc thứ tự không hợp lệ.",
  "errors.code.AGENT_GROUP_TARGET_NOT_MEMBER":
    "Agent được nhắc đến không thuộc nhóm này.",
  "errors.code.AGENT_GROUP_RUN_NOT_STOPPABLE":
    "Chỉ dừng được lượt chạy đang chờ hoặc đang chạy.",
  "errors.code.AGENT_GROUP_RUN_NOT_RETRYABLE":
    "Chỉ chạy lại được lượt gần nhất bị lỗi hoặc đã dừng, khi không có lượt nào khác đang chạy.",
  "errors.code.AGENT_GROUP_MEMBER_UNAVAILABLE":
    'Agent "{agentName}" chưa dùng được: agent phải đang hoạt động, cho phép bạn trò chuyện và có model trò chuyện mặc định.',
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_FOUND": "Không tìm thấy agent.",
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_READY":
    "Agent cần được tạo trên Microsoft Foundry trước khi thêm tệp kiến thức.",
  "errors.code.AGENT_KNOWLEDGE_FILE_TENANT_MEMBERSHIP_REQUIRED":
    "Bạn cần là thành viên đang hoạt động của workspace để tải tệp kiến thức.",
  "errors.code.AGENT_KNOWLEDGE_FILE_INVALID_UPLOAD":
    "Tệp kiến thức tải lên không hợp lệ.",
  "errors.code.AGENT_KNOWLEDGE_FILE_ALREADY_ADDED":
    "Tệp này đã có trong kiến thức của agent.",
  "errors.code.AGENT_KNOWLEDGE_FILE_UNSUPPORTED_TYPE":
    "Loại tệp này không thêm được vào kiến thức của agent.",
  "errors.code.AGENT_KNOWLEDGE_FILE_QUEUE_PUBLISH_FAILED":
    "Đã lưu tệp nhưng chưa xếp hàng xử lý được. Vui lòng thử lại.",
  "errors.code.AGENT_KNOWLEDGE_FILE_NOT_FOUND":
    "Không tìm thấy tệp kiến thức của agent này.",
  "errors.code.AGENT_KNOWLEDGE_FILE_INDEXING_IN_PROGRESS":
    "Tệp kiến thức đang được lập chỉ mục. Hãy thử lại khi xong.",
  "errors.code.AGENT_KNOWLEDGE_FILE_PROVIDER_CLEANUP_FAILED":
    "Chưa gỡ được tệp khỏi chỉ mục tìm kiếm của agent. Chưa có gì bị xóa; hãy thử lại.",
  "errors.code.AGENT_PROVISIONING_UNSUPPORTED_PROVIDER":
    "Nhà cung cấp agent này chưa được hỗ trợ.",
  "errors.code.AGENT_PROVISIONING_FAILED":
    "Chưa tạo được agent ở nhà cung cấp. Vui lòng thử lại.",
  "errors.code.AGENT_PROVISIONING_INVALID_CONFIGURATION":
    "Cấu hình Microsoft Foundry trên máy chủ không hợp lệ.",
  "errors.code.AI_MODEL_DEPLOYMENT_DISABLE_BEFORE_DELETE":
    "Hãy tắt model trước khi xóa.",
  "errors.code.AI_MODEL_DEPLOYMENT_IN_USE":
    "Model này đang gán cho agent hoặc còn trong lịch sử trò chuyện/sử dụng. Hãy để tắt thay vì xóa.",
  "errors.code.AI_MODEL_DEPLOYMENT_NOT_FOUND": "Không tìm thấy model.",
  "errors.code.AI_MODEL_DEPLOYMENT_DUPLICATE_DEPLOYMENT_NAME":
    "Đã có model đăng ký với tên triển khai này.",
  "errors.code.TENANT_AGENT_SETTINGS_TENANT_NOT_FOUND":
    "Không tìm thấy tenant.",
  "errors.code.TENANT_AGENT_SETTINGS_CATEGORIES_REQUIRED":
    "Hãy gửi đầy đủ danh sách danh mục.",
  "errors.code.TENANT_AGENT_SETTINGS_TOO_MANY_CATEGORIES":
    "Mỗi workspace có tối đa 50 danh mục agent.",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_CATEGORY_NAME":
    "Tên danh mục cần 1–60 ký tự.",
  "errors.code.TENANT_AGENT_SETTINGS_DUPLICATE_CATEGORY_NAME":
    "Mỗi tên danh mục chỉ dùng một lần.",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_CATEGORY":
    "Có danh mục không thuộc tenant này.",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_FUNCTION":
    "Hãy chọn công cụ từ danh mục, mỗi công cụ một lần.",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_PERSONAL_PLUGIN_LIMIT":
    "Giới hạn plugin cá nhân là số từ 0 đến {max}.",
  "errors.code.AGENT_EVALUATION_SUITE_NOT_FOUND": "Không tìm thấy bộ đánh giá.",
  "errors.code.AGENT_EVALUATION_CASE_NOT_FOUND": "Không tìm thấy ca đánh giá.",
  "errors.code.AGENT_EVALUATION_RUN_NOT_FOUND": "Không tìm thấy lượt đánh giá.",
  "errors.code.AGENT_EVALUATION_SOURCE_RUN_NOT_FOUND":
    "Chỉ những lượt trò chuyện trực tiếp của chính bạn với agent này mới tạo thành ca được.",
  "errors.code.AGENT_FEEDBACK_ANSWER_NOT_FOUND": "Không tìm thấy câu trả lời.",
  "errors.code.AGENT_FEEDBACK_INVALID_RATING":
    "Hãy đánh giá câu trả lời là Hữu ích hoặc Không hữu ích.",
  "errors.code.AGENT_FUNCTION_MAPPING_UNKNOWN_FUNCTION":
    "Chức năng agent này không tồn tại.",
  "errors.code.AGENT_FUNCTION_MAPPING_AGENT_NOT_USABLE":
    "Agent chưa sẵn sàng cho chức năng này hoặc dùng sai kiểu tương tác.",
  "errors.code.AGENT_FUNCTION_MAPPING_MODEL_NOT_AVAILABLE":
    "Hãy chọn một model đang bật của agent.",
  "errors.code.AGENT_FUNCTION_MAPPING_CONFLICT":
    "Cấu hình vừa thay đổi; hãy tải lại rồi thử lại.",
  "errors.code.AGENT_PERSONAL_PLUGIN_NOT_SUPPORTED":
    "Workspace này không cung cấp plugin đó.",
  "errors.code.AGENT_PERSONAL_PLUGIN_TURNED_OFF":
    "Workspace này đã tắt plugin cá nhân.",
  "errors.code.AGENT_PERSONAL_PLUGIN_LIMIT_REACHED":
    "Bạn chỉ bật được tối đa {limit} plugin. Hãy tắt bớt một plugin trước.",
  "errors.code.AGENT_PLUGIN_CATALOG_NOT_FOUND":
    "Không tìm thấy mục trong danh mục.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_KEY":
    "Khóa phải bắt đầu bằng chữ thường và chỉ gồm chữ thường, số và '_' (tối đa 40).",
  "errors.code.AGENT_PLUGIN_CATALOG_KEY_TAKEN":
    "Khóa này đã được dùng cho mục khác.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_DETAILS":
    "Hãy kiểm tra thông tin: tên tối đa 100 ký tự, địa chỉ máy chủ https công khai, nhà phát hành tối đa 100 ký tự, danh mục và biểu tượng hợp lệ.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_SIGN_IN":
    "Hãy chọn cách đăng nhập. Phạm vi tối đa 1.000 ký tự và tên ứng dụng đăng nhập chỉ gồm chữ thường, số, '_' hoặc '-'.",
  "errors.code.AGENT_PLUGIN_NOT_FOUND": "Không tìm thấy plugin.",
  "errors.code.AGENT_PLUGIN_NOT_PERSONAL":
    "Plugin này không yêu cầu từng người đăng nhập.",
  "errors.code.AGENT_PLUGIN_NOT_READY":
    "Plugin này chưa được cài đăng nhập; hãy hỏi quản trị viên.",
  "errors.code.SKILL_IMPORT_SOURCE_REQUIRED":
    "Hãy nhập địa chỉ thư mục GitHub hoặc tải lên tệp .zip hay .skill.",
  "errors.code.SKILL_IMPORT_NOTHING_FOUND":
    "Không tìm thấy thư mục nào có SKILL.md ở đó.",
  "errors.code.SKILL_IMPORT_NOTHING_SELECTED":
    "Hãy chọn ít nhất một skill có thể nhập.",
  "errors.code.AGENT_FILE_RETENTION_INVALID_DAYS":
    "Hãy chọn 0 (tắt) hoặc từ 1 đến {max} ngày.",
  "errors.code.AI_USAGE_INVALID_RANGE":
    "Khoảng thời gian của báo cáo sử dụng không hợp lệ.",
  "errors.code.AUDIT_LOG_INVALID_FILTERS":
    "Bộ lọc nhật ký hoạt động không hợp lệ.",
  "errors.code.EXTERNAL_LOGIN_PROVIDER_UNAVAILABLE":
    "Cách đăng nhập này hiện không dùng được.",
  "errors.code.EXTERNAL_LOGIN_NOT_LINKED":
    "Cách đăng nhập này chưa liên kết với tài khoản của bạn.",
  "errors.code.USER_INVITATION_INVALID":
    "Lời mời không hợp lệ, đã hết hạn hoặc đã được chấp nhận.",
  "errors.code.USER_INVITATION_UNAVAILABLE":
    "Tài khoản hoặc tư cách thành viên này không dùng được. Hãy liên hệ quản trị viên.",
  "errors.code.USER_INVITATION_FORBIDDEN":
    "Bạn cần là thành viên đang hoạt động của tenant gửi lời mời.",
  "errors.code.USER_INVITATION_INVALID_ORIGIN":
    "Hãy dùng một tên miền portal đã đăng ký và đang hoạt động của tenant này.",
  "errors.code.USER_INVITATION_ALREADY_MEMBER":
    "Người này đã là thành viên của tenant.",
  "errors.code.USER_INVITATION_COOLDOWN":
    "Hãy đợi 60 giây trước khi gửi lời mời khác đến email này.",
  "errors.code.USER_INVITATION_NOT_FOUND": "Không tìm thấy lời mời.",
  "errors.code.USER_INVITATION_ALREADY_ACCEPTED":
    "Lời mời này đã được chấp nhận.",
  "errors.code.USER_INVITATION_SIGN_IN_REQUIRED":
    "Hãy đăng nhập bằng email được mời trước khi chấp nhận. Không thể đổi mật khẩu hiện có qua lời mời.",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_KEY":
    "Khóa webhook của nguồn dữ liệu ngân hàng bị thiếu hoặc sai.",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_PAYLOAD":
    "Dữ liệu giao dịch ngân hàng không đúng định dạng.",
  "errors.code.BANK_TRANSFER_INVALID_RECEIPT_QUERY":
    "Hãy chọn một chế độ xem có sẵn và tìm kiếm tối đa 100 ký tự.",
  "errors.code.BILLING_CATALOG_ACCESS_DENIED":
    "Bạn cần là thành viên đang hoạt động của workspace hiện tại.",
  "errors.code.BILLING_CATALOG_VERSION_CONFLICT":
    "Bảng giá vừa thay đổi; hãy tải lại rồi thử lại.",
  "errors.code.BILLING_CATALOG_PROMOTION_NOT_FOUND":
    "Không tìm thấy khuyến mãi.",
  "errors.code.SUBSCRIPTION_TIER_GRANT_ACCESS_DENIED":
    "Bạn không có quyền cấp gói bằng tay.",
  "errors.code.BRANDING_IMAGE_NOT_FOUND": "Không tìm thấy ảnh.",
  "errors.code.BRANDING_IMAGE_EMPTY": "Hãy chọn một tệp ảnh.",
  "errors.code.BRANDING_IMAGE_TOO_LARGE": "Ảnh tối đa 1 MB.",
  "errors.code.BRANDING_IMAGE_UNSUPPORTED_FORMAT":
    "Hãy dùng ảnh PNG, JPEG hoặc WebP.",
  "errors.code.CHANNEL_NOT_FOUND": "Không tìm thấy kênh.",
  "errors.code.CHANNEL_CONVERSATION_NOT_FOUND":
    "Không tìm thấy cuộc hội thoại.",
  "errors.code.CHANNEL_AGENT_NOT_FOUND": "Không tìm thấy agent.",
  "errors.code.DATA_LIFECYCLE_UNKNOWN_KIND":
    "Không xóa được loại đối tượng này ở đây.",
  "errors.code.DATA_LIFECYCLE_NOT_FOUND": "Không tìm thấy đối tượng.",
  "errors.code.DATA_LIFECYCLE_FORBIDDEN":
    "Bạn không thể xóa loại đối tượng này.",
  "errors.code.DATA_LIFECYCLE_NOT_IN_TRASH":
    "Hãy chuyển nó vào thùng rác trước.",
  "errors.code.DATA_LIFECYCLE_NAME_MISMATCH": "Hãy gõ đúng tên để xác nhận.",
  "errors.code.DATA_LIFECYCLE_INVALID_PAGE":
    "Hãy chọn trang từ 1 và số dòng mỗi trang từ 1 đến 100.",
  "errors.code.DATA_LIFECYCLE_INVALID_DAYS":
    "Hãy chọn 0 (giữ đến khi xóa) hoặc từ 1 đến 3650 ngày.",
  "errors.code.DEPARTMENT_NOT_FOUND": "Không tìm thấy phòng ban.",
  "errors.code.DEPARTMENT_PARENT_NOT_FOUND":
    "Không tìm thấy phòng ban cấp trên.",
  "errors.code.DEPARTMENT_INVALID_NAME": "Tên phòng ban cần 1–120 ký tự.",
  "errors.code.DEPARTMENT_DESCRIPTION_TOO_LONG": "Mô tả tối đa 500 ký tự.",
  "errors.code.DEPARTMENT_DUPLICATE_NAME":
    "Đã có phòng ban trùng tên trong cùng cấp trên.",
  "errors.code.DEPARTMENT_CYCLE":
    "Không thể chuyển phòng ban vào chính nó hoặc phòng ban con của nó.",
  "errors.code.DEPARTMENT_HAS_CHILDREN":
    "Hãy chuyển hoặc xóa các phòng ban con trước.",
  "errors.code.DEPARTMENT_INVALID_MEMBERS":
    "Hãy chọn 1–100 người là thành viên đang hoạt động của workspace.",
  "errors.code.DEPARTMENT_MEMBER_NOT_FOUND": "Người này không thuộc phòng ban.",
  "errors.code.DEPARTMENT_SAME_DEPARTMENT":
    "Hãy chọn một phòng ban khác để chuyển đến.",
  "errors.code.DEPARTMENT_TOO_MANY_USERS": "Mỗi lần chỉ hỏi tối đa 200 người.",
  "errors.code.DEPARTMENT_INVALID_QUERY": "Từ khóa tìm kiếm tối đa 100 ký tự.",
  "errors.code.EMAIL_CAMPAIGN_NOT_FOUND": "Không tìm thấy chiến dịch.",
  "errors.code.EMAIL_CAMPAIGN_NOT_EDITABLE":
    "Chỉ sửa được chiến dịch nháp hoặc đã lên lịch. Hãy nhân bản để gửi lại.",
  "errors.code.EMAIL_CAMPAIGN_NOT_CANCELLABLE":
    "Chỉ hủy được chiến dịch đã lên lịch hoặc đang gửi.",
  "errors.code.EMAIL_CAMPAIGN_NOT_SENDABLE":
    "Chiến dịch này đã gửi hoặc đã hủy.",
  "errors.code.EMAIL_CAMPAIGN_SENDING": "Hãy hủy chiến dịch trước khi xóa.",
  "errors.code.EMAIL_CAMPAIGN_NO_RECIPIENTS": "Nhóm người nhận chưa có ai.",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_IN_PAST":
    "Hãy chọn một thời điểm trong tương lai.",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_TOO_FAR":
    "Hãy chọn thời điểm trong vòng một năm.",
  "errors.code.EMAIL_CAMPAIGN_NO_TENANT": "Hãy chọn một workspace trước.",
  "errors.code.EMAIL_CAMPAIGN_INVALID_LINK": "Đường dẫn này không hợp lệ.",
  "errors.code.EMAIL_CAMPAIGN_NO_EMAIL": "Tài khoản của bạn chưa có email.",
  "errors.code.EMAIL_CAMPAIGN_TEST_FAILED": "Chưa gửi được email thử.",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_FOUND":
    "Hãy chọn một mẫu của workspace (Email › Mẫu).",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_PUBLISHED":
    "Hãy xuất bản mẫu ở ít nhất một ngôn ngữ trước khi gửi.",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_IN_USE":
    "Có chiến dịch đã lên lịch hoặc đang gửi dùng mẫu này. Hãy hủy chiến dịch đó trước.",
  "errors.code.EMAIL_SETTINGS_TENANT_REQUIRED": "Hãy chọn một workspace trước.",
  "errors.code.EMAIL_SETTINGS_FORBIDDEN": "Bạn không thể đổi cài đặt email.",
  "errors.code.EMAIL_SETTINGS_NOT_FOUND": "Mục này không tồn tại.",
  "errors.code.EMAIL_TEMPLATE_NOT_FOUND":
    "Email hoặc ngôn ngữ này không tồn tại.",
  "errors.code.EMAIL_TEMPLATE_FORBIDDEN": "Bạn không thể sửa các mẫu này.",
  "errors.code.EMAIL_TEMPLATE_TENANT_REQUIRED": "Hãy chọn một workspace trước.",
  "errors.code.EMAIL_TEMPLATE_INVALID_SUBJECT":
    "Tiêu đề email cần 1–200 ký tự.",
  "errors.code.EMAIL_TEMPLATE_INVALID_PREHEADER":
    "Dòng xem trước tối đa 200 ký tự.",
  "errors.code.EMAIL_TEMPLATE_INVALID_BODY": "Nội dung cần 1–100.000 ký tự.",
  "errors.code.EMAIL_TEMPLATE_NO_DRAFT": "Không có bản nháp để xuất bản.",
  "errors.code.EMAIL_TEMPLATE_NO_OVERRIDE":
    "Workspace này đang dùng mẫu mặc định cho ngôn ngữ này.",
  "errors.code.EMAIL_TEMPLATE_INVALID_RECIPIENTS":
    "Hãy nhập 1–5 địa chỉ email hợp lệ.",
  "errors.code.EMAIL_TEMPLATE_MISSING_VALUES":
    "Hãy điền {names} trước khi gửi.",
  "errors.code.HELP_CENTER_ACCESS_DENIED":
    "Bạn cần là thành viên đang hoạt động của workspace hiện tại.",
  "errors.code.HELP_CENTER_ARTICLE_NOT_FOUND": "Không tìm thấy bài trợ giúp.",
  "errors.code.HELP_CENTER_VERSION_CONFLICT":
    "Bài viết vừa thay đổi; hãy tải lại rồi thử lại.",
  "errors.code.HELP_CENTER_TICKET_NOT_FOUND": "Không tìm thấy yêu cầu hỗ trợ.",
  "errors.code.JOB_FORBIDDEN": "Bạn không thể quản lý tác vụ nền.",
  "errors.code.JOB_NOT_FOUND": "Tác vụ này không tồn tại hoặc chưa được gán.",
  "errors.code.JOB_UNKNOWN_JOB": "Tác vụ này chưa được khai báo.",
  "errors.code.JOB_INVALID_MAX_DURATION":
    "Thời gian chạy tối đa phải từ {min} đến {max} phút.",
  "errors.code.JOB_INVALID_TIME_ZONE": "Hãy chọn múi giờ trong danh sách.",
  "errors.code.JOB_INVALID_RANGE": "Ngày bắt đầu phải trước ngày kết thúc.",
  "errors.code.LEGAL_NOT_FOUND": "Văn bản hoặc phiên bản này không tồn tại.",
  "errors.code.LEGAL_FORBIDDEN": "Bạn không thể sửa văn bản pháp lý.",
  "errors.code.LEGAL_INVALID_TITLE": "Tiêu đề cần 1–200 ký tự.",
  "errors.code.LEGAL_INVALID_BODY": "Nội dung cần 1–200.000 ký tự.",
  "errors.code.LEGAL_INVALID_NOTE": "Ghi chú tối đa 500 ký tự.",
  "errors.code.NAVIGATION_LAYOUT_TENANT_REQUIRED":
    "Hãy chọn một workspace trước.",
  "errors.code.NOTIFICATION_INVALID_PREFERENCES": "Hãy chọn cài đặt thông báo.",
  "errors.code.NOTIFICATION_NOT_FOUND": "Không tìm thấy thông báo.",
  "errors.code.ONTOLOGY_ACTION_NOT_FOUND":
    "Không tìm thấy loại hành động trong phiên bản gói này.",
  "errors.code.ONTOLOGY_ACTION_PROPOSAL_NOT_FOUND":
    "Không tìm thấy đề xuất hành động.",
  "errors.code.ONTOLOGY_ACTION_LOG_ENTRY_NOT_FOUND":
    "Không tìm thấy mục nhật ký hành động.",
  "errors.code.ONTOLOGY_ACTION_EDITOR_REQUIRED":
    "Chạy hành động này cần vai trò Biên tập viên trong workspace của gói.",
  "errors.code.ONTOLOGY_ACTION_OWNER_REQUIRED":
    "Chỉ chủ sở hữu workspace khác người yêu cầu mới duyệt được hành động này.",
  "errors.code.ONTOLOGY_ACTION_NOT_REQUESTER":
    "Chỉ người được đề xuất mới xác nhận được.",
  "errors.code.ONTOLOGY_ACTION_NOT_PENDING": "Đề xuất này đã được quyết định.",
  "errors.code.ONTOLOGY_ACTION_EXPIRED":
    "Đề xuất đã hết hạn; hãy đề xuất lại hành động.",
  "errors.code.ONTOLOGY_ACTION_CONFLICT":
    "Dữ liệu thay đổi trong lúc chạy hành động; chưa áp dụng gì. Hãy thử lại.",
  "errors.code.ONTOLOGY_ACTION_NOT_REVERTIBLE":
    "Không thể hoàn tác hành động này.",
  "errors.code.ONTOLOGY_ACTION_ALREADY_REVERTED":
    "Hành động này đã được hoàn tác.",
  "errors.code.ONTOLOGY_ACTION_CHANGED_SINCE":
    "Dữ liệu đã thay đổi sau hành động này, hoàn tác sẽ làm mất các thay đổi đó.",
  "errors.code.ONTOLOGY_ACTION_APPROVAL_NEEDED":
    "Hành động này cần chủ sở hữu workspace duyệt; hãy gửi yêu cầu duyệt.",
  "errors.code.ONTOLOGY_ENGINE_DATA_ACCESS_DENIED":
    "Bạn chưa có quyền xem dữ liệu của gói này. Hãy nhờ chủ sở hữu workspace thêm bạn làm người xem.",
  "errors.code.ONTOLOGY_ENGINE_OBJECT_NOT_FOUND": "Không tìm thấy đối tượng.",
  "errors.code.ONTOLOGY_ENGINE_NO_PUBLISHED_VERSION":
    "Gói chưa có phiên bản đã xuất bản để đọc dữ liệu.",
  "errors.code.ONTOLOGY_ENGINE_PROPERTY_RESTRICTED":
    "'{property}' của '{objectType}' bị giới hạn với vai trò của bạn, nên không lọc, sắp xếp, nhóm, theo dõi hay trả về được.",
  "errors.code.ONTOLOGY_INTEGRATION_NOT_FOUND": "Không tìm thấy tích hợp.",
  "errors.code.ONTOLOGY_INTEGRATION_DUPLICATE":
    "Đã có tích hợp trùng tên hoặc máy chủ.",
  "errors.code.ONTOLOGY_PACK_NOT_FOUND": "Không tìm thấy gói ontology.",
  "errors.code.ONTOLOGY_VERSION_NOT_FOUND":
    "Không tìm thấy phiên bản của gói ontology.",
  "errors.code.ONTOLOGY_DEFINITION_NOT_FOUND":
    "Không tìm thấy định nghĩa trong phiên bản này.",
  "errors.code.ONTOLOGY_PACK_API_NAME_EXISTS": "Đã có gói với tên API này.",
  "errors.code.ONTOLOGY_ACCESS_DENIED":
    "Bạn không có quyền cần thiết trên ontology này.",
  "errors.code.ONTOLOGY_CREATE_DENIED":
    "Bạn không được tạo hoặc nhập ontology.",
  "errors.code.ONTOLOGY_DEFINITION_EXISTS":
    "Đã có định nghĩa với tên API này trong phiên bản.",
  "errors.code.ONTOLOGY_DRAFT_EXISTS":
    "Gói đã có bản nháp. Hãy xuất bản hoặc bỏ bản nháp trước.",
  "errors.code.ONTOLOGY_VERSION_NOT_DRAFT": "Chỉ sửa được phiên bản nháp.",
  "errors.code.ONTOLOGY_PACK_ARCHIVED": "Gói đã được lưu trữ.",
  "errors.code.ONTOLOGY_TOO_MANY_DEFINITIONS":
    "Mỗi phiên bản có tối đa 300 định nghĩa.",
  "errors.code.ONTOLOGY_NO_PUBLISHED_VERSION":
    "Gói chưa có phiên bản đã xuất bản.",
  "errors.code.ONTOLOGY_VERSION_NOT_PUBLISHED":
    "Chỉ chọn được phiên bản đã xuất bản của gói.",
  "errors.code.ONTOLOGY_PACK_NOT_ARCHIVED":
    "Hãy lưu trữ gói trước khi xóa dữ liệu của nó.",
  "errors.code.ONTOLOGY_PACK_IN_USE":
    "Còn {agents} agent đang dùng gói này. Hãy chọn gói khác cho chúng trước.",
  "errors.code.ONTOLOGY_PUBLISH_BLOCKED":
    "Phiên bản còn {errorCount} lỗi kiểm tra. Hãy sửa trước khi xuất bản.",
  "errors.code.AUTH_DEVICE_SESSION_INVALID":
    "Phiên trên thiết bị này không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.",
  "errors.code.AUTH_FIELDS_REQUIRED": "Hãy điền các trường bắt buộc.",
  "errors.code.SUBSCRIPTION_CHECKOUT_NOT_FOUND":
    "Không tìm thấy phiên thanh toán.",
  "errors.code.SUBSCRIPTION_NO_BILLING_ACCOUNT":
    "Không có gói Stripe nào để quản lý.",
  "errors.code.SUBSCRIPTION_USER_NOT_FOUND": "Không tìm thấy người dùng.",
  "errors.code.SUBSCRIPTION_PAYMENT_NOT_FOUND":
    "Không tìm thấy khoản thanh toán.",
  "errors.code.SUBSCRIPTION_INVALID_PAYMENT_COMPLETION":
    "Cần có trạng thái hoàn tất thanh toán.",
  "errors.code.USER_SELF_LIFECYCLE_CHANGE":
    "Bạn không thể tự tắt, gỡ hoặc xóa chính mình.",
  "errors.code.USER_ACCOUNT_INACTIVE":
    "Chính tài khoản này đã bị tắt nên không bật lại được trong tenant.",
  "errors.code.USER_VERIFICATION_REQUIRED":
    "Tài khoản cần được xác minh trước khi thay đổi trạng thái.",
  "errors.code.USER_DEACTIVATE_BEFORE_DELETE":
    "Hãy tắt tài khoản trước khi xóa.",
  "errors.code.USER_HAS_RELATED_DATA":
    "Tài khoản còn tư cách thành viên hoặc dữ liệu được giữ lại. Hãy gỡ các tư cách thành viên không dùng hoặc giữ tài khoản ở trạng thái tắt.",
  "errors.code.USER_NOT_FOUND": "Không tìm thấy người dùng.",
  "errors.code.USER_CURRENT_PASSWORD_INVALID": "Mật khẩu hiện tại không đúng.",
  "errors.code.USER_PASSWORD_REQUIRED": "Hãy nhập mật khẩu.",
  "errors.code.STATISTICS_INVALID_PERIOD":
    "Hãy chọn khoảng 7, 30 hoặc 90 ngày.",
  "errors.code.TENANT_STATUS_ACTION_REQUIRED":
    "Hãy dùng thao tác bật hoặc tắt riêng để đổi trạng thái tenant.",
  "errors.code.TENANT_NOT_FOUND":
    "Không có tenant đang hoạt động cho địa chỉ này.",
  "errors.code.TENANT_INVALID_HOST": "Địa chỉ máy chủ không hợp lệ.",
  "errors.code.TENANT_INVALID_TENANT_CONTEXT":
    "Workspace được yêu cầu không hợp lệ.",
  "errors.code.TENANT_MEMBERSHIP_REQUIRED":
    "Bạn không còn là thành viên của workspace này.",
  "errors.code.TENANT_REGISTRATION_DISABLED":
    "Workspace riêng tư này không cho tự đăng ký.",
  "errors.code.TENANT_MANAGEMENT_NOT_FOUND": "Không tìm thấy tenant.",
  "errors.code.TENANT_INACTIVE": "Tenant đang bị tắt.",
  "errors.code.TENANT_SLUG_ALREADY_EXISTS":
    "Đã có tenant dùng mã định danh này.",
  "errors.code.TENANT_DOMAIN_ALREADY_EXISTS":
    "Địa chỉ này đã được gán cho một tenant.",
  "errors.code.TENANT_DOMAIN_NOT_FOUND": "Không tìm thấy tên miền của tenant.",
  "errors.code.TENANT_MEMBER_NOT_FOUND": "Không tìm thấy tư cách thành viên.",
  "errors.code.TENANT_MEMBER_ALREADY_EXISTS":
    "Người này đã là thành viên của tenant.",
  "errors.code.TENANT_USER_NOT_FOUND": "Không có tài khoản nào với email này.",
  "errors.code.TENANT_USER_INACTIVE":
    "Tài khoản cần được xác minh và đang hoạt động trước khi kích hoạt tư cách thành viên.",
  "errors.code.AGENT_ACTIONS_INVALID":
    "Loại hành động phải là tối đa 100 tên khác nhau, không để trống.",
  "errors.code.AGENT_ACTION_TYPES_TOO_MANY":
    "Chỉ cho phép tối đa {max} loại hành động.",
  "errors.code.AGENT_ACTION_TYPE_UNKNOWN":
    "'{actionType}' không phải loại hành động của {ontology} v{version}.",
  "errors.code.AGENT_AUTOMATION_EVENT_MESSAGE_REQUIRED":
    "Sự kiện cần có nội dung tin nhắn.",
  "errors.code.AGENT_AUTOMATION_INITIAL_MESSAGE_REQUIRED":
    "Agent cần tin nhắn mở đầu để chạy từ tự động hóa.",
  "errors.code.AGENT_CHAT_ANSWERS_INVALID":
    "Trả lời tối đa {maxFields} câu hỏi, mỗi câu tối đa {maxLength} ký tự.",
  "errors.code.AGENT_CHAT_APPROVALS_DUPLICATE":
    "Mỗi thao tác đang chờ chỉ quyết định một lần.",
  "errors.code.AGENT_DEFAULT_MODEL_ONE":
    "Phải có đúng một model được chọn làm mặc định.",
  "errors.code.AGENT_EVALUATION_FUNCTIONS_INVALID":
    "Chức năng mong đợi chỉ có thể là {functions}.",
  "errors.code.AGENT_EVALUATION_MODEL_COUNT_INVALID":
    "Hãy chọn 1 đến {max} model của agent.",
  "errors.code.AGENT_EVALUATION_MODEL_NOT_OFFERED":
    "Hãy chọn model mà agent có.",
  "errors.code.AGENT_EVALUATION_NO_CASES":
    "Hãy thêm ca đánh giá trước khi chạy bộ đánh giá.",
  "errors.code.AGENT_EVALUATION_PASS_SCORE_INVALID":
    "Điểm đạt từ 0,1 đến 1, tối đa hai chữ số thập phân.",
  "errors.code.AGENT_EVALUATION_PHRASES_INVALID":
    "Tối đa 20 cụm từ mong đợi, mỗi cụm tối đa 200 ký tự.",
  "errors.code.AGENT_EVALUATION_QUESTION_INVALID":
    "Mỗi ca cần một câu hỏi tối đa 4.000 ký tự.",
  "errors.code.AGENT_EVALUATION_RUBRIC_TOO_LONG":
    "Tiêu chí chấm tối đa 2.000 ký tự.",
  "errors.code.AGENT_EVALUATION_SUITE_NAME_INVALID":
    "Bộ đánh giá cần tên tối đa 200 ký tự.",
  "errors.code.AGENT_EVALUATION_TOO_MANY_CASES":
    "Mỗi bộ đánh giá có tối đa {max} ca.",
  "errors.code.AGENT_FUNCTIONS_INVALID":
    "Các chức năng phải là tên đã biết và không trùng nhau.",
  "errors.code.AGENT_GROUP_MEMBER_COUNT_INVALID": "Nhóm cần {min}–{max} agent.",
  "errors.code.AGENT_GROUP_MEMBER_DUPLICATE":
    "Mỗi agent chỉ tham gia nhóm một lần.",
  "errors.code.AGENT_GROUP_MESSAGE_INVALID": "Tin nhắn cần 1–10.000 ký tự.",
  "errors.code.AGENT_GROUP_NAME_INVALID": "Tên nhóm cần 1–120 ký tự.",
  "errors.code.AGENT_GROUP_TOO_MANY_ATTACHMENTS":
    "Đính kèm tối đa {max} tệp khác nhau.",
  "errors.code.AGENT_KNOWLEDGE_CONTENT_TYPE_UNSUPPORTED":
    "Loại tệp này chưa được hỗ trợ.",
  "errors.code.AGENT_MAX_TOKENS_INVALID":
    "Giới hạn token phải lớn hơn 0 nếu có nhập.",
  "errors.code.AGENT_MEMBER_PERMISSIONS_REQUIRED":
    "Hãy chọn quyền (hoặc một vai trò).",
  "errors.code.AGENT_MEMBER_PERMISSION_UNKNOWN": "Quyền agent không hợp lệ.",
  "errors.code.AGENT_MODEL_DUPLICATE": "Mỗi model chỉ được chọn một lần.",
  "errors.code.AGENT_ONTOLOGIES_REQUIRED":
    "Hãy liệt kê ontology của agent; danh sách trống sẽ gỡ hết.",
  "errors.code.AGENT_ONTOLOGIES_TOO_MANY":
    "Mỗi agent đọc tối đa {max} ontology.",
  "errors.code.AGENT_ONTOLOGY_DUPLICATE": "Mỗi ontology chỉ được chọn một lần.",
  "errors.code.AGENT_ONTOLOGY_ID_REQUIRED": "Mỗi ontology cần có ID.",
  "errors.code.AGENT_PROVIDER_NAME_VOICE_ONLY":
    "Chỉ agent giọng nói mới đặt được tên agent của nhà cung cấp.",
  "errors.code.AGENT_PROVIDER_UNSUPPORTED":
    "Nhà cung cấp này chưa được hỗ trợ.",
  "errors.code.AGENT_PROVIDER_VERSION_VOICE_ONLY":
    "Chỉ agent giọng nói mới đặt được phiên bản agent của nhà cung cấp.",
  "errors.code.AGENT_TEMPERATURE_INVALID": "Nhiệt độ phải từ 0 đến 2.",
  "errors.code.AGENT_VOICE_CACHED_PRICE_TOO_HIGH":
    "Giá đầu vào đã lưu đệm không được cao hơn giá đầu vào văn bản.",
  "errors.code.AGENT_VOICE_PRICES_INVALID":
    "Giá giọng nói từ 0 đến 10.000 USD cho mỗi triệu token, tối đa 8 chữ số thập phân.",
  "errors.code.AGENT_VOICE_PRICES_VOICE_ONLY":
    "Chỉ agent giọng nói mới đặt được giá giọng nói.",
  "errors.code.AI_MODEL_CACHED_PRICE_TOO_HIGH":
    "Giá đầu vào đã lưu đệm không được cao hơn giá đầu vào.",
  "errors.code.AI_MODEL_CACHE_WRITE_NOT_VOICE":
    "Model giọng nói không tính phí ghi cache. Hãy để trống giá ghi cache.",
  "errors.code.AI_MODEL_AUDIO_PRICE_VOICE_ONLY":
    "Chỉ model giọng nói mới có giá âm thanh.",
  "errors.code.AI_MODEL_CACHED_AUDIO_PRICE_TOO_HIGH":
    "Giá âm thanh vào có cache không được cao hơn giá âm thanh vào.",
  "errors.code.AI_MODEL_AUDIO_PRICE_REQUIRED": "Nhập giá âm thanh vào và ra.",
  "errors.code.AI_MODEL_DEPLOYMENT_NAME_INVALID":
    "Hãy nhập đúng tên một bản triển khai Microsoft Foundry đang có.",
  "errors.code.AI_MODEL_INPUT_PRICE_REQUIRED":
    "Hãy nhập giá đầu vào cho mỗi triệu token.",
  "errors.code.AI_MODEL_METADATA_SECRET":
    "Dữ liệu kèm theo không được chứa bí mật.",
  "errors.code.AI_MODEL_OUTPUT_PRICE_REQUIRED":
    "Hãy nhập giá đầu ra cho mỗi triệu token.",
  "errors.code.AI_MODEL_PRICE_INVALID":
    "Giá phải từ 0 đến {max} USD cho mỗi triệu token.",
  "errors.code.AI_MODEL_REASONING_CHAT_ONLY":
    "Mức suy luận chỉ áp dụng cho model trò chuyện.",
  "errors.code.AI_USAGE_RANGE_INVALID":
    "Báo cáo sử dụng cần khoảng thời gian tối đa 367 ngày, ngày bắt đầu trước ngày kết thúc.",
  "errors.code.AUDIT_LOG_DATE_RANGE_INVALID":
    "Ngày kết thúc không được trước ngày bắt đầu.",
  "errors.code.BILLING_BUDGET_INVALID":
    "Hạn mức phải từ 0,01 đến 10.000 USD, tối đa bốn chữ số thập phân.",
  "errors.code.BILLING_CAMPAIGN_END_REQUIRED":
    "Chiến dịch cần có ngày kết thúc.",
  "errors.code.BILLING_CAMPAIGN_NO_CODE":
    "Chiến dịch tự áp dụng và không có mã.",
  "errors.code.BILLING_COUPON_CODE_INVALID":
    "Mã giảm giá gồm 3–32 chữ cái, số, '-' hoặc '_' và bắt đầu bằng chữ cái hoặc số.",
  "errors.code.BILLING_GRANT_ACCOUNT_REQUIRED":
    "Hãy chọn tài khoản theo ID hoặc email.",
  "errors.code.BILLING_GRANT_AMOUNT_INVALID":
    "Số tiền đã nhận phải từ 0 trở lên, tối đa hai chữ số thập phân.",
  "errors.code.BILLING_GRANT_CURRENCY_INVALID": "Hãy dùng USD hoặc VND.",
  "errors.code.BILLING_GRANT_EXPIRY_INVALID":
    "Ngày hết hạn phải ở tương lai và trong vòng {years} năm.",
  "errors.code.BILLING_GRANT_EXPIRY_REQUIRED":
    "Hãy chọn ngày gói được trả đến.",
  "errors.code.BILLING_GRANT_REASON_INVALID":
    "Hãy ghi lý do cấp gói bằng tay (3–{max} ký tự).",
  "errors.code.BILLING_LIMITS_REQUIRED": "Hãy nhập giới hạn sử dụng.",
  "errors.code.BILLING_LONG_PRICE_TOO_HIGH":
    "Giá cho 6 hoặc 12 tháng không được vượt quá {max} USD.",
  "errors.code.BILLING_MONTHLY_PRICE_INVALID":
    "Giá theo tháng phải từ {min} đến {max} USD, tối đa hai chữ số thập phân.",
  "errors.code.BILLING_MULTIPLIERS_INCOMPLETE":
    "Hãy nhập hệ số của Free, Max và Ultra đúng một lần; Pro nếu có thì luôn là 1.",
  "errors.code.BILLING_MULTIPLIER_INVALID":
    "Hệ số phải từ {min} đến {max}, tối đa hai chữ số thập phân.",
  "errors.code.BILLING_PLANS_INCOMPLETE":
    "Hãy nhập đủ ba gói, mỗi gói một lần.",
  "errors.code.BILLING_PLAN_ONE_ENABLED": "Hãy giữ ít nhất một gói đang bật.",
  "errors.code.BILLING_PROMOTION_END_BEFORE_START":
    "Ngày kết thúc phải sau ngày bắt đầu.",
  "errors.code.BILLING_PROMOTION_PLANS_REQUIRED": "Hãy chọn ít nhất một gói.",
  "errors.code.BILLING_TAX_REQUIRED": "Hãy nhập cài đặt thuế.",
  "errors.code.BILLING_TIERS_INCOMPLETE":
    "Hãy nhập Pro, Max và Ultra, mỗi gói một lần.",
  "errors.code.BILLING_TIER_ONE_ON_SALE":
    "Hãy giữ ít nhất một gói trả phí đang bán.",
  "errors.code.BILLING_VAT_INVALID": "VAT phải từ 0 đến {max}%.",
  "errors.code.BILLING_VND_RATE_INVALID":
    "Tỷ giá VND phải từ {min} đến {max}, tối đa hai chữ số thập phân.",
  "errors.code.BILLING_WEEKLY_BELOW_SESSION":
    "Hạn mức theo tuần phải ít nhất bằng hạn mức theo phiên.",
  "errors.code.CONTENT_TRANSLATION_KEYS_DUPLICATE":
    "Các khóa không được trùng nhau.",
  "errors.code.CONTENT_TRANSLATION_KEY_REQUIRED":
    "Mỗi đoạn văn bản cần có khóa.",
  "errors.code.CONTENT_TRANSLATION_NOTHING": "Không có gì để dịch.",
  "errors.code.CONTENT_TRANSLATION_SOURCE_REQUIRED": "Hãy chọn ngôn ngữ gốc.",
  "errors.code.CONTENT_TRANSLATION_TARGETS_REQUIRED":
    "Hãy chọn ngôn ngữ cần dịch sang.",
  "errors.code.CONTENT_TRANSLATION_TOO_LONG":
    "Nội dung quá dài để dịch một lần.",
  "errors.code.CONTENT_TRANSLATION_TOO_MANY": "Mỗi lần dịch tối đa {max} đoạn.",
  "errors.code.CRON_DAY_OF_MONTH_OUT_OF_RANGE":
    "Giá trị ngày trong tháng phải từ {min} đến {max}.",
  "errors.code.CRON_DAY_OF_MONTH_STEP_INVALID":
    "Bước nhảy của ngày trong tháng '{step}' không phải số dương.",
  "errors.code.CRON_DAY_OF_MONTH_VALUE_INVALID":
    "Giá trị ngày trong tháng '{value}' không hợp lệ.",
  "errors.code.CRON_DAY_OF_WEEK_OUT_OF_RANGE":
    "Giá trị thứ trong tuần phải từ {min} đến {max}.",
  "errors.code.CRON_DAY_OF_WEEK_STEP_INVALID":
    "Bước nhảy của thứ trong tuần '{step}' không phải số dương.",
  "errors.code.CRON_DAY_OF_WEEK_VALUE_INVALID":
    "Giá trị thứ trong tuần '{value}' không hợp lệ.",
  "errors.code.CRON_FIELD_COUNT":
    "Lịch chạy có năm trường: phút giờ ngày tháng thứ ({timeZone}).",
  "errors.code.CRON_HOUR_OUT_OF_RANGE": "Giá trị giờ phải từ {min} đến {max}.",
  "errors.code.CRON_HOUR_STEP_INVALID":
    "Bước nhảy của giờ '{step}' không phải số dương.",
  "errors.code.CRON_HOUR_VALUE_INVALID": "Giá trị giờ '{value}' không hợp lệ.",
  "errors.code.CRON_MINUTE_OUT_OF_RANGE":
    "Giá trị phút phải từ {min} đến {max}.",
  "errors.code.CRON_MINUTE_STEP_INVALID":
    "Bước nhảy của phút '{step}' không phải số dương.",
  "errors.code.CRON_MINUTE_VALUE_INVALID":
    "Giá trị phút '{value}' không hợp lệ.",
  "errors.code.CRON_MONTH_OUT_OF_RANGE":
    "Giá trị tháng phải từ {min} đến {max}.",
  "errors.code.CRON_MONTH_STEP_INVALID":
    "Bước nhảy của tháng '{step}' không phải số dương.",
  "errors.code.CRON_MONTH_VALUE_INVALID":
    "Giá trị tháng '{value}' không hợp lệ.",
  "errors.code.CRON_TOO_FREQUENT":
    "Lịch chạy chỉ được chạy tối đa {minutes} phút một lần.",
  "errors.code.EMAIL_CAMPAIGN_AUDIENCE_TOO_LARGE":
    "Hãy chọn tối đa 500 phòng ban và 500 người; nhiều hơn thì dùng Mọi người.",
  "errors.code.EMAIL_CAMPAIGN_DEPARTMENT_NOT_FOUND":
    "Có phòng ban đã chọn không thuộc workspace này.",
  "errors.code.EMAIL_CAMPAIGN_KIND_INVALID":
    "Hãy chọn khuyến mãi hoặc thông báo.",
  "errors.code.EMAIL_CAMPAIGN_NAME_REQUIRED": "Hãy đặt tên cho chiến dịch.",
  "errors.code.EMAIL_CAMPAIGN_NAME_TOO_LONG": "Tên tối đa 200 ký tự.",
  "errors.code.EMAIL_CAMPAIGN_PERSON_NOT_MEMBER":
    "Có người đã chọn không thuộc workspace này.",
  "errors.code.EMAIL_CAMPAIGN_TEST_NOT_SENT":
    "Chưa gửi được email thử ({reason}).",
  "errors.code.EMAIL_CAMPAIGN_TEST_RATE_LIMITED":
    "Workspace đã đạt giới hạn email mỗi phút. Vui lòng thử lại sau một phút.",
  "errors.code.EMAIL_CODE_EXPIRED": "Mã xác minh đã hết hạn.",
  "errors.code.EMAIL_CODE_TEMPLATE_UNKNOWN":
    "Mẫu email cho mã dùng một lần không hợp lệ.",
  "errors.code.EMAIL_LAYOUT_BODY_ONCE": "Bố cục phải chứa {slot} đúng một lần.",
  "errors.code.EMAIL_LAYOUT_EMPTY": "Bố cục đang trống.",
  "errors.code.EMAIL_LAYOUT_NOTE_TOO_LONG": "Ghi chú tối đa 200 ký tự.",
  "errors.code.EMAIL_LAYOUT_TOO_LONG": "Bố cục tối đa 100.000 ký tự.",
  "errors.code.EMAIL_LAYOUT_UNKNOWN_SLOT":
    "{slot} không phải vị trí của bố cục.",
  "errors.code.EMAIL_SETTINGS_ACCENT_COLOR_INVALID":
    "Hãy nhập màu nhấn theo dạng #rrggbb.",
  "errors.code.EMAIL_SETTINGS_EMAIL_INVALID": "Hãy nhập địa chỉ email hợp lệ.",
  "errors.code.EMAIL_SETTINGS_FOOTER_TOO_LONG": "Chân trang tối đa 500 ký tự.",
  "errors.code.EMAIL_SETTINGS_LOCAL_PART_INVALID":
    "Phần trước @ chỉ dùng chữ cái, số, dấu chấm và - _ +.",
  "errors.code.EMAIL_SETTINGS_RATE_INVALID":
    "Cho phép từ 1 đến 1.000 email mỗi phút.",
  "errors.code.EMAIL_SETTINGS_REPLY_TO_INVALID":
    "Hãy nhập địa chỉ trả lời hợp lệ.",
  "errors.code.EMAIL_SETTINGS_RETENTION_INVALID":
    "Hãy giữ nhật ký từ 7 đến 730 ngày.",
  "errors.code.EMAIL_SETTINGS_SENDER_ADDRESS_INCOMPLETE":
    "Hãy nhập đủ hai phần của địa chỉ gửi, hoặc bỏ trống cả hai.",
  "errors.code.EMAIL_SETTINGS_SENDER_DOMAIN_INVALID":
    "Hãy chọn một tên miền gửi mà máy chủ này dùng được.",
  "errors.code.EMAIL_SETTINGS_SENDER_NAME_TOO_LONG":
    "Tên người gửi tối đa 100 ký tự.",
  "errors.code.EMAIL_SETTINGS_SUPPORT_EMAIL_INVALID":
    "Hãy nhập địa chỉ hỗ trợ hợp lệ.",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_INVALID":
    "Hãy nhập địa chỉ thử nghiệm hợp lệ.",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_REQUIRED":
    "Chế độ thử nghiệm cần một địa chỉ để nhận mọi email.",
  "errors.code.EMAIL_SUPPRESSION_NOTE_TOO_LONG": "Ghi chú tối đa 500 ký tự.",
  "errors.code.EMAIL_TEMPLATE_LANGUAGES_REQUIRED":
    "Hãy chọn ngôn ngữ cần dịch sang.",
  "errors.code.EMAIL_TEMPLATE_MISSING_VARIABLE": "Email phải có {variable}.",
  "errors.code.EMAIL_TEMPLATE_NAME_INVALID":
    "Hãy đặt tên mẫu từ 1 đến 200 ký tự.",
  "errors.code.EMAIL_TEMPLATE_UNKNOWN_VARIABLE":
    "{variable} không phải biến của email này.",
  "errors.code.HELP_ARTICLE_BODY_TOO_LONG":
    "Nội dung tối đa {max} ký tự mỗi ngôn ngữ.",
  "errors.code.HELP_ARTICLE_CONTENT_REQUIRED":
    "Hãy viết ít nhất tiêu đề và nội dung tiếng Anh hoặc tiếng Việt.",
  "errors.code.HELP_ARTICLE_SLUG_INVALID":
    "Địa chỉ chỉ dùng chữ thường, số và dấu gạch ngang đơn.",
  "errors.code.HELP_ARTICLE_SUMMARY_TOO_LONG":
    "Tóm tắt tối đa {max} ký tự mỗi ngôn ngữ.",
  "errors.code.HELP_ARTICLE_TITLE_TOO_LONG":
    "Tiêu đề tối đa {max} ký tự mỗi ngôn ngữ.",
  "errors.code.JOB_INVALID_CRON": "Lịch chạy không hợp lệ.",
  "errors.code.NAVIGATION_GROUP_EMPTY": "Mỗi nhóm cần ít nhất một trang.",
  "errors.code.NAVIGATION_GROUP_ID_INVALID":
    "Mỗi nhóm cần ID riêng (chữ cái, số và dấu gạch ngang).",
  "errors.code.NAVIGATION_GROUP_NAME_REQUIRED": "Mỗi nhóm cần có tên.",
  "errors.code.NAVIGATION_GROUP_NAME_TOO_LONG": "Tên nhóm tối đa {max} ký tự.",
  "errors.code.NAVIGATION_GROUP_NAME_UNKNOWN": "Tên nhóm không hợp lệ.",
  "errors.code.NAVIGATION_GROUP_TOO_MANY_PAGES":
    "Mỗi nhóm có tối đa {max} trang.",
  "errors.code.NAVIGATION_PAGE_ADDRESS_INVALID":
    'Địa chỉ trang phải bắt đầu bằng một dấu "/".',
  "errors.code.NAVIGATION_PAGE_IN_TWO_GROUPS": "Mỗi trang chỉ thuộc một nhóm.",
  "errors.code.NAVIGATION_TOO_MANY_GROUPS": "Menu có tối đa {max} nhóm.",
  "errors.code.ONTOLOGY_ACTION_CRITERION_FAILED": "{message}",
  "errors.code.ONTOLOGY_ACTION_NEEDS_CONFIRMATION":
    "'{action}' cần xác nhận nên tự động hóa không chạy được.",
  "errors.code.ONTOLOGY_ACTION_NOT_ALLOWED_FOR_AGENT":
    "'{actionType}' không phải hành động agent này được đề xuất. Các hành động: {allowed}.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_AMBIGUOUS":
    "'{key}' là {objectTypes}; '{parameter}' phải chỉ một đối tượng.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_EXISTS":
    "{objectType} '{key}' đã tồn tại.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_NOT_FOUND":
    "Không tìm thấy {objectType} '{key}' cho '{parameter}'.",
  "errors.code.ONTOLOGY_ACTION_PARAMETERS_NOT_OBJECT":
    "Tham số phải là một đối tượng JSON gồm tên tham số và giá trị.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_INVALID": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_NOT_ALLOWED":
    "'{parameter}' phải là một trong {allowed}.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_REQUIRED":
    "Cần nhập '{parameter}' ({apiName}).",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_TAKES_KEY":
    "'{parameter}' ({apiName}) nhận khóa của {objectType} dạng văn bản, không phải đối tượng.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_VIOLATION": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_EMPTY":
    "'{property}' không được để trống.",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_INVALID": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_VIOLATION": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_SYSTEM_SOURCE_READ_ONLY":
    "Không sửa được nguồn hệ thống '{source}'.",
  "errors.code.ONTOLOGY_ACTION_UNKNOWN_PARAMETER":
    "Tham số '{parameter}' không hợp lệ. Các tham số: {parameters}.",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_FOUND":
    "'{automation}' không phải tự động hóa của phiên bản đã xuất bản.",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_SCHEDULED":
    "Chỉ tự động hóa theo lịch mới chạy ngay được; loại khác bắt đầu từ đối tượng hoặc hành động của nó.",
  "errors.code.ONTOLOGY_BINDING_COLUMNS_FAILED":
    "{objectType} ({source}): {problem}",
  "errors.code.ONTOLOGY_BINDING_COLUMN_MISSING":
    "{objectType} ({source}): cơ sở dữ liệu không có cột '{column}'. Các cột: {columns}.",
  "errors.code.ONTOLOGY_CREDENTIAL_HEADER_INVALID":
    "Header xác thực phải là tên header HTTP.",
  "errors.code.ONTOLOGY_CREDENTIAL_NAME_INVALID":
    "Tên phải là tên API dạng camelCase, ví dụ erp.",
  "errors.code.ONTOLOGY_CREDENTIAL_REFERENCE_INVALID":
    "Tham chiếu xác thực là một khóa cấu hình như Connectors:Erp:ApiKey (lưu trong Key Vault), không bao giờ là chính bí mật.",
  "errors.code.ONTOLOGY_DATABASE_ERROR":
    "Cơ sở dữ liệu '{database}' trả lời: {detail}",
  "errors.code.ONTOLOGY_DATABASE_NOT_CONFIGURED":
    "Máy chủ này chưa cài đặt nguồn cơ sở dữ liệu.",
  "errors.code.ONTOLOGY_DATABASE_READ_ONLY":
    "Cơ sở dữ liệu từ chối thay đổi: ontology chỉ được đọc.",
  "errors.code.ONTOLOGY_DATABASE_TABLE_COUNT_INVALID":
    "Hãy chọn từ 1 đến {max} bảng.",
  "errors.code.ONTOLOGY_DATABASE_TABLE_UNKNOWN":
    "Cơ sở dữ liệu không có bảng '{table}'.",
  "errors.code.ONTOLOGY_DATABASE_TIMEOUT":
    "Cơ sở dữ liệu xử lý quá {seconds} giây; hãy thu hẹp câu hỏi bằng bộ lọc.",
  "errors.code.ONTOLOGY_DATABASE_UNAVAILABLE":
    "Cơ sở dữ liệu '{database}' chưa dùng được cho tổ chức này. Hãy nhờ quản trị viên cài đặt.",
  "errors.code.ONTOLOGY_DATABASE_UNREACHABLE":
    "Không kết nối được cơ sở dữ liệu '{database}'.",
  "errors.code.ONTOLOGY_DATA_FILE_INVALID":
    "Hãy chọn tệp .xlsx hoặc .csv tối đa 10 MiB.",
  "errors.code.ONTOLOGY_DEFINITION_KIND_UNKNOWN":
    "Loại định nghĩa không hợp lệ.",
  "errors.code.ONTOLOGY_FILES_TOO_LARGE": "Các tệp ontology lớn hơn 2 MiB.",
  "errors.code.ONTOLOGY_FILE_NOT_OBJECT":
    "Tệp ontology phải là một đối tượng JSON.",
  "errors.code.ONTOLOGY_FILE_UNREADABLE":
    "Không đọc được tệp ontology: {detail}",
  "errors.code.ONTOLOGY_IMPORTS_ITSELF": "Gói không thể tự nhập chính nó.",
  "errors.code.ONTOLOGY_IMPORT_NAME_INVALID":
    "'{name}' không phải tên API của gói.",
  "errors.code.ONTOLOGY_INTEGRATION_DESCRIPTION_TOO_LONG": "Mô tả quá dài.",
  "errors.code.ONTOLOGY_INTEGRATION_HOST_INVALID":
    "Hãy nhập tên máy chủ như api.example.com, không kèm giao thức hay đường dẫn.",
  "errors.code.ONTOLOGY_INTEGRATION_NAME_INVALID":
    "Tên phải là tên API dạng camelCase, ví dụ erpOrders.",
  "errors.code.ONTOLOGY_MAPPING_INVALID":
    "Ánh xạ dữ liệu chưa hợp lệ: {detail}",
  "errors.code.ONTOLOGY_MODEL_BEFORE_MAPPING":
    "Hãy tải mô hình ontology (.ttl) lên trước phần ánh xạ.",
  "errors.code.ONTOLOGY_MODEL_FILE_INVALID": "Hãy chọn tệp .ttl tối đa 2 MiB.",
  "errors.code.ONTOLOGY_MODEL_FIRST":
    "Hãy tải mô hình ontology (.ttl) lên trước.",
  "errors.code.ONTOLOGY_MODEL_INVALID": "Mô hình có {count} lỗi: {issues}",
  "errors.code.ONTOLOGY_MODEL_MISSING": "Thiếu mô hình ontology.",
  "errors.code.ONTOLOGY_MODEL_UNREADABLE":
    "Không đọc được mô hình ontology đã lưu; hãy tải lên lại.",
  "errors.code.ONTOLOGY_NOTES_TOO_LONG": "Ghi chú dài hơn 2.000 ký tự.",
  "errors.code.ONTOLOGY_NO_LUMORA_DEFAULT":
    "Ontology này không có bản mặc định của Lumora.",
  "errors.code.ONTOLOGY_PLAN_ALREADY_LINKED":
    "{from} và {to} đã được liên kết.",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_FAILED": "{function}: {problem}",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_VALUE_INVALID":
    "{function}: '{property}': {problem}",
  "errors.code.ONTOLOGY_PLAN_LINK_OBJECTS_REQUIRED":
    "Cần cả hai đối tượng của liên kết.",
  "errors.code.ONTOLOGY_PLAN_LINK_PROPERTY_REQUIRED":
    "Cần '{property}' để liên kết {from} và {to}.",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED": "{from} và {to} chưa được liên kết.",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED_TO": "{to} không liên kết với {from}.",
  "errors.code.ONTOLOGY_PLAN_PARAMETER_REQUIRED":
    "Hành động này cần '{parameter}'.",
  "errors.code.ONTOLOGY_PLAN_PROPERTY_REQUIRED":
    "Cần '{property}' để tạo {objectType}.",
  "errors.code.ONTOLOGY_PLAN_RULE_KIND_UNKNOWN": "Loại quy tắc không hợp lệ.",
  "errors.code.ONTOLOGY_QUERY_AGGREGATE_NEEDS_NUMBER":
    "{function} cần một thuộc tính số của '{objectType}'.",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_INVALID":
    "'{value}' không phải giá trị {valueKind} hợp lệ cho '{property}'.",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_REQUIRED":
    "Bộ lọc trên '{property}' cần một giá trị.",
  "errors.code.ONTOLOGY_QUERY_GROUP_BY_INVALID":
    "'{property}' không phải thuộc tính đơn giá trị của '{objectType}'.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_AVERAGE":
    "Không tính trung bình trên interface được; hãy dùng Tổng và Đếm.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_LINKS":
    "Liên kết được đi theo từ loại đối tượng, không phải từ interface '{interface}'.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_PAGES":
    "Truy vấn interface không phân trang; hãy thu hẹp bằng bộ lọc.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_PROPERTY_UNKNOWN":
    "'{property}' không phải thuộc tính của interface '{interface}'. Các thuộc tính: {properties}.",
  "errors.code.ONTOLOGY_QUERY_IN_VALUES_INVALID":
    "Toán tử In cần danh sách từ 1 đến {max} giá trị.",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_FOREIGN_KEY":
    "Liên kết '{link}' không có thuộc tính khóa ngoại nên không đi theo được.",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_JOIN_TYPE":
    "Liên kết nhiều-nhiều '{link}' không có loại nối nên không đi theo được.",
  "errors.code.ONTOLOGY_QUERY_LINK_UNKNOWN":
    "'{link}' không phải liên kết của '{objectType}'. Các liên kết: {links}.",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_NOT_APPLICABLE":
    "{operator} không áp dụng cho '{property}' ({valueKind}).",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_UNKNOWN": "Toán tử không hợp lệ.",
  "errors.code.ONTOLOGY_QUERY_PROPERTY_UNKNOWN":
    "'{property}' không phải thuộc tính của '{objectType}'. Các thuộc tính: {properties}.",
  "errors.code.ONTOLOGY_QUERY_SORT_LIST":
    "'{property}' là danh sách nên không sắp xếp được.",
  "errors.code.ONTOLOGY_QUERY_TYPE_UNKNOWN":
    "'{objectType}' không phải loại đối tượng của gói này. Các loại: {objectTypes}.",
  "errors.code.ONTOLOGY_SHARED_DATABASE_NO_TENANT_COLUMN":
    "'{objectType}' đọc cơ sở dữ liệu dùng chung nhưng chưa có cột tenant.",
  "errors.code.ONTOLOGY_SHARE_DEPARTMENT_INVALID":
    "Chỉ thêm được phòng ban của tổ chức này.",
  "errors.code.ONTOLOGY_SHARE_NOT_MEMBER":
    "Chỉ thêm được thành viên đang hoạt động của tổ chức này.",
  "errors.code.ONTOLOGY_SHARE_OWNER_FIXED":
    "Chủ sở hữu có mọi quyền và không đổi được.",
  "errors.code.ONTOLOGY_SHARE_PERMISSION_UNKNOWN":
    "Quyền không hợp lệ. Hãy dùng {permissions}.",
  "errors.code.ONTOLOGY_SHARE_SELF":
    "Bạn không thể đổi quyền truy cập của chính mình.",
  "errors.code.ONTOLOGY_SOURCE_FILE_NAME_INVALID":
    "Hãy tải lên tệp .xlsx hoặc .csv có tên tối đa 300 ký tự.",
  "errors.code.ONTOLOGY_SOURCE_FILE_SIZE_INVALID":
    "Tệp nguồn phải từ 1 byte đến 10 MiB.",
  "errors.code.ONTOLOGY_SOURCE_FILE_TYPE_MISMATCH":
    "Nội dung tệp không khớp với loại tệp.",
  "errors.code.ONTOLOGY_SOURCE_KIND_NOT_CONNECTED":
    "Nguồn {sourceKind} chưa được kết nối.",
  "errors.code.ONTOLOGY_SPEC_TOO_LONG": "Đặc tả vận hành dài hơn {max} ký tự.",
  "errors.code.ONTOLOGY_SYSTEM_SOURCE_UNAVAILABLE":
    "Nguồn hệ thống '{source}' chưa dùng được.",
  "errors.code.ONTOLOGY_THREAD_TITLE_ONLY":
    "Chỉ đổi được tiêu đề của chuỗi hội thoại.",
  "errors.code.ONTOLOGY_TOO_MANY_IMPORTS": "Mỗi gói nhập tối đa {max} gói.",
  "errors.code.ONTOLOGY_TTL_INVALID": "Không đọc được tệp Turtle: {detail}",
  "errors.code.ONTOLOGY_TTL_NAME_INVALID":
    "Hãy tải lên tệp Turtle (.ttl) có tên tối đa 300 ký tự.",
  "errors.code.ONTOLOGY_TTL_NOT_UTF8": "Tệp không phải văn bản UTF-8.",
  "errors.code.ONTOLOGY_TTL_SIZE_INVALID":
    "Tệp ontology phải từ 1 byte đến 2 MiB.",
  "errors.code.ONTOLOGY_TYPE_NOT_BOUND":
    "'{objectType}' chưa có nguồn dữ liệu nên không đọc được đối tượng.",
  "errors.code.OUTBOUND_HOST_NOT_ALLOWED":
    "'{host}' không có trong danh sách máy chủ được phép của tenant.",
  "errors.code.OUTBOUND_URL_HAS_CREDENTIALS":
    "Hãy đặt thông tin xác thực vào tham chiếu xác thực của kết nối, không đặt trong URL.",
  "errors.code.OUTBOUND_URL_NOT_ABSOLUTE": "Hãy nhập URL đầy đủ.",
  "errors.code.OUTBOUND_URL_NOT_HTTPS":
    "Hãy dùng HTTPS (HTTP chỉ được dùng cho máy chủ cục bộ).",
  "errors.code.SESSION_INPUT_NOT_DATE": "{label}: hãy nhập ngày (YYYY-MM-DD).",
  "errors.code.SESSION_INPUT_NOT_NUMBER": "{label}: hãy nhập một số.",
  "errors.code.SESSION_INPUT_NOT_YES_NO": "{label}: hãy chọn có hoặc không.",
  "errors.code.SESSION_INPUT_REQUIRED": "Hãy nhập {label}.",
  "errors.code.SESSION_INPUT_TEXT_INVALID":
    "{label}: hãy nhập tối đa {max} ký tự trên một dòng.",
  "errors.code.SESSION_INPUT_UNKNOWN": "Agent không có ô nhập '{input}'.",
  "errors.code.SKILL_GITHUB_ADDRESS_INVALID":
    "Hãy dùng địa chỉ GitHub như https://github.com/owner/repository/tree/main/skills/name.",
  "errors.code.SKILL_GITHUB_BAD_RESPONSE":
    "GitHub trả về dữ liệu không phải JSON.",
  "errors.code.SKILL_GITHUB_FILE_TOO_LARGE": "Có tệp quá lớn.",
  "errors.code.SKILL_GITHUB_LIST_FAILED":
    "Không liệt kê được các tệp của kho mã.",
  "errors.code.SKILL_GITHUB_NOTHING_FOUND":
    "Không tìm thấy thư mục nào có SKILL.md ở đó.",
  "errors.code.SKILL_GITHUB_NOT_FOUND":
    "Không tìm thấy kho mã, nhánh hoặc thư mục đó (hoặc nó ở chế độ riêng tư).",
  "errors.code.SKILL_GITHUB_RATE_LIMITED":
    "GitHub giới hạn số lần đọc khi chưa đăng nhập. Hãy thử lại sau một giờ hoặc tải lên tệp .zip.",
  "errors.code.SKILL_GITHUB_REFUSED": "GitHub từ chối yêu cầu ({status}).",
  "errors.code.SKILL_GITHUB_TIMEOUT": "GitHub không phản hồi kịp.",
  "errors.code.SKILL_GITHUB_TOO_MANY_FILES":
    "Thư mục có quá nhiều tệp; hãy chọn thư mục của một skill.",
  "errors.code.SKILL_GITHUB_UNREACHABLE": "Không kết nối được GitHub.",
  "errors.code.SKILL_PACKAGE_DAMAGED":
    "Tệp nén bị hỏng: có tệp giải nén ra lớn hơn khai báo.",
  "errors.code.SKILL_PACKAGE_NOT_ZIP": "Tệp không phải tệp nén zip.",
  "errors.code.SKILL_PACKAGE_TOO_LARGE": "Tệp nén giải nén ra hơn 40 MB.",
  "errors.code.SKILL_PACKAGE_TOO_MANY_FILES": "Tệp nén có quá nhiều tệp.",
  "errors.code.SUPPORT_ASSIGNEE_NOT_HANDLER":
    "Người này không xử lý hỗ trợ trong workspace này.",
  "errors.code.SUPPORT_ASSIGN_ONE_HANDLER":
    "Hãy chọn một người hoặc một phòng ban, không chọn cả hai.",
  "errors.code.SUPPORT_BODY_REQUIRED": "Hãy mô tả điều bạn cần hỗ trợ.",
  "errors.code.SUPPORT_DEPARTMENT_NOT_FOUND":
    "Phòng ban này không thuộc workspace này.",
  "errors.code.SUPPORT_MESSAGE_REQUIRED": "Hãy nhập tin nhắn.",
  "errors.code.SUPPORT_ROUTING_DUPLICATE_TOPIC":
    "Mỗi chủ đề chỉ có một quy tắc.",
  "errors.code.SUPPORT_ROUTING_HANDLER_REQUIRED":
    "Quy tắc cần một người hoặc một phòng ban.",
  "errors.code.SUPPORT_ROUTING_UNKNOWN_TOPIC": "Chủ đề không hợp lệ.",
  "errors.code.SUPPORT_SUBJECT_REQUIRED": "Hãy nhập tiêu đề.",
  "errors.code.TENANT_COLOR_INVALID":
    "Hãy nhập màu dạng sáu chữ số thập lục phân, ví dụ #35695F.",
  "errors.code.TENANT_DOMAIN_HOST_INVALID":
    "Hãy nhập tên miền hoặc tên máy chủ hợp lệ.",
  "errors.code.TENANT_DOMAIN_PRIMARY_INACTIVE":
    "Tên miền đang tắt không thể là tên miền chính.",
  "errors.code.TENANT_HOST_DUPLICATE":
    "Mỗi tên máy chủ chỉ được liệt kê một lần.",
  "errors.code.TENANT_HOST_INVALID":
    "Mỗi tên máy chủ phải là tên miền hoặc máy chủ hợp lệ.",
  "errors.code.TENANT_LANGUAGE_INVALID": "Hãy chọn một ngôn ngữ được hỗ trợ.",
  "errors.code.TENANT_MEMBER_DEFAULT_INACTIVE":
    "Chỉ tư cách thành viên đang hoạt động mới làm tenant mặc định được.",
  "errors.code.TENANT_MEMBER_STATUS_INVALID":
    "Trạng thái thành viên phải là Đã mời, Đang hoạt động hoặc Tạm ngưng.",
  "errors.code.TENANT_SLUG_INVALID":
    "Mã định danh chỉ dùng chữ cái, số và dấu gạch ngang đơn.",
  "errors.code.TENANT_TOO_MANY_HOSTS":
    "Tenant khởi tạo với tối đa {max} tên máy chủ.",
  "errors.code.AI_TRANSLATION_FAILED":
    "Chưa dịch xong được. Vui lòng thử lại sau giây lát.",
  "errors.code.AI_TRANSLATOR_NOT_ASSIGNED":
    'Chưa có agent nào dịch nội dung. Hãy gán một agent cho "Dịch nội dung" trong Cài đặt › Agent.',
  "errors.code.BILLING_CARD_DISABLED":
    "Workspace này đang tắt thanh toán bằng thẻ. Hãy chọn cách thanh toán khác.",
  "errors.code.BILLING_CHANGE_NEEDS_TRANSFER":
    "Gói này được trả bằng chuyển khoản. Hãy nâng cấp bằng chuyển khoản.",
  "errors.code.BILLING_CHANGE_PAYMENT_FAILED":
    "Không trừ được tiền từ thẻ nên gói chưa được đổi. Hãy cập nhật thẻ rồi thử lại.",
  "errors.code.BILLING_CHECKOUT_EXPIRED":
    "Phiên thanh toán này đã hết hạn. Hãy bắt đầu lại.",
  "errors.code.BILLING_COUPON_CODE_TAKEN":
    "Mã này đã được dùng cho một khuyến mãi khác.",
  "errors.code.BILLING_COUPON_REJECTED":
    "Mã giảm giá không dùng được cho gói này. Hãy kiểm tra lại hoặc bỏ mã.",
  "errors.code.BILLING_GRANT_NOT_MEMBER":
    "Tài khoản này không thuộc tenant hiện tại nên không có gói ở đây.",
  "errors.code.BILLING_GRANT_STRIPE_ACTIVE":
    "Tài khoản này đang trả qua gói Stripe còn hiệu lực. Hãy hủy trong Stripe trước khi cấp gói bằng tay.",
  "errors.code.BILLING_NOT_CONFIGURED":
    "Máy chủ chưa cài đặt thanh toán bằng thẻ. Vui lòng liên hệ quản trị viên.",
  "errors.code.BILLING_NO_ACTIVE_PLAN":
    "Bạn chưa có gói trả phí để đổi. Hãy chọn một gói.",
  "errors.code.BILLING_PERIOD_CHANGE_UNSUPPORTED":
    "Hạ gói vẫn giữ chu kỳ thanh toán hiện tại. Muốn trả theo chu kỳ ngắn hơn, hãy hủy và đăng ký lại khi chu kỳ này kết thúc.",
  "errors.code.BILLING_PLAN_UNAVAILABLE": "Gói này hiện không được cung cấp.",
  "errors.code.BILLING_PLAN_UNCHANGED": "Đây đã là gói hiện tại của bạn.",
  "errors.code.BILLING_PROMOTION_IN_USE":
    "Khuyến mãi này đã được dùng khi thanh toán; hãy tắt thay vì xóa.",
  "errors.code.BILLING_PROVIDER_UNAVAILABLE":
    "Dịch vụ thanh toán đang tạm gián đoạn. Vui lòng thử lại sau ít phút.",
  "errors.code.BILLING_SUBSCRIPTION_EXISTS":
    "Hãy quản lý gói đang có trước khi đăng ký gói khác.",
  "errors.code.BILLING_TENANT_SETTINGS_MISSING":
    "Tenant này đang dùng cài đặt thanh toán chung của nền tảng. Hãy tạo cài đặt riêng cho tenant trước.",
  "errors.code.BILLING_TRANSFER_CLOSED":
    "Giao dịch chuyển khoản này không còn ở trạng thái chờ.",
  "errors.code.BILLING_TRANSFER_UNAVAILABLE":
    "Hiện chưa thể chuyển khoản. Hãy trả bằng thẻ hoặc thử lại sau.",
  "errors.code.CHANNEL_ALREADY_CONNECTED":
    "Bot hoặc Page này đã được kết nối với một agent.",
  "errors.code.CHANNEL_DEPARTMENT_NOT_FOUND": "Không tìm thấy phòng ban.",
  "errors.code.CHANNEL_EMPTY_TEXT": "Hãy nhập tin nhắn.",
  "errors.code.CHANNEL_INVALID_KIND": "Hãy chọn Telegram hoặc Messenger.",
  "errors.code.CHANNEL_INVALID_QUERY": "Bộ lọc không hợp lệ.",
  "errors.code.CHANNEL_NOT_CONFIGURED":
    "Máy chủ chưa cài đặt kênh này. Vui lòng liên hệ quản trị viên.",
  "errors.code.CHANNEL_PAGE_REQUIRED": "Hãy nhập Page ID.",
  "errors.code.CHANNEL_REPLY_WINDOW_CLOSED":
    "Messenger chỉ cho phép trả lời trong 24 giờ sau tin nhắn cuối của khách.",
  "errors.code.CHANNEL_SEND_FAILED":
    "Chưa gửi được tin nhắn. Vui lòng thử lại.",
  "errors.code.CHANNEL_TEXT_TOO_LONG": "Tin nhắn quá dài.",
  "errors.code.CHANNEL_TOKEN_REJECTED":
    "Ứng dụng không chấp nhận token này. Hãy kiểm tra rồi thử lại.",
  "errors.code.CHANNEL_TOKEN_REQUIRED": "Hãy nhập token.",
  "errors.code.CHANNEL_LINK_INVALID":
    "Link không còn hiệu lực. Hãy xin link mới.",
  "errors.code.CHANNEL_LINK_NOT_CONFIGURED":
    "Chưa thiết lập kết nối bằng Facebook.",
  "errors.code.CHANNEL_CONNECT_EXPIRED":
    "Phiên đăng nhập Facebook đã hết hạn. Hãy bắt đầu lại.",
  "errors.code.CHANNEL_FACEBOOK_FAILED":
    "Facebook không phản hồi như mong đợi. Hãy thử lại sau ít phút.",
  "errors.code.CHANNEL_NO_PAGES":
    "Tài khoản Facebook này không quản lý Page nào kết nối được.",
  "errors.code.CHANNEL_PAGE_NOT_ALLOWED":
    "Không kết nối được Page này với quyền bạn đã cấp.",
  "errors.code.CHANNEL_PAGE_MISMATCH":
    "Link này dùng để kết nối lại Page khác. Hãy chọn đúng Page đó.",
  "errors.code.CHANNEL_AGENT_HAS_PAGE":
    "Agent này đã có Page Facebook. Hãy gỡ Page đó trước, hoặc gửi link kết nối lại.",
  "errors.code.CHANNEL_WEBHOOK_FAILED":
    "Ứng dụng không chấp nhận webhook. Vui lòng thử lại sau giây lát.",
  "errors.code.DEPARTMENT_MEMBER_ELSEWHERE":
    "Một số người đã thuộc phòng ban khác. Hãy dùng chức năng chuyển phòng ban.",
  "errors.code.DEPARTMENT_SELF_JOIN":
    "Hãy nhờ quản trị viên khác thêm bạn vào phòng ban.",
  "errors.code.EMAIL_ALREADY_SUPPRESSED": "Địa chỉ này đã có trong danh sách.",
  "errors.code.EMAIL_DELIVERY_NOT_CONFIGURED":
    "Máy chủ chưa cài đặt gửi email nên chưa gửi thử được.",
  "errors.code.EMAIL_RATE_LIMITED":
    "Workspace đã đạt giới hạn email mỗi phút. Vui lòng thử lại sau một phút.",
  "errors.code.HELP_ARTICLE_INCOMPLETE":
    "Hãy điền tiêu đề, tóm tắt và nội dung tiếng Anh và tiếng Việt trước khi xuất bản.",
  "errors.code.HELP_ARTICLE_SLUG_TAKEN":
    "Địa chỉ này đã được dùng cho bài viết khác.",
  "errors.code.JOB_ALREADY_ASSIGNED": "Tác vụ này đã được gán.",
  "errors.code.JOB_ALREADY_RUNNING": "Tác vụ đang chạy. Hãy đợi chạy xong.",
  "errors.code.JOB_RUN_NOW_PENDING": "Tác vụ sẽ bắt đầu chạy trong giây lát.",
  "errors.code.LEGAL_NO_DRAFT": "Không có bản nháp để xuất bản.",
  "errors.code.LEGAL_NO_TENANT":
    "Hãy chọn một tenant để sửa văn bản riêng của tenant đó.",
  "errors.code.ROLE_HIGHER_AUTHORITY":
    "Bạn không thể sửa vai trò hoặc người có quyền mà bạn không có.",
  "errors.code.SUPPORT_TICKET_CLOSED": "Yêu cầu này đã đóng.",
  "errors.code.SUPPORT_TOO_MANY_OPEN":
    "Bạn đang có nhiều yêu cầu chưa đóng. Hãy đóng các yêu cầu đã xong trước khi gửi thêm.",
}
export default vi
