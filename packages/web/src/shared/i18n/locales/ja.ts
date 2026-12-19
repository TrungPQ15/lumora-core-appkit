import type { MessageKey } from "./en"

export const ja: Record<MessageKey, string> = {
  "nav.billingAdmin": "料金とプロモーション",
  "nav.help": "ヘルプセンター",
  "nav.helpAdmin": "ヘルプセンター管理",
  "notifications.supportTitle": "サポートからリクエストに返信がありました",
  "billing.couponLabel": "クーポンコード",
  "billing.couponPlaceholder": "コードを入力",
  "billing.couponApply": "適用",
  "billing.transfer.methodLabel": "お支払い方法",
  "billing.transfer.methodCard": "カード",
  "billing.transfer.methodCardHint": "期間ごとに自動更新",
  "billing.transfer.methodTransfer": "銀行振込",
  "billing.transfer.methodTransferHint": "VietQR を読み取り一回払い",
  "billing.transfer.createQr": "振込用 QR コードを作成",
  "billing.transfer.creating": "作成中…",
  "billing.transfer.oneTimeNotice":
    "振込は {plan} を 1 期間分お支払いいただくもので、自動更新されません。残りの期間はそのまま延長されます。",
  "billing.transfer.banksNotice":
    "VietQR に対応したベトナムの銀行アプリで利用できます。入金から数秒でプランが有効になります。",
  "billing.transfer.dialogTitle": "銀行振込でお支払い",
  "billing.transfer.dialogDescription":
    "銀行アプリでコードを読み取るか、下記の情報を入力してください。振込メモは表示どおりにしてください。",
  "billing.transfer.bank": "銀行",
  "billing.transfer.account": "口座番号",
  "billing.transfer.holder": "口座名義",
  "billing.transfer.amount": "金額",
  "billing.transfer.memo": "振込メモ",
  "billing.transfer.memoHint":
    "このコードで振込を識別します。ないと自動で有効化できません。",
  "billing.transfer.copy": "コピー",
  "billing.transfer.copied": "コピーしました",
  "billing.transfer.waiting": "振込をお待ちしています · 有効期限まで",
  "billing.transfer.expired":
    "このコードは期限切れです。お支払い済みの場合は、入金時にプランが有効になります。",
  "billing.transfer.newQr": "新しいコードを作成",
  "billing.transfer.cancel": "振込をキャンセル",
  "billing.transfer.cancelled": "この振込はキャンセルされました。",
  "billing.transfer.paid": "お支払いを受け付けました",
  "billing.transfer.paidDescription":
    "{plan} プランが有効になりました。ありがとうございます！",
  "billing.transfer.done": "完了",
  "billing.transfer.failed":
    "振込を作成できませんでした。もう一度お試しください。",
  "billing.transfer.qrAlt": "{amount} 支払い用の VietQR コード",
  "billingAdmin.transferTitle": "銀行振込 (VietQR)",
  "billingAdmin.transferHint":
    "学習者は VietQR で 1 期間分を支払い、SePay が入金を通知するとプランが有効になります。",
  "billingAdmin.transferEnabled": "銀行振込を提供",
  "billingAdmin.vndRate": "レート（1 USD あたりの VND）",
  "billingAdmin.vndRateHint":
    "振込価格 = USD 価格 × レート（1,000 VND 単位で切り上げ）。キャンペーンとクーポンが先に適用されます。",
  "billingAdmin.transferNotConfigured":
    "受取口座と Webhook キーがサーバーに未設定のため、学習者にはこの方法が表示されません。",
  "billing.couponRemove": "クーポンを外す",
  "billing.couponApplied": "初回期間にクーポンが適用されました。",
  "billing.couponCampaignBetter":
    "このクーポンは有効ですが、現在のキャンペーンの方が割引額が大きいです。",
  "billing.couponNotFound": "このコードは存在しません。",
  "billing.couponNotActive": "このコードは現在使用できません。",
  "billing.couponNotApplicable": "このコードは選択したプランには使えません。",
  "billing.couponLimitReached": "このコードは利用上限に達しました。",
  "billing.couponAlreadyUsed": "このコードはすでに使用済みです。",
  "billing.couponFailed":
    "クーポンを確認できませんでした。もう一度お試しください。",
  "billing.regularPrice": "通常価格",
  "billing.firstPeriodNotice":
    "割引は初回期間のみです。解約するまで、更新時は {amount} が請求されます。",
  "billing.trialNotice":
    "{days} 日間の無料トライアルで始められます。期間終了までに解約しない場合、カードに {amount} が請求されます。",
  "billing.startTrial": "無料トライアルを開始",
  "billing.statusTrialing": "無料トライアル中",
  "billingAdmin.tabPlans": "プランとトライアル",
  "billingAdmin.tabCampaigns": "キャンペーン",
  "billingAdmin.tabCoupons": "クーポン",
  "billingAdmin.tabTransfers": "銀行振込",
  "billingAdmin.receiptsTitle": "受け取った振込",
  "billingAdmin.receiptsHint":
    "銀行口座から報告されたすべての振込です。プランが有効にならなかった振込を確認し、振込人に連絡して返金または対応してください。",
  "billingAdmin.receiptsFilter": "振込を絞り込む",
  "billingAdmin.receiptsViewAll": "すべて",
  "billingAdmin.receiptsViewNeedsReview": "要確認",
  "billingAdmin.receiptsViewMatched": "有効化済み",
  "billingAdmin.receiptsViewIgnored": "対象外",
  "billingAdmin.receiptsSearch": "コード、メモ、参照番号、メールで検索",
  "billingAdmin.receiptsReceived": "受信日時",
  "billingAdmin.receiptsPayer": "支払者",
  "billingAdmin.receiptsCode": "支払いコード",
  "billingAdmin.receiptsAmount": "金額",
  "billingAdmin.receiptsResult": "結果",
  "billingAdmin.receiptsNoCode": "コードなし",
  "billingAdmin.receiptsUnknownPayer": "支払者不明",
  "billingAdmin.receiptsEmpty": "まだ振込はありません。",
  "billingAdmin.receiptsEmptyView": "この表示に該当する振込はありません。",
  "billingAdmin.receiptsNoMatches": "検索に一致する振込はありません。",
  "billingAdmin.receiptsLoadFailed": "振込を読み込めませんでした。",
  "billingAdmin.receiptsDetails": "詳細を見る",
  "billingAdmin.receiptsDetailTitle": "振込の詳細",
  "billingAdmin.receiptsDue": "請求額",
  "billingAdmin.receiptsShortBy": "{amount} 不足",
  "billingAdmin.receiptsMemo": "振込メモ",
  "billingAdmin.receiptsBank": "銀行",
  "billingAdmin.receiptsAccount": "入金口座",
  "billingAdmin.receiptsReference": "銀行参照番号",
  "billingAdmin.receiptsTransactionId": "取引ID",
  "billingAdmin.receiptsBankTime": "銀行の取引日時",
  "billingAdmin.receiptsPayment": "支払い",
  "billingAdmin.receiptsPlan": "プラン",
  "billingAdmin.receiptsNextStep": "対応",
  "billingAdmin.receiptsCopyEmail": "メールをコピー",
  "billingAdmin.receiptsCopied": "コピーしました",
  "billingAdmin.receiptOutcome.Matched": "有効化済み",
  "billingAdmin.receiptOutcome.AlreadyPaid": "二重支払い",
  "billingAdmin.receiptOutcome.Underpaid": "金額不足",
  "billingAdmin.receiptOutcome.Unmatched": "コード不一致",
  "billingAdmin.receiptOutcome.PaymentClosed": "支払い終了済み",
  "billingAdmin.receiptOutcome.Ignored": "対象外",
  "billingAdmin.receiptGuide.Matched":
    "金額が足りていたため、プランが有効になりました。対応は不要です。",
  "billingAdmin.receiptGuide.AlreadyPaid":
    "このコードは支払い済みのため、二重に振り込まれています。この振込を返金してください。",
  "billingAdmin.receiptGuide.Underpaid":
    "請求額に足りないため、プランは有効になっていません。この振込を返金してください。支払者は新しいコードで再度支払えます。",
  "billingAdmin.receiptGuide.Unmatched":
    "メモに有効な支払いコードがありません。メモまたは銀行参照番号から支払者を特定し、返金または対応してください。",
  "billingAdmin.receiptGuide.PaymentClosed":
    "入金前に支払いがキャンセルされたか、新しい支払いに置き換えられていました。この振込を返金してください。",
  "billingAdmin.receiptGuide.Ignored":
    "出金、または別口座への入金です。記録のみ保存しています。",
  "billingAdmin.plansTitle": "プラン料金",
  "billingAdmin.plansHint":
    "新規登録向けの米ドル価格です。既存の登録者は登録時の価格のままです。",
  "billingAdmin.priceLabel": "価格 (USD)",
  "billingAdmin.planOffered": "販売中",
  "billingAdmin.savingVsMonthly": "月額より {percent}% お得",
  "billingAdmin.trialTitle": "無料トライアル",
  "billingAdmin.trialHint":
    "新規アカウントはカードを登録し、初回請求前に無料期間を利用できます。トライアルは1アカウント1回までです。",
  "billingAdmin.trialEnabled": "トライアルを提供",
  "billingAdmin.trialDays": "トライアル日数",
  "billingAdmin.invalidPlans":
    "価格は 5〜10,000 USD、少なくとも1つのプランを販売し、トライアルは 1〜90 日にしてください。",
  "billingAdmin.saved": "保存しました。新しい決済からこの設定が使われます。",
  "billingAdmin.saveFailed":
    "保存できませんでした。再読み込みしてもう一度お試しください。",
  "billingAdmin.loadFailed": "料金を読み込めませんでした。",
  "billingAdmin.retry": "再試行",
  "billingAdmin.campaignHint":
    "キャンペーンは期間中、選択したプランに自動で適用されます。割引は初回期間のみです。",
  "billingAdmin.couponHint":
    "学習者は決済時にクーポンコードを入力します。キャンペーンとは併用できず、割引の大きい方が適用されます。",
  "billingAdmin.newCampaign": "新しいキャンペーン",
  "billingAdmin.newCoupon": "新しいクーポン",
  "billingAdmin.editCampaign": "キャンペーンを編集",
  "billingAdmin.editCoupon": "クーポンを編集",
  "billingAdmin.noCampaigns": "キャンペーンはまだありません。",
  "billingAdmin.noCoupons": "クーポンはまだありません。",
  "billingAdmin.name": "名前",
  "billingAdmin.code": "コード",
  "billingAdmin.percent": "割引 (%)",
  "billingAdmin.plans": "対象プラン",
  "billingAdmin.window": "期間",
  "billingAdmin.uses": "利用数",
  "billingAdmin.startsAt": "開始",
  "billingAdmin.endsAt": "終了",
  "billingAdmin.endsAtOptional": "終了（任意）",
  "billingAdmin.noEnd": "期限なし",
  "billingAdmin.maxRedemptions": "利用上限",
  "billingAdmin.unlimited": "無制限",
  "billingAdmin.active": "有効",
  "billingAdmin.immutableHint":
    "作成後はコードと割引率を変更できません。過去の価格を説明できるようにするためです。無効化して新しく作成してください。",
  "billingAdmin.firstPeriodOnly":
    "新規登録の初回期間に適用されます。各アカウントは1つのプロモーションを1回だけ利用できます。",
  "billingAdmin.errorName": "名前を入力してください。",
  "billingAdmin.errorCode":
    "コードは英数字・「-」「_」の3〜32文字で、英数字で始めてください。",
  "billingAdmin.errorPercent": "割引率は 1〜90 の整数にしてください。",
  "billingAdmin.errorPlans": "少なくとも1つのプランを選択してください。",
  "billingAdmin.errorStart": "開始日時を選択してください。",
  "billingAdmin.errorEndRequired": "キャンペーンには終了日時が必要です。",
  "billingAdmin.errorWindow": "終了は開始より後にしてください。",
  "billingAdmin.errorMax": "利用上限は 1〜1,000,000 にしてください。",
  "billingAdmin.stateLive": "実施中",
  "billingAdmin.stateScheduled": "予定",
  "billingAdmin.stateEnded": "終了",
  "billingAdmin.stateInactive": "停止",
  "billingAdmin.stateLimitReached": "上限到達",
  "billingAdmin.planShort1": "1か月",
  "billingAdmin.planShort6": "6か月",
  "billingAdmin.planShort12": "12か月",
  "billingAdmin.deleteHint":
    "このプロモーションを完全に削除しますか？決済で一度も使われていないものだけ削除できます。",
  "billingAdmin.deleteUsedHint":
    "決済で使用済みです。代わりに無効化してください。",
  "billingAdmin.deleteFailed": "プロモーションを削除できませんでした。",
  "help.heroTitle": "どのようなことでお困りですか？",
  "help.heroSubtitle":
    "ガイドを検索するか、リクエストを送ってください。チームがここで返信します。",
  "help.searchLabel": "ヘルプ記事を検索",
  "help.searchPlaceholder": "検索（例：支払い、レベルアップ、スピーキング）",
  "help.tabArticles": "ガイド",
  "help.tabRequests": "マイリクエスト",
  "help.newRequest": "新しいリクエスト",
  "help.newRequestHint":
    "状況を教えてください。アプリ内で返信し、通知でお知らせします。",
  "help.category": "トピック",
  "help.categoryGettingStarted": "はじめに",
  "help.categoryLearning": "学習",
  "help.categoryAiTutors": "AI チューター",
  "help.categoryBilling": "お支払い",
  "help.categoryAccount": "アカウント",
  "help.categorySchools": "学校・教室",
  "help.subject": "件名",
  "help.message": "内容",
  "help.privacyHint": "パスワードやカード番号は書かないでください。",
  "help.send": "送信",
  "help.sendFailed": "送信できませんでした。もう一度お試しください。",
  "help.loadFailed": "ヘルプセンターを読み込めませんでした。",
  "help.retry": "再試行",
  "help.noArticles":
    "ガイドはまだありません。リクエストを送っていただければサポートします。",
  "help.noResults": "検索に一致するガイドはありません。",
  "help.askSupport": "チームに問い合わせる",
  "help.noRequests": "送信したリクエストはありません。",
  "help.backToHelp": "ヘルプセンター",
  "help.backToRequests": "マイリクエスト",
  "help.articleMissing": "このガイドは利用できません。",
  "help.requestMissing": "このリクエストは見つかりません。",
  "help.shownInEnglish": "別の言語で表示",
  "help.related": "関連ガイド",
  "help.stillNeedHelp": "まだお困りですか？",
  "help.statusOpen": "サポート対応待ち",
  "help.statusAnswered": "回答済み",
  "help.statusClosed": "終了",
  "help.createdOn": "送信日時",
  "help.supportTeam": "サポートチーム",
  "help.you": "あなた",
  "help.replyLabel": "返信",
  "help.reopenLabel": "返信するとこのリクエストを再開します",
  "help.markSolved": "解決済みにする",
  "help.closeRequest": "リクエストを終了",
  "help.closedNotice":
    "このリクエストは終了しています。学習者が返信すると再開されます。",
  "helpAdmin.tabRequests": "リクエスト",
  "helpAdmin.tabArticles": "ガイド",
  "helpAdmin.queueEmpty": "リクエストはありません。",
  "helpAdmin.backToQueue": "リクエスト一覧",
  "helpAdmin.newArticle": "新しいガイド",
  "helpAdmin.editArticle": "ガイドを編集",
  "helpAdmin.editorHint":
    "Markdown で記述します。公開には英語とベトナム語が必要です。他の言語は英語で表示されます。",
  "helpAdmin.slug": "アドレス",
  "helpAdmin.slugHint": "小文字・数字・単一のハイフンを使ってください。",
  "helpAdmin.order": "並び順",
  "helpAdmin.title": "タイトル",
  "helpAdmin.summary": "要約",
  "helpAdmin.body": "本文",
  "helpAdmin.preview": "プレビュー",
  "helpAdmin.edit": "編集",
  "helpAdmin.markdownHint":
    "見出し、リスト、リンク、表、コードに対応しています。",
  "helpAdmin.published": "公開中",
  "helpAdmin.draft": "下書き",
  "helpAdmin.publishNeeds": "公開には英語とベトナム語が必要です",
  "helpAdmin.baseNeeded":
    "少なくとも英語またはベトナム語のタイトルと本文を書いてください。",
  "helpAdmin.missing": "未入力",
  "helpAdmin.missingList": "未翻訳: {locales}",
  "helpAdmin.allTranslated": "全言語",
  "helpAdmin.translations": "翻訳",
  "helpAdmin.noArticles": "ガイドはまだありません。",
  "helpAdmin.saveFailed": "ガイドを保存できませんでした。",
  "helpAdmin.deleteHint": "このガイドを完全に削除しますか？",
  "devices.title": "デバイスと信頼済みセッション",
  "devices.description":
    "信頼したブラウザーでは2段階認証が有効でもログインが維持されます。{days}日間利用がないと期限切れになります。Cookieの削除や別のブラウザーでは再ログインが必要です。",
  "devices.confirmTitle": "このデバイスを信頼しますか？",
  "devices.confirmDescription":
    "このブラウザーではパスワードや認証コードを再入力せずに利用できます。セッション更新のたびに有効期限が{days}日延長されます。",
  "devices.sharedWarning":
    "個人用デバイスでのみ許可してください。共用端末では許可しないでください。ログアウトまたは取り消しにより信頼は終了します。",
  "devices.trust": "このデバイスを信頼する",
  "devices.notNow": "このデバイスでは許可しない",
  "devices.current": "現在のデバイス",
  "devices.trusted": "信頼済み",
  "devices.sessionOnly": "ブラウザーのセッションのみ",
  "devices.lastSeen": "最終セッション利用",
  "devices.expires": "有効期限",
  "devices.revoke": "このデバイスをログアウト",
  "devices.revokeAll": "すべてのデバイスをログアウト",
  "devices.revokeDescription":
    "選択したセッションを即座に終了し信頼を取り消します。再ログインにはパスワードと、有効な場合は認証コードが必要です。",
  "devices.confirmRevoke": "ログアウトを確認",
  "devices.loadFailed": "デバイスを読み込めませんでした。",
  "devices.actionFailed":
    "デバイスの信頼を更新できませんでした。再試行してください。",
  "devices.empty": "有効なデバイスセッションはありません。",
  "devices.reauthRequired":
    "このデバイスを信頼するには、再ログインして本人確認してください。",
  "devices.signInAgain": "再ログイン",
  "devices.retry": "再試行",
  "invitation.invite": "ユーザーを招待",
  "invitation.description":
    "メールアドレスを現在のワークスペースにメンバーとして招待します。リンクの有効期限は 48 時間です。招待タブから再送信または取り消しができます。",
  "invitation.queued":
    "招待メールを送信キューに登録しました。バックグラウンドで送信され、受信後に承認できます。",
  "invitation.saving": "保存中...",
  "invitation.failed":
    "招待の処理を完了できませんでした。もう一度お試しください。",
  "invitation.title": "ワークスペースに参加",
  "invitation.invalid":
    "招待が無効、期限切れ、または承認済みです。管理者に再招待を依頼してください。",
  "invitation.existing":
    "招待されたアカウントでログインし、必要な二要素認証を完了してから承認してください。既存のパスワードは変更されません。",
  "invitation.newAccount":
    "名前と新しいパスワードを設定して招待を承認してください。",
  "invitation.accept": "招待を承認",
  "invitation.accepted": "招待を承認しました",
  "invitation.acceptedDescription":
    "ワークスペースに参加できるようになりました。ログインしてアプリを開いてください。",
  "invitation.enter": "ワークスペースを開く",
  "invitation.wrongAccount":
    "別のアカウントでログインしています。招待を承認する前にログアウトしてください。",
  "invitation.switchAccount": "ログアウトして招待されたアカウントを使用",
  "invitations.tab": "招待",
  "invitations.count": "件の招待",
  "invitations.statusFilter": "ステータスで絞り込み",
  "invitations.status.all": "すべてのステータス",
  "invitations.status.pending": "保留中",
  "invitations.status.accepted": "招待リンクで参加",
  "invitations.status.expired": "期限切れ",
  "invitations.invitedAt": "招待日",
  "invitations.acceptedOn": "招待リンクで参加した日時:",
  "invitations.expiredOn": "期限切れ日時",
  "invitations.expiresOn": "リンクの有効期限",
  "invitations.sending": "メールを送信中…",
  "invitations.resend": "招待を再送信",
  "invitations.resent": "{email} に新しい招待を送信しました。",
  "invitations.revoke": "招待を取り消す",
  "invitations.revoked": "{email} への招待を取り消しました。",
  "invitations.revokeHelp":
    "招待リンクは使えなくなり、この一覧から削除されます。同じメールアドレスを後で再度招待できます。",
  "invitations.actionFailed": "招待を更新できませんでした。",
  "invitations.loadFailed": "招待を読み込めませんでした。",
  "invitations.empty":
    "まだ招待はありません。ワークスペースに誰かを招待するとここに表示されます。",
  "invitations.noMatch": "この検索またはステータスに一致する招待はありません。",
  "invitations.status.joined": "メンバー登録済み",
  "invitations.joinedOn": "メンバー登録日:",
  "invitations.joinedWithoutLink": "すでにこのワークスペースのメンバーです",
  "invitations.column.email": "招待したメール",
  "invitations.column.status": "招待のステータス",
  "invitations.remove": "一覧から削除",
  "invitations.removed": "{email} への招待を一覧から削除しました。",
  "invitations.removeHelp":
    "この人はすでにワークスペースのメンバーなので、招待は不要です。削除してもアカウントやメンバーシップは変わりません。",
  "settings.agentMapping.title": "エージェントの割り当て",
  "settings.agentMapping.scope":
    "各機能を担当するエージェントを選択します。割り当てのない機能は学習者に表示されません。",
  "settings.agentMapping.loadFailed":
    "エージェントの割り当てを読み込めませんでした。",
  "settings.agentMapping.saveFailed":
    "エージェントの割り当てを保存できませんでした。",
  "settings.agentMapping.saved": "エージェントの割り当てを保存しました。",
  "settings.agentMapping.conflict":
    "他のユーザーがこの割り当てを変更しました。再読み込みしてやり直してください。",
  "settings.agentMapping.reload": "再読み込み",
  "settings.agentMapping.empty":
    "マッピングはまだありません。追加して機能を有効にしてください。",
  "settings.agentMapping.noAgents":
    "エージェントがまだありません。先にエージェントを作成・公開してください。",
  "settings.agentMapping.agent": "エージェント",
  "settings.agentMapping.model": "モデル",
  "settings.agentMapping.defaultModel": "エージェントの既定モデル",
  "settings.agentMapping.modelInUse": "{model} を使用中",
  "settings.agentMapping.none": "未割り当て",
  "settings.agentMapping.confirmRemove":
    "このマッピングを削除しますか？機能は学習者に表示されなくなります。",
  "settings.agentMapping.remove": "マッピングを削除",
  "settings.agentMapping.allMapped":
    "すべての機能にエージェントが割り当て済みです。",
  "settings.agentMapping.chooseAgent": "エージェントを選択",
  "settings.agentMapping.chooseKey": "機能を選択",
  "settings.agentMapping.key": "機能",
  "settings.agentMapping.addConfirm": "マッピングを保存",
  "settings.agentMapping.addTitle": "新しいマッピング",
  "settings.agentMapping.add": "マッピングを追加",
  "settings.agentMapping.notReady": "準備未完了",
  "settings.agentMapping.status.active": "有効",
  "settings.agentMapping.status.unusable": "エージェント使用不可",
  "settings.agentMapping.status.unassigned": "未割り当て",
  "settings.agentMapping.unusableHint":
    "割り当てたエージェントが準備未完了か必要なモードではないため、機能は非表示です。",
  "settings.agentMapping.unassignedHint.generic":
    "エージェントが割り当てられるまで、この機能は非表示です。",
  "lifecycle.restore": "復元",
  "lifecycle.agentRestoreHelp":
    "公開せずにReadyへ戻します。履歴を保持し、プロバイダーのリソースは再作成しません。",
  "lifecycle.builtInRole": "組み込みロールは削除できません。",
  "lifecycle.roleStatusHelp":
    "割り当てと権限設定は保持されます。無効なロールは既存セッションでも権限を付与しません。復旧権限を持つ最後の管理者を失う変更は拒否されます。",
  "lifecycle.activate": "有効化",
  "lifecycle.deactivate": "無効化",
  "lifecycle.status": "状態",
  "lifecycle.unverified": "確認待ち",
  "lifecycle.failed": "操作を完了できませんでした。",
  "lifecycle.selfBlocked": "自分自身を無効化・削除・除外することはできません。",
  "lifecycle.deactivateFirst": "削除する前に無効化してください。",
  "lifecycle.userDeleteHelp":
    "メンバーシップや保存対象データのない無効なアカウントのみ削除できます。履歴は自動削除されません。",
  "lifecycle.userStatusHelp":
    "このワークスペースへのアクセスだけを変更します。アカウントと他のワークスペースはそのままで、履歴も残ります。",
  "lifecycle.modelDeleteHelp":
    "無効なカタログ登録のみ削除します。エージェントへの割り当てや履歴があるモデルは削除できません。プロバイダーのリソースは削除しません。",
  "lifecycle.disableFirst": "削除する前にモデルを無効化してください。",
  "lifecycle.tenantStatusHelp":
    "ドメイン、メンバーシップ、履歴を残したままアクセス状態を変更します。",
  "lifecycle.saved": "状態を更新しました。",
  "lifecycle.removeFromTenantHelp":
    "このワークスペースへのアクセスとここでのロールを失います。アカウント、他のワークスペース、履歴は残ります。あとで再招待できます。",
  "lifecycle.removeFromTenant": "ワークスペースから外す",
  "lifecycle.deleteAccount": "アカウントを削除",
  "lifecycle.suspended": "このワークスペースで無効",
  "lifecycle.invited": "招待中",
  "agents.modelPermissionRequired":
    "このフォームでモデルを選択・保存するには CAN_VIEW_AI_MODEL 権限が必要です。",
  "dashboard.loadFailed": "ワークスペースのデータを読み込めません。",
  "dashboard.noDataAccess":
    "データ概要の閲覧権限がありません。利用可能なショートカットをご利用ください。",
  "brand.name": "Lumora",
  "auth.pageTitle.login": "ログイン",
  "auth.pageTitle.register": "新規登録",
  "auth.pageTitle.forgotPassword": "パスワードをお忘れの場合",
  "auth.pageTitle.verifyEmail": "メールアドレスの確認",
  "auth.pageTitle.acceptInvitation": "招待を承諾",
  "nav.billing": "お支払い",
  "billing.subtitle": "Premium サブスクリプション、更新、支払い方法。",
  "billing.currentPlan": "現在のプラン",
  "billing.free": "無料",
  "billing.inactive": "有効な契約なし",
  "billing.expiresAt": "有効期限",
  "billing.notApplicable": "該当なし",
  "billing.oneMonth": "1か月",
  "billing.sixMonths": "6か月",
  "billing.oneYear": "1年",
  "billing.choosePlan": "プランを選択",
  "billing.personalPlanNotice":
    "Premium学習の個人プランです。メッセージ単位の課金や自動超過請求はありません。現在のAIチャット利用権は変わらず、AI無制限を約束するものではありません。",
  "billing.loadFailed": "契約を読み込めませんでした。",
  "billing.statusActive": "有効",
  "billing.statusPastDue": "支払い期限切れ",
  "billing.statusUnpaid": "未払い",
  "billing.statusIncomplete": "支払い待ち",
  "billing.statusPaused": "一時停止中",
  "billing.statusCanceled": "キャンセル済み",
  "billing.renewsOn": "次回更新日",
  "billing.endsOn": "利用終了日",
  "billing.paymentMethod": "請求",
  "billing.billedByStripe": "Stripe のカード",
  "billing.cancelScheduled":
    "自動更新はオフです。支払済み期間の終わりまでプランは有効です。",
  "billing.paymentIssue":
    "Stripe でカードに請求できませんでした。プランを続けるには支払方法を更新してください。",
  "billing.manageBilling": "請求を管理",
  "billing.manageHint":
    "Stripe ポータルでカードの変更、請求書のダウンロード、自動更新のキャンセルができます。",
  "billing.redirecting": "Stripe に移動しています…",
  "billing.testMode": "テストモード",
  "billing.billedMonthly": "毎月請求",
  "billing.billedEverySixMonths": "6 か月ごとに請求",
  "billing.billedYearly": "毎年請求",
  "billing.perMonth": "/ 月",
  "billing.autoRenewNotice":
    "キャンセルするまで同じ価格で自動更新されます。「請求を管理」からいつでもキャンセルできます。",
  "billing.notConfigured":
    "このワークスペースではカード決済を利用できません。管理者にお問い合わせください。",
  "billing.alreadySubscribed":
    "すでにプランがあります。請求の管理から変更・解約できます。",
  "billing.continueToCheckout": "安全な決済ページへ進む",
  "billing.acceptedCards":
    "Visa と Mastercard に対応し、Stripe が処理します。カード情報は Stripe で入力され、Lumora には届きません。",
  "billing.testCards":
    "テストカード: 4242 4242 4242 4242（Visa）または 5555 5555 5555 4444（Mastercard）。有効期限は将来の任意の日付、CVC は任意。",
  "billing.checkoutFailed":
    "決済を開始できません。再試行すると同じリクエストが安全に再利用されます。",
  "billing.portalFailed": "請求ポータルを開けません。",
  "billing.confirming": "Stripe で支払いを確認しています…",
  "billing.confirmed": "支払いを確認しました。プランが有効になりました。",
  "billing.processing":
    "Stripe が支払いを処理中です。しばらくしてからページを再読み込みしてください。",
  "billing.cancelled": "決済はキャンセルされました。請求は発生していません。",
  "billing.returnInvalid":
    "この決済リンクは無効です。新しい決済を開始してください。",
  "billing.confirmFailed":
    "まだ支払いを確認できません。しばらくしてからページを再読み込みしてください。",
  "brand.caption": "AIと、もっと自然に働く",
  "locale.english": "英語",
  "locale.vietnamese": "ベトナム語",
  "locale.japanese": "日本語",
  "locale.chinese": "中国語",
  "locale.korean": "韓国語",
  "common.search": "検索",
  "common.all": "すべて",
  "common.status": "ステータス",
  "common.actions": "操作",
  "common.moreActions": "その他の操作",
  "common.description": "説明",
  "common.save": "変更を保存",
  "common.cancel": "キャンセル",
  "common.create": "作成",
  "common.chooseFile": "ファイルを選択",
  "common.noFileChosen": "ファイルが選択されていません",
  "common.edit": "編集",
  "common.delete": "削除",
  "common.archive": "アーカイブ",
  "common.publish": "公開",
  "common.users": "ユーザー",
  "common.loading": "ワークスペースを読み込み中…",
  "common.chooseLanguage": "言語を選択",
  "common.attach": "ファイルを添付",
  "common.time.now": "たった今",
  "common.time.fiveMinutes": "5分前",
  "common.time.eighteenMinutes": "18分前",
  "common.time.fortyTwoMinutes": "42分前",
  "common.time.oneHour": "1時間前",
  "common.time.yesterday": "昨日",
  "common.time.twoDays": "2日前",
  "common.pageOne": "1 / 1ページ",
  "common.rowsPerPage": "1ページあたりの行数",
  "common.previous": "前へ",
  "common.next": "次へ",
  "common.showingRange": "{total}件中 {from}–{to}件を表示",
  "common.invite": "招待",
  "common.export": "エクスポート",
  "common.viewAll": "すべて表示",
  "common.active": "有効",
  "common.disabled": "無効",
  "common.pending": "保留中",
  "common.public": "公開",
  "common.private": "非公開",
  "common.role": "ロール",
  "common.email": "メールアドレス",
  "common.apiDraft":
    "学習サービスが有効になるまで、学習進捗はこの端末に保存されます。",
  "auth.login.eyebrow": "あなたのワークスペースへ",
  "auth.login.title": "おかえりなさい",
  "auth.login.description": "サインインしてAIワークスペースを続けましょう。",
  "auth.email": "仕事用メールアドレス",
  "auth.emailPlaceholder": "you@company.com",
  "auth.password": "パスワード",
  "auth.passwordPlaceholder": "パスワードを入力",
  "auth.forgot": "パスワードをお忘れですか？",
  "auth.submit": "サインイン",
  "auth.or": "または次の方法で続行",
  "auth.google": "Google",
  "auth.facebook": "Facebook",
  "auth.microsoft": "Microsoft",
  "auth.noAccount": "Lumoraを初めて利用しますか？",
  "auth.createAccount": "アカウントを作成",
  "auth.hasAccount": "すでにアカウントをお持ちですか？",
  "auth.signIn": "サインイン",
  "auth.register.title": "アカウントを作成",
  "auth.register.description":
    "メールアドレスを入力してください。確認コードを送信します。",
  "auth.firstName": "名",
  "auth.lastName": "姓",
  "auth.confirmPassword": "パスワードを確認",
  "auth.sendCode": "確認コードを送信",
  "auth.otp.title": "受信トレイを確認",
  "auth.verifyUnavailable":
    "確認するメールアドレスを特定するため、登録画面からこのページを開いてください。",
  "auth.verificationDescription":
    "次の宛先に送信した6桁のコードを入力してください：",
  "auth.codeLabel": "確認コード",
  "auth.verifying": "確認中…",
  "auth.verifyFailed": "このコードを確認できませんでした。",
  "auth.resendFailed": "新しいコードを送信できませんでした。",
  "auth.codeSent": "新しいコードを送信しました。",
  "auth.resendCountdown": "あと{seconds}秒で再送信できます",
  "auth.resendAvailable": "新しいコードをリクエストできます。",
  "auth.resending": "送信中…",
  "auth.otp.description": "次の宛先に送信した6桁のコードを入力してください：",
  "auth.verify": "メールを確認",
  "auth.resend": "コードを再送信",
  "auth.backLogin": "サインインに戻る",
  "auth.external.signingIn": "サインインを完了しています…",
  "auth.external.failed":
    "このプロバイダーでサインインできませんでした。もう一度試すか、メールとパスワードを使用してください。",
  "auth.external.cancelled": "サインインがキャンセルされました。",
  "auth.external.expired":
    "このサインインの試行は期限切れです。もう一度やり直してください。",
  "auth.external.signInFirst":
    "先にサインインしてから、設定でアカウントを連携してください。",
  "auth.external.emailNotVerified":
    "このメールアドレスのアカウントは既に存在します。いつもの方法でサインインしてから、設定 → セキュリティでこのプロバイダーを連携してください。",
  "auth.external.emailMissing":
    "このプロバイダーからメールアドレスが共有されませんでした。メールへのアクセスを許可するか、別の方法でサインインしてください。",
  "auth.external.linkedElsewhere":
    "このプロバイダーのアカウントは既に別のユーザーに連携されています。",
  "auth.external.providerAlreadyLinked":
    "このプロバイダーの別のアカウントが既に連携されています。先にそれを解除してください。",
  "auth.external.lastSignInMethod":
    "これが唯一のサインイン方法です。解除する前に別のアカウントを連携してください。",
  "linkedAccounts.title": "連携アカウント",
  "linkedAccounts.description":
    "パスワードの代わりに Google、Facebook、Microsoft でサインインできます。",
  "linkedAccounts.connected": "連携済み",
  "linkedAccounts.notConnected": "未連携",
  "linkedAccounts.noEmail": "メール未共有",
  "linkedAccounts.linkedOn": "連携日",
  "linkedAccounts.link": "連携",
  "linkedAccounts.unlink": "解除",
  "linkedAccounts.unlinkTitle": "{provider} を解除しますか？",
  "linkedAccounts.unlinkDescription":
    "このアカウントではサインインできなくなります。後でもう一度連携できます。",
  "linkedAccounts.linked": "{provider} を連携しました。",
  "linkedAccounts.unlinked": "{provider} を解除しました。",
  "linkedAccounts.actionFailed": "連携アカウントを更新できませんでした。",
  "linkedAccounts.loadFailed": "連携アカウントを読み込めませんでした。",
  "linkedAccounts.noPassword":
    "アカウントにパスワードがないため、連携アカウントが唯一のサインイン方法です。",
  "auth.security": "認証情報はブラウザーに保存されません。",
  "auth.side.title": "AI と、もっと穏やかに働く。",
  "auth.side.description":
    "エージェント、メンバー、データをひとつのワークスペースに。チームに必要な権限管理も備えています。",
  "auth.side.point1": "自分のデータを理解するエージェントと対話",
  "auth.side.point2": "ユーザー、ロール、権限をひとつの場所で",
  "auth.side.point3": "二要素サインイン、信頼済みデバイス、監査ログ",
  "auth.showPassword": "パスワードを表示",
  "auth.hidePassword": "パスワードを非表示",
  "auth.requiredFields": "必須項目を入力してください。",
  "auth.invalidEmail": "有効なメールアドレスを入力してください。",
  "auth.passwordMismatch": "パスワードが一致しません。",
  "auth.passwordLength": "8文字以上で入力してください。",
  "auth.signingIn": "サインイン中…",
  "auth.signInTooManyAttempts":
    "サインインの試行回数が多すぎます。数分待ってからもう一度お試しいただくか、パスワードを再設定してください。",
  "auth.signInFailed":
    "サインインできませんでした。情報を確認してもう一度お試しください。",
  "auth.signOutFailed":
    "ローカルセッションは終了しましたが、バックエンドで更新トークンを失効できませんでした。",
  "auth.signingUp": "アカウントを作成中…",
  "auth.signUpFailed":
    "アカウントを作成できませんでした。入力内容を確認してください。",
  "auth.signupSuccess": "アカウントを作成しました。",
  "auth.signupSuccessDescription":
    "サインインする前に、受信トレイの6桁の確認コードを入力してください。",
  "auth.signupNote":
    "パスワードはsignup APIにのみ送信され、このブラウザーには保存されません。",
  "auth.invalidOtp": "確認コードが正しくありません。",
  "nav.workspace": "ワークスペース",
  "nav.management": "管理",
  "nav.dashboard": "概要",
  "nav.users": "ユーザー",
  "nav.permissions": "ロールと権限",
  "nav.agents": "エージェント",
  "nav.chat": "エージェントチャット",
  "nav.settings": "設定",
  "shell.teamWorkspace": "チームワークスペース",
  "shell.tenantLoading": "テナントを読み込み中…",
  "shell.tenantUnavailable": "テナント情報を利用できません",
  "shell.switchTenant": "テナントを切り替え",
  "shell.closeNavigation": "ナビゲーションを閉じる",
  "shell.openNavigation": "ナビゲーションを開く",
  "shell.footerWorkspace": "Lumoraワークスペース",
  "shell.search": "ワークスペースを検索...",
  "shell.breadcrumb": "パンくずリスト",
  "shell.roles": "ロール",
  "shell.roleUnavailable": "ロールが返されていません",
  "shell.admin": "スーパー管理者",
  "shell.manager": "マネージャー",
  "shell.learner": "学習者",
  "roles.builtin.superAdmin": "スーパー管理者",
  "roles.builtin.admin": "管理者",
  "roles.builtin.member": "メンバー",
  "theme.appearance": "外観",
  "theme.system": "システム",
  "theme.light": "ライト",
  "theme.dark": "ダーク",
  "theme.systemDescription": "デバイスの外観設定に従います",
  "theme.palette.title": "アクセントカラー",
  "theme.palette.custom": "カスタムカラー",
  "theme.palette.forest": "フォレスト",
  "theme.palette.ocean": "オーシャン",
  "theme.palette.cobalt": "コバルト",
  "theme.palette.berry": "ベリー",
  "theme.palette.terracotta": "テラコッタ",
  "theme.palette.amber": "アンバー",
  "theme.palette.teal": "ティール",
  "theme.palette.slate": "スレート",
  "shell.signOut": "サインアウト",
  "shell.notifications": "通知",
  "shell.noAccess": "このページを開く権限がありません。",
  "shell.backDashboard": "概要に戻る",
  "dashboard.chart.conversations": "会話数",
  "dashboard.chart.tasks": "完了したタスク",
  "dashboard.weekday.mon": "月",
  "dashboard.weekday.tue": "火",
  "dashboard.weekday.wed": "水",
  "dashboard.weekday.thu": "木",
  "dashboard.weekday.fri": "金",
  "dashboard.weekday.sat": "土",
  "dashboard.weekday.sun": "日",
  "dashboard.admin.title": "おはようございます、Alexさん",
  "dashboard.admin.subtitle": "ワークスペース全体の最新状況です。",
  "dashboard.user.title": "あなたの学習スペース",
  "dashboard.user.subtitle": "前回の続き、または新しい会話を始めましょう。",
  "dashboard.metric.users": "ワークスペースユーザー",
  "dashboard.workspaceMetrics": "ワークスペース指標",
  "dashboard.metric.active": "今週のアクティブ数",
  "dashboard.metric.agents": "公開済みエージェント",
  "dashboard.metric.sessions": "本日のセッション",
  "dashboard.chart.title": "ワークスペースの活動",
  "dashboard.chart.subtitle": "エージェントとの会話 · 過去7日間",
  "dashboard.chart.range": "過去7日間",
  "dashboard.metric.trend.agents": "今月 +3",
  "dashboard.quick.description": "チームの次のタスクを進めます。",
  "dashboard.activity.title": "最近のアクティビティ",
  "dashboard.activity.published": "エージェントを公開しました",
  "dashboard.activity.joined": "ワークスペースに参加しました",
  "dashboard.activity.started": "会話を開始しました",
  "dashboard.activity.updated": "ロールを更新しました",
  "dashboard.activity.time.now": "たった今",
  "dashboard.activity.time.minutes": "分前",
  "dashboard.activity.time.hour": "時間前",
  "dashboard.activity.time.yesterday": "昨日",
  "dashboard.activity.time.days": "日前",
  "dashboard.activity.action.published": "エージェントを公開しました",
  "dashboard.activity.action.joined": "ワークスペースに参加しました",
  "dashboard.activity.action.started": "会話を開始しました",
  "dashboard.activity.action.updated": "ロールを更新しました",
  "dashboard.quick.title": "クイックアクション",
  "dashboard.quick.invite": "メンバーを招待",
  "dashboard.quick.agent": "エージェントを作成",
  "dashboard.quick.permissions": "権限を確認",
  "users.title": "ユーザー管理",
  "users.subtitle": "このワークスペースのメンバーと、ここでのロールです。",
  "users.loading": "ユーザーとロールを読み込み中…",
  "users.loadFailed": "ユーザーとロールを読み込めませんでした。",
  "users.retry": "再試行",
  "users.roles": "ロール",
  "users.actions": "操作",
  "users.empty": "条件に一致するユーザーはいません。",
  "users.loadingRoles": "ロールを読み込み中…",
  "users.rolesUnavailable": "ロールを利用できません",
  "users.noRoles": "割り当てられたロールはありません",
  "users.manageRoles": "ロールを管理",
  "users.manageRolesTitle": "ユーザーロールを管理",
  "users.manageRolesDescription": "{user} に割り当てるロールを選択します。",
  "users.rolesLoadFailed": "このユーザーのロールを読み込めませんでした。",
  "users.saveRoles": "ロールを保存",
  "users.savingRoles": "ロールを保存中…",
  "users.rolesSaved": "ロールを保存しました。",
  "users.rolesSaveFailed": "このユーザーのロールを保存できませんでした。",
  "users.platformRoles": "プラットフォームロール（アカウント全体）",
  "users.tenantRoles": "このワークスペースのロール",
  "users.roleAboveYou":
    "このロールにはあなたにない権限があるため、付与も解除もできません。",
  "users.personAboveYou":
    "この人はあなたにない権限を持っているため、ロールは表示のみできます。",
  "users.invite": "ユーザーを招待",
  "users.name": "名前",
  "users.lastActive": "最終アクセス",
  "users.assignRole": "ロールを割り当て",
  "users.disable": "アカウントを無効化",
  "users.enable": "アカウントを有効化",
  "users.inviteTitle": "メンバーを招待",
  "users.inviteDescription": "このアカウントから招待メールは送信できません。",
  "users.team": "チーム",
  "users.team.product": "プロダクト",
  "users.team.people": "人事",
  "users.team.learning": "学習",
  "users.team.research": "リサーチ",
  "users.team.operations": "運用",
  "users.team.newMember": "新しいメンバー",
  "users.pageSummary": "{total} 人中 {shown} 人を表示",
  "users.tableTeam": "チーム",
  "users.newMemberTeam": "新しいメンバー",
  "users.team.header": "チーム",
  "permissions.title": "ロールと権限",
  "permissions.subtitle":
    "ワークスペースのロールを作成し、各ロールが使える権限を選択します。",
  "permissions.loading": "ロールと権限を読み込み中…",
  "permissions.loadFailed": "ロールと権限を読み込めませんでした。",
  "permissions.retry": "再試行",
  "permissions.saved": "ロールを保存しました。",
  "permissions.saveFailed": "このロールを保存できませんでした。",
  "permissions.deleted": "ロールを削除しました。",
  "permissions.deleteFailed": "このロールを削除できませんでした。",
  "permissions.readOnly": "読み取り専用",
  "permissions.notHeld":
    "あなたはこの権限を持っていないため、ロールに付与できません。",
  "permissions.platformRoleHelp":
    "すべてのワークスペースでアカウント全体に適用され、プラットフォーム権限のみを持ちます。このワークスペースのロールにする場合はチェックしないでください。",
  "permissions.platformRole": "プラットフォームロール",
  "permissions.sharedReadOnly": "全ワークスペース共通",
  "permissions.platform": "プラットフォーム",
  "permissions.code": "権限コード",
  "permissions.groupHint":
    "ロールを選択して、バックエンドが返した権限を確認します。",
  "permissions.area": "領域",
  "permissions.access": "アクセス",
  "permissions.add": "ロールを作成",
  "permissions.editTitle": "ロールを編集",
  "permissions.newTitle": "ロールを作成",
  "permissions.permissionName": "ロール名",
  "permissions.permissionCode": "権限",
  "permissions.permissionArea": "権限グループ",
  "permissions.noEditApi": "ロールと権限の変更はバックエンドに保存されます。",
  "permissions.rolesSummary": "ワークスペースロール",
  "permissions.permissionSummary": "利用可能な権限",
  "permissions.assignedSummary": "ロール割り当て数",
  "permissions.roleMembers": "割り当て済みユーザー",
  "permissions.permissionCount": "権限",
  "permissions.roleType": "ロール種別",
  "permissions.builtIn": "標準",
  "permissions.custom": "カスタム",
  "permissions.searchRole": "ロールを検索",
  "permissions.searchPermissions": "権限を検索",
  "permissions.selectAll": "すべての権限を選択",
  "permissions.selectGroup": "グループ内の権限をすべて選択",
  "permissions.chooseRole": "ロールを選択",
  "permissions.selectRoleHint": "ロールを選択して権限を確認・割り当てます。",
  "permissions.noRoles": "一致するロールはありません。",
  "permissions.noPermissions": "一致する権限はありません。",
  "permissions.permissionAssigned": "権限を割り当てました",
  "permissions.permissionRemoved": "権限を解除しました",
  "permissions.roleSaved": "ロールをバックエンドに保存しました。",
  "permissions.roleDeleted": "ロールをバックエンドから削除しました。",
  "permissions.roleInUse":
    "ユーザーが割り当てられているため、このロールは削除できません。",
  "permissions.systemRoleProtected": "標準ロールは削除できません。",
  "permissions.deleteConfirm":
    "{role}を削除しますか？割り当て済みユーザーにはロールが必要です。",
  "permissions.group.users": "ユーザー",
  "permissions.group.roles": "ロールとアクセス",
  "permissions.group.agents": "エージェント",
  "permissions.group.learning": "学習",
  "permissions.defaultAdminDescription":
    "ワークスペースのアクセス、ロール、エージェントを管理します。",
  "permissions.defaultSuperAdminDescription":
    "ワークスペース全体のアクセス、テナント、ロール、エージェント設定を管理します。",
  "permissions.defaultManagerDescription":
    "メンバー、エージェント、学習活動を調整します。",
  "permissions.defaultMemberDescription":
    "ワークスペースのエージェントと学習ツールを利用します。",
  "permissions.defaultLearnerDescription": "個人の学習と会話に集中します。",
  "agents.title": "エージェントライブラリ",
  "agents.subtitle": "チームの働き方に合わせたアシスタントを作成します。",
  "agents.loading": "エージェントを読み込み中…",
  "agents.loadFailed": "エージェントを読み込めませんでした。",
  "agents.retry": "再試行",
  "agents.empty": "条件に一致するエージェントはいません。",
  "agents.liveCount": "テナント単位の実データ",
  "agents.totalAgents": "エージェント総数",
  "agents.updated": "更新日時",
  "agents.notAvailable": "未提供",
  "agents.actionSaved": "エージェントの状態を更新しました。",
  "agents.publishFailed": "エージェントを公開できませんでした。",
  "agents.publishRequiresReady":
    "先にエージェントをプロビジョニングしてください。公開できるのは準備完了のエージェントのみです。",
  "agents.chatRequiresReady":
    "先にエージェントをプロビジョニングしてください。チャットを利用できるのは準備完了のエージェントのみです。",
  "agents.agentReady": "エージェントの準備ができました",
  "agents.archiveFailed": "エージェントをアーカイブできませんでした。",
  "agents.deleteTitle": "エージェントを削除",
  "agents.deleteConfirm":
    "未使用のエージェントのみ削除できます。会話、添付ファイル、利用履歴がある場合はアーカイブしてください。未使用のナレッジとプロバイダーリソースは削除前に整理されます。",
  "agents.deleteFailed": "エージェントを削除できませんでした。",
  "agents.deleted": "エージェントを削除しました。",
  "agents.editUnavailable":
    "エージェントの詳細はバックエンドから読み込まれます。",
  "agents.editorDescription":
    "エージェントのメタデータを作成または更新し、カタログから有効なチャットデプロイを選択します。",
  "agents.saveFailed": "エージェントを保存できませんでした。",
  "agents.tableSummary": "エージェント {shown}/{total} 件",
  "agents.inviteRole.use": "エージェントを利用可能",
  "agents.inviteRole.manage": "エージェントを管理可能",
  "agents.newAgent": "エージェントを作成",
  "agents.name": "エージェント名",
  "agents.category": "カテゴリ",
  "agents.visibility": "公開範囲",
  "agents.owner": "オーナー",
  "agents.createAgent": "新規エージェント",
  "agents.agentDescription": "役割と専門分野",
  "agents.agentDescriptionPlaceholder":
    "例: プロジェクトマネージャー – 作業を計画・分担して割り当てます。インターネット検索はできません。",
  "agents.agentDescriptionHint":
    "グループのコーディネーターはこの内容を見て作業を割り当てます。このエージェントにできること・できないことを書いてください。",
  "agents.instructions": "指示",
  "agents.instructionsWrite": "編集",
  "agents.instructionsPreview": "プレビュー",
  "agents.instructionsEmptyPreview": "プレビューする内容はまだありません。",
  "agents.instructionsTemplate": "テンプレートを挿入",
  "agents.instructionsPolicy": "ポリシー",
  "agents.instructionsCount": "{count} / {max}",
  "agents.inviteRole": "メンバーのロール",
  "agents.inviteRole.owner": "オーナー：管理・削除・招待",
  "agents.visibility.private": "非公開",
  "agents.visibility.public": "公開",
  "agents.visibilityDescription":
    "公開エージェントはワークスペースの全員のチャットに表示されます。非公開エージェントはあなたと招待されたメンバーのみに表示されます。",
  "agents.display.functions": "実行した関数を表示",
  "agents.display.functionsHint":
    "回答の上に関数呼び出しごとの名前、クエリ、状態、時間、詳細が表示されます。オフにしてもチャット画面で非表示になるだけです。",
  "agents.members": "メンバー",
  "agents.membersTitle": "エージェントのメンバー",
  "agents.inviteMember": "招待",
  "agents.noCandidates": "該当するワークスペースメンバーはいません。",
  "agents.noMembers": "まだ誰も招待されていません。",
  "agents.removeMember": "メンバーを削除",
  "agents.leaveAgent": "エージェントから退出",
  "agents.memberAdded": "メンバーを招待しました。",
  "agents.memberRoleChanged": "権限を更新しました。",
  "agents.memberRemoved": "メンバーを削除しました。",
  "agents.memberActionFailed": "メンバーの変更を保存できませんでした。",
  "agents.membersLoadFailed": "エージェントのメンバーを読み込めませんでした。",
  "agents.membersReadOnly":
    "メンバーの招待や変更はエージェントのオーナーのみ可能です。",
  "agents.selectedModels": "モデル",
  "agents.selectedModelsDescription":
    "チャットモデルはテキストの会話で答えます。音声モデルを選ぶと、音声の会話ではそのモデルが答えます。",
  "agents.functions": "LumoraOntology 関数",
  "agents.functionsDescription":
    "回答時にこのエージェントが使える機能を選びます。関数は動作できる場合のみ提供されます（ナレッジファイルやチャットの添付ファイルがある場合など）。",
  "agents.functionsLoading": "関数を読み込み中…",
  "agents.functionsLoadFailed":
    "関数を読み込めませんでした。保存しても現在の選択は維持されます。",
  "agents.functionsNone":
    "関数が選択されていません。エージェントは指示と会話のみから回答します。",
  "agents.function.knowledgeSearch": "ナレッジ検索",
  "agents.function.knowledgeSearchDescription":
    "このエージェントのナレッジファイルを検索し、使った箇所を引用します。",
  "agents.function.filesAnalyze": "ファイルとコード",
  "agents.function.filesAnalyzeDescription":
    "サンドボックスでPythonを実行し、チャットに添付されたExcelやCSVなどのファイルを分析し、PDF、Word、Excelなどのダウンロード用ファイルを作成します。",
  "agents.session.type.text": "テキスト",
  "agents.session.type.number": "数値",
  "agents.session.type.date": "日付",
  "agents.session.type.boolean": "はい / いいえ",
  "agents.session.type.object": "オブジェクトキー",
  "agents.session.title": "セッション設定",
  "agents.session.description":
    "セッション開始時の入力、エージェントが回答する前にオントロジーから読み込むオブジェクト、読み取れるオブジェクトタイプです。オブジェクトは常にユーザーの権限で読み込まれ、変数がデータを変更することはありません。",
  "agents.session.initialMessage": "初期メッセージ",
  "agents.session.initialMessageHint":
    "入力されたメッセージなしでセッションが始まるときのタスク（テストや自動化など）。",
  "agents.session.inputs": "入力",
  "agents.session.addInput": "入力を追加",
  "agents.session.noInputs": "入力はありません。",
  "agents.session.inputName": "名前（{{input.name}} として使用）",
  "agents.session.inputLabel": "ユーザーに表示するラベル",
  "agents.session.inputType": "型",
  "agents.session.required": "必須",
  "agents.session.remove": "削除",
  "agents.session.objectType": "オブジェクトタイプ",
  "agents.session.variables": "変数",
  "agents.session.addQuery": "オブジェクトクエリを追加",
  "agents.session.addLink": "リンク先オブジェクトを追加",
  "agents.session.variablesHint":
    "変数は毎回の回答の前に順番に実行されます。フィルター値 $input.name はその入力を使い、入力されなかった任意入力のフィルターはスキップされます。",
  "agents.session.placeholders": "指示で使用：",
  "agents.session.variableName": "名前",
  "agents.session.fromVariable": "開始元",
  "agents.session.link": "リンク",
  "agents.session.limit": "最大オブジェクト数",
  "agents.session.hidden": "非表示",
  "agents.session.hiddenHint":
    "非表示の変数はエージェントに表示されず、後続の変数やオブジェクトクエリにのみ使われます。",
  "agents.session.property": "プロパティ",
  "agents.session.operator": "演算子",
  "agents.session.value": "値",
  "agents.session.valueHint": "値、$input.name または JSON",
  "agents.session.removeFilter": "フィルターを削除",
  "agents.session.addFilter": "フィルターを追加",
  "agents.session.properties": "プロパティ",
  "agents.session.propertiesHint":
    "含めるプロパティ（カンマ区切り、空欄ですべて）",
  "agents.session.limitScope":
    "このエージェントが読めるオブジェクトタイプを制限",
  "agents.session.scopeHint":
    "制限しない場合、エージェントはオントロジーのすべてのタイプを読めます。列挙したプロパティでタイプを絞り込み、主キーとタイトルは常に読めます。",
  "agents.session.addObjectType": "オブジェクトタイプを追加",
  "agents.session.objectKeyHint": "オブジェクトの主キー",
  "agents.session.previewTitle": "セッションをプレビュー",
  "agents.session.previewDescription":
    "保存済みの入力と変数をあなたの権限で実行します。モデルは呼び出しません。先に変更を保存してください。",
  "agents.session.runPreview": "プレビューを実行",
  "agents.session.previewFailed": "プレビューを実行できませんでした。",
  "agents.session.noVariables": "変数はありません。",
  "agents.session.unavailable": "利用不可",
  "agents.session.objects": "件のオブジェクト",
  "agents.session.instructionsPreview": "エージェントが受け取る指示",
  "agents.session.noInstructions": "指示はありません。",
  "chat.session.inputsTitle": "開始する前に",
  "chat.session.inputsHint": "このエージェントは新しい会話に次の値が必要です。",
  "chat.session.start": "開始",
  "chat.session.inputs": "セッション入力",
  "chat.question.yes": "はい",
  "chat.question.no": "いいえ",
  "chat.question.other": "その他",
  "chat.question.otherPlaceholder": "回答を入力",
  "chat.question.required": "この質問に回答してください。",
  "chat.question.submit": "送信",
  "chat.question.count": "{count} 件の質問 · スクロールしてすべて表示",
  "agents.sessions.asOf": "時点",
  "agents.sessions.now": "現在",
  "agents.sessions.all": "すべて",
  "agents.sessions.search": "セッションを検索",
  "agents.sessions.noMatch": "一致するセッションはありません。",
  "chat.session.timeline": "セッションのタイムライン",
  "chat.session.timelineDescription":
    "この会話で起きたことを順に表示します：質問、回答、決定、結果、バージョン変更。",
  "chat.session.result": "結果",
  "chat.session.emptyResult": "エージェントはフィールドを返しませんでした。",
  "chat.session.waiting":
    "エージェントが質問しました。次のメッセージが回答になります。",
  "chat.session.completed":
    "このセッションは完了しました。タスクを再実行するには新しいチャットを開始してください。",
  "chat.session.olderVersion":
    "このチャットはエージェントのバージョン {current} を使用しています。バージョン {latest} が利用可能です。",
  "chat.session.useLatest": "バージョン {latest} を使用",
  "chat.session.versionFailed": "バージョンを変更できませんでした。",
  "chat.session.question": "エージェントからの質問",
  "chat.session.answerPlaceholder": "エージェントの質問に回答",
  "agents.session.type.enum": "リストのいずれか",
  "agents.session.endsWithOutput": "結果でセッションを終了",
  "agents.session.outputHint":
    "エージェントは初期メッセージに取り組み、これらのフィールドを返してセッションを終了します。フィールドがない場合、セッションは会話のままです。",
  "agents.session.outputName": "フィールド名",
  "agents.session.outputDescription": "フィールドの内容",
  "agents.session.outputValues": "許可される値（カンマ区切り）",
  "agents.session.addOutputField": "フィールドを追加",
  "agents.function.clarificationRequest": "質問する",
  "agents.function.clarificationRequestDescription":
    "エージェントに必要なことを尋ねるためにセッションを一時停止し、回答を受けて続行します。",
  "agents.function.webSearch": "ウェブ検索",
  "agents.function.webSearchDescription":
    "ニュース、価格、ドキュメントなどの最新情報を公開ウェブで検索し、使用したページへのリンクを示します。検索ごとに追加料金がかかり、検索語句は組織の外部に送信されます。",
  "agents.sessions.open": "セッション",
  "agents.sessions.title": "セッション",
  "agents.sessions.description":
    "オートメーションがこのエージェントで開始したセッションです。個人のチャットは非公開のままです。",
  "agents.sessions.back": "すべてのセッション",
  "agents.sessions.loading": "セッションを読み込み中…",
  "agents.sessions.loadFailed": "セッションを読み込めませんでした。",
  "agents.sessions.refresh": "更新",
  "agents.sessions.empty":
    "このエージェントでセッションを開始したオートメーションはまだありません。",
  "agents.sessions.session": "セッション",
  "agents.sessions.version": "バージョン",
  "agents.sessions.state.idle": "進行中",
  "agents.sessions.state.waiting": "回答待ち",
  "agents.sessions.state.completed": "完了",
  "agents.sessions.event.started": "セッション開始",
  "agents.sessions.event.userMessage": "メッセージ",
  "agents.sessions.event.assistantMessage": "エージェントの返信",
  "agents.sessions.event.clarificationAsked": "エージェントが質問",
  "agents.sessions.event.clarificationAnswered": "質問に回答",
  "agents.sessions.event.proposalDecided": "提案を決定",
  "agents.sessions.event.eventReceived": "オートメーションからのイベント",
  "agents.sessions.event.outputReturned": "結果を返却",
  "agents.sessions.event.versionChanged": "バージョン変更",
  "agents.sessions.event.runFailed": "実行失敗",
  "agents.function.objectsQuery": "オブジェクト照会",
  "agents.function.objectsQueryDescription":
    "エージェントのオントロジーパックのオブジェクトを読み取り、絞り込み、集計し、リンクをたどります。",
  "agents.function.actionsPropose": "アクションを提案",
  "agents.function.actionsProposeDescription":
    "パックのアクションタイプで変更を提案します。人が確認するまで何も変わりません。既定ではオフです。",
  "agents.loadingModels": "利用可能なデプロイを読み込み中…",
  "agents.modelsLoadFailed":
    "利用可能なチャットデプロイを読み込めませんでした。",
  "agents.noAvailableModels":
    "有効で管理者に表示されるMicrosoft Foundryチャットデプロイがありません。先にAIモデルで追加または有効化してください。",
  "agents.defaultModel": "既定のモデル",
  "agents.defaultModelPlaceholder": "既定のモデルを選択",
  "agents.noVoiceModels":
    "有効で管理者に表示される音声モデルがありません。エージェントが音声で話せるよう、AIモデルで音声タイプのモデルを追加してください。",
  "agents.noVoiceModelHint": "チャットに音声ボタンを表示しません。",
  "agents.noVoiceModel": "音声を使わない",
  "agents.voiceModelHint":
    "音声の会話に使うモデルを1つ選ぶか、使わないを選びます。",
  "agents.voiceModel": "音声",
  "agents.chatModelsHint": "モデルを1つ以上選び、既定のモデルを指定します。",
  "agents.chatModels": "チャット",
  "agents.selectDefaultModel":
    "1つ以上のモデルを選び、既定のモデルを指定してください。",
  "agents.saveAgent": "エージェントを保存",
  "agents.draft": "下書き",
  "agents.published": "公開済み",
  "agents.ready": "準備完了",
  "agents.provisioning": "プロビジョニング中",
  "agents.archived": "アーカイブ済み",
  "agents.failed": "失敗",
  "chat.title": "エージェントチャット",
  "chat.activity.thinking": "考え中…",
  "chat.activity.thoughtFor": "{seconds} 秒考えました",
  "chat.activity.title": "アクティビティ",
  "chat.activity.ranIn": "{duration} で実行",
  "chat.activity.showDetails": "詳細を表示",
  "chat.activity.hideDetails": "詳細を隠す",
  "chat.activity.status.running": "実行中",
  "chat.activity.status.succeeded": "完了",
  "chat.activity.status.failed": "失敗",
  "chat.activity.status.cancelled": "停止",
  "chat.activity.input": "入力",
  "chat.activity.output": "出力",
  "chat.activity.code": "コード",
  "chat.activity.error": "エラー",
  "chat.activity.loadingDetails": "詳細を読み込み中…",
  "chat.activity.detailsFailed": "詳細を読み込めませんでした。",
  "chat.citation.source": "出典",
  "chat.citation.consulted": "参照した情報源",
  "chat.citation.openObject": "オブジェクトを開く",
  "chat.citation.web": "ウェブの情報源",
  "chat.citation.openPage": "ページを開く",
  "chat.knowledge.add": "ナレッジに追加",
  "chat.knowledge.addNamed": "{name} をエージェントのナレッジに追加",
  "chat.knowledge.inKnowledge": "ナレッジに追加済み",
  "chat.knowledge.added":
    "{name} をエージェントのナレッジに追加しました。まもなくインデックス作成が始まります。",
  "chat.knowledge.failed":
    "ファイルをエージェントのナレッジに追加できませんでした。",
  "chat.action.proposed": "提案されたアクション",
  "chat.action.confirm": "確認",
  "chat.action.approve": "承認",
  "chat.action.reject": "却下",
  "chat.action.withdraw": "取り下げ",
  "chat.action.waitingForYou": "確認するまで何も変わりません。",
  "chat.action.waitingForOwner": "オントロジーのオーナーの承認待ちです。",
  "chat.action.appliedBy": "{name} が適用しました。",
  "chat.action.rejectedBy": "{name} が却下しました。",
  "chat.action.failed": "提案を処理できませんでした。",
  "chat.subtitle": "アシスタントを選んで次のアイデアに取り組みましょう。",
  "chat.newChat": "新しい会話",
  "chat.rename": "会話の名前を変更",
  "chat.renameDescription": "この会話のタイトルを入力してください。",
  "chat.threadTitle": "会話のタイトル",
  "chat.archive": "会話をアーカイブ",
  "chat.restore": "会話を復元",
  "chat.archived": "アーカイブ済み",
  "chat.archivedNotice":
    "この会話はアーカイブされています。復元すると続けられます。",
  "chat.delete": "会話を削除",
  "chat.deleteConfirm":
    "会話とメッセージを非表示にし、添付ファイルを削除します。ここでは元に戻せません。",
  "chat.deleteAll": "すべてのチャットを削除",
  "chat.deleteAllConfirm":
    "このエージェントとのすべての会話（メッセージと添付ファイルを含む）を削除します。元に戻せません。",
  "chat.save": "保存",
  "chat.cancel": "キャンセル",
  "chat.manageFailed": "会話を更新できませんでした。",
  "chat.attach": "ファイルを添付",
  "chat.fileLimits":
    "1件のメッセージに最大5ファイル、各10 MBまで：画像（JPG、PNG、WebP、2400pxに縮小）、PDF、Word、PowerPoint、Excel、CSV、テキスト、Markdown、HTML、JSON、XML、CSS、JS、TS。ここへのドラッグや貼り付けでも追加できます。",
  "chat.filesDuplicate": "添付済みのファイル{count}件をスキップしました。",
  "chat.filesOverLimit":
    "{count}件のファイルは追加されませんでした：1件のメッセージは最大{max}ファイルです。",
  "chat.fileRejected": "このファイル形式またはサイズには対応していません。",
  "chat.imageSize": "画像の各辺は10〜10,000ピクセルである必要があります。",
  "chat.imageUnreadable":
    "画像を読み込めません。ファイルが破損している可能性があります。",
  "chat.dropFiles": "ここにファイルをドロップして添付",
  "chat.uploading": "アップロード中",
  "chat.uploadFailed":
    "アップロードまたは検証に失敗しました。形式とサイズをご確認ください。",
  "chat.removeAttachment": "添付ファイルを削除",
  "chat.downloadFailed": "添付ファイルをダウンロードできませんでした。",
  "chat.sheetsAsCsv": "シートを CSV で",
  "chat.sheetsLoading": "シートを読み込み中…",
  "chat.sheetsNone": "読み取れるシートがありません。",
  "chat.sheetsFailed": "シートを読み込めませんでした。",
  "chat.closePreview": "プレビューを閉じる",
  "chat.cleanup": "未使用ファイルの削除を再試行",
  "chat.cleanupFailed":
    "未使用ファイルを削除できませんでした。再試行してください。",
  "chat.chooseAgent": "エージェントを選択",
  "chat.chooseModel": "モデル",
  "chat.thinking": "考え中",
  "chat.stop": "停止",
  "chat.voice.title": "音声",
  "chat.voice.start": "音声会話を開始",
  "chat.voice.connecting": "接続中…",
  "chat.voice.listening": "聞き取り中…",
  "chat.voice.speaking": "読み上げ中…",
  "chat.voice.thinking": "返信を待っています…",
  "chat.voice.lookingUp": "調べています…",
  "chat.voice.muted": "マイクはミュート中",
  "chat.voice.error": "音声を一時停止",
  "chat.voice.mute": "マイクをミュート",
  "chat.voice.unmute": "マイクのミュートを解除",
  "chat.voice.interrupt": "応答を中断",
  "chat.voice.exit": "音声会話を終了",
  "chat.voice.language": "音声の言語",
  "chat.voice.consent":
    "エージェントが聞き取って答えられるよう、音声はAIサービスに送信されます。Lumoraは会話をテキストで保存し、音声は保存しません。",
  "chat.voice.unsupported":
    "音声を利用できません。対応するChromeまたはSafariをHTTPSかlocalhostで使用してください。テキストチャットは利用できます。",
  "chat.voice.permission":
    "マイクへのアクセスが拒否されました。ブラウザー設定で許可してから再試行してください。",
  "chat.voice.device":
    "マイクが見つかりません。音声デバイスを確認して再試行してください。",
  "chat.voice.network":
    "音声接続が切れました。ネットワークを確認して再試行してください。",
  "chat.voice.playback":
    "音声を再生できません。応答は会話に残っています。音声を再試行してください。",
  "chat.voice.unavailable":
    "このエージェントは現在、音声会話に対応していません。テキストチャットは引き続き利用できます。",
  "chat.voice.agentNotReady":
    "このエージェントはまだ準備中です。しばらくしてから再試行してください。",
  "chat.voice.providerUnavailable":
    "音声会話を開始できませんでした。しばらくしてから再試行するか、テキストチャットをご利用ください。",
  "chat.voice.usageLimit":
    "プランのチャット枠を使い切ったため、音声会話を終了しました。枠がリセットされる時刻はプランで確認できます。",
  "chat.stopped":
    "応答を停止しました。未完了のテキストは履歴に保存されません。",
  "chat.history": "会話",
  "chat.messages": "メッセージ",
  "chat.loadingOlder": "以前のメッセージを読み込み中...",
  "chat.scrollToBottom": "最新のメッセージへ",
  "chat.loadingChat": "チャットを読み込み中…",
  "chat.loadingHistory": "会話を読み込み中…",
  "chat.historyFailed": "会話履歴を読み込めませんでした。",
  "chat.noHistory": "会話はまだありません。",
  "chat.olderThreads": "以前の会話",
  "chat.recentThreads": "最近の会話に戻る",
  "chat.olderMessages": "以前のメッセージを読み込む",
  "chat.retry": "再試行",
  "chat.modelsFailed": "モデルを読み込めませんでした。",
  "chat.noModels":
    "会話を開始するには有効なチャットモデルをエージェントに割り当ててください。",
  "chat.copy": "メッセージをコピー",
  "chat.copied": "コピーしました",
  "chat.copyFailed": "メッセージをコピーできませんでした。",
  "chat.popup.open": "クイックチャットを開く",
  "chat.popup.move":
    "クリックしてチャット。ドラッグまたは Alt + 矢印キーで移動。",
  "chat.popup.minimize": "チャットを最小化",
  "chat.emptyTitle": "何から始めますか？",
  "chat.emptyDescription": "エージェントを選び、質問やタスクを共有しましょう。",
  "chat.placeholder": "エージェントにメッセージ...",
  "chat.composerDisclaimer":
    "Lumora Chat は間違えることがあります。重要な情報は確認してください。",
  "chat.send": "メッセージを送信",
  "chat.plugins.button": "プラグインを使う",
  "chat.plugins.label": "プラグイン",
  "chat.plugins.title": "このエージェントのプラグイン",
  "chat.plugins.none": "この会話で使えるプラグインはありません。",
  "chat.plugins.connectFirst": "先に設定 › プラグインで接続してください",
  "chat.plugins.connect": "接続",
  "chat.plugins.picked": "選択済み",
  "chat.plugins.manage": "プラグインを管理",
  "chat.plugins.pickedList": "このメッセージのプラグイン",
  "chat.plugins.remove": "プラグインを外す",
  "chat.plugins.turnOn": "オンにする",
  "chat.plugins.allowHere": "このエージェントで許可する",
  "chat.plugins.blocked": "このエージェントは個人プラグインを使えません",
  "chat.plugins.off": "［設定 › プラグイン］でオフ",
  "chat.plugins.mine": "自分のプラグイン",
  "chat.loadingAgents": "エージェントを読み込み中…",
  "chat.loadFailed": "エージェントを読み込めませんでした。",
  "chat.noReadyAgents":
    "チャットできるエージェントはまだありません。管理者が「AI とエージェント」でエージェントを作成して有効にします。",
  "chat.sendFailed":
    "メッセージを送信できませんでした。もう一度お試しください。",
  "chat.codeRunFailed":
    "コードの実行が失敗したか、途中で中断されました。もう一度試すか、より小さな手順に分けて依頼してください。",
  "chat.modelBusy":
    "モデルが混み合っています（レート制限に達しました）。1分ほど待ってからもう一度お試しください。",
  "chat.sending": "送信中…",
  "chat.role.user": "あなた",
  "chat.role.assistant": "エージェント",
  "chat.today": "今日",
  "chat.yesterday": "昨日",
  "workspace.inbox": "チャット",
  "workspace.search": "エージェントとグループを検索",
  "workspace.agents": "エージェント",
  "workspace.groups": "グループ",
  "workspace.newGroup": "新しいグループ",
  "workspace.loadingAgents": "エージェントを読み込み中…",
  "workspace.agentsFailed": "エージェントを読み込めませんでした。",
  "workspace.noAgents": "チャットできるエージェントはまだありません。",
  "workspace.loadingGroups": "グループを読み込み中…",
  "workspace.groupsFailed": "グループを読み込めませんでした。",
  "workspace.noGroups":
    "グループはまだありません。作成すると複数のエージェントとまとめて会話できます。",
  "workspace.noResults":
    "「{query}」に一致するエージェントやグループはありません。",
  "workspace.memberCount": "メンバー {count} 人",
  "workspace.coordinatorBadge": "コーディネーター: {name}",
  "workspace.back": "チャット一覧に戻る",
  "workspace.aiLabel": "AI",
  "groupChat.loading": "グループを読み込み中…",
  "groupChat.notFound": "このグループは存在しないか、アクセス権がありません。",
  "groupChat.loadFailed": "グループを読み込めませんでした。",
  "groupChat.loadingMessages": "メッセージを読み込み中…",
  "groupChat.messagesFailed": "メッセージを読み込めませんでした。",
  "groupChat.conversationNotFound": "この会話はもう存在しません。",
  "groupChat.emptyTitle": "{name} との会話を始めましょう",
  "groupChat.emptyDescription":
    "必要なことを説明してください。コーディネーターが作業を分担し、適切なメンバーに割り当てます。",
  "groupChat.emptyHint": "@ を入力すると特定のメンバーに話しかけられます。",
  "groupChat.settings": "グループ設定",
  "groupChat.coordinator": "コーディネーター",
  "groupChat.unknownAgent": "エージェント",
  "groupChat.messages": "グループのメッセージ",
  "groupChat.olderFailed": "以前のメッセージを読み込めませんでした。",
  "groupChat.loadOlder": "以前のメッセージを読み込む",
  "groupChat.toAgent": "宛先 @{name}",
  "groupChat.assignmentLabel": "{from} が {to} にタスクを割り当てました",
  "groupChat.kind.question": "あなたへの質問",
  "groupChat.kind.final": "まとめ",
  "groupChat.kind.declined": "対応不可",
  "groupChat.retry": "再試行",
  "groupChat.retryFailed": "再実行できませんでした。",
  "groupChat.stopFailed": "実行を停止できませんでした。",
  "groupChat.typing": "{agent} が入力中",
  "groupChat.run.waitingForUser":
    "続行するにはコーディネーターへの回答が必要です。",
  "groupChat.run.failed": "グループはこのリクエストを完了できませんでした。",
  "groupChat.run.stopped": "実行は停止されました。",
  "groupChat.run.reconnecting": "再接続しています…",
  "groupChat.archivedNotice":
    "この会話はアーカイブされています。続けるには復元してください。",
  "groupChat.sendFailed":
    "メッセージを送信できませんでした。もう一度お試しください。",
  "groupChat.composer": "グループにメッセージを送る",
  "groupChat.mentionPicker": "グループのメンバー",
  "groupChat.placeholder": "グループにメッセージ（@ でメンバーを指定）",
  "groupChat.send": "送信",
  "groupChat.characterCount": "{count}/{max}",
  "groupChat.history": "グループの会話",
  "groupChat.newConversation": "新しい会話",
  "groupChat.noConversations": "会話はまだありません。",
  "groupChat.deleteConversationConfirm":
    "この会話とすべてのメッセージを削除しますか？元に戻せません。",
  "groupChat.deleteAllConversations": "すべての会話を削除",
  "groupChat.deleteAllConversationsConfirm":
    "このグループのすべての会話とメッセージを削除しますか？実行中の返信は停止されます。元に戻せません。",
  "groupDialog.createTitle": "新しいエージェントグループ",
  "groupDialog.editTitle": "グループ設定",
  "groupDialog.description":
    "協力するエージェントを選びます。コーディネーターが計画を立て、メンバーに作業を割り当てます。",
  "groupDialog.name": "グループ名",
  "groupDialog.namePlaceholder": "例: 製品ローンチチーム",
  "groupDialog.groupDescription": "説明",
  "groupDialog.descriptionPlaceholder": "このグループの用途（任意）",
  "groupDialog.members": "メンバー",
  "groupDialog.membersHint": "{count} 件選択 · 2〜{max} 件のエージェントを選択",
  "groupDialog.coordinator": "コーディネーター",
  "groupDialog.chooseCoordinator": "コーディネーターを選択",
  "groupDialog.coordinatorHint":
    "コーディネーターはあなたと対話し、計画を立てて他のメンバーにタスクを割り当てます。",
  "groupDialog.rolesFromProfile":
    "各エージェントの役割はプロフィールの「役割と専門分野」から取得されます。エージェント画面で編集できます。",
  "groupDialog.missingRoles":
    "役割が未記入: {names}。コーディネーターが誤った作業を割り当てる可能性があります。",
  "groupDialog.save": "変更を保存",
  "groupDialog.create": "グループを作成",
  "groupDialog.delete": "グループを削除",
  "groupDialog.deleteTitle": "このグループを削除しますか？",
  "groupDialog.deleteConfirm":
    "「{name}」とそのすべての会話が削除されます。元に戻せません。",
  "groupDialog.saveFailed": "グループを保存できませんでした。",
  "groupDialog.deleteFailed": "グループを削除できませんでした。",
  "groupDialog.error.nameRequired": "グループ名を入力してください。",
  "groupDialog.error.nameTooLong": "{max} 文字以内で入力してください。",
  "groupDialog.error.descriptionTooLong": "{max} 文字以内で入力してください。",
  "groupDialog.error.membersRange":
    "2〜{max} 件のエージェントを選択してください。",
  "groupDialog.error.coordinatorMissing":
    "選択したメンバーからコーディネーターを選んでください。",
  "settings.notifications": "通知",
  "settings.notificationsDescription": "受け取る更新情報を選択します。",
  "settings.emailSummary": "メール活動サマリー",
  "settings.emailSummaryDescription":
    "ワークスペースの活動を簡潔にお知らせします。",
  "settings.productAnnouncements": "製品のお知らせ",
  "settings.productAnnouncementsDescription":
    "新機能とリリースノートをお知らせします。",
  "settings.notIssued": "メモリ上で発行済み",
  "settings.uiSessionOnly": "メモリ上のみ",
  "settings.securityNotice":
    "このロールではセキュリティ設定を閲覧のみできます。変更が必要な場合は管理者にお問い合わせください。",
  "settings.twoFactorTitle": "二要素認証",
  "settings.twoFactorDescription":
    "認証アプリのコードを使ってアカウント保護を強化します。",
  "settings.twoFactorEnabled": "有効",
  "settings.twoFactorDisabled": "未設定",
  "settings.twoFactorEnable": "二要素認証を有効にする",
  "settings.twoFactorDisable": "二要素認証を無効にする",
  "settings.twoFactorLoading": "読み込み中...",
  "settings.twoFactorRetry": "再試行",
  "settings.twoFactorUnavailable": "利用できません",
  "settings.twoFactorSetupTitle": "二要素認証を設定",
  "settings.twoFactorSetupInstructions":
    "認証アプリでQRコードをスキャンするか、セットアップキーを手入力してください。",
  "settings.twoFactorManualKey": "手動セットアップキー",
  "settings.twoFactorCopy": "コピー",
  "settings.twoFactorCopied": "コピーしました",
  "settings.twoFactorCopyFailed": "セットアップキーをコピーできません。",
  "settings.twoFactorCode": "6桁の確認コード",
  "settings.twoFactorEnableConfirm": "確認して有効にする",
  "settings.twoFactorDisableTitle": "二要素認証を無効にする",
  "settings.twoFactorDisableInstructions":
    "認証アプリの現在のコードを入力して確認してください。",
  "settings.twoFactorDisableConfirm": "確認して無効にする",
  "settings.twoFactorCancel": "キャンセル",
  "settings.twoFactorInvalidCode":
    "コードが正しくないか、期限切れです。チャレンジが期限切れの場合は再ログインしてください。",
  "settings.twoFactorStatusLoadError": "セキュリティ状態を読み込めません。",
  "settings.twoFactorSetupError": "二要素認証の設定を開始できません。",
  "settings.twoFactorGenericError": "セキュリティ設定を更新できません。",
  "settings.twoFactorLoginTitle": "本人確認",
  "settings.twoFactorLoginDescription":
    "認証アプリの6桁コードを入力してください。このログインチャレンジはまもなく期限切れになります。",
  "settings.twoFactorVerify": "確認",
  "settings.twoFactorVerifying": "確認中...",
  "settings.twoFactorBackToLogin": "パスワードログインに戻る",
  "settings.sessionStarted": "セッション開始：{time}",
  "settings.apiTarget": "API接続先",
  "settings.profileTodoShort": "プロフィールページで詳細を編集できます。",
  "settings.accountDetails": "アカウントのプロフィール情報です。",
  "settings.notificationsPrompt": "受け取る更新情報を選択します。",
  "settings.emailSummaryLabel": "メール活動サマリー",
  "settings.emailSummaryHelp": "ワークスペースの活動を簡潔にお知らせします。",
  "settings.productAnnouncementsLabel": "製品のお知らせ",
  "settings.productAnnouncementsHelp":
    "新機能とリリースノートをお知らせします。",
  "settings.securityBoundary": "認証済みセキュリティ境界",
  "dashboard.quick.heading": "クイックアクション",
  "dashboard.metric.trend.sessions": "-2.4%",
  "settings.title": "設定",
  "settings.subtitle": "プロフィール、設定、セッションの安全性を管理します。",
  "settings.general": "一般",
  "settings.profile": "プロフィール",
  "settings.language": "言語",
  "settings.security": "セキュリティとセッション",
  "shell.collapseNavigation": "ナビゲーションを折りたたむ",
  "shell.expandNavigation": "ナビゲーションを展開",
  "nav.tenants": "テナント",
  "nav.notifications": "通知",
  "nav.statistics": "統計",
  "statistics.title": "統計",
  "statistics.period": "期間",
  "statistics.days": "{days} 日間",
  "statistics.kpi.aiRequests": "AI 利用回数",
  "statistics.kpi.activeUsers": "AI を使った人",
  "statistics.kpi.cost": "推定モデル費用",
  "statistics.kpi.newMembers": "新しいメンバー",
  "statistics.costHint": "各モデルの料金から推定（税抜）。",
  "statistics.change": "前の {days} 日間比 {change}",
  "statistics.noPrevious": "前の期間のデータはありません",
  "statistics.daily.title": "1 日あたりの AI 利用回数",
  "statistics.daily.description":
    "エージェントによるモデル呼び出し（チャットの返信、音声、評価、製品機能）ごとに 1 回。",
  "statistics.daily.empty": "この期間の AI 利用はありません。",
  "statistics.topAgents": "よく使われたエージェント",
  "statistics.topPeople": "AI をよく使った人",
  "statistics.requestsShort": "{count} 回",
  "statistics.deletedAgent": "削除されたエージェント",
  "statistics.unknownPerson": "削除されたユーザー",
  "statistics.noTop": "データはまだありません。",
  "statistics.members.title": "プラン別メンバー",
  "statistics.members.description": "有効なメンバー {count} 人",
  "statistics.plan.free": "Free",
  "statistics.support.title": "サポートリクエスト",
  "statistics.support.waiting": "対応待ち",
  "statistics.support.opened": "期間内の新規",
  "statistics.support.closed": "期間内のクローズ",
  "statistics.support.open": "サポート管理を開く",
  "statistics.loadFailed": "統計を読み込めませんでした。",
  "dashboard.aiActivity.title": "AI の利用状況",
  "dashboard.aiActivity.description":
    "過去 {days} 日間のこのワークスペースでのモデル利用。",
  "dashboard.aiActivity.open": "統計を見る",
  "agents.page.channels": "チャネル",
  "nav.inbox": "顧客受信箱",
  "notifications.customerHandoffTitle": "{customer} さんが担当者を待っています",
  "notifications.channelConnectedTitle": "{page} が {agent} に接続されました",
  "channels.title": "メッセージチャネル",
  "channels.description":
    "エージェントが Telegram と Facebook Messenger で顧客に返信します。担当者が必要になると、会話は顧客受信箱に移ります。",
  "channels.connect": "チャネルを接続",
  "channels.empty":
    "チャネルはまだありません。Telegram ボットか Facebook ページを接続すると、エージェントが顧客に返信します。",
  "channels.kind.Telegram": "Telegram",
  "channels.kind.Messenger": "Messenger",
  "channels.enabled": "オン",
  "channels.paused": "一時停止",
  "channels.lastEvent": "最後のメッセージ {time}",
  "channels.noEvents": "まだメッセージはありません",
  "channels.owner": "接続した人: {name}",
  "channels.lastError": "最後の送信エラー: {error}",
  "channels.handoff": "引き継ぎ先",
  "channels.handoffEveryone": "受信箱を使う全員",
  "channels.pause": "一時停止",
  "channels.resume": "再開",
  "channels.remove": "チャネルを削除",
  "channels.actions": "チャネルの操作",
  "channels.saved": "保存しました",
  "channels.saveFailed": "チャネルを保存できませんでした。",
  "channels.removed": "チャネルを削除しました",
  "channels.loadFailed": "チャネルを読み込めませんでした。",
  "channels.safety":
    "チャネルではエージェントは自身のナレッジと Web 検索だけを使います。オントロジーのデータを読んだり、アクションやプラグインを実行したり、顧客を記憶したりはしません。チャネルを接続した人の権限と AI 利用枠で動作します。",
  "channels.removeTitle": "{name} を削除しますか？",
  "channels.removeDescription":
    "エージェントはこのチャネルでの返信を止め、チャネルの会話は削除されます。",
  "channels.connected": "{name} を接続しました",
  "channels.dialog.title": "チャネルを接続",
  "channels.dialog.description":
    "アプリを選び、トークンを貼り付けます。トークンは暗号化され、再表示されません。",
  "channels.dialog.app": "アプリ",
  "channels.unavailable.telegram":
    "サーバーにはまだ Telegram のメッセージを受け取る公開アドレスがありません。",
  "channels.unavailable.messenger":
    "サーバーで Messenger がまだ設定されていません（Meta アプリのシークレットと検証トークン）。",
  "channels.telegram.step1":
    "Telegram で @BotFather を開き、/newbot を送ります。",
  "channels.telegram.step2":
    "ボットの名前と「bot」で終わるユーザー名を付けます。",
  "channels.telegram.step3":
    "BotFather が送るトークン（123456789:AA… の形）をコピーして下に貼り付けます。",
  "channels.messenger.step1":
    "Meta for Developers で、サーバー管理者がアプリの Messenger Webhook を下のアドレスに設定し、messages を購読します。",
  "channels.messenger.step2":
    "アプリの Messenger 設定で、ページのアクセストークンを生成します。",
  "channels.messenger.step3":
    "ページ ID（ページの基本データにあります）とトークンを下に入力します。",
  "channels.messenger.webhook": "Webhook のアドレス:",
  "channels.messenger.pageId": "ページ ID",
  "channels.telegram.token": "ボットのトークン",
  "channels.messenger.token": "ページのアクセストークン",
  "channels.invalidPageId": "ページ ID は数字だけです。",
  "channels.invalidToken": "このアプリのトークンの形ではありません。",
  "channels.tokenHint": "接続時にアプリで確認されます。",
  "channels.link.mode": "接続方法",
  "channels.link.modeLink": "リンクを送る",
  "channels.link.modePaste": "トークンを貼り付け",
  "channels.link.intro":
    "このリンクをページの所有者に送ってください。所有者が Facebook にログインしてページを選びます。パスワードやトークンは不要です。",
  "channels.link.create": "接続リンクを作成",
  "channels.link.reconnect": "再接続リンクを作成",
  "channels.link.reconnectNote":
    "このエージェントにはすでにページがあります。新しいリンクはそのページだけを再接続してアクセスを置き換えます。会話と設定はそのままです。",
  "channels.link.urlLabel": "接続リンク",
  "channels.link.copy": "リンクをコピー",
  "channels.link.copied": "リンクをコピーしました",
  "channels.link.copyFailed":
    "リンクをコピーできませんでした。選択して手動でコピーしてください。",
  "channels.link.expires": "1 回だけ、{time} まで使えます。",
  "channels.link.shownOnce":
    "このリンクは今だけ表示されます。紛失した場合は新しいリンクを作成してください。古いリンクは使えなくなります。",
  "channels.link.pending": "顧客の接続を待っています",
  "channels.link.pendingDetail": "{name} が作成、{time} まで有効",
  "channels.link.revoke": "取り消す",
  "channels.link.revoked": "リンクを取り消しました",
  "channels.link.failed": "リンクを作成できませんでした。",
  "channels.link.unavailable":
    "サーバーで Facebook 接続がまだ設定されていません。トークンを貼り付けてください。",
  "channels.link.done": "完了",
  "inbox.title": "顧客受信箱",
  "inbox.filters": "会話",
  "inbox.filter.needsPerson": "担当者が必要",
  "inbox.filter.agent": "エージェント対応中",
  "inbox.filter.closed": "クローズ",
  "inbox.filter.all": "すべて",
  "inbox.search": "顧客やメッセージを検索",
  "inbox.loadFailed": "受信箱を読み込めませんでした。",
  "inbox.emptyNeedsPerson": "担当者を待っている顧客はいません。",
  "inbox.empty": "会話はありません。",
  "inbox.pick": "会話を選ぶと表示されます。",
  "inbox.waiting": "返信待ち",
  "inbox.back": "会話一覧",
  "inbox.sendFailed": "メッセージを送信できませんでした。",
  "inbox.status.Agent": "エージェント対応中",
  "inbox.status.Human": "担当者が対応中",
  "inbox.status.Closed": "クローズ",
  "inbox.assignee": "担当: {name}",
  "inbox.reason": "引き継ぎ理由: {reason}",
  "inbox.takeOver": "引き継ぐ",
  "inbox.returnToAgent": "エージェントに戻す",
  "inbox.close": "クローズ",
  "inbox.windowClosed":
    "Messenger では顧客の最後のメッセージから 24 時間以内しか返信できません。",
  "inbox.reply": "返信",
  "inbox.replyPlaceholder": "返信を入力…",
  "inbox.replyHint": "返信すると、この会話のエージェントは一時停止します。",
  "inbox.lastCustomerMessage": "顧客の最後のメッセージ {time}",
  "inbox.send": "送信",
  "inbox.author.customer": "顧客",
  "inbox.author.agent": "エージェント",
  "inbox.author.staff": "スタッフ",
  "inbox.failed": "未送信",
  "inbox.failure.token":
    "チャネルの接続が無効です（トークンが変更されたか期限切れ）。チャネルを再接続してください",
  "inbox.failure.blocked":
    "お客様がこのチャネルをブロックしたか、メッセージを受け付けていません",
  "inbox.failure.rateLimited":
    "送信が速すぎて一時的にブロックされました。数分後に再試行してください",
  "inbox.failure.window":
    "お客様の最後のメッセージから 24 時間を過ぎたため、Messenger では返信できません",
  "inbox.failure.network":
    "プラットフォームに接続できませんでした。後で再試行してください",
  "inbox.failure.rejected": "プラットフォームがメッセージを拒否しました",
  "inbox.attachment": "[顧客がファイルかスタンプを送りました]",
  "inbox.attachmentPreview": "[添付ファイル]",
  "inbox.fileNotKept.Unsupported":
    "保存されていません: この種類のファイルはここでは開けません",
  "inbox.fileNotKept.TooLarge": "保存されていません: 10 MB を超えています",
  "inbox.fileNotKept.Failed": "保存されていません: ダウンロードに失敗しました",
  "inbox.fileKind.photo": "写真",
  "inbox.fileKind.file": "ファイル",
  "inbox.fileKind.sticker": "スタンプ",
  "inbox.fileKind.video": "動画",
  "inbox.fileKind.audio": "音声",
  "inbox.fileKind.voice": "ボイスメッセージ",
  "inbox.handoff.agentAsked": "エージェントが担当者に引き継ぎました",
  "inbox.handoff.empty": "エージェントが回答しませんでした",
  "inbox.handoff.noModel": "エージェントに回答用のモデルがありません",
  "inbox.handoff.allowance": "チャネルを接続した人の AI 利用枠を使い切りました",
  "inbox.handoff.ownerAccess":
    "チャネルを接続した人はもうエージェントを使えません",
  "inbox.handoff.agentUnavailable": "エージェントは利用できなくなりました",
  "inbox.handoff.retries": "何度か試してもエージェントが回答できませんでした",
  "inbox.handoff.failed": "エージェントが回答できませんでした（{code}）",
  "inbox.note.tookOver": "{name} が引き継ぎました",
  "inbox.note.returned": "{name} がエージェントに戻しました",
  "inbox.note.closed": "{name} が会話をクローズしました",
  "inbox.handoff.pageReply": "ページの受信箱から返信がありました",
  "inbox.author.page": "ページの受信箱",
  "inbox.customerFallback": "{app} の顧客 …{ref}",
  "nav.auditLogs": "監査ログ",
  "profile.title": "プロフィール",
  "profile.fullName": "氏名",
  "profile.unknownUser": "認証済みユーザー",
  "profile.saved": "プロフィールを更新しました。",
  "profile.saveFailed": "プロフィールを更新できませんでした。",
  "profile.passwordTitle": "パスワードを変更",
  "profile.passwordDescription":
    "現在のパスワードを使って新しいパスワードを設定します。",
  "profile.currentPassword": "現在のパスワード",
  "profile.newPassword": "新しいパスワード",
  "profile.changePassword": "パスワードを変更",
  "profile.passwordLength": "新しいパスワードは8文字以上にしてください。",
  "profile.passwordSaved": "パスワードを変更しました。",
  "profile.passwordFailed": "パスワードを変更できませんでした。",
  "profile.signOutTitle": "このセッションを終了",
  "profile.signOutDescription":
    "このデバイスでLumoraからサインアウトします。戻るには再度サインインが必要です。",
  "tenants.title": "テナント管理",
  "tenants.subtitle":
    "テナントの識別情報、アクセスモード、ブランド、関連レコードを確認します。",
  "tenants.createDescription":
    "テナント名を決め、サインアップできる対象と、テナントを開くドメインを追加します。",
  "tenants.loading": "現在のテナントを解決中…",
  "tenants.loadFailed": "現在のテナントを解決できませんでした。",
  "tenants.resolveFallback":
    "このホストは有効なテナントに割り当てられていません。アカウントで選択中のテナントを表示しています。",
  "tenants.retry": "再試行",
  "tenants.host": "現在のホスト",
  "tenants.primaryDomain": "プライマリドメイン",
  "tenants.tenantId": "テナントID",
  "tenants.notConfigured": "未設定",
  "tenants.membershipUnavailable":
    "バックエンドから有効なテナントメンバーシップが返されませんでした。",
  "tenants.membershipsTitle": "所属テナント",
  "tenants.membershipsDescription":
    "バックエンドが返した有効なメンバーシップ間だけ切り替えます。",
  "tenants.current": "現在",
  "tenants.switch": "切り替え",
  "tenants.search": "テナントを検索",
  "tenants.listTitle": "テナント",
  "tenants.overview": "概要",
  "tenants.backToList": "テナント一覧に戻る",
  "tenants.listEmpty": "検索条件に一致するテナントはありません。",
  "tenants.emptyTitle": "テナントが選択されていません",
  "tenants.emptyDescription":
    "一覧からテナントを選択するか、新しく作成してください。",
  "tenants.edit": "テナントを編集",
  "tenants.activate": "有効化",
  "tenants.deactivate": "無効化",
  "tenants.accessPublicHelp": "設定済みのドメインから誰でも登録できます。",
  "tenants.accessPrivateHelp":
    "有効なメンバーシップを持つユーザーのみログインできます。",
  "tenants.registrationPrivate":
    "このテナントはプライベートです。アクセスが必要な場合は管理者にお問い合わせください。",
  "tenants.registrationUnavailable":
    "このホストは有効なパブリックテナントに割り当てられていないため、登録できません。",
  "tenants.resolvingTenant": "テナントのアクセス権を確認中…",
  "tenants.validationFailed":
    "テナント情報を確認して、もう一度お試しください。",
  "tenants.saveFailed": "テナントを保存できませんでした。",
  "tenants.tenantCreated": "テナントを作成しました。",
  "tenants.tenantUpdated": "テナントを更新しました。",
  "tenants.tenantDeactivated": "テナントを無効化しました。",
  "tenants.domainSection": "ドメイン",
  "tenants.addDomain": "ドメインを追加",
  "tenants.hostName": "ホスト名",
  "tenants.domainEmpty": "ドメインは設定されていません。",
  "tenants.domainAdded": "ドメインを追加しました。",
  "tenants.domainUpdated": "ドメインを更新しました。",
  "tenants.domainRemoved": "ドメインを削除しました。",
  "tenants.domainSaveFailed": "ドメインを保存できませんでした。",
  "tenants.removeDomain": "ドメインを削除",
  "tenants.primary": "プライマリ",
  "tenants.setPrimary": "プライマリに設定",
  "tenants.membersSection": "メンバーシップ",
  "tenants.addMember": "メンバーを追加",
  "tenants.accountDeactivated": "アカウント無効",
  "tenants.membersAdded": "{count}人を追加しました。",
  "tenants.addMembersCount": "{count}件を追加",
  "tenants.noCandidates": "アカウントが見つかりません。",
  "tenants.searchAccounts": "名前またはメールでアカウントを検索…",
  "tenants.addPeople": "ユーザーを追加",
  "tenants.memberEmail": "既存ユーザーのメールアドレス",
  "tenants.memberEmpty": "メンバーシップは設定されていません。",
  "tenants.memberAdded": "メンバーを追加しました。",
  "tenants.memberUpdated": "メンバーシップを更新しました。",
  "tenants.memberRemoved": "メンバーを削除しました。",
  "tenants.memberSaveFailed": "メンバーシップを更新できませんでした。",
  "tenants.invited": "招待済み",
  "tenants.suspended": "一時停止中",
  "tenants.removed": "削除済み",
  "tenants.defaultTenant": "既定",
  "tenants.makeDefault": "既定に設定",
  "tenants.suspend": "一時停止",
  "tenants.activateMember": "メンバーシップを有効化",
  "tenants.removeMember": "メンバーを削除",
  "tenants.pendingVerification": "ユーザーのメール確認を待っています。",
  "tenants.verified": "確認済み",
  "tenants.unverified": "未確認",
  "tenants.confirmDeactivateTitle": "テナントを無効化しますか？",
  "tenants.confirmDeactivateDescription":
    "再有効化されるまで、ログインとテナントへのアクセスを禁止します。",
  "tenants.confirmDeactivate": "テナントを無効化",
  "tenants.create": "テナントを作成",
  "tenants.name": "名前",
  "tenants.slug": "スラッグ",
  "tenants.displayName": "表示名",
  "tenants.description": "説明",
  "tenants.accessMode": "アクセスモード",
  "tenants.logo": "テナントロゴ",
  "tenants.logoContainer": "ロゴのBlobコンテナー",
  "tenants.logoBlobName": "ロゴのBlob名",
  "tenants.primaryColor": "メインカラー",
  "tenants.metadata": "Metadata JSON",
  "tenants.metadataHint":
    "テナントmetadataとして保存する任意のJSONオブジェクトです。",
  "tenants.agentTab": "エージェント",
  "tenants.agentLoading": "エージェント設定を読み込み中…",
  "tenants.agentLoadFailed": "エージェント設定を読み込めませんでした。",
  "tenants.agentRetry": "再試行",
  "tenants.agentSaveFailed": "保存できませんでした。もう一度お試しください。",
  "tenants.agentCategories": "エージェントのカテゴリ",
  "tenants.agentCategoriesHint":
    "このテナントのエージェントを分類するカテゴリです。表示順に並びます。",
  "tenants.agentNoCategories":
    "カテゴリがありません。エージェントは未分類になります。",
  "tenants.agentCategoryName": "カテゴリ名",
  "tenants.agentCount": "{count} 件のエージェント",
  "tenants.agentNew": "新規",
  "tenants.agentMoveUp": "上へ移動",
  "tenants.agentMoveDown": "下へ移動",
  "tenants.agentNewCategory": "新しいカテゴリ名",
  "tenants.agentAdd": "追加",
  "tenants.agentRemovedWarning": "{count} 件のエージェントが未分類になります。",
  "tenants.agentUnsaved": "未保存の変更があります。",
  "tenants.agentDiscard": "変更を破棄",
  "tenants.agentSaveCategories": "カテゴリを保存",
  "tenants.agentFunctions": "関数ツール",
  "tenants.agentFunctionsHint":
    "このテナントのエージェントが呼び出せるツールです。ここでオフにしたツールはエージェントに残りますが、使われなくなります。",
  "tenants.agentNoFunctions": "提供されているツールはありません。",
  "tenants.agentAllowAll": "後から追加されるものも含め、すべてのツールを許可",
  "tenants.agentNoToolsWarning":
    "ツールを選択しないと、エージェントは指示だけで回答します。",
  "tenants.agentFunctionsUnsaved": "未保存の変更があります。",
  "tenants.agentSaveFunctions": "ツールを保存",
  "tenants.agentTooMany": "テナントのカテゴリは最大 50 件です。",
  "tenants.agentNameInvalid": "各カテゴリには 60 文字以内の名前が必要です。",
  "tenants.agentNameDuplicate": "カテゴリ名は重複できません。",
  "agents.categoryNone": "カテゴリなし",
  "agents.functionNotOffered": "提供終了",
  "nav.departments": "部署",
  "nav.emailTemplates": "メールテンプレート",
  "profile.avatar": "プロフィール画像",
  "branding.upload": "画像をアップロード",
  "branding.replace": "置き換え",
  "branding.remove": "削除",
  "branding.avatarHint": "PNG、JPEG、WebP。表示する部分を選べます。",
  "branding.logoHint": "PNG、JPEG、WebP（背景透過がおすすめ）。",
  "branding.unsupported": "PNG、JPEG、WebP の画像を選んでください。",
  "branding.crop.title": "画像を調整",
  "branding.crop.description":
    "ドラッグして画像を動かし、スライダーで拡大します。円の中がほかの人に表示されます。",
  "branding.crop.area":
    "画像の範囲。矢印キーで移動し、+ または − で拡大・縮小します。",
  "branding.crop.zoom": "拡大",
  "branding.crop.zoomIn": "拡大",
  "branding.crop.zoomOut": "縮小",
  "branding.crop.save": "画像を保存",
  "branding.tooLarge": "縮小しても画像が大きすぎます（最大 1 MB）。",
  "branding.uploadFailed": "画像をアップロードできませんでした。",
  "branding.removeFailed": "画像を削除できませんでした。",
  "tenants.hostNames": "ホスト名",
  "tenants.hostNamesHelp":
    "このワークスペースを開くアドレス（例：localhost とステージング）。最初のものがプライマリです。後から「ドメイン」で追加できます。",
  "tenants.hostNamesInvalid":
    "ホスト名は staging.example.com や localhost の形式にしてください。",
  "tenants.primaryIs": "プライマリ: {host}",
  "tenants.emailLanguage": "メールの言語",
  "tenants.emailLanguageHelp":
    "テンプレートが翻訳されていればこの言語、なければ英語でメールを送ります。",
  "departments.subtitle":
    "ワークスペースのメンバーを部署に分けます。1 人が複数の部署に所属できます。",
  "departments.create": "部署を追加",
  "departments.createTitle": "部署を追加",
  "departments.editTitle": "部署を編集",
  "departments.editorDescription": "部署は他の部署の下に何階層でも置けます。",
  "departments.name": "名前",
  "departments.nameRequired": "名前を入力してください。",
  "departments.parent": "親部署",
  "departments.topLevel": "なし（最上位）",
  "departments.description": "説明",
  "departments.saveFailed": "部署を保存できませんでした。",
  "departments.saved": "部署を保存しました。",
  "departments.deleted": "部署を削除しました。",
  "departments.deleteFailed": "部署を削除できませんでした。",
  "departments.deleteHint":
    "{count} 件の所属が解除されます。メンバーはワークスペースに残ります。この部署に共有されているエージェント、オントロジー、サポートのルールは共有されなくなります。",
  "departments.deleteHasChildren": "先に下位部署を移動または削除してください",
  "departments.edit": "編集",
  "departments.addChild": "下位部署を追加",
  "departments.addMembers": "メンバーを追加",
  "departments.addMembersTitle": "{name} にメンバーを追加",
  "departments.addMembersDescription":
    "ワークスペースのメンバーを検索して、必要なだけ選択します。",
  "departments.addCount": "{count} 人を追加",
  "departments.addFailed": "メンバーを追加できませんでした。",
  "departments.membersAdded": "{count} 人を追加しました。",
  "departments.searchPeople": "名前またはメールで検索",
  "departments.searchMembers": "メンバーを検索",
  "departments.selected": "選択したメンバー",
  "departments.unselect": "選択解除",
  "departments.noMatches": "検索に一致する人はいません。",
  "departments.everyoneAdded":
    "全員がすでに部署に所属しています。異動させるには上のスイッチをオンにします。",
  "departments.noMembers": "この部署にはまだ誰もいません。",
  "departments.empty": "部署はまだありません。",
  "departments.startHint":
    "最初の部署を作成して、メンバーをグループ分けしましょう。",
  "departments.loadFailed": "部署を読み込めませんでした。",
  "departments.retry": "再試行",
  "departments.memberCount": "メンバー {count} 人",
  "departments.childCount": "下位部署 {count}",
  "departments.person": "メンバー",
  "departments.addedAt": "追加日",
  "departments.removeMember": "部署から外す",
  "departments.removeConfirm":
    "{person} が {name} から外れます。ワークスペースと他の部署には残ります。",
  "departments.remove": "外す",
  "departments.removeFailed": "このメンバーを外せませんでした。",
  "emailTemplates.subtitle":
    "Lumora が送るすべてのメールを、言語ごと・このワークスペース独自の版と合わせて管理します。",
  "emailTemplates.scope": "対象",
  "emailTemplates.scopeTenant": "このワークスペース",
  "emailTemplates.scopeDefault": "プラットフォーム既定",
  "emailTemplates.scopeTenantHint":
    "ここでの変更はこのワークスペースだけに適用されます。変更していない言語はプラットフォーム既定を使います。",
  "emailTemplates.scopeDefaultHint":
    "独自の版がないすべてのワークスペースで使われる既定です。",
  "emailTemplates.search": "テンプレートを検索",
  "emailTemplates.template": "テンプレート",
  "emailTemplates.languages": "言語",
  "emailTemplates.status": "状態",
  "emailTemplates.lastModified": "最終更新",
  "emailTemplates.open": "開く",
  "emailTemplates.noMatches": "検索に一致するテンプレートはありません。",
  "emailTemplates.loadFailed": "メールテンプレートを読み込めませんでした。",
  "emailTemplates.retry": "再試行",
  "emailTemplates.customisedCount": "{count} 言語をカスタマイズ",
  "emailTemplates.draftCount": "未公開の下書き {count} 件",
  "emailTemplates.usesDefault": "プラットフォーム既定を使用",
  "emailTemplates.usesBuiltIn": "組み込みの内容を使用",
  "emailTemplates.unpublishedChanges": "未公開の変更あり",
  "emailTemplates.state.BuiltIn": "組み込み",
  "emailTemplates.state.Inherited": "既定",
  "emailTemplates.state.Draft": "下書き",
  "emailTemplates.state.Published": "公開済み",
  "emailTemplates.back": "メールテンプレートに戻る",
  "emailTemplates.useDefault": "既定に戻す",
  "emailTemplates.useDefaultHint":
    "このワークスペースの {language} 版と履歴が削除され、プラットフォーム既定に戻ります。",
  "emailTemplates.usingDefault": "この言語は既定に戻りました。",
  "emailTemplates.discard": "破棄",
  "emailTemplates.saveDraft": "下書きを保存",
  "emailTemplates.publish": "公開",
  "emailTemplates.draftSaved": "下書きを保存しました。",
  "emailTemplates.published": "公開しました。新しいメールはこの版を使います。",
  "emailTemplates.draftDiscarded": "下書きを破棄しました。",
  "emailTemplates.restored":
    "その版を下書きに戻しました。使うには公開してください。",
  "emailTemplates.saveFailed": "テンプレートを保存できませんでした。",
  "emailTemplates.unsaved": "未保存の変更",
  "emailTemplates.workspaceLanguage":
    "このワークスペースのメールは、翻訳があれば{language}で送られます。",
  "emailTemplates.languageHint":
    "メールはワークスペースのメール言語（翻訳がなければ英語）で送られます。",
  "emailTemplates.tabContent": "内容",
  "emailTemplates.tabPreview": "プレビューとテスト",
  "emailTemplates.tabVersions": "バージョン履歴",
  "emailTemplates.inheritedHint":
    "この言語はプラットフォーム既定を使っています。保存するとこのワークスペース独自の版になります。",
  "emailTemplates.builtInHint":
    "この言語は Lumora 組み込みの内容を使っています。",
  "emailTemplates.subject": "件名",
  "emailTemplates.preheader": "プリヘッダー",
  "emailTemplates.preheaderHint":
    "受信トレイで件名の後に表示される一文。空の場合は本文の冒頭が表示されます。",
  "emailTemplates.body": "本文",
  "emailTemplates.bodyHint":
    "本文のみ。共通レイアウトがページ、カード、ワークスペース名、フッターを追加します。",
  "emailTemplates.unknownVariables": "このメールの変数ではありません: {names}",
  "emailTemplates.missingVariables": "メールに {names} を含めてください",
  "emailTemplates.variables": "変数",
  "emailTemplates.clickToInsert": "クリックで挿入",
  "emailTemplates.mustAppear": "メールに必須",
  "emailTemplates.required": "常に値あり",
  "emailTemplates.optional": "任意",
  "emailTemplates.desktop": "デスクトップ",
  "emailTemplates.mobile": "モバイル",
  "emailTemplates.rerender": "再描画",
  "emailTemplates.previewTitle": "メールのプレビュー",
  "emailTemplates.previewHint":
    "実際の送信と同じ処理で、右のサンプルデータを使って表示しています。",
  "emailTemplates.previewFailed": "プレビューを表示できませんでした。",
  "emailTemplates.sendTest": "テスト送信",
  "emailTemplates.recipients": "宛先",
  "emailTemplates.addAddress": "アドレスを追加…",
  "emailTemplates.testHint":
    "最大 5 件。テストはサンプルデータを使った実際のメールで、[Test] が付きます。",
  "emailTemplates.deliveryNotConfigured":
    "このサーバーではメール送信が設定されていないため、テスト送信できません。プレビューは使えます。",
  "emailTemplates.sendTestButton": "テスト送信",
  "emailTemplates.testSent": "{count} 件のアドレスに送信しました。",
  "emailTemplates.testFailed": "テストを送信できませんでした。",
  "emailTemplates.sampleData": "サンプルデータ",
  "emailTemplates.noVersions": "この言語の公開版はまだありません。",
  "emailTemplates.version": "バージョン",
  "emailTemplates.publishedBy": "公開者",
  "emailTemplates.current": "使用中",
  "emailTemplates.restoreToDraft": "下書きに戻す",
  "tenants.language.en": "英語",
  "emailTemplates.language.en": "英語",
  "tenants.language.vi": "ベトナム語",
  "emailTemplates.language.vi": "ベトナム語",
  "tenants.language.ja": "日本語",
  "emailTemplates.language.ja": "日本語",
  "tenants.language.ko": "韓国語",
  "emailTemplates.language.ko": "韓国語",
  "tenants.language.zh": "中国語",
  "emailTemplates.language.zh": "中国語",
  "emailTemplates.event.userInvited": "ワークスペースへの招待",
  "emailTemplates.event.emailVerification": "メール確認コード",
  "emailTemplates.event.passwordReset": "パスワード再設定コード",
  "departments.includeAssigned": "他の部署の人も表示（異動させる場合）",
  "departments.currentlyIn": "所属: {name}",
  "departments.willTransfer":
    "{count} 人が {name} に異動し、現在の部署から外れます。",
  "departments.membersAddedMoved":
    "{count} 人を追加し、{moved} 人を異動しました。",
  "departments.transfer": "別の部署へ異動",
  "departments.transferTitle": "{person} を異動",
  "departments.transferDescription":
    "1 人が所属できる部署は 1 つです。{name} から外れます。",
  "departments.transferTo": "異動先",
  "departments.chooseDepartment": "部署を選択",
  "departments.noOtherDepartments": "他の部署はまだありません。",
  "departments.transferFailed": "異動できませんでした。",
  "departments.transferred": "{person} を {name} に異動しました。",
  "tenants.members": "メンバー",
  "tenants.agents": "エージェント",
  "tenants.domains": "ドメイン",
  "tenants.jobs": "ジョブ",
  "tenants.deleteBlocked":
    "関連レコードがあるため削除できません: メンバー {members}、エージェント {agents}、ドメイン {domains}、ジョブ {jobs}。",
  "tenants.deleteTitle": "テナントを削除しますか？",
  "tenants.deleteConfirm": "このワークスペースから{name}を削除しますか？",
  "tenants.deleteReady": "このワークスペースに関連レコードはありません。",
  "tenants.invalidMetadata": "Metadataは有効なJSONである必要があります。",
  "tenants.saved":
    "テナント管理が有効になるまで、変更はこのワークスペース内に保持されます。",
  "tenants.updated": "更新",
  "tenants.slugExists": "このスラッグはすでに使用されています。",
  "agents.knowledgeFiles": "ナレッジファイル",
  "agents.knowledgeDescription":
    "このエージェントが参照するファイルを追加します。",
  "agents.uploadFiles": "ファイルをアップロード",
  "agents.fileTypes": "PDF、Word、PowerPoint、Markdown、TXT、JSON",
  "agents.fileUploadApiNote":
    "ファイルは非公開で保存され、Microsoft Foundry がインデックスを作成してから検索できます。",
  "agents.knowledgeArchived":
    "アーカイブ済みのエージェントにはナレッジファイルを追加できません。追加するにはエージェントを復元してください。",
  "agents.fileUploadQueued":
    "ファイルをアップロードしました。Foundry がインデックスを作成しています。",
  "agents.fileUploadFailed": "ファイルをアップロードできませんでした。",
  "agents.fileListFailed": "ナレッジファイルの状態を読み込めませんでした。",
  "agents.knowledgeDelete": "削除",
  "agents.knowledgeDeleteNamed": "{name} をエージェントのナレッジから削除",
  "agents.knowledgeDeleteTitle": "ナレッジファイルを削除",
  "agents.knowledgeDeleteConfirm":
    "エージェントはこのファイルを検索しなくなります。チャットに添付されたファイルはそのまま残ります。",
  "agents.knowledgeDeleteWhileIndexing":
    "インデックス作成が終わってから削除してください。",
  "agents.knowledgeDeleteFailed":
    "ファイルをエージェントのナレッジから削除できませんでした。",
  "agents.noFiles": "ナレッジファイルはありません。",
  "agents.fileStatusUploaded": "アップロード済み",
  "agents.fileStatusQueued": "待機中",
  "agents.fileStatusIngesting": "インデックス作成中",
  "agents.fileStatusIndexed": "チャットで利用可能",
  "agents.fileStatusFailed": "インデックス作成に失敗",
  "agents.fileStatusDeleted": "削除済み",
  "agents.fileFailure.upload":
    "Microsoft Foundry がファイルを受け付けませんでした。管理者が Foundry のアクセス権を確認してから、もう一度アップロードしてください。",
  "agents.fileFailure.indexing":
    "Foundry がファイルの内容を読み取れませんでした。ファイルを確認して、もう一度アップロードしてください。",
  "agents.fileFailure.timeout":
    "インデックス作成に時間がかかりすぎました。もう一度アップロードしてください。",
  "agents.fileFailure.notConfigured":
    "Microsoft Foundry への接続が設定されていません。管理者に連絡してください。",
  "agents.fileFailure.storeNotReady":
    "エージェントのナレッジストアの準備ができていません。数分後にもう一度お試しください。",
  "agents.fileFailure.unsupportedAgent":
    "この種類のエージェントはナレッジファイルを使用しません。",
  "agents.fileFailure.fileMissing":
    "保存されたファイルが見つかりません。もう一度アップロードしてください。",
  "agents.fileFailure.unknown":
    "ファイルのインデックスを作成できませんでした。ファイルを削除して、もう一度アップロードしてください。",
  "agents.viewFile": "ファイルを表示",
  "agents.renameFile": "ファイル名を変更",
  "agents.deleteFile": "ファイルを削除",
  "agents.fileName": "ファイル名",
  "agents.fileQueued": "ローカルファイル",
  "notifications.title": "通知",
  "notifications.subtitle":
    "アカウントに関する更新とアクティビティを確認できます。",
  "notifications.all": "すべて",
  "notifications.approvalRequestedTitle": "承認の依頼: {summary}",
  "notifications.approvalRequestedBody":
    "{person} が {pack} でこの実行を依頼しました。パックのアクションタブで承認または却下してください。",
  "notifications.approvalApprovedTitle": "承認済み: {summary}",
  "notifications.approvalApprovedBody":
    "{person} が {pack} でのあなたの依頼を承認しました。",
  "notifications.approvalRejectedTitle": "却下: {summary}",
  "notifications.approvalRejectedBody":
    "{person} が {pack} でのあなたの依頼を却下しました。",
  "notifications.unread": "未読",
  "notifications.markAllRead": "すべて既読にする",
  "notifications.markRead": "既読にする",
  "notifications.empty": "この表示に通知はありません。",
  "notifications.loadFailed": "通知を読み込めませんでした。",
  "notifications.welcomeTitle": "Lumoraへようこそ",
  "notifications.welcomeBody":
    "アカウントの準備ができました。学習ワークスペースをご利用ください。",
  "notifications.seeMore": "もっと見る",
  "notifications.loadMore": "さらに読み込む",
  "notifications.showingCount": "全{total}件中{loaded}件を表示",
  "notifications.preferencesTitle": "通知設定",
  "notifications.preferencesDescription":
    "今後の通知を受け取るチャンネルを選択します。",
  "audit.title": "監査ログ",
  "audit.subtitle":
    "このワークスペースのシステム活動と決済監査履歴を確認します。",
  "audit.loadFailed": "監査ログを読み込めませんでした。",
  "audit.retry": "再試行",
  "audit.invalidDates": "終了日は開始日以降にしてください。",
  "audit.source": "ログソース",
  "audit.source.all": "すべてのソース",
  "audit.source.system": "システム監査",
  "audit.source.payment": "決済監査",
  "audit.outcome": "結果",
  "audit.outcome.all": "すべての結果",
  "audit.outcome.succeeded": "成功",
  "audit.outcome.failed": "失敗",
  "audit.outcome.denied": "拒否",
  "audit.outcome.pending": "保留中",
  "audit.search": "実行者、操作、entity、correlation IDを検索",
  "audit.dateFrom": "開始日",
  "audit.dateTo": "終了日",
  "audit.clearFilters": "フィルターをクリア",
  "audit.systemCount": "システムイベント",
  "audit.paymentCount": "決済イベント",
  "audit.exceptionCount": "失敗または拒否",
  "audit.timestamp": "日時",
  "audit.actor": "実行者",
  "audit.action": "操作",
  "audit.entity": "対象",
  "audit.result": "結果",
  "audit.correlation": "Correlation ID",
  "audit.details": "詳細を表示",
  "audit.noResults": "条件に一致する監査ログはありません。",
  "audit.systemActor": "システム / 匿名",
  "audit.tenantId": "Tenant ID",
  "audit.userId": "User ID",
  "audit.entityType": "Entity種別",
  "audit.entityId": "Entity ID",
  "audit.ipAddress": "IPアドレス",
  "audit.userAgent": "User agent",
  "audit.metadata": "Metadata",
  "audit.paymentId": "Payment ID",
  "audit.idempotencyKey": "Idempotency key",
  "audit.fromStatus": "変更前の状態",
  "audit.toStatus": "変更後の状態",
  "audit.message": "メッセージ",
  "audit.detailTitle": "監査ログの詳細",
  "audit.recordId": "監査ログID",
  "audit.schemaSystem": "AuditLogEntityの項目",
  "audit.schemaPayment": "PaymentAuditLogEntityの項目",
  "audit.paymentStatus.pending": "保留中",
  "audit.paymentStatus.succeeded": "成功",
  "audit.paymentStatus.failed": "失敗",
  "common.close": "閉じる",
  "nav.aiModels": "AIモデル",
  "aiModels.eyebrow": "AI運用",
  "aiModels.title": "モデルデプロイカタログ",
  "aiModels.subtitle":
    "エージェントが選択できるよう、既存のMicrosoft Foundryデプロイを登録します。",
  "aiModels.add": "デプロイを追加",
  "aiModels.loading": "モデルデプロイを読み込み中…",
  "aiModels.loadFailed": "モデルデプロイを読み込めませんでした。",
  "aiModels.retry": "再試行",
  "aiModels.empty":
    "モデルデプロイはまだありません。AIプロジェクトで設定したFoundryデプロイを追加してください。",
  "aiModels.saved": "モデルデプロイを保存しました。",
  "aiModels.saveFailed": "モデルデプロイを保存できませんでした。",
  "aiModels.statusSaved": "モデルデプロイの状態を更新しました。",
  "aiModels.statusSaveFailed": "モデルデプロイの状態を変更できませんでした。",
  "aiModels.validationFailed": "値を確認してもう一度お試しください。",
  "aiModels.filters": "カタログフィルター",
  "aiModels.filterDescription": "共有Foundryデプロイカタログを絞り込みます。",
  "aiModels.count": "件のデプロイ",
  "aiModels.all": "すべて",
  "aiModels.allTypes": "すべての種類",
  "aiModels.enabledFilter": "有効状態",
  "aiModels.visibleToAdmins": "管理者に表示",
  "aiModels.visibleToUsers": "ユーザーに表示",
  "aiModels.visible": "表示",
  "aiModels.hidden": "非表示",
  "aiModels.enabled": "有効",
  "aiModels.disabled": "無効",
  "aiModels.default": "既定",
  "aiModels.agentSelectable": "エージェントチャットモデル",
  "aiModels.systemInternal": "システム / 内部",
  "aiModels.view": "詳細を表示",
  "aiModels.enable": "有効化",
  "aiModels.disable": "無効化",
  "aiModels.yes": "はい",
  "aiModels.no": "いいえ",
  "aiModels.notAvailable": "未提供",
  "aiModels.adminsShort": "管理者",
  "aiModels.usersShort": "ユーザー",
  "aiModels.name": "名前",
  "aiModels.displayName": "表示名",
  "aiModels.typeLabel": "モデル種別",
  "aiModels.provider": "プロバイダー",
  "aiModels.modelName": "モデル名",
  "aiModels.deploymentName": "デプロイ名",
  "aiModels.deploymentNameHint":
    "Microsoft Foundryで作成済みのデプロイ名を正確に入力してください。",
  "aiModels.region": "リージョン",
  "aiModels.version": "バージョン",
  "aiModels.modelAndDeployment": "モデル / デプロイ",
  "aiModels.regionAndVersion": "リージョン / バージョン",
  "aiModels.status": "状態",
  "aiModels.visibility": "表示範囲",
  "aiModels.createdAt": "作成日時",
  "aiModels.updatedAt": "更新日時",
  "aiModels.isDefault": "既定のデプロイ",
  "aiModels.isEnabled": "有効",
  "aiModels.enabledManagedSeparately": "有効状態は専用操作で管理します",
  "aiModels.identitySection": "デプロイ情報",
  "aiModels.visibilitySection": "状態と表示",
  "aiModels.metadataSection": "カタログメタデータ",
  "aiModels.capabilities": "機能",
  "aiModels.noCapabilities": "機能フラグなし",
  "aiModels.embeddingSystemHint":
    "Embeddingデプロイは知識/RAGで使用するシステム内部モデルです。エージェントのチャットモデルには選択できません。",
  "aiModels.advancedOptions": "高度なカタログ設定",
  "aiModels.optionalFields": "任意のカタログ項目",
  "aiModels.maxInputTokens": "最大入力トークン",
  "aiModels.maxOutputTokens": "最大出力トークン",
  "aiModels.pricingMetadata": "料金メタデータJSON",
  "aiModels.pricingAdvanced": "高度な料金メタデータ",
  "aiModels.pricingMetadataHint":
    "任意の高度なメタデータです。必要な場合のみ料金情報をJSONで入力してください。デプロイ登録に必須ではありません。",
  "aiModels.modelId": "モデル ID",
  "aiModels.deployment": "デプロイ",
  "aiModels.deploymentHint": "Microsoft Foundry 上の正確なデプロイ名です。",
  "aiModels.reasoningEffort": "推論の強さ",
  "aiModels.reasoningDefault": "モデルの既定",
  "aiModels.reasoningClear": "推論の強さをクリア",
  "aiModels.reasoningHint":
    "推論モデル専用です。設定すると、エージェントは temperature を送信しません。",
  "aiModels.reasoningWarning":
    "受け付けるレベルはモデルごとに異なり、エージェントのツールと併用できないものもあります。Minimal は［ファイルとコード］や［ウェブ検索］があると失敗します。誤ったレベルではチャットに回答を完了できない旨だけが表示されます。迷う場合はモデルの既定のままにしてください。",
  "aiModels.reasoningSummaryHint":
    "思考の要約の表示は推論モデルでのみ有効にしてください。他のモデルはリクエストを拒否し、チャットが失敗することがあります。",
  "aiModels.reasoning.None": "なし",
  "aiModels.reasoning.Minimal": "最小",
  "aiModels.reasoning.Low": "低",
  "aiModels.reasoning.Medium": "中",
  "aiModels.reasoning.High": "高",
  "aiModels.reasoning.XHigh": "最高",
  "aiModels.inputPrice": "入力 (USD / 100万トークン)",
  "aiModels.cachedInputPrice": "キャッシュ入力 (USD / 100万トークン)",
  "aiModels.outputPrice": "出力 (USD / 100万トークン)",
  "aiModels.pricingSection": "料金",
  "aiModels.pricingHint":
    "プロバイダーの料金表の価格を入力します。利用コストの見積もりに使います。キャッシュ入力が空の場合は入力価格で計算します。",
  "aiModels.priceRequired": "入力と出力の価格を入力してください。",
  "aiModels.priceInvalid": "価格は 0〜10,000 の数値で、小数は 8 桁までです。",
  "aiModels.cachedAboveInput":
    "キャッシュ入力の価格は入力価格より高くできません。",
  "aiModels.priceColumn": "料金 / 100万トークン",
  "aiModels.priceInOut": "入力 {input} · 出力 {output}",
  "aiModels.unpriced": "未設定",
  "aiModels.statusSection": "種類と状態",
  "aiModels.metadata": "メタデータJSON",
  "aiModels.metadataHint":
    "追加の機能フラグ用の任意の JSON です。キー、トークン、パスワード、接続文字列は使えません。",
  "aiModels.invalidJson": "有効なJSONを入力してください。",
  "aiModels.secretsNotAllowed":
    "モデルメタデータにシークレットは入力できません。",
  "aiModels.createTitle": "モデルデプロイを追加",
  "aiModels.createDescription":
    "Microsoft Foundry に既にあるデプロイを追加して、エージェントで使えるようにします。",
  "aiModels.editTitle": "モデルデプロイを編集",
  "aiModels.editDescription":
    "デプロイの情報と料金を更新します。有効/無効は一覧から切り替えます。",
  "aiModels.detailsTitle": "AIモデルデプロイの詳細",
  "aiModels.capability.vision": "Vision",
  "aiModels.capability.tools": "Tools",
  "aiModels.capability.streaming": "Streaming",
  "aiModels.capability.jsonMode": "JSONモード",
  "aiModels.capability.audioInput": "音声入力",
  "aiModels.capability.audioOutput": "音声出力",
  "aiModels.type.chat": "Chat",
  "aiModels.type.embedding": "Embedding",
  "aiModels.type.image": "Image",
  "aiModels.type.transcription": "Transcription",
  "aiModels.type.textToSpeech": "Text to speech",
  "aiModels.type.realtimeAudio": "音声（リアルタイム）",
  "aiModels.type.moderation": "Moderation",
  "errors.forbiddenTitle": "アクセスが拒否されました",
  "errors.forbiddenDescription":
    "このページを表示する権限がありません。誤りと思われる場合は管理者に連絡してください。",
  "errors.notFoundTitle": "ページが見つかりません",
  "errors.notFoundDescription":
    "お探しのページは存在しないか、移動された可能性があります。",
  "errors.maintenanceTitle": "メンテナンス中です",
  "errors.maintenanceDescription":
    "現在、システムを改善しています。しばらくしてからもう一度お試しください。",
  "errors.maintenanceStatusUnavailable":
    "システム状態を一時的に取得できません。もう一度お試しください。",
  "errors.retry": "再試行",
  "errors.backDashboard": "ダッシュボードに戻る",
  "errors.startedAt": "開始",
  "errors.estimatedEndAt": "終了予定",
  "dashboard.welcome": "おかえりなさい、{name}さん",
  "dashboard.roles": "あなたのロール",
  "dashboard.retry": "再試行",
  "dashboard.more": "ほか{count}件",
  "dashboard.hint.total": "合計{count}件",
  "dashboard.view.label": "概要の表示切り替え",
  "dashboard.view.admin": "管理",
  "dashboard.view.member": "マイワークスペース",
  "dashboard.metric.agentsTotal": "エージェント",
  "dashboard.metric.agentsHint": "{count}件がチャット可能",
  "dashboard.metric.agentsFailed": "{count}件でプロビジョニングに失敗",
  "dashboard.metric.models": "有効なAIモデル",
  "dashboard.metric.modelsHint": "全{total}デプロイ中",
  "dashboard.metric.rolesHint": "{count}件が有効",
  "dashboard.metric.audit": "監査イベント",
  "dashboard.metric.auditAttention": "失敗または拒否 {count}件",
  "dashboard.metric.auditBreakdown": "システム{system}件 · 支払い{payment}件",
  "dashboard.agentStatus.title": "ステータス別エージェント",
  "dashboard.agentStatus.description":
    "各エージェントのライフサイクルの状況です。",
  "dashboard.agentStatus.empty": "エージェントはまだありません",
  "dashboard.agentStatus.emptyHint":
    "エージェントを作成すると、ここでライフサイクルを確認できます。",
  "dashboard.activity.description":
    "システムと支払いの最新の監査エントリです。",
  "dashboard.activity.empty": "アクティビティはまだありません",
  "dashboard.activity.emptyHint":
    "ワークスペースが使われると、監査エントリがここに表示されます。",
  "dashboard.users.description":
    "このワークスペースにアクセスできるユーザーです。",
  "dashboard.users.empty": "表示するユーザーはまだありません。",
  "dashboard.tenants.description": "管理できるワークスペースです。",
  "dashboard.tenants.empty": "表示するテナントはまだありません。",
  "dashboard.notifications.description": "アカウントの最新のお知らせです。",
  "dashboard.chat.title": "エージェントと話す",
  "dashboard.chat.description":
    "準備ができているエージェントとの会話を始めましょう。",
  "dashboard.chat.start": "チャットを開始",
  "dashboard.chat.metric": "チャット可能なエージェント",
  "users.views": "ユーザー表示",
  "users.view.accounts": "すべてのユーザー",
  "nav.ontology": "オントロジー",
  "agents.ontology": "このエージェントが読めるデータ (オントロジー)",
  "agents.ontologyDescription":
    "データに関する質問に答えるオントロジーを選びます。読み取りのみで、変更には人の確認が必要です。",
  "agents.ontologyVersion": "バージョン",
  "agents.ontologyLatest": "最新の公開版",
  "agents.ontologyLoadFailed":
    "オントロジーを読み込めませんでした。保存しても現在の選択は維持されます。",
  "agents.actionTypes": "エージェントが提案できるアクション",
  "agents.actionTypesHint":
    "エージェントがアクションを提案できる場合に使われます。提案は必ず人が確認します。",
  "agents.actionTypesAll": "このオントロジーのすべてのアクション",
  "agents.actionTypesLoadFailed":
    "パックのアクションを読み込めませんでした。保存しても現在の選択は変わりません。",
  "agents.ontologyUnavailable": "{name}（閲覧できません）",
  "ontology.title": "オントロジー",
  "ontology.area.label": "オントロジー領域",
  "ontology.area.ontologies": "オントロジー",
  "ontology.area.ontology": "オントロジー",
  "ontology.area.objectsDescription":
    "公開済みオントロジーのオブジェクトを、エージェントと同じように閲覧します。",
  "ontology.area.actionsDescription":
    "公開済みオントロジーのアクションタイプを実行し、依頼を承認し、アクションログを確認します。",
  "ontology.area.automationsDescription":
    "オブジェクトの変化に応じてアクションを実行したり外部を呼び出したりするオートメーションと、その連携。",
  "ontology.area.noPublishedPacks":
    "公開済みのオントロジーはまだありません。オントロジーのバージョンから公開してください。",
  "ontology.editPack": "オントロジーを編集",
  "ontology.visibility.private": "非公開",
  "ontology.visibility.shared": "共有中",
  "ontology.moreActions": "その他の操作",
  "ontology.list.title": "オントロジー一覧",
  "ontology.list.search": "オントロジーを検索…",
  "ontology.list.name": "名前",
  "ontology.list.noMatch": "一致するオントロジーはありません。",
  "ontology.description.page":
    "オントロジーはデータ (顧客、注文、メンバーなど) を記述し、エージェントが質問に答えられるようにします。開くとデータ、構造、使っているエージェントが見られます。",
  "ontology.description": "説明",
  "ontology.loading": "読み込み中…",
  "ontology.loadFailed": "オントロジーを読み込めませんでした。",
  "ontology.saveFailed": "変更を保存できませんでした。",
  "ontology.retry": "再試行",
  "ontology.close": "閉じる",
  "ontology.role.viewer": "閲覧者",
  "ontology.role.editor": "編集者",
  "ontology.role.owner": "オーナー",
  "ontology.newPack": "新しいパック",
  "ontology.newPackHint":
    "パックは空の下書きバージョンから始まります。定義を追加して公開します。",
  "ontology.packApiNameHint":
    "英字で始まる英数字とアンダースコア。後から変更できません。例: Estimates_Demo。",
  "ontology.noPacks": "オントロジーはまだありません。",
  "ontology.lumora.title": "Lumora の既定",
  "ontology.lumora.hint":
    "このオントロジーは Lumora に同梱されています。自由にカスタマイズできます。Lumora の更新は変更を保ち、いつでも既定に戻せます。",
  "ontology.lumora.follows":
    "Lumora の既定どおりです。Lumora の新しいバージョンは自動で適用されます。",
  "ontology.lumora.customized": "{count} 件が Lumora の既定と異なります。",
  "ontology.lumora.restore": "元に戻す",
  "ontology.lumora.restoreAll": "すべて元に戻す",
  "ontology.lumora.restored":
    "下書き v{number} で元に戻しました。公開すると使われます。",
  "ontology.lumora.restoredAll":
    "下書き v{number} で Lumora の既定に戻しました。公開すると使われます。",
  "ontology.lumora.updateAvailable": "Lumora に更新があります ({count} 件)。",
  "ontology.lumora.apply": "更新を適用",
  "ontology.lumora.applyHint":
    "変更は保たれます。あなたと Lumora の両方が変えた項目はあなたの内容を残し、確認用に一覧にします。結果は公開前の下書きです。",
  "ontology.lumora.applied":
    "更新を下書き v{number} に統合しました。確認してから公開してください。",
  "ontology.lumora.conflicts":
    "{count} 件はあなたと Lumora の両方が変更しました。あなたの内容を残しました。公開前に確認してください。",
  "ontology.lumora.change.added": "追加",
  "ontology.lumora.change.changed": "変更",
  "ontology.lumora.change.removed": "削除",
  "ontology.lumora.item.spec": "運用仕様",
  "ontology.lumora.item.imports": "インポートしたオントロジー",
  "ontology.lumora.draftNote":
    "下書きがあります。公開または破棄するまで、下書きを既定と比較しています。",
  "ontology.pack.tab.overview": "概要",
  "ontology.pack.tab.data": "データ",
  "ontology.pack.tab.structure": "構造",
  "ontology.pack.tab.advanced": "詳細設定",
  "ontology.pack.advanced.sources": "データソース",
  "ontology.pack.advanced.more": "関数と仕様",
  "ontology.pack.viewingDraft": "下書き v{number} を表示中",
  "ontology.pack.viewingVersion": "v{number} を表示中",
  "ontology.pack.noDescription": "説明はまだありません。",
  "ontology.pack.overview.status": "状態",
  "ontology.pack.overview.published":
    "エージェントはバージョン {number} を読んでいます ({date} 公開)。",
  "ontology.pack.overview.notPublished":
    "未公開です。公開するまでエージェントは読めません。",
  "ontology.pack.overview.draft":
    "下書き v{number} にはエージェントにまだ見えない変更があります。",
  "ontology.pack.overview.startEditing": "編集 (新しい下書き)",
  "ontology.pack.overview.agents": "このオントロジーを読むエージェント",
  "ontology.pack.overview.noAgents":
    "まだどのエージェントも読んでいません。エージェントの「関数とオントロジー」タブで選びます。",
  "ontology.pack.overview.types": "エージェントが答えられる内容 ({count})",
  "ontology.pack.overview.noTypes":
    "まだありません。データベースから作成するか、詳細設定 › データソースでモデルをアップロードしてください。",
  "ontology.pack.overview.fields": "{count} 項目",
  "ontology.pack.overview.seeData": "データを見る",
  "ontology.pack.overview.seeStructure": "構造",
  "ontology.pack.overview.sources": "読み取り元:",
  "ontology.pack.source.database": "データベース",
  "ontology.pack.source.file": "アップロードしたファイル",
  "ontology.pack.source.lumora": "Lumora",
  "ontology.pack.source.connector": "コネクタ",
  "ontology.pack.source.native": "Lumora で入力",
  "ontology.list.showArchived": "アーカイブ済みを表示 ({count})",
  "agents.ontologyNeedsQuery":
    "オブジェクト照会がオフのため、このエージェントはまだデータを読めません。",
  "agents.ontologyEnableQuery": "オブジェクト照会をオンにする",
  "agents.ontologyImports": "+ {name}",
  "agents.ontologyNoTypes":
    "このオントロジーにはまだデータの種類がありません。",
  "agents.ontologyEmpty": "共有されているオントロジーはまだありません。",
  "agents.ontologyConflict": "次のオントロジーは一緒に使えません:",
  "agents.ontologyTruncated":
    "説明がモデルに渡せる量を超えています。次はエージェントに一部だけ渡されます: {names}",
  "agents.ontologyAccessNote":
    "チャットする人は、共有されたオントロジーのデータだけを読めます (管理者はすべて)。",
  "agents.ontologyAccessLink": "オントロジーで共有",
  "ontology.database.button": "データベースから",
  "ontology.database.title": "データベースからオントロジーを作成",
  "ontology.database.hint":
    "記述するテーブルを選びます。Lumora はテーブルごとのオブジェクト型、外部キーからのリンク、クエリを含む下書きを作成します。秘密情報らしい列は除外されます。公開前に名前と説明を整えてください。",
  "ontology.database.none":
    "この組織にはデータベースが設定されていません。管理者がサーバー設定 (OntologyDatabases) で追加します。",
  "ontology.database.database": "データベース",
  "ontology.database.tables": "テーブル",
  "ontology.database.chosen": "{count} 件選択",
  "ontology.database.columns": "{count} 列",
  "ontology.database.sensitive": "秘密情報らしい列 {count} 件を除外します",
  "ontology.database.schemaFailed":
    "データベースのテーブルを読み取れませんでした。",
  "ontology.database.failed": "オントロジーを作成できませんでした。",
  "ontology.database.create": "下書きを作成",
  "ontology.system.badge": "Lumora",
  "ontology.system.hint":
    "Lumora に同梱され、Lumora 自身のレコードを直接読み取ります。ここでは変更できません。拡張するには自分のオントロジーにインポートしてください。",
  "ontology.imports.title": "インポートしたオントロジー",
  "ontology.imports.hint":
    "そのオブジェクト型とリンクはこのオントロジーと一緒に読み取られ、リンクできます。コピーはされず、ここでは変更できません。最大 5 件。",
  "ontology.imports.saved":
    "インポートを保存しました。下書きを検証して確認してください。",
  "ontology.imports.none":
    "インポートできる公開済みのオントロジーは他にありません。",
  "ontology.column.published": "公開版",
  "ontology.column.sharedWith": "共有先",
  "ontology.sharing.none": "未共有",
  "ontology.sharing.one": "1人",
  "ontology.sharing.many": "{count}人",
  "ontology.sharing.departmentMany": "{count}部署",
  "ontology.sharing.departmentOne": "1部署",
  "ontology.column.details": "詳細",
  "ontology.column.actions": "操作",
  "ontology.notPublished": "未公開",
  "ontology.versionLabel": "v{number}",
  "ontology.import": "インポート",
  "ontology.importTitle": "オントロジーパックをインポート",
  "ontology.importDescription":
    "lumora.ontology/v1 ファイルをインポートします。新しい下書きバージョンになり、公開済みバージョンは変わりません。",
  "ontology.ontologyFile": "オントロジーファイル（JSON）",
  "ontology.mappingFile": "マッピングファイル（任意、JSON）",
  "ontology.fileInvalid": "ファイルが JSON オブジェクトではありません。",
  "ontology.fileTooLarge": "ファイルが 2 MB を超えています。",
  "ontology.importFailed": "パックをインポートできませんでした。",
  "ontology.imported": "下書きバージョン {number} としてインポートしました。",
  "ontology.openPack": "パックを開く",
  "ontology.backToOntology": "オントロジー",
  "ontology.version": "バージョン",
  "ontology.noVersions":
    "このパックにはバージョンがありません。下書きを作成してください。",
  "ontology.status.draft": "下書き",
  "ontology.status.published": "公開済み",
  "ontology.status.archived": "アーカイブ済み",
  "ontology.newDraft": "新しい下書き",
  "ontology.validate": "検証",
  "ontology.publish": "公開",
  "ontology.published": "バージョン {number} を公開しました。",
  "ontology.publishConfirmTitle": "バージョン {number} を公開しますか？",
  "ontology.publishConfirmDescription":
    "公開したバージョンは変更できません。最新版を使うエージェントは次の回答から利用します。",
  "ontology.discardDraft": "下書きを破棄",
  "ontology.discardConfirmTitle": "この下書きを破棄しますか？",
  "ontology.discardConfirmDescription":
    "変更は削除されます。公開済みバージョンには影響しません。",
  "ontology.export": "エクスポート",
  "ontology.archivePack": "パックをアーカイブ",
  "ontology.archived": "パックをアーカイブしました。",
  "ontology.purgePack": "パックのデータを削除",
  "ontology.purgeConfirmTitle": "このパックのデータを削除しますか？",
  "ontology.purgeConfirmDescription":
    "アップロードしたファイル、オブジェクト、編集、提案は完全に削除されます。定義とアクションログは残ります。先にエージェントを別のパックに切り替えてください。",
  "ontology.purged":
    "{files} 件のファイルと {objects} 件のオブジェクトを削除しました。定義とアクションログは残っています。",
  "ontology.archiveConfirmTitle": "このパックをアーカイブしますか？",
  "ontology.archiveConfirmDescription":
    "エージェントは選択済みのバージョンを使い続けますが、パックは編集も選択もできなくなります。",
  "ontology.readOnlyPublished":
    "公開済みバージョンは読み取り専用です。変更するには新しい下書きを作成してください。",
  "ontology.readOnlyRole":
    "このパックは閲覧のみ可能です。下書きは編集者、公開はオーナーが行います。",
  "ontology.readOnlyArchived": "このパックはアーカイブ済みで読み取り専用です。",
  "ontology.tab.overview": "概要",
  "ontology.tab.data": "データ",
  "ontology.tab.objects": "オブジェクト",
  "ontology.tab.actions": "アクション",
  "ontology.actions.title": "アクション",
  "ontology.actions.viewOnly":
    "アクションの実行にはこのオントロジーの編集者ロールが必要です。",
  "ontology.actions.run": "アクションを実行",
  "ontology.actions.request": "承認を依頼",
  "ontology.actions.approvalHint":
    "変更前にオントロジーのオーナーが承認します。",
  "ontology.actions.revertibleHint":
    "記録され、アクションタブから元に戻せます。",
  "ontology.actions.finalHint": "記録され、元に戻せません。",
  "ontology.actions.optional": "(任意)",
  "ontology.actions.choose": "選択…",
  "ontology.actions.keyOf": "{type} のキー",
  "ontology.actions.required": "必須です。",
  "ontology.actions.notNumber": "数値を入力してください。",
  "ontology.actions.failed": "アクションを完了できませんでした。",
  "ontology.actions.applied": "適用しました: {summary}。",
  "ontology.actions.requested":
    "依頼しました: {summary}。オントロジーのオーナーがアクションページで承認します。",
  "ontology.actions.pendingTitle": "承認待ち",
  "ontology.actions.pendingHint":
    "依頼された、オントロジーのオーナーの承認が必要なアクションです。オーナーは承認または却下し、依頼者は取り下げられます。",
  "ontology.actions.noPending": "承認待ちはありません。",
  "ontology.actions.approvalRequest": "承認依頼",
  "ontology.actions.requestedBy": "{name} が依頼しました。",
  "ontology.actions.approved": "承認しました: {summary}。",
  "ontology.actions.rejected": "却下しました: {summary}。",
  "ontology.actions.logTitle": "アクションログ",
  "ontology.actions.logHint":
    "適用されたすべてのアクションと取り消しを新しい順に、変更前後の値とともに表示します。",
  "ontology.actions.refreshLog": "アクションログを更新",
  "ontology.actions.noLog": "まだアクションは実行されていません。",
  "ontology.actions.column.changes": "変更",
  "ontology.actions.kind.Revert": "取り消し",
  "ontology.actions.reverted": "取り消し済み",
  "ontology.actions.byAgent": "エージェント",
  "ontology.actions.operation.Created": "作成",
  "ontology.actions.operation.Modified": "変更",
  "ontology.actions.operation.Deleted": "削除",
  "ontology.actions.someone": "アクセス権のあるユーザー",
  "ontology.actions.approvedBy": "{name} が承認",
  "ontology.actions.revert": "元に戻す",
  "ontology.actions.revertTitle": "「{summary}」を元に戻しますか?",
  "ontology.actions.revertDescription":
    "オブジェクトはこのアクション前の値に戻ります。その後変更されていない場合のみ実行でき、取り消しも記録されます。",
  "ontology.actions.revertedNotice": "元に戻しました: {summary}。",
  "ontology.actions.logPages": "アクションログのページ",
  "ontology.actions.newer": "新しい",
  "ontology.actions.older": "古い",
  "ontology.actions.status.Pending": "保留中",
  "ontology.actions.status.Applied": "適用済み",
  "ontology.actions.status.Rejected": "却下",
  "ontology.actions.status.Expired": "期限切れ",
  "ontology.actions.status.Failed": "失敗",
  "ontology.actions.status.Cancelled": "キャンセル済み",
  "ontology.field.foreignKey": "外部キー",
  "ontology.foreignKeyHint":
    "ソースオブジェクトのキーを保持するターゲット型のプロパティ。リンクをたどるために必要です。",
  "ontology.noForeignKey": "なし",
  "ontology.data.title": "ソースファイル",
  "ontology.data.hint":
    "公開済みデータソースが読み取る Excel または CSV ファイルをアップロードします。同じ名前のファイルは置き換えられ、すぐにインデックスされます。",
  "ontology.data.upload": "ファイルをアップロード",
  "ontology.data.uploading": "アップロード中…",
  "ontology.data.uploaded":
    "{name} をインデックスしました: オブジェクト {objects} 件、行エラー {errors} 件。",
  "ontology.data.uploadedWithErrors":
    "{name} をインデックスできませんでした (エラー {errors} 件)。",
  "ontology.data.uploadFailed": "ファイルをアップロードできませんでした。",
  "ontology.data.reindex": "再インデックス",
  "ontology.data.reindexed":
    "{name} を再インデックスしました: オブジェクト {objects} 件、行エラー {errors} 件。",
  "ontology.data.deleted": "{name} とそのオブジェクトを削除しました。",
  "ontology.data.deleteTitle": "{name} を削除しますか?",
  "ontology.data.deleteDescription":
    "ファイルと、そこからインデックスされたすべてのオブジェクトが削除されます。エージェントは読み取れなくなります。",
  "ontology.data.noPublished":
    "先にバージョンを公開してください。ファイルは最新の公開バージョンでインデックスされます。",
  "ontology.data.expected": "公開バージョンが必要とするファイル",
  "ontology.data.present": "アップロード済み",
  "ontology.data.missing": "未アップロード",
  "ontology.data.empty": "ソースファイルはまだありません。",
  "ontology.data.file": "ファイル",
  "ontology.data.status": "状態",
  "ontology.data.objects": "オブジェクト",
  "ontology.data.errors": "行エラー",
  "ontology.data.indexedAt": "インデックス日時",
  "ontology.data.showErrors": "エラー {count} 件を表示",
  "ontology.data.moreErrors": "ほかに {count} 件のエラーがあります。",
  "ontology.data.row": "{row} 行目",
  "ontology.data.problem.type":
    ".xlsx と .csv ファイルのみアップロードできます。",
  "ontology.data.problem.size": "ファイルが 10 MB を超えています。",
  "ontology.data.problem.empty": "ファイルが空です。",
  "ontology.data.statusValue.Uploaded": "アップロード済み",
  "ontology.data.statusValue.Indexed": "インデックス済み",
  "ontology.data.statusValue.Failed": "失敗",
  "ontology.data.statusValue.Queued": "待機中",
  "ontology.data.statusValue.Indexing": "インデックス作成中…",
  "ontology.data.queued":
    "{name} をアップロードしました。大きいファイルのためバックグラウンドでインデックスを作成します。完了するとこの一覧が更新されます。",
  "ontology.objects.title": "レコード",
  "ontology.objects.hint":
    "エージェントと同じく、公開バージョン v{number} でオブジェクトを読み取ります。",
  "ontology.objects.noTypes": "公開バージョンにオブジェクト型がありません。",
  "ontology.objects.activeFilters": "適用中のフィルター",
  "ontology.objects.removeFilter": "{name} のフィルターを削除",
  "ontology.objects.addFilter": "フィルターを追加",
  "ontology.objects.property": "プロパティ",
  "ontology.objects.operator": "演算子",
  "ontology.objects.value": "値",
  "ontology.objects.inPlaceholder": "a, b, c",
  "ontology.objects.badValue": "値が {type} プロパティに合いません。",
  "ontology.objects.sortBy": "並べ替え",
  "ontology.objects.sortDefault": "キー (既定)",
  "ontology.objects.ascending": "昇順",
  "ontology.objects.descending": "降順",
  "ontology.objects.refresh": "オブジェクトを更新",
  "ontology.objects.empty":
    "オブジェクトはまだありません。データタブでソースファイルをアップロードしてください。",
  "ontology.objects.noMatches":
    "フィルターに一致するオブジェクトはありません。",
  "ontology.objects.sortedTruncated":
    "最初の結果のみ表示しています。ほかを見るにはフィルターを絞り込んでください。",
  "ontology.objects.pages": "オブジェクトのページ",
  "ontology.objects.page": "{number} ページ",
  "ontology.objects.previous": "前へ",
  "ontology.objects.next": "次へ",
  "ontology.objects.links": "リンク",
  "ontology.objects.noLinked": "リンクされたオブジェクトはありません。",
  "ontology.objects.unknownType":
    "このオブジェクト型は公開バージョンにありません。",
  "ontology.operator.Equals": "等しい",
  "ontology.operator.NotEquals": "等しくない",
  "ontology.operator.GreaterThan": "より大きい",
  "ontology.operator.GreaterOrEqual": "以上",
  "ontology.operator.LessThan": "より小さい",
  "ontology.operator.LessOrEqual": "以下",
  "ontology.operator.Contains": "含む",
  "ontology.operator.In": "いずれか",
  "ontology.operator.IsNull": "空",
  "ontology.operator.IsNotNull": "空でない",
  "ontology.kind.objectType": "オブジェクトタイプ",
  "ontology.kind.linkType": "リンクタイプ",
  "ontology.kind.valueType": "値タイプ",
  "ontology.kind.actionType": "アクションタイプ",
  "ontology.kind.function": "関数",
  "ontology.kind.datasource": "データソース",
  "ontology.addKind": "{kind} に追加",
  "ontology.emptyKind": "まだありません。",
  "ontology.edit": "編集",
  "ontology.view": "表示",
  "ontology.delete": "削除",
  "ontology.deleteConfirmTitle": "{name} を削除しますか？",
  "ontology.deleteConfirmDescription":
    "この下書きから削除されます。参照している定義は「検証」で確認できます。",
  "ontology.spec": "運用仕様",
  "ontology.specHint":
    "このパックが支えるワークフローを説明する Markdown。エージェントは参考データとして読みます。",
  "ontology.write": "編集",
  "ontology.preview": "プレビュー",
  "ontology.saveSpec": "仕様を保存",
  "ontology.specSaved": "保存しました。",
  "ontology.emptySpec": "運用仕様はありません。",
  "ontology.issuesNone": "エラーはありません。このバージョンは公開できます。",
  "ontology.issuesErrors":
    "公開前に {count} 件のエラーを修正する必要があります。",
  "ontology.severity.error": "エラー",
  "ontology.severity.warning": "警告",
  "ontology.definitionHint":
    "保存時に変更を検証し、定義間の参照は「検証」で確認します。",
  "ontology.readOnlyDefinition":
    "読み取り専用: このバージョンは変更できません。",
  "ontology.field.apiName": "API 名",
  "ontology.field.displayName": "表示名",
  "ontology.field.pluralDisplayName": "複数形の名前",
  "ontology.field.properties": "プロパティ",
  "ontology.field.type": "型",
  "ontology.field.required": "必須",
  "ontology.field.list": "リスト",
  "ontology.field.primaryKey": "主キー",
  "ontology.primaryKeyHint":
    "各オブジェクトを識別する、必須で単一の文字列または整数プロパティ。",
  "ontology.field.titleProperty": "タイトルプロパティ",
  "ontology.addProperty": "プロパティを追加",
  "ontology.removeProperty": "プロパティを削除",
  "ontology.field.baseType": "基本型",
  "ontology.field.pattern": "パターン（正規表現）",
  "ontology.field.minimum": "最小値",
  "ontology.field.maximum": "最大値",
  "ontology.field.allowedValues": "許可される値（1 行に 1 つ）",
  "ontology.field.cardinality": "カーディナリティ",
  "ontology.field.source": "From",
  "ontology.field.target": "To",
  "ontology.field.objectType": "データの種類",
  "ontology.field.sideName": "リンク名",
  "ontology.sideNameHint": "この側から見たリンク名。例: office の projects。",
  "ontology.field.sideLabel": "リンクラベル",
  "ontology.field.through": "結合タイプ",
  "ontology.throughHint":
    "多対多のリンクは、ソースのキーとターゲットのキーを組にするオブジェクトタイプを通してたどります。",
  "ontology.noThrough": "なし（たどれません）",
  "ontology.field.throughSourceKey": "ソースキーのプロパティ",
  "ontology.field.throughTargetKey": "ターゲットキーのプロパティ",
  "ontology.field.json": "定義（JSON）",
  "ontology.jsonHint":
    "lumora.ontology/v1 形式の JSON として定義を編集します。保存時に検証されます。",
  "ontology.jsonInvalid": "定義が有効な JSON オブジェクトではありません。",
  "ontology.kind.interface": "インターフェース",
  "ontology.kind.automation": "オートメーション",
  "ontology.tab.automations": "オートメーション",
  "ontology.automations.title": "オートメーション",
  "ontology.automations.hint":
    "公開バージョンのオートメーションです。各実行は公開した人として動作し、実行前に権限を再確認します。",
  "ontology.automations.none": "公開バージョンにオートメーションはありません。",
  "ontology.automations.name": "オートメーション",
  "ontology.automations.trigger": "トリガー",
  "ontology.automations.effect": "処理",
  "ontology.automations.nextRun": "次回の実行（現地時刻）",
  "ontology.automations.off": "オフ",
  "ontology.automations.runNow": "今すぐ実行",
  "ontology.automations.queued":
    "{name} をキューに追加しました。完了すると実行ログが更新されます。",
  "ontology.automations.failed": "オートメーションを開始できませんでした。",
  "ontology.automations.runs": "実行ログ",
  "ontology.automations.noRuns": "まだ実行はありません。",
  "ontology.automations.when": "日時",
  "ontology.automations.cause": "きっかけ",
  "ontology.automations.status": "状態",
  "ontology.automations.detail": "詳細",
  "ontology.automations.scheduledFor": "スケジュール {time}",
  "ontology.automations.depth": "連鎖 {depth} 段目",
  "ontology.automations.attempts": "{count} 回試行",
  "ontology.automations.trigger.Schedule": "スケジュール",
  "ontology.automations.trigger.ObjectChanged": "オブジェクトの変更",
  "ontology.automations.trigger.ActionApplied": "アクションの適用",
  "ontology.automations.effect.RunAction": "アクションを実行",
  "ontology.automations.effect.Notify": "通知",
  "ontology.automations.effect.Webhook": "Webhook を呼び出す",
  "ontology.automations.effect.RunAgent": "エージェントを実行",
  "ontology.automations.effect.SendSessionEvent":
    "エージェントセッションにイベントを送信",
  "ontology.agentEffect.title": "エージェント効果",
  "ontology.agentEffect.hint":
    "エージェントを実行するか、オートメーションが開始したセッションにイベントを送信します。「オートメーションに使用」で下の JSON に効果を書き込みます。確認して保存してください。",
  "ontology.agentEffect.agent": "エージェント",
  "ontology.agentEffect.chooseAgent": "エージェントを選択",
  "ontology.agentEffect.needsInitialMessage":
    "このエージェントには初期メッセージがありません。オートメーションで実行する前にセッション設定で追加してください。",
  "ontology.agentEffect.noInputs": "このエージェントには入力がありません。",
  "ontology.agentEffect.valueHint":
    "$object.property、$object、$today またはテキスト",
  "ontology.agentEffect.message": "イベント",
  "ontology.agentEffect.messageHint":
    "起きたこと。{object} はオブジェクトのタイトルに置き換わります",
  "ontology.agentEffect.session": "セッション（任意）",
  "ontology.agentEffect.sessionHint":
    "セッション ID を持つ $object.property。空の場合は最新の未完了セッション",
  "ontology.agentEffect.apply": "オートメーションに使用",
  "ontology.automations.status.Queued": "待機中",
  "ontology.automations.status.Running": "実行中",
  "ontology.automations.status.Succeeded": "成功",
  "ontology.automations.status.Failed": "失敗",
  "ontology.automations.status.Skipped": "スキップ",
  "ontology.connectors.title": "接続データ",
  "ontology.connectors.hint":
    "テナントのコネクターから読み込むオブジェクト型です。公開のたびと1時間ごとに同期します。",
  "ontology.connectors.syncNow": "今すぐ同期",
  "ontology.connectors.failed": "同期を開始できませんでした。",
  "ontology.connectors.source": "コネクター / パス",
  "ontology.connectors.objects": "オブジェクト",
  "ontology.connectors.errors": "{count} 件スキップ",
  "ontology.connectors.synced": "最終同期",
  "ontology.connectors.olderVersion": "以前のバージョンから",
  "ontology.connectors.status.Queued": "待機中",
  "ontology.connectors.status.Indexing": "同期中",
  "ontology.connectors.status.Indexed": "同期済み",
  "ontology.connectors.status.Failed": "失敗",
  "ontology.connectors.status.Uploaded": "待機",
  "ontology.integrations.title": "連携",
  "ontology.integrations.description":
    "オートメーションとコネクターが呼び出せる先です。資格情報は Key Vault の構成キーで、値そのものは保存しません。",
  "ontology.integrations.failed": "変更を保存できませんでした。",
  "ontology.integrations.hosts": "許可されたホスト",
  "ontology.integrations.hostsHint":
    "HTTPS で呼び出せるのはこれらのホストだけです（HTTP は localhost のみ）。ホストを削除すると、その Webhook とコネクターはすぐに止まります。",
  "ontology.integrations.noHosts": "許可されたホストはまだありません。",
  "ontology.integrations.host": "ホスト",
  "ontology.integrations.addHost": "ホストを許可",
  "ontology.integrations.remove": "{name} を削除",
  "ontology.integrations.webhooks": "Webhook",
  "ontology.integrations.webhooksHint":
    "オートメーションは名前で Webhook を呼び出します。各呼び出しには Webhook のシークレットで署名します（X-Lumora-Signature）。",
  "ontology.integrations.noWebhooks": "Webhook はまだありません。",
  "ontology.integrations.name": "名前",
  "ontology.integrations.url": "URL",
  "ontology.integrations.addWebhook": "Webhook を追加",
  "ontology.integrations.secretOnce":
    "{name} の署名シークレットです。今すぐコピーしてください。再表示されません。",
  "ontology.integrations.copySecret": "署名シークレットをコピー",
  "ontology.integrations.connectors": "コネクター",
  "ontology.integrations.connectorsHint":
    "External オブジェクト型が読み込む読み取り専用の REST サービスです（GET、JSON）。",
  "ontology.integrations.noConnectors": "コネクターはまだありません。",
  "ontology.integrations.baseUrl": "ベース URL",
  "ontology.integrations.credentialHeader": "資格情報ヘッダー（任意）",
  "ontology.integrations.credentialReference": "資格情報の構成キー（任意）",
  "ontology.integrations.addConnector": "コネクターを追加",
  "ontology.integrations.credentialSet": "資格情報は設定済み",
  "ontology.integrations.credentialMissing": "資格情報が未設定",
  "agents.evaluations.open": "評価",
  "agents.evaluations.failed": "評価の変更を保存できませんでした。",
  "agents.evaluations.newSuite": "新しいスイート",
  "agents.evaluations.noSuites":
    "スイートはまだありません。追加するとエージェントの測定を始められます。",
  "agents.evaluations.noCases": "ケースはまだありません。",
  "agents.evaluations.question": "質問",
  "agents.evaluations.expectedFunctions": "エージェントが呼び出すべき関数",
  "agents.evaluations.phrases": "回答に含めるべき語句（カンマ区切り）",
  "agents.evaluations.rubric": "評価基準",
  "agents.evaluations.addCase": "ケースを追加",
  "agents.evaluations.deleteCase": "ケース {number} を削除",
  "agents.evaluations.fromRun": "チャットから",
  "agents.evaluations.runs": "実行",
  "agents.evaluations.models": "モデル",
  "agents.evaluations.run": "スイートを実行",
  "agents.evaluations.noRuns": "まだ実行はありません。",
  "agents.evaluations.passed": "{total} 件中 {passed} 件合格",
  "agents.evaluations.showResults": "結果を表示",
  "agents.evaluations.hideResults": "結果を隠す",
  "agents.evaluations.waiting": "各ケースが終わると結果が表示されます。",
  "agents.evaluations.model": "モデル",
  "agents.evaluations.result": "結果",
  "agents.evaluations.checks": "チェック",
  "agents.evaluations.answer": "回答",
  "agents.evaluations.pass": "合格",
  "agents.evaluations.fail": "不合格",
  "agents.evaluations.status.Queued": "待機中",
  "agents.evaluations.status.Running": "実行中",
  "agents.evaluations.status.Completed": "完了",
  "agents.evaluations.status.Failed": "失敗",
  "agents.evaluations.status.Cancelled": "キャンセル",
  "chat.previewText": "テキストをプレビュー",
  "chat.previewTextHint":
    "ファイルから抽出したテキストです。レイアウト、画像、スキャンしたページは表示されません。",
  "chat.textLoading": "テキストを読み込み中…",
  "chat.textFailed": "このファイルにはプレビューできるテキストがありません。",
  "chat.textTruncated":
    "冒頭のみ表示しています。続きはファイルをダウンロードしてください。",
  "ontology.integrations.rotate": "{name} の署名シークレットを再発行",
  "ontology.integrations.oauthHint":
    "OAuth 2.0 クライアント資格情報を使う場合は、ヘッダーに OAuth2、参照に TokenUrl・ClientId・ClientSecret（任意で Scope）を含む構成セクションを指定します。",
  "agents.evaluations.schedule": "スケジュール（UTC の cron）",
  "agents.evaluations.saveSchedule": "スケジュールを保存",
  "agents.evaluations.clearSchedule": "スケジュールを解除",
  "agents.evaluations.scheduleHint":
    "上でモデルを選び、0 6 * * 1 のような cron を指定すると自動で実行します。",
  "agents.evaluations.scheduled": "{cron} で実行。次回 {time}。",
  "agents.evaluations.compareRun": "{time} の実行を比較",
  "agents.evaluations.comparison": "比較",
  "agents.evaluations.before": "前の実行",
  "agents.evaluations.after": "後の実行",
  "agents.evaluations.change": "変化",
  "ontology.menu": "オントロジーの項目",
  "ontology.menu.group.model": "データモデル",
  "ontology.menu.group.release": "管理とリリース",
  "ontology.advanced.hint":
    "アップロードしたモデルで表せないもの：アクション種別、関数、インターフェース、自動化、運用仕様、Fileバインディングのソースファイル。",
  "ontology.model.objectTypes": "データの種類",
  "ontology.model.properties": "項目",
  "ontology.model.propertiesShort": "プロパティ",
  "ontology.model.linkTypes": "リンク",
  "ontology.model.valueTypes": "値リスト",
  "ontology.model.model": "図",
  "ontology.model.lineage": "データ系譜",
  "ontology.model.name": "名前",
  "ontology.model.status": "状態",
  "ontology.model.group": "グループ",
  "ontology.model.description": "説明",
  "ontology.model.datasource": "データソース",
  "ontology.model.type": "型",
  "ontology.model.unitSource": "単位・ソース",
  "ontology.model.backingColumn": "元の列",
  "ontology.model.sourceTarget": "ソース → ターゲット",
  "ontology.model.pointsTo": "の参照先",
  "ontology.model.keyColumn": "キープロパティ",
  "ontology.model.notFollowable": "キー未設定",
  "ontology.model.valueType": "値型",
  "ontology.model.constraints": "制約",
  "ontology.model.usedBy": "使用数",
  "ontology.model.valueTypesHint":
    "値型は基本型と制約（コードリストなど）の組み合わせで、複数のプロパティが名前で共有します。",
  "ontology.model.searchTypes": "オブジェクト型を検索…",
  "ontology.model.searchProperties": "プロパティを検索…",
  "ontology.model.searchLinks": "リンク型を検索…",
  "ontology.model.noModel": "モデルがまだありません",
  "ontology.model.noModelDescription":
    "オントロジーページでデータベースから作成するか、詳細設定 › データソースでモデル (.ttl) をアップロードしてください。",
  "ontology.model.noLinks": "リンク型がありません",
  "ontology.model.noLinksDescription":
    "リンクはモデルのオブジェクトプロパティから作られます。",
  "ontology.model.noValueTypes": "値型がまだありません",
  "ontology.model.noValueTypesDescription":
    "モデルのコードリスト（SKOSコンセプトスキーム）が値型になります。",
  "ontology.model.noMapping": "マッピングファイルがありません",
  "ontology.model.noMappingDescription":
    "このモデルには{count}個のオブジェクト型がありますが、R2RMLマッピングファイルがないため、どのテーブルや列がデータ元か分かりません。",
  "ontology.model.uploadInSettings": "上でアップロード",
  "ontology.model.lineageSummary":
    "{total}個中{bound}個のオブジェクト型がデータに紐付いています。",
  "ontology.model.mainQuery": "メインクエリ",
  "ontology.model.extraQuery": "追加の列",
  "ontology.model.tables": "テーブル",
  "ontology.model.key": "キー",
  "ontology.model.showQuery": "SQLを表示",
  "ontology.model.noDatasource": "データソースなし",
  "ontology.model.bound": "データに紐付け済み",
  "ontology.model.otherNames": "別名",
  "ontology.model.links": "リンク",
  "ontology.model.statusActive": "有効",
  "ontology.model.statusExperimental": "試験的",
  "ontology.model.statusDeprecated": "非推奨",
  "ontology.model.zoomIn": "拡大",
  "ontology.model.zoomOut": "縮小",
  "ontology.model.reset": "レイアウトをリセット",
  "ontology.model.colourBy": "色分け",
  "ontology.model.canvasLabel":
    "モデル図：オブジェクト型{types}個、リンク{links}個",
  "ontology.model.nodeCounts": "プロパティ{properties} · リンク{links}",
  "ontology.model.unboundCount": "データソースなし：{count}",
  "ontology.model.fit": "ビューに合わせる",
  "ontology.model.typesAndLinks": "オブジェクトタイプとリンク · {count}",
  "ontology.model.typeSummary":
    "データプロパティ: {properties} · リンク: {links} · {datasource}",
  "ontology.model.sameForAll":
    "すべてのタイプで{by}が同じため、色では区別できません。",
  "ontology.model.details": "オブジェクトタイプの詳細",
  "ontology.model.closeDetails": "詳細を閉じる",
  "ontology.model.seeAllProperties": "すべてのプロパティを表示 ({count})",
  "ontology.model.fewerProperties": "表示を減らす",
  "ontology.policies.title": "行と項目のアクセス",
  "ontology.policies.hint":
    "ポリシーは作業中のモデルの一部で、バージョンの公開後に有効になります。",
  "ontology.policies.create": "ポリシーを作成",
  "ontology.policies.empty": "ポリシーはまだありません",
  "ontology.policies.emptyDescription":
    "行ポリシーまたはプロパティマスクを作成します。次のバージョンの公開後に有効になります。",
  "ontology.policies.kind": "種類",
  "ontology.policies.appliesTo": "対象",
  "ontology.policies.rule": "ルール",
  "ontology.policies.rowPolicy": "行ポリシー",
  "ontology.policies.propertyMask": "プロパティマスク",
  "ontology.policies.allRows": "全行",
  "ontology.policies.readOnly":
    "ポリシーは作業中のモデルで編集者が編集します。",
  "ontology.policies.dialogHint":
    "行ポリシーは条件に合うオブジェクトだけを表示し、プロパティマスクは選ばれていないロールからプロパティを隠します。",
  "ontology.policies.property": "プロパティ",
  "ontology.policies.chooseProperty": "プロパティを選択",
  "ontology.policies.operator": "演算子",
  "ontology.policies.value": "値",
  "ontology.policies.valueHint":
    "閲覧者には $user.email または $user.id を使います。In では複数の値をカンマで区切ります。",
  "ontology.policies.allRowsRoles": "全行を見られるロール",
  "ontology.policies.maskedProperties": "隠すプロパティ",
  "ontology.policies.visibleTo": "表示できるロール",
  "ontology.policies.save": "ポリシーを保存",
  "ontology.versions.title": "バージョン",
  "ontology.versions.hint":
    "作業中のモデルはアップロードと編集で変わる下書きです。公開すると固定され、エージェントは最新の公開版を使います。",
  "ontology.versions.newDraft": "作業用モデルを作成",
  "ontology.versions.empty": "バージョンはまだありません。",
  "ontology.versions.version": "バージョン",
  "ontology.versions.created": "作成日時",
  "ontology.versions.published": "公開日時",
  "ontology.versions.workingModel": "作業中",
  "ontology.versions.shown": "表示中",
  "ontology.publications.title": "公開履歴",
  "ontology.publications.hint":
    "最新の公開版がエージェントとオブジェクトの読み取りに使われます。",
  "ontology.publications.empty": "まだ公開されていません",
  "ontology.publications.emptyDescription":
    "このオントロジーはまだ公開されていません。「バージョン」から公開してください。",
  "ontology.publications.event": "イベント",
  "ontology.publications.active": "使用中",
  "ontology.publications.superseded": "置き換え済み",
  "ontology.settings.title": "モデルファイル (.ttl)",
  "ontology.settings.hint":
    "オントロジーはこの2つのファイルから作られます。アップロードや削除で作業中のモデルが作り直されますが、Lumoraで作ったポリシー、アクション、自動化は残ります。",
  "ontology.settings.modelFile": "オントロジーファイル",
  "ontology.settings.modelHint":
    "オントロジーモデルを記述したTurtle（.ttl）ファイル。",
  "ontology.settings.mappingFile": "マッピングファイル",
  "ontology.settings.mappingHint":
    "モデルをデータソースに対応付けるR2RML（.ttl）ファイル。",
  "ontology.settings.noFile": "ファイル未アップロード",
  "ontology.settings.upload": "アップロード",
  "ontology.settings.replace": "置き換え",
  "ontology.settings.remove": "削除",
  "ontology.settings.modelFirst":
    "先にオントロジーファイルをアップロードしてください。",
  "ontology.settings.modelRead":
    "オブジェクト型：{types}・リンク型：{links}・プロパティ：{properties}・値型：{valueTypes}",
  "ontology.settings.bound":
    "データに紐付いたオブジェクト型：{total}個中{bound}個。データソースなし：{unbound}個。",
  "ontology.settings.repaired": "文字化けしたラベル{count}件を修復しました。",
  "ontology.settings.warnings": "ファイル読み込み時の注意 {count}件",
  "ontology.settings.modelUploaded":
    "オントロジーファイルを読み込み、作業中のモデルを作り直しました。",
  "ontology.settings.mappingUploaded":
    "マッピングを読み込み、オブジェクト型をテーブルに紐付けました。",
  "ontology.settings.uploadFailed": "このファイルは使用できません。",
  "ontology.settings.removed":
    "ファイルを削除し、作業中のモデルを作り直しました。",
  "ontology.settings.removeModelTitle": "オントロジーファイルを削除しますか？",
  "ontology.settings.removeModelDescription":
    "マッピングも削除され、作業中のモデルからオブジェクト型・プロパティ・リンクがなくなります。公開済みのバージョンは変わりません。",
  "ontology.settings.removeMappingTitle": "マッピングファイルを削除しますか？",
  "ontology.settings.removeMappingDescription":
    "オブジェクト型は残りますが、データソースはなくなります。公開済みのバージョンは変わりません。",
  "ontology.share.button": "共有",
  "ontology.share.title": "このオントロジーを共有",
  "ontology.share.description":
    "組織内のユーザーや部署全体にこのオントロジーへのアクセスを付与します。部署のメンバーは、後から加わった人も含めて部署の権限を持ちます。所有者は常にすべての権限を持ちます。",
  "ontology.share.add": "ユーザーまたは部署を追加",
  "ontology.share.searchPeople": "ユーザーまたは部署を検索…",
  "ontology.share.noPeople": "該当するユーザーや部署はありません。",
  "ontology.share.addPerson": "追加",
  "ontology.share.person": "ユーザーまたは部署",
  "ontology.share.owner": "オーナー",
  "ontology.share.view": "閲覧",
  "ontology.share.manage": "管理",
  "ontology.share.publish": "公開",
  "ontology.share.delete": "削除",
  "ontology.share.share": "共有",
  "ontology.share.remove": "アクセスを削除",
  "ontology.share.empty": "まだ誰とも共有していません。",
  "ontology.share.addCount": "{count}件を追加",
  "ontology.share.memberOne": "1人のメンバー",
  "ontology.share.memberCount": "{count}人のメンバー",
  "ontology.share.hint":
    "管理：作業中のモデル、ファイル、ポリシーの編集。公開：バージョンの公開。削除：アーカイブとデータ削除。共有：アクセスできる人の変更。自分が持つ権限だけを付与できます。",
  "ontology.spec.title": "運用仕様",
  "ontology.spec.generated":
    "{date}にファイルから生成：他言語の名前、単位、ソース、コードリスト、テーブル（エージェント用）。",
  "ontology.spec.keptEdited":
    "仕様は手動で編集されていたため、{date}のアップロードでは変更されませんでした。再生成するとファイルからの内容に置き換わります。",
  "ontology.spec.regenerate": "再生成",
  "ontology.spec.regenerated": "ファイルから運用仕様を再生成しました。",
  "settings.retention.title": "アーカイブ済みエージェントのファイル",
  "settings.retention.scope":
    "アーカイブ済みエージェントのチャット添付ファイルとナレッジファイルを削除するまでの保存期間です。会話とエージェント自体は残ります。",
  "settings.retention.label": "ファイルの削除",
  "settings.retention.off": "アーカイブ中は保持（オフ）",
  "settings.retention.days": "アーカイブから{days}日後",
  "settings.retention.custom": "カスタム…",
  "settings.retention.customLabel": "日数（0–3650）",
  "settings.retention.invalid": "0〜3650の整数で日数を入力してください。",
  "settings.retention.current":
    "現在：エージェントのアーカイブから{days}日後にファイルを削除します。",
  "settings.retention.currentOff":
    "現在：エージェントがアーカイブされている間はファイルを保持します。",
  "settings.retention.updated": "{date}に変更",
  "settings.retention.saved":
    "保存しました：アーカイブ済みエージェントのファイルは{days}日後に削除されます。",
  "settings.retention.savedOff":
    "保存しました：アーカイブ済みエージェントのファイルは保持されます。",
  "settings.retention.saveFailed": "設定を保存できませんでした。",
  "settings.retention.loadFailed": "設定を読み込めませんでした。",
  "settings.retention.readOnly":
    "エージェントを削除できる管理者だけが変更できます。",
  "chat.viewLarger": "拡大表示",
  "chat.downloadImage": "画像をダウンロード",
  "chat.imageLoading": "画像を読み込んでいます…",
  "chat.code.copy": "コピー",
  "chat.code.copied": "コピーしました",
  "chat.code.showDiagram": "図を表示",
  "chat.code.showCode": "コードを表示",
  "chat.code.diagram": "図",
  "chat.code.diagramHint": "ドラッグで図を移動し、ボタンで拡大・縮小します。",
  "chat.code.diagramLoading": "図を描画しています…",
  "chat.code.diagramFailed":
    "この図を描画できませんでした。コードを表示して確認してください。",
  "chat.code.downloadDiagram": "図をダウンロード",
  "chat.code.fullscreen": "全画面",
  "chat.code.zoomIn": "拡大",
  "chat.code.zoomOut": "縮小",
  "chat.code.reset": "表示をリセット",
  "chat.code.panUp": "上へ移動",
  "chat.code.panDown": "下へ移動",
  "chat.code.panLeft": "左へ移動",
  "chat.code.panRight": "右へ移動",
  "chat.jumpToMessage": "自分のメッセージへ移動",
  "common.closeNotification": "通知を閉じる",
  "connection.offlineTitle": "オフラインです",
  "connection.offlineDescription":
    "ネットワークを確認してください。自動的に再接続します。",
  "connection.serverTitle": "サーバーに接続できません",
  "connection.serverDescription":
    "ネットワークは正常ですが、サーバーが応答していません。自動的に再試行しています…",
  "connection.retry": "今すぐ再試行",
  "connection.restored": "オンラインに戻りました",
  "connection.restoredDescription": "接続が復旧しました。",
  "nav.emailSettings": "メール設定",
  "nav.emailDeliveries": "配信ログ",
  "emailSettings.saved": "メール設定を保存しました。",
  "emailSettings.saveFailed": "メール設定を保存できませんでした。",
  "emailSettings.loadFailed": "メール設定を読み込めませんでした。",
  "emailSettings.readOnly":
    "閲覧のみ可能です。変更するにはメールテンプレートの管理権限が必要です。",
  "emailSettings.invalidEmail": "有効なメールアドレスを入力してください。",
  "emailSettings.charactersLeft": "残り {count} 文字",
  "emailSettings.notConfiguredTitle":
    "このサーバーではメール送信が設定されていません",
  "emailSettings.notConfiguredBody":
    "メールは送信されず、配信ログにスキップとして記録されます。下の設定は今のうちに準備できます。",
  "emailSettings.tab.sender": "送信者とドメイン",
  "emailSettings.tab.branding": "ブランディング",
  "emailSettings.tab.rules": "配信ルール",
  "emailSettings.tab.suppressions": "配信停止リスト",
  "emailSettings.tab.layout": "レイアウト",
  "emailSettings.sender.title": "送信者",
  "emailSettings.sender.description":
    "このワークスペースのメールの差出人と返信先です。",
  "emailSettings.sender.fromName": "差出人名",
  "emailSettings.sender.fromNamePlaceholder": "ワークスペース名",
  "emailSettings.sender.fromNameHint":
    "受信トレイに表示されます。空欄ならワークスペース名を使います。",
  "emailSettings.sender.replyTo": "返信先アドレス",
  "emailSettings.sender.replyToHint":
    "返信は差出人ではなくこのアドレスに届きます。任意。",
  "emailSettings.sender.fromAddress": "差出人アドレス",
  "emailSettings.sender.localPart": "@ の前の部分",
  "emailSettings.sender.serverAddress": "サーバーのアドレス",
  "emailSettings.sender.willSendFrom": "メールは {address} から送信されます。",
  "emailSettings.sender.noDomains":
    "このサーバーにはまだ独自の送信ドメインがないため、{address} から送信されます。",
  "emailSettings.sender.localPartInvalid":
    "英数字、ドット、- _ + のみ使えます。先頭と末尾にドットは使えません。",
  "emailSettings.dns.verified": "確認済み",
  "emailSettings.dns.missing": "未設定",
  "emailSettings.dns.mismatch": "値が異なる",
  "emailSettings.dns.lookupFailed": "確認できません",
  "emailSettings.dns.notConfigured": "メール事業者に確認",
  "emailSettings.dns.checkNow": "今すぐ DNS を確認",
  "emailSettings.dns.title": "ドメインのレコード",
  "emailSettings.dns.description":
    "メールサーバーがこのドメインのメールを信頼できるよう、DNS 事業者でこれらの TXT レコードを追加してください。状態は DNS をその場で照会した結果で、新しいレコードの反映には数時間かかることがあります。",
  "emailSettings.dns.failed": "DNS レコードを確認できませんでした。",
  "emailSettings.dns.ready": "準備完了",
  "emailSettings.dns.notReady": "レコードが必要",
  "emailSettings.dns.checkedAt": "{time} に確認",
  "emailSettings.dns.record": "レコード",
  "emailSettings.dns.host": "ホスト",
  "emailSettings.dns.value": "値",
  "emailSettings.dns.status": "状態",
  "emailSettings.dns.foundInstead": "現在の値: {value}",
  "emailSettings.dns.copy": "コピー",
  "emailSettings.branding.title": "ブランディング",
  "emailSettings.branding.description":
    "このワークスペースのすべてのメールで、本文の周りの見た目です。",
  "emailSettings.branding.showLogo": "ワークスペースのロゴを表示",
  "emailSettings.branding.showLogoHint":
    "各メールの上部に表示されます。オフにするとワークスペース名を表示します。",
  "emailSettings.branding.noLogo":
    "このワークスペースにはまだロゴがないため、名前を表示します。プラットフォーム管理者がテナント画面で追加できます。",
  "emailSettings.branding.accent": "アクセントカラー",
  "emailSettings.branding.accentPicker": "アクセントカラーを選ぶ",
  "emailSettings.branding.resetAccent": "既定に戻す",
  "emailSettings.branding.accentHint": "ボタンとリンクに使われます。",
  "emailSettings.branding.accentInvalid":
    "#rrggbb の形式で入力してください（例: #0e7490）。",
  "emailSettings.branding.support": "サポート窓口アドレス",
  "emailSettings.branding.supportHint":
    "フッターに問い合わせ先として表示されます。任意。",
  "emailSettings.branding.footer": "フッターの文章",
  "emailSettings.branding.footerPlaceholder": "例: 会社名と住所",
  "emailSettings.branding.sample": "サンプル",
  "emailSettings.branding.workspaceName": "ワークスペース名",
  "emailSettings.branding.sampleHeading": "招待が届いています",
  "emailSettings.branding.sampleButton": "招待を承諾",
  "emailSettings.rules.testModeOnTitle": "テストモードがオンです",
  "emailSettings.rules.testModeOnBody":
    "このワークスペースのすべてのメールは、本来の宛先ではなく {address} に届きます。",
  "emailSettings.rules.title": "配信ルール",
  "emailSettings.rules.description":
    "このワークスペースのメールの上限と安全スイッチです。",
  "emailSettings.rules.retention": "配信ログの保存期間（日）",
  "emailSettings.rules.retentionHint":
    "それより古い記録は削除されます。7〜730 日。",
  "emailSettings.rules.retentionInvalid": "7〜730 の整数を入力してください。",
  "emailSettings.rules.perMinute": "1 分あたりのメール数",
  "emailSettings.rules.perMinuteHint":
    "これを超えるとメールは待機し、少し後に送信されます。",
  "emailSettings.rules.perMinuteInvalid": "1〜1,000 の整数を入力してください。",
  "emailSettings.rules.testMode": "テストモード",
  "emailSettings.rules.testModeHint":
    "すべてのメールを本来の宛先ではなく 1 つのテスト用アドレスに送ります。件名に本来の宛先が入ります。",
  "emailSettings.rules.testRecipient": "テスト用アドレス",
  "emailSettings.rules.testRecipientRequired":
    "テストモードにはテスト用アドレスが必要です。",
  "emailSettings.rules.blockUntranslated": "ワークスペースの言語でのみ送信",
  "emailSettings.rules.blockUntranslatedHint":
    "ワークスペースの言語の文章がないメールは、英語で送らずにスキップします。現在 Lumora のメールはすべて 5 言語に対応しているため、言語が追加されたときに意味を持ちます。",
  "emailSettings.suppressions.title": "配信停止リスト",
  "emailSettings.suppressions.description":
    "このワークスペースが決してメールを送らないアドレスです。メールサーバーに恒久的に拒否されたアドレスは自動で追加されます。",
  "emailSettings.suppressions.add": "アドレスを追加",
  "emailSettings.suppressions.search": "アドレスを検索",
  "emailSettings.suppressions.loadFailed": "リストを読み込めませんでした。",
  "emailSettings.suppressions.noMatches": "一致するアドレスはありません。",
  "emailSettings.suppressions.empty":
    "停止中のアドレスはありません。すべての人にメールが届きます。",
  "emailSettings.suppressions.email": "メールアドレス",
  "emailSettings.suppressions.reason": "理由",
  "emailSettings.suppressions.note": "メモ",
  "emailSettings.suppressions.noteOptional": "メモ（任意）",
  "emailSettings.suppressions.added": "追加日",
  "emailSettings.suppressions.addedToast":
    "{email} にはメールが届かなくなります。",
  "emailSettings.suppressions.reasonManual": "手動で追加",
  "emailSettings.suppressions.reasonRejected": "メールサーバーが拒否",
  "emailSettings.suppressions.bySystem": "自動で追加",
  "emailSettings.suppressions.remove": "送信を再開",
  "emailSettings.suppressions.removeTitle":
    "このアドレスへの送信を再開しますか？",
  "emailSettings.suppressions.removeBody":
    "{email} にこのワークスペースのメールが再び届くようになります。",
  "emailSettings.suppressions.removed": "{email} は再びメールを受け取れます。",
  "emailSettings.suppressions.removeFailed":
    "アドレスをリストから外せませんでした。",
  "emailSettings.suppressions.addTitle": "アドレスへの送信を停止",
  "emailSettings.suppressions.addDescription":
    "招待を含め、このアドレスへのメールはすべてスキップされます。",
  "emailSettings.suppressions.addFailed": "アドレスを追加できませんでした。",
  "emailSettings.layout.loadFailed": "レイアウトを読み込めませんでした。",
  "emailSettings.layout.previewFailed": "プレビューを表示できませんでした。",
  "emailSettings.layout.saved":
    "レイアウトのバージョン {version} がすべてのメールで使われます。",
  "emailSettings.layout.saveFailed": "レイアウトを保存できませんでした。",
  "emailSettings.layout.restored": "バージョン {version} として復元しました。",
  "emailSettings.layout.builtIn": "組み込みレイアウト",
  "emailSettings.layout.builtInNote":
    "Lumora に最初から入っているレイアウトです。",
  "emailSettings.layout.version": "バージョン {version}",
  "emailSettings.layout.title": "プラットフォームのメールレイアウト",
  "emailSettings.layout.description":
    "すべてのワークスペースのすべてのメールを包む HTML です。各ワークスペースのブランディングが差し込み位置に入ります。",
  "emailSettings.layout.html": "レイアウト HTML",
  "emailSettings.layout.problem.empty": "レイアウトが空です。",
  "emailSettings.layout.problem.tooLong": "レイアウトは最大 100,000 文字です。",
  "emailSettings.layout.problem.unknownSlot":
    "存在しない差し込み位置が使われています。下に挙げた位置だけを使ってください。",
  "emailSettings.layout.problem.body":
    "レイアウトには {{body}} がちょうど 1 回必要です。",
  "emailSettings.layout.ok": "レイアウトは有効です。",
  "emailSettings.layout.slots": "差し込み位置",
  "emailSettings.layout.slot.body": "メール本文（必須・1 回）",
  "emailSettings.layout.slot.subject": "件名",
  "emailSettings.layout.slot.preheader": "件名の後に表示されるプレビュー文",
  "emailSettings.layout.slot.brand": "ロゴ、またはワークスペース名",
  "emailSettings.layout.slot.workspaceName": "ワークスペース名",
  "emailSettings.layout.slot.accentColor": "アクセントカラー（例: #1a4d39）",
  "emailSettings.layout.slot.supportEmail": "サポートアドレス（なければ空）",
  "emailSettings.layout.slot.footer":
    "フッター文・サポートアドレス・ワークスペース名",
  "emailSettings.layout.slot.language": "言語コード（例: vi）",
  "emailSettings.layout.note": "メモ",
  "emailSettings.layout.notePlaceholder": "変更内容（任意）",
  "emailSettings.layout.discard": "変更を破棄",
  "emailSettings.layout.save": "新しいバージョンとして保存",
  "emailSettings.layout.preview": "プレビュー",
  "emailSettings.layout.render": "プレビューを作成",
  "emailSettings.layout.previewEmpty":
    "プレビューを作成すると、このレイアウトでの招待メールを確認できます。",
  "emailSettings.layout.previewHint":
    "未保存の HTML と、このワークスペースのブランディング、サンプル値を使います。",
  "emailSettings.layout.versions": "レイアウトのバージョン",
  "emailSettings.layout.versionsDescription":
    "保存のたびに記録されます。古いバージョンを復元すると、最新として保存し直します。",
  "emailSettings.layout.versionColumn": "バージョン",
  "emailSettings.layout.savedBy": "保存者",
  "emailSettings.layout.current": "使用中",
  "emailSettings.layout.restore": "復元",
  "emailDeliveries.reason.suppressed": "アドレスが配信停止リストにあります",
  "emailDeliveries.reason.notConfigured":
    "サーバーでメール送信が設定されていません",
  "emailDeliveries.reason.untranslated":
    "ワークスペースの言語の文章がありません",
  "emailDeliveries.reason.renderFailed": "メールを作成できませんでした",
  "emailDeliveries.reason.rejected": "メールサーバーがアドレスを拒否しました",
  "emailDeliveries.reason.smtpError":
    "メールサーバーに接続できないか、エラーになりました",
  "emailDeliveries.reason.other": "その他の理由",
  "emailDeliveries.status.Sent": "送信済み",
  "emailDeliveries.status.Failed": "失敗",
  "emailDeliveries.status.Skipped": "スキップ",
  "emailDeliveries.exportFailed": "ログを書き出せませんでした。",
  "emailDeliveries.export": "CSV を書き出す",
  "emailDeliveries.subtitle":
    "Lumora が送信を試みたすべてのメールと、送信されなかった理由です。{days} 日間保存されます。",
  "emailDeliveries.scope": "対象",
  "emailDeliveries.scopePlatform": "プラットフォームのメール",
  "emailDeliveries.statusFilter": "状態",
  "emailDeliveries.all": "すべて",
  "emailDeliveries.search": "検索",
  "emailDeliveries.searchPlaceholder": "宛先または件名",
  "emailDeliveries.type": "メールの種類",
  "emailDeliveries.allTypes": "すべてのメール",
  "emailDeliveries.from": "開始日",
  "emailDeliveries.to": "終了日",
  "emailDeliveries.loadFailed": "配信ログを読み込めませんでした。",
  "emailDeliveries.noMatches": "条件に一致するメールはありません。",
  "emailDeliveries.empty": "まだメールは送信されていません。",
  "emailDeliveries.time": "日時",
  "emailDeliveries.email": "メール",
  "emailDeliveries.recipient": "宛先",
  "emailDeliveries.result": "結果",
  "emailDeliveries.sentTo": "テストモード: {address} に送信",
  "emailDeliveries.test": "テスト送信",
  "billing.billingPeriod": "請求期間",
  "billing.plansTitle": "プランを選ぶ",
  "billing.plansSubtitle":
    "学習とチャットをひとつのプランで。いつでもアップグレード・変更でき、価格は税抜です。",
  "billing.period.label": "請求期間",
  "billing.period.month": "月払い",
  "billing.period.sixMonths": "6か月",
  "billing.period.year": "年払い",
  "billing.billedAmountMonthly": "毎月 {amount} を請求",
  "billing.billedAmountSixMonths": "6か月ごとに {amount} を請求",
  "billing.billedAmountYearly": "毎年 {amount} を請求",
  "billing.firstPeriodThenRegular": "初回 {amount}、その後 {regular}",
  "billing.currentPlanBadge": "現在のプラン",
  "billing.freeAlwaysAvailable": "常に利用可能",
  "billing.freeForever": "ずっと無料・カード不要",
  "billing.perMonthShort": "/ 月",
  "billing.freeTagline": "Lumora を試して自分のペースで学習",
  "billing.freeIncludes": "含まれるもの",
  "billing.recommended": "おすすめ",
  "billing.premium": "Premium",
  "billing.premiumTagline": "すべてのレッスンで着実に上達",
  "billing.premiumIncludes": "Premium で追加",
  "billing.everythingInFree": "無料プランのすべて",
  "billing.saveVsMonthly": "月払いより {percent}% お得",
  "billing.trialBadge": "{days} 日間の無料体験",
  "billing.notIncluded": "含まれません",
  "billing.startTrialDays": "{days} 日間の無料体験を開始",
  "billing.upgrade": "Premium にアップグレード",
  "billing.extendPremium": "Premium を延長",
  "billing.paidByTransfer": "一回払い（自動更新なし）",
  "billing.noPermissionToSubscribe":
    "あなたのロールではプランを購入できません。ワークスペース管理者に相談してください。",
  "billing.plansFootnote":
    "価格は税抜です。チャットの上限は自動でリセットされ、メッセージごとの料金はありません。",
  "billing.checkoutTitle": "Premium にアップグレード",
  "billing.checkoutDescription":
    "請求期間を選び、クーポンがあれば入力して、カードまたは銀行振込で支払います。",
  "billing.feature.agentChat": "ワークスペースの AI エージェントとチャット",
  "billing.feature.helpCenter": "ヘルプセンターとサポート依頼",
  "settings.tab.account": "アカウント",
  "settings.tab.workspace": "ワークスペース",
  "settings.emailSummaryHint": "最近のアクティビティをまとめた短いメール。",
  "settings.productAnnouncementsHint": "新機能や変更点を通知に表示します。",
  "settings.workspaceIntro":
    "これらの設定はワークスペースの全員に適用されます。",
  "nav.legal": "法的文書",
  "legal.privacy": "プライバシーポリシー",
  "legal.terms": "利用規約",
  "legal.versionUpdated": "バージョン {version}・{date} 更新",
  "legal.builtInVersion": "標準版",
  "legal.fallbackNotice":
    "この文書はまだお使いの言語に対応していないため、英語で表示しています。",
  "legal.loadFailed": "文書を読み込めませんでした。",
  "legal.contents": "目次",
  "legal.backToLumora": "Lumora に戻る",
  "legal.agreeSentence": "{terms}と{privacy}を読み、同意します。",
  "legal.mustAgree":
    "続けるには利用規約とプライバシーポリシーに同意してください。",
  "legal.acceptFailed": "同意を保存できませんでした。もう一度お試しください。",
  "legal.gateTitle": "規約をご確認ください",
  "legal.gateDescription":
    "Lumora を引き続き使うには、次の文書を読んで同意してください。",
  "legal.gateUpdatedTitle": "規約を更新しました",
  "legal.gateUpdatedDescription": "変更内容を読み、同意して続けてください。",
  "legal.signOutInstead": "サインアウト",
  "legal.accept": "同意して続ける",
  "legal.admin.intro":
    "登録時にすべての利用者が同意する文書です。言語ごとに編集し、新しいバージョンとして公開します。全員に再同意を求めることもできます。正式に使う前に弁護士の確認を受けてください。",
  "legal.admin.currentVersion": "バージョン {version} を公開中",
  "legal.admin.draftLanguages": "未公開の変更: {languages}",
  "legal.admin.noDrafts": "未公開の変更はありません。",
  "legal.admin.viewPublic": "公開ページを見る",
  "legal.admin.publish": "公開",
  "legal.admin.hasDraft": "未公開の変更あり",
  "legal.admin.versions": "公開済みバージョン",
  "legal.admin.versionsHint":
    "各バージョンは公開日と公開者とともに保存され、利用者の同意はバージョンに紐づきます。",
  "legal.admin.version": "バージョン",
  "legal.admin.note": "変更内容",
  "legal.admin.acceptance": "同意",
  "legal.admin.published": "公開済み",
  "legal.admin.current": "公開中",
  "legal.admin.askedAgain": "全員に再同意を依頼",
  "legal.admin.notAsked": "再同意なし",
  "legal.admin.noVersions":
    "まだ公開されていません。標準の文章を表示しています。",
  "legal.admin.draftSaved": "下書きを保存しました。公開すると反映されます。",
  "legal.admin.saveFailed": "下書きを保存できませんでした。",
  "legal.admin.draft": "下書き",
  "legal.admin.title": "タイトル",
  "legal.admin.write": "編集",
  "legal.admin.preview": "プレビュー",
  "legal.admin.body": "本文",
  "legal.admin.markdownHint":
    "Markdown: 見出しは ##、箇条書きは -、太字は **…**。",
  "legal.admin.saveDraft": "下書きを保存",
  "legal.admin.undoChanges": "変更を元に戻す",
  "legal.admin.discardDraft": "下書きを破棄",
  "legal.admin.publishedToast": "バージョン {version} を公開しました。",
  "legal.admin.publishFailed": "文書を公開できませんでした。",
  "legal.admin.publishTitle": "バージョン {version} を公開",
  "legal.admin.publishDescription":
    "{languages} の下書きが公開されます。その他の言語は現在の文章のままです。",
  "legal.admin.notePlaceholder": "再同意を求められた利用者に表示されます",
  "legal.admin.askAgain": "全員に再同意を求める",
  "legal.admin.askAgainHint":
    "重要な変更向け: 利用者は次に Lumora を開いたときにこのバージョンへの同意が必要です。",
  "emailSettings.layout.slot.privacyUrl":
    "プライバシーポリシーのアドレス（なければ空）",
  "emailSettings.layout.slot.termsUrl": "利用規約のアドレス（なければ空）",
  "settings.agents.tabs": "エージェント設定",
  "settings.agents.tab.categories": "カテゴリ",
  "settings.agents.tab.tools": "ツール",
  "settings.agents.tab.plugins": "プラグイン",
  "settings.agents.tab.functions": "機能の担当",
  "settings.agents.title": "カテゴリと関数ツール",
  "settings.agents.description":
    "このワークスペースでエージェントを分類するカテゴリと、呼び出せる関数ツールです。",
  "settings.agents.allTools":
    "後から追加されるものを含め、すべてのツールを許可しています。",
  "settings.agents.pluginLimitFailed": "上限を保存できませんでした。",
  "settings.agents.pluginLimitSaved": "上限を保存しました",
  "settings.agents.pluginLimitHint":
    "各自が追加したプラグインのみ数え、エージェント組み込み分は含みません。0 で無効、最大 10 です。1 回のメッセージで使えるサービスは最大 10 件で、エージェント組み込み分が優先されます。",
  "settings.agents.pluginLimit": "1 人がオンにできる個人プラグイン数",
  "settings.agents.editTitle": "エージェント設定を編集",
  "settings.agents.editDescription":
    "変更はこのワークスペースの全員に適用されます。エージェントの編集画面には、ここで許可したツールだけが表示されます。",
  "tenants.agentSearchTools": "ツールを検索",
  "tenants.agentNoToolMatches": "一致するツールはありません。",
  "markdown.editor": "Markdown エディター",
  "markdown.formatting": "書式",
  "markdown.bold": "太字",
  "markdown.italic": "斜体",
  "markdown.heading": "見出し",
  "markdown.quote": "引用",
  "markdown.code": "コード",
  "markdown.link": "リンク",
  "markdown.bulletList": "箇条書き",
  "markdown.numberedList": "番号付きリスト",
  "markdown.taskList": "タスクリスト",
  "markdown.copy": "テキストをコピー",
  "markdown.copied": "コピーしました",
  "markdown.view": "表示",
  "markdown.write": "編集",
  "markdown.preview": "プレビュー",
  "markdown.split": "分割",
  "markdown.expand": "全画面",
  "markdown.collapse": "全画面を終了",
  "markdown.empty": "プレビューする内容がまだありません。",
  "markdown.supported": "Markdown 対応",
  "markdown.placeholderText": "テキスト",
  "settings.group.personal": "個人",
  "settings.group.workspace": "ワークスペース",
  "settings.area.accountDescription":
    "プロフィール、パスワード、プランの利用状況。",
  "settings.area.securityDescription": "サインイン中のデバイスと二段階認証。",
  "settings.area.notificationsDescription": "Lumora から届く通知。",
  "settings.area.plugins": "プラグイン",
  "settings.area.pluginsDescription":
    "エージェントで使うプラグインと、常に許可するツールです。",
  "settings.area.agents": "エージェント",
  "settings.area.agentsDescription":
    "カテゴリ、関数ツール、各機能を担うエージェント、アーカイブ済みエージェントのファイル保存期間。",
  "settings.area.general": "一般",
  "settings.area.generalDescription":
    "このワークスペース全員に適用されるその他の設定。",
  "nav.group.people": "ユーザー",
  "nav.group.ai": "AI とエージェント",
  "nav.group.email": "メール",
  "shell.accountNavigation": "設定メニュー",
  "shell.accountMenu": "アカウント",
  "shell.department": "部署",
  "shell.accountSettings": "アカウント設定",
  "settings.area.menu": "メニュー",
  "settings.area.menuDescription":
    "このワークスペースの全員に表示されるサイドメニューのグループ。",
  "navigation.title": "メニューのグループ",
  "navigation.description":
    "グループ内のページは1つの項目にまとめて折りたたまれます。グループにしないページはそのまま表示されます。",
  "navigation.default": "既定",
  "navigation.custom": "このワークスペース用",
  "navigation.noGroups": "グループなし：すべてのページを個別に表示します。",
  "navigation.loadFailed": "メニューのグループを読み込めませんでした。",
  "navigation.editTitle": "メニューのグループを編集",
  "navigation.editDescription":
    "変更はこのワークスペースの全員に適用されます。グループは最初のページの位置に表示され、各自は開けるページだけを見ます。",
  "navigation.groupName": "グループ名",
  "navigation.groupNumber": "グループ {number}",
  "navigation.removeGroup": "グループ {name} を削除",
  "navigation.removePage": "{name} をグループから外す",
  "navigation.addPage": "ページを追加",
  "navigation.addPageTo": "{name} にページを追加",
  "navigation.addGroup": "グループを追加",
  "navigation.restoreDefault": "既定に戻す",
  "navigation.saved": "メニューのグループを保存しました。",
  "navigation.restored": "既定のメニューに戻しました。",
  "navigation.saveFailed": "メニューのグループを保存できませんでした。",
  "navigation.needName": "すべてのグループに名前が必要です。",
  "navigation.needPages": "すべてのグループに1ページ以上必要です。",
  "settings.subtitleByApp":
    "このワークスペースの設定を、使う場所ごとにまとめています。表示されるのはあなたのロールで開ける項目だけです。",
  "settings.group.platform": "プラットフォーム",
  "settings.group.ai": "AI",
  "settings.area.email": "メール",
  "settings.area.emailDescription":
    "このワークスペースのメールの送信者、見た目、送信ルール。",
  "settings.updatedBy": "{time} に {name} が更新",
  "settings.updatedAt": "{time} に更新",
  "settings.email.delivery": "送信",
  "settings.email.deliveryReady": "メールサーバー接続済み",
  "settings.email.deliveryOff": "メールサーバー未設定",
  "settings.email.yes": "はい",
  "settings.email.no": "いいえ",
  "settings.email.off": "オフ",
  "settings.email.testModeTo": "オン：すべて {address} に送信",
  "settings.email.open": "メール設定を開く",
  "billing.tier.pro": "Pro",
  "billing.tier.max": "Max",
  "billing.tier.ultra": "Ultra",
  "billing.tier.freeTagline": "少なめのチャット枠で Lumora を試す",
  "billing.tier.proTagline": "毎日の安定した利用に",
  "billing.tier.maxTagline": "毎日たくさん使う方に",
  "billing.tier.ultraTagline": "最もたくさん使う方に",
  "billing.tier.proUsage":
    "{hours} 時間ごとのセッション枠と週ごとの枠でチャット",
  "billing.tier.multipleUsage":
    "{hours} 時間ごと・毎週 Pro の {times} 倍の利用量",
  "billing.tier.shareUsage": "{hours} 時間ごとと毎週、Pro の使用量の {times}",
  "billing.tier.splitUsage":
    "{hours} 時間のセッションごとに Pro の {session}・毎週 Pro の {week}",
  "billing.tier.everythingInPro": "Pro のすべての内容",
  "billing.perMonthTax": "/ 月 + 税",
  "billing.upgradeTo": "{plan} にアップグレード",
  "billing.switchAtRenewal": "更新時に {plan} へ切り替え",
  "billing.renewAs": "{plan} で更新",
  "billing.startsOn": "{date} 開始",
  "billing.included": "含まれる",
  "billing.comparePlans": "すべてのプランを比較",
  "billing.compareFeature": "内容",
  "billing.otherPlansTitle": "ほかのプラン",
  "billing.otherPlansHint":
    "アップグレードはすぐに適用され、今期間の残り分の差額だけをお支払いいただきます。下位プランは次回更新から始まります。",
  "billing.scheduledChange": "{date} に {plan} へ切り替わります。",
  "billing.extendPlan": "延長",
  "billing.extendPlanTitle": "{plan} を延長",
  "billing.extendHint":
    "このプランは自動更新されません。延長すると 1 期間分を追加購入でき、新しい期間は {date} の後から始まるため、日数は無駄になりません。",
  "billing.renewLaterHint":
    "このプランは一回払いで、自動更新されません。{date}（終了の 7 日前）から、ここに延長ボタンが表示され、1 期間分を追加購入できます。新しい期間は現在の終了日の後から始まります。",
  "billing.extendDescription":
    "現在のプランを 1 期間分追加購入します。新しい期間は現在の終了日の後から始まるため、日数は無駄になりません。",
  "billing.paidManually": "管理者が設定",
  "billing.usage.title": "利用状況",
  "billing.usage.hint":
    "チャット、音声、AI 採点の練習はすべてプランの枠を使います。大きなモデルや音声ほど早く消費します。",
  "billing.usage.session": "現在のセッション",
  "billing.usage.week": "今週",
  "billing.usage.percentUsed": "{percent}% 使用",
  "billing.usage.resets": "{time} にリセット",
  "billing.usage.startsWithNext": "次のメッセージから開始",
  "billing.usage.loadFailed": "利用状況を読み込めません。",
  "billing.usage.limitReached": "チャットの上限に達しました。",
  "billing.usage.limitReachedUntil":
    "チャットの上限に達しました。{time} にリセットされます。",
  "billing.usage.nearSession":
    "このセッションの枠を {percent}% 使用 · {time} にリセット",
  "billing.usage.nearWeek": "今週の枠を {percent}% 使用 · {time} にリセット",
  "billing.usage.seePlans": "プランを見る",
  "billing.change.upgradeDescription":
    "新しいプランはすぐに適用されます。今期間の残り分の差額だけをお支払いいただきます。",
  "billing.change.downgradeTitle": "{plan} に切り替え",
  "billing.change.downgradeDescription":
    "現在のプランは今期間の終わりまで続きます。今は請求されません。",
  "billing.change.dueNow": "今回のお支払い",
  "billing.change.startsOn": "新プランの開始",
  "billing.change.now": "今すぐ",
  "billing.change.prorationNote":
    "今期間の残り日数分をカードに請求します（税抜）。更新は新プランの料金になります。",
  "billing.change.transferNote":
    "今期間の残り日数分を銀行振込でお支払いいただきます。終了日は変わりません。",
  "billing.change.downgradeNote":
    "{date} まで現在のプランが続き、その後は新プランの料金で更新されます。",
  "billing.change.confirmUpgrade": "今すぐアップグレード",
  "billing.change.confirmDowngrade": "更新時に切り替え",
  "billing.change.payByTransfer": "銀行振込で支払う",
  "billing.change.working": "処理中…",
  "billing.change.previewFailed": "この変更の料金を計算できません。",
  "billing.change.failed": "プランを変更できません。",
  "billing.change.upgraded": "{plan} になりました。",
  "billing.change.scheduled": "{plan} は {date} に始まります。",
  "billingAdmin.tiersTitle": "プラン",
  "billingAdmin.tiersHint":
    "各有料プランの月額（税抜）。長い期間は下の割引を使います。",
  "billingAdmin.monthlyPrice": "月額",
  "billingAdmin.periodsTitle": "請求期間",
  "billingAdmin.periodsHint":
    "販売する期間と、6 か月・12 か月を一括払いしたときの割引。",
  "billingAdmin.noDiscount": "定価",
  "billingAdmin.periodDiscount": "割引",
  "billingAdmin.limitsTitle": "チャットの上限",
  "billingAdmin.limitsHint":
    "Free を含むすべてのプランに、セッションごとと週ごとの枠があります。Pro の枠をモデル費用（USD）で設定し、他のプランはその倍数になります。学習は制限されません。",
  "billingAdmin.allowanceTier": "プラン",
  "billingAdmin.allowanceSession": "セッションごと（× Pro）",
  "billingAdmin.allowanceWeek": "週ごと（× Pro）",
  "billingAdmin.allowanceResult": "枠（セッション・週）",
  "billingAdmin.allowanceBase": "基準",
  "billingAdmin.freeCost":
    "Free アカウント 1 件のモデル費用は月に最大 {amount} です。",
  "billingAdmin.sessionHours": "セッションの長さ",
  "billingAdmin.proSessionBudget": "Pro のセッションごとの枠",
  "billingAdmin.proWeeklyBudget": "Pro の週ごとの枠",
  "billingAdmin.budgetHint":
    "USD 建てのモデル費用（各モデルの価格での入力・キャッシュ・出力トークン）。ユーザーには割合だけが表示されます。",
  "billingAdmin.multiplier": "{plan} × Pro / {window}",
  "billingAdmin.marginTitle": "コスト確認",
  "billingAdmin.marginHint":
    "各プランの月あたりの収入と、毎週の枠を使い切った場合のモデル費用を並べます。70% を超えると警告します。",
  "billingAdmin.marginPlan": "プラン",
  "billingAdmin.marginRevenue": "収入 / 月",
  "billingAdmin.marginCost": "最大モデル費用 / 月",
  "billingAdmin.marginShare": "費用の割合",
  "billingAdmin.marginFlagged": "{count} 件が 70% 超",
  "billingAdmin.taxTitle": "税",
  "billingAdmin.taxHint":
    "価格は税抜で表示します。Stripe Tax はカード決済時に税を加え、銀行振込は固定税率の VAT を加えます。",
  "billingAdmin.stripeTax": "カード決済で Stripe Tax",
  "billingAdmin.stripeTaxHint":
    "Stripe アカウントで Stripe Tax の設定が必要です。決済時に請求先住所を尋ねます。",
  "billingAdmin.transferVat": "銀行振込に VAT を加える",
  "billingAdmin.transferVatPercent": "VAT 税率",
  "billingAdmin.invalidSettings":
    "値を確認してください: 価格 5〜10,000 USD、割引 0〜50%、週の枠はセッションの枠以上。",
  "billingAdmin.tabSubscribers": "契約者",
  "billingAdmin.subscribersTitle": "有料アカウント",
  "billingAdmin.subscribersHint":
    "現在または過去に有料プランがあるアカウント。現金など別の方法で支払われたときは手動でプランを設定します。",
  "billingAdmin.subscribersAll": "すべて",
  "billingAdmin.subscribersEnded": "終了",
  "billingAdmin.subscribersFilter": "プランで絞り込み",
  "billingAdmin.subscribersSearch": "メールまたは名前で検索",
  "billingAdmin.subscribersAccount": "アカウント",
  "billingAdmin.subscribersUntil": "支払済み期限",
  "billingAdmin.subscribersMethod": "支払方法",
  "billingAdmin.subscribersEndedOn": "{date} 終了",
  "billingAdmin.subscribersEmpty": "有料アカウントはまだありません。",
  "billingAdmin.subscribersNoMatches": "一致するアカウントはありません。",
  "billingAdmin.method.Stripe": "カード（Stripe）",
  "billingAdmin.method.BankTransfer": "銀行振込",
  "billingAdmin.method.Manual": "手動設定",
  "billingAdmin.method.Simulated": "テスト支払い",
  "billingAdmin.grantTitle": "手動でプランを設定",
  "billingAdmin.grantSetPlan": "プランを設定",
  "billingAdmin.grantDescription":
    "現金など別の方法での支払い用です。理由は支払履歴と監査ログに残ります。",
  "billingAdmin.grantAccountPlaceholder": "名前またはメールでメンバーを検索",
  "billingAdmin.grantAccountNone": "一致する有効なメンバーはいません。",
  "billingAdmin.grantAccountLoadFailed": "メンバーを読み込めませんでした。",
  "billingAdmin.grantEmail": "アカウント",
  "billingAdmin.grantPlan": "プラン",
  "billingAdmin.grantUntil": "支払済み期限",
  "billingAdmin.grantAmount": "受領額（任意）",
  "billingAdmin.grantCurrency": "通貨",
  "billingAdmin.grantReason": "理由",
  "billingAdmin.grantReasonPlaceholder": "事務所で現金 1,200,000 VND を受領",
  "billingAdmin.grantReasonHint":
    "必須。設定と一緒に保存され、アカウントの履歴に表示されます。",
  "billingAdmin.grantSubmit": "プランを設定",
  "billingAdmin.grantSaved": "{plan} を設定しました。",
  "billingAdmin.grantEnded": "有料利用を終了しました。",
  "billingAdmin.grantFailed": "プランを設定できません。",
  "billingAdmin.grantStripeBlocked":
    "Stripe のカード払いです。先に Stripe で解約してください。",
  "billingAdmin.adjustTitle": "プランを調整",
  "billingAdmin.adjustSubmit": "変更を保存",
  "billingAdmin.planUntil": "{plan} · {date} まで",
  "billingAdmin.grantCurrent": "現在",
  "billingAdmin.grantAfter": "保存後",
  "billingAdmin.grantDowngradeWarning":
    "プランが {from} から {to} に下がります。",
  "billingAdmin.grantShortenWarning":
    "現在の期限（{date}）より早く利用が終了します。",
  "billingAdmin.grantScheduledWarning":
    "予約されているプラン変更は取り消されます。",
  "billingAdmin.revokeTitle": "プランを取り消す",
  "billingAdmin.revokeSubmit": "プランを取り消す",
  "billingAdmin.revokeHint": "アカウントはすぐに Free に戻ります。",
  "billingAdmin.revokeReasonPlaceholder": "誤ったアカウントに付与した",
  "billingAdmin.revokeReasonHint":
    "必須。この変更とともに保存され、アカウントの履歴に表示されます。",
  "billingAdmin.revokeFailed": "プランを取り消せませんでした。",
  "billingAdmin.historyTitle": "支払履歴",
  "billingAdmin.historyDescription": "支払いと手動設定のプラン（新しい順）。",
  "billingAdmin.historyEmpty": "支払いはまだありません。",
  "billingAdmin.recordedBy": "{email} が記録",
  "billingAdmin.window.session": "セッション",
  "billingAdmin.window.week": "週",
  "auth.continueWithProvider": "{provider} で続行",
  "auth.reset.title": "パスワードをお忘れですか？",
  "auth.reset.description":
    "仕事用メールアドレスを入力してください。新しいパスワードを設定するための6桁のコードを送信します。",
  "auth.reset.invalidEmail": "有効なメールアドレスを入力してください。",
  "auth.reset.sendCode": "コードを送信",
  "auth.reset.sendFailed":
    "コードを送信できませんでした。しばらくしてからお試しください。",
  "auth.reset.newPasswordTitle": "新しいパスワードを設定",
  "auth.reset.codeSentTo":
    "このメールアドレスのアカウントがあれば、次の宛先にコードを送信しました:",
  "auth.reset.newPassword": "新しいパスワード",
  "auth.reset.confirmPassword": "新しいパスワード（確認）",
  "auth.reset.passwordHint": "{count} 文字以上。",
  "auth.reset.passwordTooShort": "{count} 文字以上にしてください。",
  "auth.reset.passwordMismatch": "パスワードが一致しません。",
  "auth.reset.save": "新しいパスワードを保存",
  "auth.reset.saving": "保存中…",
  "auth.reset.failed": "パスワードを変更できませんでした。",
  "auth.reset.changeEmail": "別のメールアドレスを使う",
  "auth.reset.done":
    "パスワードを変更し、他の端末からはサインアウトしました。新しいパスワードでサインインしてください。",
  "auth.reset.codeInvalid":
    "コードが正しくないか、期限切れです。最新のメールを確認するか、新しいコードを送信してください。",
  "auth.reset.wait":
    "少し前にコードを送信しました。しばらく待ってから再度お試しください。",
  "help.messageCount": "{count} 件のメッセージ",
  "help.conversation": "やり取り",
  "help.replyPlaceholder": "サポートチームへの返信を入力…",
  "help.replyPlaceholderSupport": "依頼者への返信を入力…",
  "help.sendShortcut": "⌘/Ctrl + Enter で送信",
  "help.details": "リクエストの詳細",
  "help.status": "ステータス",
  "help.requester": "依頼者",
  "help.createdAt": "送信日時",
  "help.lastActivity": "最終更新",
  "help.closedAt": "クローズ日時",
  "helpAdmin.settings": "設定",
  "helpAdmin.owner": "担当",
  "helpAdmin.unassigned": "未割り当て",
  "helpAdmin.ownerAll": "すべて",
  "helpAdmin.ownerMine": "自分の担当",
  "helpAdmin.ownerPeople": "サポート担当者",
  "helpAdmin.ownerDepartments": "部署",
  "helpAdmin.ownerUnknown": "利用できない担当者",
  "helpAdmin.assigned": "依頼を割り当てました",
  "helpAdmin.unassignedDone": "担当を外しました",
  "helpAdmin.assignFailed": "依頼を割り当てられませんでした。",
  "helpAdmin.waitingHint": "サポート待ちの依頼",
  "helpAdmin.queueEmptyMine": "あなたや部署に割り当てられた依頼はありません。",
  "nav.waitingCount": "{count}件待ち",
  "notifications.supportRequestedTitle": "{person}さんがサポートを依頼しました",
  "notifications.supportRepliedTitle":
    "{person}さんがサポート依頼に返信しました",
  "notifications.supportAssignedTitle": "サポート依頼が割り当てられました",
  "notifications.supportMessageBody": "{subject}：{message}",
  "notifications.supportAssignedBody": "{subject} · 割り当て: {person}",
  "helpRouting.title": "新しい依頼の振り分け",
  "helpRouting.description":
    "トピックごとに新しい依頼の担当者を選びます。担当者のないトピックはサポート担当者全員に通知されます。",
  "helpRouting.everyone": "サポート担当者全員",
  "helpRouting.saved": "振り分けを保存しました",
  "helpRouting.saveFailed": "振り分けを保存できませんでした。",
  "helpRouting.loadFailed": "振り分けを読み込めませんでした。",
  "settings.area.help": "ヘルプとサポート",
  "settings.area.helpDescription": "トピック別の新しいサポート依頼の担当",
  "settings.area.helpOpenQueue": "依頼一覧を開く",
  "emailTemplates.event.supportRequestCreated": "新しいサポート依頼",
  "emailTemplates.event.supportRequestReplied": "依頼者が返信",
  "emailTemplates.event.supportRequestAssigned": "サポート依頼の割り当て",
  "audit.phrase": "{subject}: {verb}",
  "audit.subject.tenant": "ワークスペース",
  "audit.subject.tenantDomain": "ドメイン",
  "audit.subject.tenantUser": "メンバー",
  "audit.subject.tenantAgentCategories": "エージェントのカテゴリ",
  "audit.subject.tenantAgentFunctions": "エージェントの関数ツール",
  "audit.subject.user": "ユーザー",
  "audit.subject.userInvitation": "招待",
  "audit.subject.agent": "エージェント",
  "audit.subject.agentRetentionSettings": "エージェントのファイル保持",
  "audit.subject.agentProviderProvisioning": "エージェントのセットアップ",
  "audit.subject.agentKnowledgeFile": "ナレッジファイル",
  "audit.subject.agentKnowledgeFileIngestion": "ナレッジファイルの処理",
  "audit.subject.agentFunctionMapping": "エージェントの割り当て",
  "audit.subject.agentMember": "エージェントのメンバー",
  "audit.subject.agentDepartment": "エージェントの部署",
  "audit.subject.department": "部署",
  "audit.subject.departmentMember": "部署のメンバー",
  "audit.subject.ingestionJob": "処理ジョブ",
  "audit.subject.chatSession": "チャット",
  "audit.subject.learningUnit": "学習ユニット",
  "audit.subject.course": "コース",
  "audit.subject.level": "レベル",
  "audit.subject.unit": "ユニット",
  "audit.subject.lesson": "レッスン",
  "audit.subject.workbook": "ワークブック",
  "audit.subject.grammarTopic": "文法トピック",
  "audit.subject.studyPath": "学習パス",
  "audit.subject.studyLearningSettings": "学習設定",
  "audit.subject.studyLesson": "学習レッスン",
  "audit.subject.studyQuestion": "問題",
  "audit.subject.readingListeningLesson": "リーディング・リスニングのレッスン",
  "audit.subject.integratedStudyLevel": "統合学習のレベル",
  "audit.subject.integratedStudyUnit": "統合学習のユニット",
  "audit.subject.integratedStudyQuestion": "統合学習の問題",
  "audit.subject.leaderboard": "ランキング",
  "audit.subject.leaderboardSchedule": "ランキングの更新スケジュール",
  "audit.subject.leaderboardRefresh": "ランキングの更新",
  "audit.subject.billingSettings": "支払い設定",
  "audit.subject.billingPromotion": "プロモーション",
  "audit.subject.subscription": "サブスクリプション",
  "audit.subject.payment": "支払い",
  "audit.subject.helpArticle": "ヘルプ記事",
  "audit.subject.supportTicket": "サポート依頼",
  "audit.subject.supportRouting": "サポートの振り分け",
  "audit.subject.workspace": "ワークスペース（旧）",
  "audit.subject.workspaceMember": "ワークスペースのメンバー（旧）",
  "audit.subject.ontologyPack": "オントロジーパック",
  "audit.subject.ontologyPackVersion": "オントロジーのバージョン",
  "audit.subject.ontologyVersion": "オントロジーのバージョン",
  "audit.subject.ontologyModelFile": "オントロジーのデータファイル",
  "audit.subject.ontologyAction": "オントロジーのアクション",
  "audit.subject.ontologyActionProposal": "アクションの提案",
  "audit.subject.ontologyActionLogEntry": "アクションの記録",
  "audit.subject.platform": "プラットフォーム",
  "audit.subject.rolePermission": "ロールの権限",
  "audit.subject.userRole": "ユーザーのロール",
  "audit.subject.role": "ロール",
  "audit.verb.created": "作成",
  "audit.verb.updated": "更新",
  "audit.verb.deleted": "削除",
  "audit.verb.archived": "アーカイブ",
  "audit.verb.published": "公開",
  "audit.verb.unpublished": "非公開",
  "audit.verb.added": "追加",
  "audit.verb.removed": "削除",
  "audit.verb.roleChanged": "役割を変更",
  "audit.verb.imported": "インポート",
  "audit.verb.uploaded": "アップロード",
  "audit.verb.shared": "共有",
  "audit.verb.applied": "適用",
  "audit.verb.requested": "依頼",
  "audit.verb.approved": "承認",
  "audit.verb.rejected": "却下",
  "audit.verb.reverted": "元に戻す",
  "audit.verb.reordered": "並べ替え",
  "audit.verb.granted": "付与",
  "audit.verb.answered": "回答",
  "audit.verb.closed": "クローズ",
  "audit.verb.assigned": "割り当て",
  "audit.verb.succeeded": "成功",
  "audit.verb.failed": "失敗",
  "audit.verb.started": "開始",
  "audit.verb.completed": "完了",
  "audit.verb.resent": "再送信",
  "audit.verb.revoked": "取り消し",
  "audit.verb.dataPurged": "データを削除",
  "audit.verb.loggedIn": "サインイン",
  "audit.verb.loggedOut": "サインアウト",
  "audit.verb.registered": "登録",
  "audit.verb.resolved": "アクセス",
  "audit.verb.accessDenied": "アクセス拒否",
  "audit.verb.queued": "キューに追加",
  "audit.verb.upserted": "保存",
  "audit.verb.moved": "移動",
  "audit.verb.deactivated": "無効化",
  "audit.verb.activated": "有効化",
  "audit.whole.platformSystemEvent": "システムイベント",
  "audit.whole.manualGrant": "プランを手動で付与",
  "agents.inUse": "使用中",
  "chat.feedback.helpful": "役に立った",
  "chat.feedback.notHelpful": "役に立たなかった",
  "chat.feedback.failed":
    "評価を保存できませんでした。もう一度お試しください。",
  "chat.starters": "質問の例",
  "agents.session.conversation": "会話の開始",
  "agents.session.conversationHint":
    "空のチャットに表示される内容：入力欄のプレースホルダーと、クリックして始められる質問例（最大4つ）。",
  "agents.session.inputPlaceholder": "入力欄のプレースホルダー",
  "agents.session.starterPrompt": "質問の例",
  "agents.session.addStarter": "質問の例を追加",
  "agents.session.skills": "スキル",
  "agents.session.skillsHint":
    "特定の作業向けの指示です。エージェントは各スキルの名前と使う場面だけを見て、必要なときにだけ指示を読むため、長い手順がメッセージごとにトークンを消費しません。",
  "agents.session.addSkill": "スキルを追加",
  "agents.session.skillName": "名前（例: check-damage）",
  "agents.session.skillDescription": "使う場面",
  "agents.session.skillContent": "指示（Markdown）",
  "agents.evaluations.runCase": "ケース {number} を実行",
  "agents.evaluations.feedback": "チャットからのフィードバック",
  "agents.evaluations.feedbackNone": "まだ評価された回答はありません。",
  "agents.evaluations.feedbackRate": "{rate} が役に立った",
  "agents.evaluations.feedbackRecent":
    "直近 {days} 日: 役に立った {helpful}、役に立たなかった {notHelpful}（{rate}）",
  "agents.evaluations.feedbackPrivacy":
    "件数のみ表示し、会話の内容は非公開のままです。",
  "agents.evaluations.passScore": "合格スコア",
  "agents.evaluations.passScoreHint":
    "ルーブリックのスコアがこの値以上なら合格です（0.1〜1）。",
  "agents.evaluations.myNotHelpful": "あなたが役に立たなかったと評価した回答",
  "agents.evaluations.noRatedAnswers":
    "まだありません。チャットで親指ボタンを使って回答を評価してください。",
  "agents.evaluations.addAsCase": "ケースとして追加",
  "agents.evaluations.added": "追加済み",
  "aiModels.cacheWritePrice": "キャッシュ書き込み (USD / 100万トークン)",
  "aiModels.cacheWriteHint":
    "GPT-5.6 以降はプロンプトキャッシュへの書き込みトークンが課金される場合があります。空欄の場合は入力として課金します。",
  "aiModels.audioInputPrice": "音声入力 (USD / 100万トークン)",
  "aiModels.audioOutputPrice": "音声出力 (USD / 100万トークン)",
  "aiModels.audioPriceHint":
    "音声会話では、モデルが聞く音声と話す音声に料金がかかります。モデルの Azure 価格表から価格を入力してください。キャッシュの価格が空なら音声入力の価格で計算します。",
  "aiModels.audioPriceRequired": "音声の入力と出力の価格を入力してください。",
  "aiModels.cachedAudioAboveInput":
    "キャッシュ済み音声入力の価格は音声入力の価格を超えられません。",
  "aiModels.cachedAudioInputPrice":
    "キャッシュ済み音声入力 (USD / 100万トークン)",
  "aiModels.audioPrices": "音声",
  "aiModels.textPricesHint":
    "音声でもテキストトークンを使います：エージェントの指示、ツールの結果、読み返す文字起こし、エージェントが書くテキストです。",
  "aiModels.textPrices": "テキスト",
  "agents.page.sections": "エージェントのセクション",
  "agents.page.notFound":
    "このエージェントは存在しないか、開く権限がありません。",
  "nav.jobSchedule": "ジョブスケジュール",
  "jobs.tabJobs": "ジョブ",
  "jobs.tabHistory": "履歴",
  "jobs.title": "バックグラウンドジョブ",
  "jobs.hint":
    "バックグラウンドジョブの実行時刻を設定します。変更はすぐに反映されます。",
  "jobs.timesIn": "時刻は {zone} です。",
  "jobs.timeZone": "タイムゾーン",
  "jobs.assign": "ジョブを割り当て",
  "jobs.searchLabel": "ジョブを検索",
  "jobs.searchPlaceholder": "ジョブまたは機能で検索",
  "jobs.statusFilter": "ジョブの状態",
  "jobs.filter.all": "すべて",
  "jobs.col.job": "ジョブ",
  "jobs.col.schedule": "スケジュール",
  "jobs.col.status": "状態",
  "jobs.col.nextRun": "次回の実行",
  "jobs.col.lastRun": "前回の実行",
  "jobs.status.onSchedule": "スケジュール実行",
  "jobs.status.off": "オフ",
  "jobs.status.running": "実行中",
  "jobs.status.overtime": "時間超過",
  "jobs.status.starting": "開始中…",
  "jobs.startedAt": "{time} に開始",
  "jobs.never": "未実行",
  "jobs.today": "今日 {time}",
  "jobs.tomorrow": "明日 {time}",
  "jobs.yesterday": "昨日 {time}",
  "jobs.empty":
    "割り当てられたジョブはありません。ジョブを割り当てるとスケジュールで実行されます。",
  "jobs.noMatches": "一致するジョブはありません。",
  "jobs.loadFailed": "ジョブを読み込めませんでした。",
  "jobs.action.runNow": "今すぐ実行",
  "jobs.action.edit": "スケジュールを編集",
  "jobs.action.history": "履歴を見る",
  "jobs.action.unassign": "割り当て解除",
  "jobs.runningHint": "現在実行中です。",
  "jobs.startingHint": "まもなく実行されます。",
  "jobs.runNowStarted": "{job} をまもなく実行します。",
  "jobs.runNowFailed": "ジョブを開始できませんでした。",
  "jobs.unassignTitle": "{job} の割り当てを解除しますか？",
  "jobs.unassignHint":
    "ジョブは実行を停止し、一覧から外れます。履歴は残り、後で再び割り当てられます。",
  "jobs.unassignRunningHint": "実行中の処理は最後まで完了します。",
  "jobs.unassignFailed": "割り当てを解除できませんでした。",
  "jobs.unassignedNotice": "{job} の割り当てを解除しました。",
  "jobs.repeat.everyMinutes": "{count} 分ごと",
  "jobs.repeat.everyHour": "毎時 :{minute}",
  "jobs.repeat.everyHours": "{count} 時間ごと :{minute}",
  "jobs.repeat.daily": "毎日 {times}",
  "jobs.repeat.weekly": "{days} {time}",
  "jobs.repeat.weekdays": "平日 {time}",
  "jobs.repeat.monthly": "毎月 {day} 日 {time}",
  "jobs.repeat.custom": "カスタムスケジュール",
  "jobs.editTitle": "スケジュールを編集：{job}",
  "jobs.runOnSchedule": "スケジュールで実行",
  "jobs.runOnScheduleHint":
    "オフ：「今すぐ実行」を押したときだけ実行されます。",
  "jobs.howToSet": "設定方法",
  "jobs.quickPick": "かんたん設定",
  "jobs.enterCron": "cron を入力",
  "jobs.repeat": "繰り返し",
  "jobs.mode.minutes": "数分ごと",
  "jobs.mode.hours": "数時間ごと",
  "jobs.mode.daily": "毎日",
  "jobs.mode.weekly": "毎週",
  "jobs.mode.monthly": "毎月",
  "jobs.interval": "間隔",
  "jobs.everyHourOption": "1 時間ごと",
  "jobs.everyHoursOption": "{count} 時間ごと",
  "jobs.atMinute": "分",
  "jobs.time": "時刻",
  "jobs.days": "曜日",
  "jobs.dayOfMonth": "日付",
  "jobs.dayOfMonthHint": "この日がない月はスキップされます（例：4 月 31 日）。",
  "jobs.problem.time": "時刻を HH:MM で入力してください。",
  "jobs.problem.weekdays": "少なくとも 1 日選んでください。",
  "jobs.problem.day": "1〜31 の日付を選んでください。",
  "jobs.cron": "cron",
  "jobs.cronHint":
    "5 つのフィールド：分 時 日 月 曜日（{zone}）。実行間隔は {minutes} 分以上。",
  "jobs.cronInvalid":
    "このスケジュールは無効です。5 つのフィールドで、{minutes} 分以上の間隔にしてください。",
  "jobs.cronToSave": "保存する cron",
  "jobs.inZone": "{zone}",
  "jobs.nextRuns": "次の {count} 回",
  "jobs.noNextRuns": "このスケジュールは実行されません。",
  "jobs.offPreviewHint": "オフの間、これらの実行はスキップされます。",
  "jobs.maxDuration": "最大実行時間（分）",
  "jobs.maxDurationPlaceholder": "既定：{minutes}",
  "jobs.maxDurationHint":
    "空欄ならジョブの既定値（{minutes} 分）。5〜720。超えた実行は続行され、履歴で「時間超過」と表示されます。",
  "jobs.maxDurationInvalid": "5〜720 の数値を入力するか、空欄にしてください。",
  "jobs.recentRuns": "最近の実行",
  "jobs.noRecentRuns": "まだ実行されていません。",
  "jobs.updatedBy": "{time} に {name} が更新",
  "jobs.updatedBySystem": "{time} に Lumora が割り当て",
  "jobs.saved": "{job} のスケジュールを保存しました。",
  "jobs.saveFailed": "スケジュールを保存できませんでした。",
  "jobs.assignTitle": "ジョブを割り当て",
  "jobs.assignHint": "ジョブを選び、実行時刻を設定します。",
  "jobs.feature": "機能",
  "jobs.job": "ジョブ",
  "jobs.featureCount": "{total} 件中 {open} 件未割り当て",
  "jobs.featureAllAssigned": "この機能のジョブはすべて割り当て済みです。",
  "jobs.noUnassigned": "すべてのジョブが割り当て済みです。",
  "jobs.defaultSchedule": "既定：{schedule}",
  "jobs.assignAction": "割り当て",
  "jobs.assignedNotice": "{job} を割り当てました。",
  "jobs.assignFailed": "ジョブを割り当てられませんでした。",
  "jobs.timeZoneTitle": "タイムゾーン",
  "jobs.timeZoneHint":
    "すべてのスケジュールはこのタイムゾーンで解釈され、このページの時刻もこれで表示されます。次回の実行はすぐに変わります。",
  "jobs.timeZoneSearch": "タイムゾーンを検索",
  "jobs.timeZoneNone": "一致するタイムゾーンはありません。",
  "jobs.timeZoneMore": "さらに入力して絞り込んでください。",
  "jobs.timeZoneSaved": "タイムゾーンを {zone} に変更しました。",
  "jobs.timeZoneFailed": "タイムゾーンを変更できませんでした。",
  "jobs.name.expireActionProposals": "アクション提案の期限切れ処理",
  "jobs.description.expireActionProposals":
    "24 時間を超えて待機しているエージェントのアクション提案を期限切れにします。",
  "jobs.name.releaseArchivedFiles":
    "アーカイブ済みエージェントのファイルを解放",
  "jobs.description.releaseArchivedFiles":
    "ワークスペースの保持期間を超えてアーカイブされたエージェントのファイルを解放します。",
  "jobs.name.purgeRunHistory": "ジョブ履歴の整理",
  "jobs.description.purgeRunHistory":
    "{days} 日より古いジョブ実行を削除します。スケジュール変更は残ります。",
  "jobs.name.resumeBackgroundWork": "バックグラウンド処理の再開",
  "jobs.description.resumeBackgroundWork":
    "各バックグラウンド処理キューに一度ずつ通知し、再起動やメッセージ消失で残った処理を続けます。",
  "jobs.name.queueScheduledAutomations": "スケジュールされた自動化の開始",
  "jobs.description.queueScheduledAutomations":
    "スケジュール時刻になったオントロジー自動化を開始します。",
  "jobs.name.queueScheduledEvaluations": "スケジュールされた評価の開始",
  "jobs.description.queueScheduledEvaluations":
    "スケジュール時刻になったエージェント評価スイートを開始します。",
  "jobs.name.queueConnectorSyncs": "接続データの更新",
  "jobs.description.queueConnectorSyncs":
    "変更された、または 1 時間以上経過した外部データソースの更新をキューに入れます。",
  "jobs.feature.ontology": "オントロジー",
  "jobs.feature.agents": "エージェント",
  "jobs.feature.jobs": "ジョブスケジュール",
  "jobs.feature.background": "バックグラウンド処理",
  "jobs.duration.underSecond": "1 秒未満",
  "jobs.duration.seconds": "{count} 秒",
  "jobs.duration.minutes": "{minutes} 分 {seconds} 秒",
  "jobs.result.Running": "実行中",
  "jobs.result.Succeeded": "成功",
  "jobs.result.Failed": "失敗",
  "jobs.result.Interrupted": "中断",
  "jobs.result.Overtime": "時間超過",
  "jobs.trigger.Schedule": "スケジュール",
  "jobs.trigger.RunNow": "今すぐ実行",
  "jobs.change.Assigned": "割り当て",
  "jobs.change.ScheduleChanged": "スケジュール変更",
  "jobs.change.TurnedOn": "オン",
  "jobs.change.TurnedOff": "オフ",
  "jobs.change.MaxDurationChanged": "最大実行時間の変更",
  "jobs.change.Unassigned": "割り当て解除",
  "jobs.change.TimeZoneChanged": "タイムゾーン変更",
  "jobs.history.view": "履歴の表示",
  "jobs.history.runs": "実行",
  "jobs.history.changes": "スケジュール変更",
  "jobs.history.export": "CSV を書き出す",
  "jobs.history.exportFailed": "履歴を書き出せませんでした。",
  "jobs.history.allFeatures": "すべての機能",
  "jobs.history.allJobs": "すべてのジョブ",
  "jobs.history.allJobsRow": "すべてのジョブ",
  "jobs.history.result": "結果",
  "jobs.history.allResults": "すべての結果",
  "jobs.history.trigger": "トリガー",
  "jobs.history.allTriggers": "すべてのトリガー",
  "jobs.history.change": "変更",
  "jobs.history.allChanges": "すべての変更",
  "jobs.history.from": "開始日",
  "jobs.history.to": "終了日",
  "jobs.history.col.time": "日時",
  "jobs.history.col.trigger": "トリガー",
  "jobs.history.col.result": "結果",
  "jobs.history.col.duration": "所要時間",
  "jobs.history.col.output": "出力",
  "jobs.history.col.person": "担当者",
  "jobs.history.col.change": "変更",
  "jobs.history.col.detail": "詳細",
  "jobs.history.system": "Lumora",
  "jobs.history.systemHint": "既定のスケジュール",
  "jobs.history.on": "オン",
  "jobs.history.defaultDuration": "既定",
  "jobs.history.minutes": "{count} 分",
  "jobs.history.stopped": "スケジュール停止",
  "jobs.history.emptyRuns": "まだ実行されていません。",
  "jobs.history.emptyChanges": "スケジュール変更はまだありません。",
  "jobs.history.noMatches": "条件に一致する項目はありません。",
  "jobs.history.loadFailed": "履歴を読み込めませんでした。",
  "jobs.output.nothing": "処理対象なし",
  "jobs.output.expired": "{count} 件を期限切れに",
  "jobs.output.deleted": "{count} 件を削除",
  "jobs.output.agents": "{count} 件のエージェントを処理",
  "jobs.output.queues": "{count} 件のキューに通知",
  "jobs.output.started": "{count} 件を開始",
  "jobs.output.queued": "{count} 件をキューに追加",
  "agents.page.general": "全般",
  "agents.page.tools": "関数とオントロジー",
  "agents.members.inviteTitle": "招待",
  "agents.members.inviteHint":
    "ユーザーや部署全体を選び、このエージェントで何ができるかを決めます。",
  "agents.members.whom": "人または部署",
  "agents.members.whomPlaceholder": "名前、メール、部署で検索",
  "agents.members.inviteCount": "{count} 件を招待",
  "agents.members.invited": "{count} 件を招待しました",
  "agents.members.departmentHint":
    "追加したユーザーや部署には「利用」が付きます。他の権限は下の表でチェックしてください。",
  "agents.members.departments": "部署",
  "agents.members.people": "人",
  "agents.permission.hint":
    "利用: エージェントとチャットします。管理: 設定、ナレッジファイル、関数を編集します。公開: バージョンを公開します。削除: エージェントを削除します。共有: ユーザーや部署を招待します。部署のメンバーは、後から加わった人も含めて部署の権限を持ちます。自分が持つ権限だけを付与できます。",
  "agents.permission.share": "共有",
  "agents.permission.delete": "削除",
  "agents.permission.publish": "公開",
  "agents.permission.manage": "管理",
  "agents.permission.use": "利用",
  "agents.members.whoColumn": "ユーザーまたは部署",
  "agents.members.departmentCount": "メンバー {count} 人",
  "agents.evaluations.howTitle": "評価の仕組み",
  "agents.evaluations.how1":
    "ケースを書く：エージェントが扱うべき質問と、良い回答に含まれるべき内容。",
  "agents.evaluations.how2":
    "指示やモデルを変えたら、1つ以上のモデルで実行します。",
  "agents.evaluations.how3":
    "結果を見る：どのケースが合格したか、その理由、2回の実行の比較。",
  "agents.evaluations.suite": "評価セット",
  "agents.evaluations.suiteOption": "{name}（{count} ケース）",
  "agents.evaluations.settings": "セット設定",
  "agents.evaluations.suiteHint":
    "セットは一緒に実行するケースをまとめます（例：トピックごと）。",
  "agents.evaluations.suiteName": "名前",
  "agents.evaluations.suiteNamePlaceholder": "例：レンタル料金",
  "agents.evaluations.casesTab": "ケース（{count}）",
  "agents.evaluations.runsTab": "実行と結果",
  "agents.evaluations.casesHint":
    "▶ は「実行」で選んだモデルで1ケースを実行します（未選択なら既定モデル）。",
  "agents.evaluations.caseHint":
    "追加したすべてのチェックに合格するとケースが合格します。",
  "agents.evaluations.questionPlaceholder":
    "例：シティバイクを1日借りるといくらですか？",
  "agents.evaluations.functionsHint":
    "回答はこれらの関数から得る必要があります（例：ナレッジファイルの検索）。",
  "agents.evaluations.phrasesPlaceholder": "12ユーロ, ヘルメット",
  "agents.evaluations.phrasesHint":
    "カンマ区切り、大文字小文字は区別しません。",
  "agents.evaluations.rubricPlaceholder":
    "例：1日料金を示し、ヘルメット込みであると述べる。",
  "agents.evaluations.rubricHint":
    "採点モデルがこれに基づき0〜1で採点し、セットの合格スコアで判定します。",
  "agents.function.memoryUpdate": "メモリー",
  "agents.function.memoryUpdateDescription":
    "各ユーザーが共有した長く使う情報（名前、役割、好み）をこのエージェントとのチャット間で記憶します。各ユーザーは自分の情報だけを表示・削除できます。",
  "aiModels.reasoningSummary": "思考の要約を表示",
  "connectors.title": "プラグイン",
  "connectors.description":
    "このワークスペースが対応する外部サービス（MCP サーバー）とスキルです。エージェントに組み込むか、各自が［設定 › プラグイン］で追加します。AI プロバイダーはインターネット経由でサーバーを呼び出すため、公開アクセスできる必要があります。",
  "connectors.add": "コネクターを追加",
  "connectors.addTitle": "MCP コネクターを追加",
  "connectors.editTitle": "MCP コネクターを編集",
  "connectors.dialogDescription":
    "エージェントは「関数」タブでコネクターを選びます。呼び出しは確認なしで実行されるため、信頼できるツールだけを許可してください。",
  "connectors.empty": "コネクターはまだありません。",
  "connectors.loadFailed": "コネクターを読み込めませんでした。",
  "connectors.name": "名前",
  "connectors.label": "ラベル",
  "connectors.labelHint":
    "モデルが使う名前（例: docs）。小文字、数字、_ のみ。",
  "connectors.url": "サーバーのアドレス",
  "connectors.urlHint":
    "インターネットから到達できる https の MCP エンドポイント。",
  "connectors.purpose": "用途",
  "connectors.purposeHint": "いつこのサービスを使うかモデルに伝えます。",
  "connectors.token": "アクセストークン（任意）",
  "connectors.tokenKeep": "トークン保存済み。空欄のままで保持",
  "connectors.tokenRemove": "保存済みトークンを削除",
  "connectors.readOnly": "読み取り専用ツールのみ",
  "connectors.readOnlyHint":
    "推奨: サーバーが読み取り専用とするツールだけを使えます。オフにすると、データを変更するものを含め使えるツールを列挙します。",
  "connectors.tools": "許可するツール",
  "connectors.toolsOptional": "これらのツールに限定（任意）",
  "connectors.toolsHint": "サーバーが示すツール名を 1 行に 1 つ。",
  "connectors.toolsRequired":
    "使えるツールを列挙するか、読み取り専用ツールのみにしてください。",
  "connectors.enabled": "有効",
  "connectors.off": "オフ",
  "connectors.readOnlyBadge": "読み取り専用",
  "connectors.toolsBadge": "{count} 個のツール",
  "connectors.tokenBadge": "トークン",
  "connectors.saved": "コネクターを保存しました",
  "connectors.saveFailed": "コネクターを保存できませんでした。",
  "connectors.deleted": "コネクターを削除しました",
  "connectors.deleteTitle": "コネクターを削除しますか?",
  "connectors.deleteConfirm": "{name} を選んだエージェントは使えなくなります。",
  "connectors.fieldTitle": "プラグイン",
  "connectors.fieldDescription":
    "このエージェントに組み込むプラグイン（最大 5 件）。チャットする全員が使えます（サインインが必要なものは各自で接続します）。管理者は［設定 › エージェント］で追加します。",
  "connectors.fieldNone": "このワークスペースにはまだコネクターがありません。",
  "connectors.fieldMax": "エージェントに組み込めるプラグインは最大 5 件です。",
  "connectors.removed": "削除されたコネクター",
  "connectors.personalSwitchHint":
    "個別チャットで、各自が［設定 › プラグイン］でオンにしたプラグインも使えます。外部サービスに送ってはいけないデータを読むエージェントではオフにしてください。",
  "connectors.personalSwitch": "各自のプラグインの利用を許可",
  "connectors.allToolsBadge": "すべてのツール",
  "chat.memory.button": "メモリー",
  "chat.memory.title": "{agent} があなたについて記憶していること",
  "chat.memory.description":
    "これを見られるのはあなただけです。エージェントはあなたとのチャットで使い、あなたが共有したときや覚えるよう頼んだときに保存します。",
  "chat.memory.empty": "まだ何も記憶していません。",
  "chat.memory.forget": "忘れる",
  "chat.memory.forgetAll": "すべて忘れる",
  "chat.memory.forgotten": "忘れました",
  "chat.memory.forgetFailed": "削除できませんでした。もう一度お試しください。",
  "chat.memory.loadFailed": "メモリーを読み込めませんでした。",
  "chat.approval.titleOne": "エージェントがツールを使おうとしています",
  "chat.approval.titleMany": "エージェントが次のツールを使おうとしています",
  "chat.approval.hint":
    "許可する前に送信内容を確認してください。「常に許可」にすると、このツールでは今後確認しません。",
  "chat.approval.allow": "許可",
  "chat.approval.always": "常に許可",
  "chat.approval.deny": "拒否",
  "chat.approval.send": "決定を送信",
  "chat.approval.allowed": "許可",
  "chat.approval.denied": "拒否",
  "chat.approval.note": "次のツールの使用許可を待っています: {tools}。",
  "connectors.approval": "呼び出しに許可が必要なとき",
  "connectors.approvalAssisted": "アシスト",
  "connectors.approvalAssistedHint":
    "サーバーが読み取り専用とするツールはすぐに実行し、データを変更しうるものはチャットで本人の許可を待ちます。",
  "connectors.approvalAsk": "毎回確認",
  "connectors.approvalAskHint":
    "「常に許可」にしたツール以外は、毎回本人の許可を待ちます。",
  "connectors.approvalAllowAll": "すべて許可",
  "connectors.approvalAllowAllHint":
    "データを変更するものも含め、確認しません。完全に信頼できるサービスだけに使ってください。",
  "connectors.recommended": "推奨",
  "accounts.connect": "接続",
  "accounts.disconnect": "接続を解除",
  "accounts.notConnected": "未接続",
  "allowedTools.title": "常に許可したツール",
  "allowedTools.description":
    "チャットで「常に許可」にしたツールです。削除すると、使う前に再び確認します。",
  "allowedTools.empty": "まだありません。",
  "allowedTools.remove": "再度確認する",
  "allowedTools.removed": "今後は再び確認します",
  "allowedTools.failed": "読み込みまたは変更できませんでした。",
  "plugins.fromCatalog": "カタログから追加",
  "plugins.catalogTitle": "プラグインカタログ",
  "plugins.catalogDescription":
    "Lumora で動作することがわかっている公開 MCP サーバーです。追加して設定を確認し、エージェントの「関数」タブで選びます。",
  "plugins.by": "提供: {publisher}",
  "plugins.add": "追加",
  "plugins.added": "追加済み",
  "plugins.personalBadge": "各自がサインイン",
  "plugins.needsApp": "事前のアプリ登録が必要",
  "plugins.noSignIn": "サインイン不要",
  "plugins.skillsBadge": "スキル {count} 件",
  "plugins.redirectHint":
    "事前にアプリ登録が必要なサービスでは、このリダイレクト先を使います:",
  "plugins.publisher": "提供元",
  "plugins.category": "カテゴリ",
  "plugins.icon": "アイコンのアドレス",
  "plugins.signIn": "サインイン方法",
  "plugins.signInPersonal": "各自がサインイン",
  "plugins.signInPersonalHint":
    "各自が「接続」を押して自分のアカウントでサインインし、エージェントは本人のチャットでのみ使います。",
  "plugins.signInShared": "共有",
  "plugins.signInSharedHint":
    "サインインなし、またはワークスペース共通のトークン 1 つ。",
  "plugins.scopes": "要求する権限（スコープ）",
  "plugins.scopesAll": "空欄: サービスが示すすべてのスコープ",
  "plugins.scopesHint":
    "スペース区切り。まずは読み取り専用のスコープから始めてください。利用者はサービスの同意画面で確認します。",
  "nav.pluginCatalog": "プラグインカタログ",
  "pluginCatalog.description":
    "すべてのワークスペースが［設定 › エージェント › プラグイン］から追加できるプラグインです。項目を変更・削除しても、ワークスペースが追加済みのプラグインには影響しません。",
  "pluginCatalog.listTitle": "利用できるプラグイン",
  "pluginCatalog.appsTitle": "サインインアプリ（サーバー構成）",
  "pluginCatalog.appsHint":
    "Lumora の自己登録を許可しないサービスには、事前に登録したアプリが必要です。クライアント ID とシークレットはサーバー構成（本番は Key Vault、開発はユーザーシークレットまたは環境変数）に置き、このページやデータベースには保存しません。項目にはアプリ名だけを記録します。",
  "pluginCatalog.appsConfigured": "このサーバーで構成済み:",
  "pluginCatalog.appsNone": "まだありません",
  "pluginCatalog.loadFailed": "プラグインカタログを読み込めませんでした。",
  "pluginCatalog.empty":
    "カタログは空です。ワークスペースで使えるプラグインを追加してください。",
  "pluginCatalog.appBadge": "アプリ: {name}",
  "pluginCatalog.appMissingBadge": "アプリ {name} 未構成",
  "pluginCatalog.hiddenBadge": "非表示",
  "pluginCatalog.hide": "ワークスペースに非表示",
  "pluginCatalog.show": "ワークスペースに表示",
  "pluginCatalog.hidden": "ワークスペースに非表示にしました",
  "pluginCatalog.shown": "ワークスペースに表示しました",
  "pluginCatalog.deleted": "カタログ項目を削除しました",
  "pluginCatalog.saved": "カタログ項目を保存しました",
  "pluginCatalog.saveFailed": "カタログ項目を保存できませんでした。",
  "pluginCatalog.deleteTitle": "このカタログ項目を削除しますか？",
  "pluginCatalog.deleteConfirm":
    "{name} はカタログから外れます。追加済みのワークスペースのプラグインはそのまま残ります。",
  "pluginCatalog.add": "項目を追加",
  "pluginCatalog.addTitle": "カタログ項目を追加",
  "pluginCatalog.editTitle": "カタログ項目を編集",
  "pluginCatalog.dialogDescription":
    "ワークスペースがプラグインとして追加できるリモート MCP サーバーです。",
  "pluginCatalog.key": "キー",
  "pluginCatalog.appFieldHint":
    "Lumora の自己登録を許可しないサービス用: AgentPlugins:Apps のアプリ名（例: google）。自己登録できる場合は空欄にします。",
  "pluginCatalog.visible": "ワークスペースに表示",
  "plugins.app": "サインインアプリ",
  "plugins.appAuto": "Lumora が自己登録",
  "plugins.appHint":
    "Lumora の自己登録を許可しないサービスは、サーバー構成（AgentPlugins:Apps）のアプリを使います。サービス側でこのリダイレクトアドレスを登録してください:",
  "plugins.appMissing":
    "プラットフォーム管理者がサインインアプリ「{name}」をまだ構成していません。",
  "plugins.appMissingShort": "{name}（未構成）",
  "plugins.skills": "スキル",
  "plugins.skillsHint":
    "リクエストに必要なときにエージェントが読み込む手順です。サーバーなしでスキルだけのプラグインも可能です。",
  "plugins.mineTitle": "あなたのプラグイン",
  "plugins.mineDescription":
    "あなたの個別チャットでエージェントが使えるプラグインです。オフにしてもサインインは保持され、削除するとサインインも削除されます。",
  "plugins.mineEmpty":
    "追加したプラグインはまだありません。このワークスペースが対応するものから選んでください。",
  "plugins.connectedState": "接続済み",
  "plugins.connected": "プラグインを接続しました",
  "plugins.cancelled": "接続をキャンセルしました",
  "plugins.disconnected": "プラグインの接続を解除しました",
  "plugins.connectFailed":
    "プラグインを接続できませんでした。もう一度お試しください。",
  "plugins.changeFailed": "プラグインを変更できませんでした。",
  "plugins.usedBy": "利用エージェント: {agents}",
  "plugins.worksNowhere":
    "個人プラグインを受け付けるエージェントがまだないため、これらは実行されません。エージェント管理者が［エージェント › 機能タブ］で許可できます。",
  "plugins.worksWith": "自分のプラグインが使えるエージェント: {agents}",
  "plugins.builtInHint":
    "追加は不要です。オフにすると、あなたの個別チャットではどのエージェントも使いません。",
  "plugins.builtInTitle": "エージェントに組み込み済み",
  "plugins.overLimit":
    "上限は {limit} 件です。先にオンにした {limit} 件のみ使われます。ほかはオフにしてください。",
  "plugins.limitOff": "このワークスペースでは個人プラグインが無効です。",
  "plugins.limitReached":
    "すでに {limit} 件がオンです。先にどれかをオフにしてください。",
  "plugins.switchLabel": "{name} を使う",
  "plugins.removeConfirm":
    "{name} は一覧から削除され、サインイン情報も削除されます。",
  "plugins.removeTitle": "このプラグインを削除しますか？",
  "plugins.removed": "{name} を削除しました",
  "plugins.remove": "削除",
  "plugins.turnedOff": "{name} をオフにしました",
  "plugins.turnedOn": "{name} をオンにしました",
  "plugins.addedOff":
    "{name} をオフの状態で追加しました。すでに {limit} 件がオンです。",
  "plugins.addedOn": "{name} を追加しました",
  "plugins.addMineEmpty":
    "追加できるプラグインはありません。ほかはエージェントに組み込まれています。",
  "plugins.addMineDescription": "このワークスペースが対応するプラグインです。",
  "plugins.addMineTitle": "自分のプラグインに追加",
  "plugins.addMine": "プラグインを追加",
  "plugins.onCount": "オン {count}/{limit}",
  "skills.importButton": "スキルを取り込む",
  "skills.importTitle": "スキルを取り込む",
  "skills.importDescription":
    "スキルは SKILL.md（名前、使う場面、手順）と参照ファイルを含むフォルダーです。各スキルはエージェントが選べるプラグインになります。",
  "skills.gitHubLabel": "公開 GitHub フォルダー",
  "skills.preview": "プレビュー",
  "skills.orUpload": "または",
  "skills.upload": ".zip または .skill をアップロード",
  "skills.trustHint":
    "スキルはエージェントが従う手順で、スクリプトはコードのサンドボックスで実行されることがあります。信頼できる提供元のスキルだけを取り込み、ライセンスを確認してください。",
  "skills.found": "見つかったスキル",
  "skills.foundFrom": "{publisher} のスキル {count} 件",
  "skills.replaces": "インストール済みを置き換え",
  "skills.files": "ファイル {count} 件",
  "skills.skipped": "{count} 件スキップ（バイナリまたは大きすぎる）",
  "skills.importCount": "{count} 件を取り込む",
  "skills.imported": "スキルを {count} 件取り込みました",
  "skills.previewFailed": "スキルを読み込めませんでした。",
  "skills.importFailed": "スキルを取り込めませんでした。",
  "skills.licensed": "ライセンス",
  // Deletion and retention (2026-11-26).
  "retention.area": "データ保持",
  "retention.areaDescription": "削除したものの保持期間、ごみ箱、完全削除",
  "retention.keepUntilDeleted": "手動で削除するまで保持",
  "retention.days": "{days} 日",
  "retention.loadFailed": "保持設定を読み込めませんでした。",
  "retention.saved": "{kind}: {period}",
  "retention.saveFailed": "保持期間を保存できませんでした。",
  "retention.periodFor": "{kind} の保持期間",
  "retention.periods.title": "保持期間",
  "retention.periods.description":
    "削除したものはまずごみ箱に入ります。この期間が過ぎると、関連するすべてのデータとともに完全に削除されます。",
  "retention.periods.kind": "種類",
  "retention.periods.scope": "対象",
  "retention.periods.period": "ごみ箱での保持",
  "retention.periods.inTrash": "ごみ箱内",
  "retention.periods.personal": "本人が削除するもの。ごみ箱には表示されません",
  "retention.scope.tenant": "このワークスペース",
  "retention.scope.platform": "プラットフォーム全体",
  "retention.trash.title": "ごみ箱",
  "retention.trash.description":
    "項目を復元するか、関連データとともに今すぐ完全に削除します。",
  "retention.trash.filter": "種類",
  "retention.trash.all": "すべての種類",
  "retention.trash.empty": "ごみ箱は空です。",
  "retention.trash.search": "名前で検索",
  "retention.trash.noMatch": "「{search}」に一致する項目はごみ箱にありません。",
  "retention.trash.name": "名前",
  "retention.trash.kind": "種類",
  "retention.trash.deleted": "削除日時",
  "retention.trash.deletesAt": "完全削除",
  "retention.trash.by": "{name} が削除",
  "retention.trash.actionsFor": "{name} の操作",
  "retention.trash.restore": "復元",
  "retention.trash.restored": "{name} を復元しました",
  "retention.trash.restoreFailed": "復元できませんでした。",
  "retention.trash.deletePermanently": "完全に削除",
  "agents.page.identity": "基本情報",
  "agents.page.identityHint":
    "ユーザーや他のエージェントがこのエージェントを識別する情報と、公開範囲です。",
  "agents.page.chat": "チャット中の表示",
  "agents.page.chatHint":
    "エージェントの回答中にユーザーに表示される内容です。",
  "agents.page.instructionsHint":
    "すべての会話でエージェントが従う役割、ルール、話し方です。",
  "retention.purge.empty": "完全に削除された項目はありません。",
  "settings.account.details": "個人情報",
  "settings.account.detailsHint":
    "ワークスペースで他の人に表示される写真と名前です。",
  "settings.account.viewPlan": "プランを見る",
  "retention.purge.title": "完全削除",
  "retention.purge.description": "完全削除はバックグラウンドで実行されます。",
  "retention.purge.requested": "依頼日時",
  "retention.purge.statusLabel": "状態",
  "retention.purge.showAll": "すべて表示({count} 件)",
  "retention.purge.status.Queued": "待機中",
  "retention.purge.status.Running": "削除中",
  "retention.purge.status.Done": "削除済み",
  "retention.purge.status.Failed": "失敗",
  "retention.delete.title": "完全に削除: {name}",
  "retention.delete.description":
    "関連するすべてのデータとともに完全に削除されます。元に戻せません。",
  "retention.delete.impactsTitle": "一緒に削除されるもの:",
  "retention.delete.nothingElse": "関連するデータはほかにありません。",
  "retention.delete.typeName": "確認のため {name} と入力してください",
  "retention.delete.confirm": "完全に削除",
  "retention.delete.queued": "{name} をバックグラウンドで削除しています",
  "retention.delete.failed": "削除できませんでした。",
  "retention.delete.loadFailed": "関連データを読み込めませんでした。",
  "retention.trashDialog.title": "{name} を削除しますか?",
  "retention.trashDialog.description":
    "ごみ箱に移動し、設定 → データ保持 から復元できます。",
  "retention.trashDialog.descriptionDays":
    "ごみ箱に移動し、{days} 日間は 設定 → データ保持 から復元できます。その後、関連するすべてのデータとともに完全に削除されます。",
  "retention.trashDialog.descriptionKeep":
    "ごみ箱に移動し、設定 → データ保持 で誰かが完全に削除するまで残ります。",
  "retention.trashDialog.confirm": "ごみ箱に移動",
  "retention.trashDialog.done": "{name} をごみ箱に移動しました",
  "retention.trashDialog.failed": "ごみ箱に移動できませんでした。",
  "retention.blocker.unknown": "現在は削除できません。",
  "retention.blocker.activeSubscription":
    "有料プランの期間が残っています。期間終了後に削除できます。",
  "retention.blocker.systemPack":
    "Lumora 標準のパックです。削除せずに既定値へ戻してください。",
  "retention.blocker.self":
    "自分のアカウントや作業中のワークスペースは削除できません。",
  "retention.blocker.purgeQueued": "すでに完全削除が進行中です。",
  "retention.kind.agents": "エージェント",
  "retention.kind.ontology-packs": "オントロジーパック",
  "retention.kind.evaluation-suites": "評価スイート",
  "retention.kind.conversations": "削除された会話",
  "retention.kind.agent-groups": "削除されたエージェントグループ",
  "retention.kind.users": "アカウント",
  "retention.kind.tenants": "テナント",
  "retention.kind.ai-models": "AI モデル",
  "retention.impact.members": "メンバー {count} 人",
  "retention.impact.agents": "エージェント {count} 件",
  "retention.impact.agentGroups": "エージェントグループ {count} 件",
  "retention.impact.conversations": "会話 {count} 件",
  "retention.impact.messages": "メッセージ {count} 件",
  "retention.impact.files": "ファイル {count} 件",
  "retention.impact.knowledgeFiles": "ナレッジファイル {count} 件",
  "retention.impact.ontologyPacks": "オントロジーパック {count} 件",
  "retention.impact.versions": "バージョン {count} 件",
  "retention.impact.objects": "オブジェクト {count} 件",
  "retention.impact.runs": "実行 {count} 件",
  "retention.impact.evaluationCases": "評価ケース {count} 件",
  "retention.impact.usageRecords": "利用記録 {count} 件",
  "retention.impact.payments": "支払い {count} 件",
  "retention.impact.supportTickets": "サポート依頼 {count} 件",
  "retention.impact.tenants": "ワークスペース所属 {count} 件",
  "retention.impact.agentsUnlinked":
    "{count} 件のエージェントが使用をやめます(動作は継続)",
  // Email campaigns (2026-11-28).
  "nav.emailCampaigns": "キャンペーン",
  "retention.kind.email-campaigns": "メールキャンペーン",
  "retention.impact.emailRecipients": "受信者: {count}",
  "emailCampaigns.subtitle":
    "ワークスペース全員、または部署やメンバーに 1 通のメールを送ります: プロモーションまたはお知らせ。",
  "emailCampaigns.new": "新しいキャンペーン",
  "emailCampaigns.newHint": "プロモーションまたはお知らせを一度に作成します。",
  "emailCampaigns.all": "すべて",
  "emailCampaigns.statusFilter": "ステータス",
  "emailCampaigns.search": "キャンペーンを検索",
  "emailCampaigns.searchPeople": "メンバーを検索",
  "emailCampaigns.loadFailed": "キャンペーンを読み込めませんでした。",
  "emailCampaigns.retry": "再試行",
  "emailCampaigns.empty":
    "まだキャンペーンはありません。最初のプロモーションかお知らせを作成しましょう。",
  "emailCampaigns.noMatches": "一致するキャンペーンはありません。",
  "emailCampaigns.campaign": "キャンペーン",
  "emailCampaigns.audience": "宛先",
  "emailCampaigns.statusColumn": "ステータス",
  "emailCampaigns.results": "結果",
  "emailCampaigns.updated": "更新日時",
  "emailCampaigns.sentOf": "{total} 件中 {sent} 件送信",
  "emailCampaigns.failedCount": "{count} 件失敗",
  "emailCampaigns.edit": "編集",
  "emailCampaigns.open": "開く",
  "emailCampaigns.duplicate": "複製",
  "emailCampaigns.duplicated": "新しい下書きとして複製しました。",
  "emailCampaigns.copyName": "{name}（コピー）",
  "emailCampaigns.cancel": "送信を取り消す",
  "emailCampaigns.cancelOnlyActive":
    "予約済みまたは送信中のキャンペーンのみ取り消せます。",
  "emailCampaigns.delete": "削除",
  "emailCampaigns.deleteSending": "削除する前に取り消してください。",
  "emailCampaigns.cancelTitle": "{name} を取り消しますか?",
  "emailCampaigns.cancelSendingHelp":
    "送信済みのメールはそのままです。まだ待機中の人には届きません。",
  "emailCampaigns.cancelScheduledHelp":
    "送信されません。編集して再度予約できます。",
  "emailCampaigns.keep": "そのままにする",
  "emailCampaigns.cancelled": "取り消しました。",
  "emailCampaigns.status.Draft": "下書き",
  "emailCampaigns.status.Scheduled": "予約済み",
  "emailCampaigns.status.Sending": "送信中",
  "emailCampaigns.status.Sent": "送信済み",
  "emailCampaigns.status.Cancelled": "取り消し済み",
  "emailCampaigns.recipientStatus.Waiting": "待機中",
  "emailCampaigns.recipientStatus.Sent": "送信済み",
  "emailCampaigns.recipientStatus.Failed": "失敗",
  "emailCampaigns.recipientStatus.Skipped": "スキップ",
  "emailCampaigns.kind.Promotion": "プロモーション",
  "emailCampaigns.kind.Announcement": "お知らせ",
  "emailCampaigns.kindHint.Promotion":
    "ニュースや特典。受信者は配信停止でき、すべてのメールに配信停止リンクが付きます。",
  "emailCampaigns.kindHint.Announcement":
    "選んだ全員が知るべき連絡（変更やイベントなど）。配信停止はできません。",
  "emailCampaigns.everyone": "ワークスペースの全員",
  "emailCampaigns.departmentCount": "{count} 部署",
  "emailCampaigns.personCount": "{count} 人",
  "emailCampaigns.noAudience": "未選択",
  "emailCampaigns.memberCount": "メンバー {count} 人",
  "emailCampaigns.reason.opted_out": "プロモーションを配信停止",
  "emailCampaigns.reason.cancelled": "キャンペーンが取り消されました",
  "emailCampaigns.reason.no_longer_member": "メンバーではなくなりました",
  "emailCampaigns.reason.suppressed": "送信しないリストに登録済み",
  "emailCampaigns.reason.not_configured": "メール送信が未設定です",
  "emailCampaigns.reason.untranslated": "翻訳がありません",
  "emailCampaigns.reason.render_failed": "メールを作成できませんでした",
  "emailCampaigns.reason.recipient_rejected": "アドレスが拒否されました",
  "emailCampaigns.reason.smtp_error": "メールサーバーのエラー",
  "emailCampaigns.back": "キャンペーン一覧に戻る",
  "emailCampaigns.saveDraft": "下書きを保存",
  "emailCampaigns.saved": "保存しました。",
  "emailCampaigns.saveFailed": "キャンペーンを保存できませんでした。",
  "emailCampaigns.sendTest": "自分にテスト送信",
  "emailCampaigns.testSent": "{email} にテストを送信しました。",
  "emailCampaigns.testFailed": "テストを送信できませんでした。",
  "emailCampaigns.sendOrSchedule": "送信…",
  "emailCampaigns.cancelSchedule": "予約を取り消す",
  "emailCampaigns.scheduledFor": "{date} に送信予約済みです。",
  "emailCampaigns.scheduledEditHint": "変更すると下書きに戻ります。",
  "emailCampaigns.basics": "基本情報",
  "emailCampaigns.basicsHint":
    "名前はキャンペーンを管理する人だけに表示されます。",
  "emailCampaigns.name": "名前",
  "emailCampaigns.namePlaceholder": "メンバー向け春の特典",
  "emailCampaigns.type": "種類",
  "emailCampaigns.audienceHint": "受信者。部署は直接のメンバーが対象です。",
  "emailCampaigns.everyoneLabel": "ワークスペースの全員",
  "emailCampaigns.everyoneHint":
    "アクティブなメンバー全員（後から参加した人を含む）。",
  "emailCampaigns.pickAudience": "部署とメンバー",
  "emailCampaigns.pickAudiencePlaceholder": "部署またはメンバーを選択",
  "emailCampaigns.noPeopleMatch": "一致する部署やメンバーはありません。",
  "emailCampaigns.departmentRule":
    "部署は送信開始時の直接のメンバーが対象です。複数に含まれる人には 1 通だけ届きます。",
  "emailCampaigns.noAudienceYet": "受信者を選んでください。",
  "emailCampaigns.reaches": "{count} 人に届きます",
  "emailCampaigns.optedOutCount": "{count} 人がプロモーションを配信停止",
  "emailCampaigns.alsoNotify": "通知ベルにも表示する",
  "emailCampaigns.alsoNotifyHint": "受信者は Lumora 内でも件名を確認できます。",
  "emailCampaigns.alsoNotifyShort": "ベルにも表示",
  "emailCampaigns.promotionRule":
    "プロモーションは配信停止した人を除外し、配信停止リンクを付けます。",
  "emailCampaigns.subject": "件名",
  "emailCampaigns.preview": "プレビュー",
  "emailCampaigns.previewEmpty":
    "件名と本文を入力するとプレビューが表示されます。",
  "emailCampaigns.previewFailed": "プレビューを表示できませんでした。",
  "emailCampaigns.previewHint":
    "あなたが受け取る形で、変数にはあなたの名前が入ります。",
  "emailCampaigns.sendTitle": "キャンペーンを送信",
  "emailCampaigns.sendHintPromotion":
    "メールはワークスペースの送信上限の範囲でまとめて送られます。プロモーションを配信停止した人は除外されます。",
  "emailCampaigns.sendHintAnnouncement":
    "メールはワークスペースの送信上限の範囲でまとめて送られます。",
  "emailCampaigns.recipients": "受信者",
  "emailCampaigns.sendNow": "今すぐ送信",
  "emailCampaigns.sendLater": "後で送信を予約",
  "emailCampaigns.scheduleAt": "送信日時",
  "emailCampaigns.scheduleHint":
    "あなたの現地時間です。受信者リストは送信開始時に確定します。",
  "emailCampaigns.schedule": "予約",
  "emailCampaigns.scheduledToast": "予約しました。",
  "emailCampaigns.sendingToast": "送信を開始しました。",
  "emailCampaigns.sendFailed": "キャンペーンを送信できませんでした。",
  "emailCampaigns.startedAt": "開始",
  "emailCampaigns.completedAt": "完了",
  "emailCampaigns.cancelledAt": "取り消し日時",
  "emailCampaigns.sentBy": "送信者",
  "emailCampaigns.theEmail": "送信したメール",
  "emailCampaigns.noRecipients": "該当者はいません。",
  "emailCampaigns.person": "受信者",
  "emailCampaigns.detail": "詳細",
  "emailCampaigns.sentAt": "送信日時",
  "emailCampaigns.promotionsLabel": "プロモーションメール",
  "emailCampaigns.promotionsHint":
    "{workspace} からの特典やニュース。お知らせは引き続き届きます。",
  "emailCampaigns.promotionsOn": "プロモーションを再び受け取ります。",
  "emailCampaigns.promotionsOff": "プロモーションを受け取らなくなります。",
  "emailUnsubscribe.title": "{workspace} のプロモーションを配信停止しますか?",
  "emailUnsubscribe.body":
    "{email} は {workspace} からのプロモーションメールを受け取らなくなります。お知らせは引き続き届きます。",
  "emailUnsubscribe.doneTitle": "配信を停止しました",
  "emailUnsubscribe.doneBody":
    "{email} は {workspace} からのプロモーションメールを受け取らなくなります。",
  "emailUnsubscribe.confirm": "配信停止",
  "emailUnsubscribe.resubscribe": "プロモーションを再び受け取る",
  "emailUnsubscribe.home": "Lumora へ",
  "emailUnsubscribe.note": "サインイン後、設定 › 通知 でも変更できます。",
  "emailUnsubscribe.invalidTitle": "このリンクは使えません",
  "emailUnsubscribe.invalid": "リンクが無効か、有効期限が切れています。",
  "emailUnsubscribe.failed": "選択を保存できませんでした。",
  "connectMessenger.title": "Facebook ページを接続",
  "connectMessenger.intro":
    "{workspace} から、Facebook ページをアシスタント「{agent}」に接続するよう招待されています。アシスタントはページに届いたメッセージに返信し、必要に応じて担当者に引き継ぎます。",
  "connectMessenger.reconnectIntro":
    "{workspace} から、ページ「{page}」をアシスタント「{agent}」に再接続するよう依頼されています。",
  "connectMessenger.privacyTitle": "Lumora が受け取るもの",
  "connectMessenger.privacy1":
    "ページを選べるように、管理しているページの一覧。",
  "connectMessenger.privacy2":
    "選んだページのみ：届いたメッセージと、それに返信する権限。",
  "connectMessenger.privacy3":
    "パスワードやほかのページは受け取りません。アクセスは Facebook の設定からいつでも削除できます。",
  "connectMessenger.privacyLink": "プライバシーポリシー",
  "connectMessenger.continue": "Facebook で続ける",
  "connectMessenger.starting": "Facebook を開いています…",
  "connectMessenger.expires": "このリンクは {time} まで有効です。",
  "connectMessenger.inAppHint":
    "Zalo や Messenger の中などで Facebook のログインが開かない場合は、このリンクを Chrome または Safari で開いてください。",
  "connectMessenger.copyLink": "リンクをコピー",
  "connectMessenger.linkCopied": "リンクをコピーしました",
  "connectMessenger.invalidTitle": "このリンクは使えません",
  "connectMessenger.invalid":
    "リンクが無効か、有効期限が切れています。新しいリンクを依頼してください。",
  "connectMessenger.failed": "問題が発生しました。もう一度お試しください。",
  "connectMessenger.retry": "再試行",
  "connectMessenger.loadingPages": "ページを読み込んでいます…",
  "connectMessenger.cancelledTitle": "キャンセルしました",
  "connectMessenger.cancelled":
    "何も接続されていません。準備ができたらもう一度お試しください。",
  "connectMessenger.missingLinkTitle": "リンクをもう一度開いてください",
  "connectMessenger.missingLink":
    "このブラウザーには最初に開いたリンクが残っていません。受け取ったリンクをもう一度開いてください。",
  "connectMessenger.chooseTitle": "接続するページを選択",
  "connectMessenger.chooseIntro":
    "ページを 1 つ選んでください。選んだページだけが接続されます。",
  "connectMessenger.pagesLabel": "あなたのページ",
  "connectMessenger.search": "ページを検索",
  "connectMessenger.noMatch": "一致するページがありません。",
  "connectMessenger.truncated":
    "表示できる数を超えるページを管理しています。最初の {count} 件を表示しています。",
  "connectMessenger.reason.missingTasks":
    "このページでのあなたの役割ではメッセージに返信できません。",
  "connectMessenger.reason.notReconnectPage":
    "このリンクは別のページを再接続するためのものです。",
  "connectMessenger.reason.alreadyConnected":
    "すでに別のアシスタントに接続されています。",
  "connectMessenger.connect": "このページを接続",
  "connectMessenger.doneTitle": "接続しました",
  "connectMessenger.done":
    "「{page}」は「{agent}」で返信するようになりました。このページを閉じてかまいません。",
  "connectMessenger.reconnectedDone":
    "「{page}」を「{agent}」に再接続しました。このページを閉じてかまいません。",
  "connectMessenger.startAgain": "最初からやり直す",
  "emailCampaigns.templateMissing": "テンプレートは削除されました",
  "emailCampaigns.templateHint":
    "送信するメール: ワークスペース独自のテンプレートです。",
  "emailCampaigns.template": "メールテンプレート",
  "emailCampaigns.noTemplates":
    "まだテンプレートがありません。メールテンプレートで作成・公開してから選択してください。",
  "emailCampaigns.createTemplate": "テンプレートを作成",
  "emailCampaigns.chooseTemplate": "テンプレート",
  "emailCampaigns.chooseTemplatePlaceholder": "テンプレートを選択",
  "emailCampaigns.templateNotPublished": "未公開",
  "emailCampaigns.publishedIn":
    "公開済み: {languages}。ワークスペースの言語があればそれを使います。",
  "emailCampaigns.templateNotPublishedHint":
    "送信する前に少なくとも 1 つの言語で公開してください。",
  "emailCampaigns.editTemplate": "テンプレートを編集",
  "emailCampaigns.templateMissingHint":
    "テンプレートは削除されました。別のテンプレートを選んでください。",
  "emailCampaigns.templateFooter": "テンプレートの作成と公開は",
  "emailCampaigns.manageTemplates": "メールテンプレート › 独自テンプレート",
  "emailTemplates.customTab": "独自テンプレート",
  "emailTemplates.customEditorHint":
    "メールキャンペーン用の独自テンプレートです。",
  "emailTemplates.customHint":
    "メールキャンペーン用に作成するテンプレート。言語を公開すると送信できます。",
  "emailTemplates.createCustom": "新しいテンプレート",
  "emailTemplates.customEmpty":
    "まだテンプレートがありません。作成して内容を書き、公開するとキャンペーンで使えます。",
  "emailTemplates.renameCustom": "テンプレート名を変更",
  "emailTemplates.customCreateHint":
    "チーム向けの名前です。受信者にはテンプレートの件名が表示されます。",
  "emailTemplates.customName": "名前",
  "emailTemplates.customNamePlaceholder": "春のニュースレター",
  "emailTemplates.saveName": "名前を保存",
  "emailTemplates.createAndEdit": "作成して編集",
  "emailTemplates.editContent": "内容を編集",
  "emailTemplates.deleteCustom": "テンプレートを削除",
  "emailTemplates.customRenamed": "テンプレート名を変更しました。",
  "emailTemplates.customCreated": "テンプレートを作成しました。",
  "emailTemplates.customStarterHint":
    "未作成: 短いあいさつから始まります。作成して公開するとキャンペーンで送信できます。",
  "emailTemplates.state.NotWritten": "未作成",
  "retention.kind.email-templates": "メールテンプレート",
  "emailTemplates.customPublished": "{count} 言語で公開済み",
  "emailTemplates.customNotPublished": "未公開",
  // AI translation (2026-11-28).
  "settings.agentMapping.function.contentTranslator": "コンテンツ翻訳",
  "settings.agentMapping.functionHint.contentTranslator":
    "メールテンプレート、ヘルプセンターの記事、レッスンなど多言語コンテンツを AI で翻訳します。準備済みのテキストエージェントが必要です。",
  "settings.agentMapping.unassignedHint.contentTranslator":
    "「AI で翻訳」ボタンは、まずここでエージェントを割り当てる必要があると案内します。",
  "aiTranslation.button": "AI で翻訳",
  "aiTranslation.title": "AI で翻訳",
  "aiTranslation.from": "翻訳元: {language}",
  "aiTranslation.into": "翻訳先",
  "aiTranslation.replace": "既存のテキストを置き換える",
  "aiTranslation.working": "翻訳中… 1 分ほどかかることがあります。",
  "aiTranslation.notAssigned":
    "コンテンツを翻訳するエージェントがまだありません。",
  "aiTranslation.assign": "設定 › エージェントで割り当ててください。",
  "aiTranslation.failed":
    "翻訳を完了できませんでした。しばらくしてからもう一度お試しください。",
  "aiTranslation.translate": "翻訳",
  "aiTranslation.emailDescription":
    "AI がこの言語を翻訳し、結果を下書きとして保存します。確認してから各言語を公開してください。",
  "aiTranslation.emailReplaceHint":
    "オフ: 独自のテキストがある言語はそのままにします。",
  "aiTranslation.emailDone":
    "{languages} の下書きを用意しました。確認して公開してください。",
  "aiTranslation.skipped": "そのまま: {languages}。",
  "aiTranslation.someFailed":
    "{languages} の一部のテキストは安全に翻訳できませんでした。確認してください。",
  "aiTranslation.formDescription":
    "編集中の言語から、このフォームの他の言語を AI が入力します。確認してから保存してください。",
  "aiTranslation.formReplaceHint": "オフ: 空の言語だけを入力します。",
  "aiTranslation.formDone":
    "{languages} に翻訳しました。確認してから保存してください。",
  "emailTemplates.event.billingPlanActivated": "プランの開始",
  "emailTemplates.event.billingPlanRenewed": "プランの更新",
  "emailTemplates.event.billingPlanUpgraded": "プランのアップグレード",
  "emailTemplates.event.billingPlanChangeScheduled": "プラン変更の予約",
  "emailTemplates.event.billingPlanCanceled": "自動更新の停止",
  "emailTemplates.event.billingPaymentFailed": "更新料金の支払い失敗",
  "emailTemplates.event.billingPlanGranted": "管理者によるプラン設定",
  "emailTemplates.event.billingExpiringSoon": "プランの期限が近い",
  "emailTemplates.event.billingPlanExpired": "プランの終了",
  "jobs.feature.billing": "お支払い",
  "jobs.name.billingReminders": "プランのお知らせを送信",
  "jobs.description.billingReminders":
    "{days} 日以内に終了し自動更新されないプランの利用者と、プランが終了したばかりの利用者にメールを送ります。",
  "jobs.output.sent": "{count} 件送信",
  "billingAdmin.cardTitle": "カード (Stripe)",
  "billingAdmin.cardHint":
    "Stripe の決済ページでカード払いし、プランは期間ごとに自動更新されます。",
  "billingAdmin.cardEnabled": "カード払いを受け付ける",
  "billingAdmin.cardNotConfigured":
    "サーバーに Stripe のキーがまだないため、この方法は表示されません。",
  "billingAdmin.cardOffNote":
    "カードをオフにすると新しいカード購入だけが止まります。カード払い中のプランは自動更新され、管理もできます。",
  "billingAdmin.noPaymentMethod":
    "カードと銀行振込が両方オフです。プランを購入できません。管理者は手動でプランを設定できます。",
  "billing.noPaymentMethod":
    "このワークスペースはまだオンライン決済を受け付けていません。管理者に連絡してください。",
  "errors.api.unauthorized":
    "セッションが終了しました。もう一度サインインしてください。",
  "errors.api.forbidden": "この操作を行う権限がありません。",
  "errors.api.notFound":
    "この項目は見つかりません。削除された可能性があります。",
  "errors.api.concurrency":
    "他の人が同時に変更しました。再読み込みしてもう一度お試しください。",
  "errors.api.rateLimited":
    "リクエストが多すぎます。少し待ってからもう一度お試しください。",
  "errors.api.timeout":
    "サーバーの応答に時間がかかりすぎました。もう一度お試しください。",
  "errors.api.maintenance":
    "システムはメンテナンス中です。後でもう一度お試しください。",
  "errors.api.network":
    "サーバーに接続できません。接続を確認してもう一度お試しください。",
  "errors.api.withReference": "{message}（参照 ID: {id}）",
  "errors.code.AUTH_REAUTHENTICATION_REQUIRED":
    "このデバイスを信頼する前に、もう一度サインインしてください。",
  "errors.code.AUTH_INVALID_CREDENTIALS":
    "メールアドレスまたはパスワードが正しくありません。",
  "errors.code.AUTH_EMAIL_TAKEN":
    "このメールアドレスのアカウントはすでにあります。サインインしてください。",
  "errors.code.AUTH_CODE_INVALID": "確認コードが正しくないか、期限切れです。",
  "errors.code.AUTH_CODE_COOLDOWN":
    "新しいコードを請求する前に少しお待ちください。",
  "errors.code.AUTH_EMAIL_NOT_VERIFIED":
    "サインインする前にメールアドレスを確認してください。",
  "errors.code.AUTH_ACCOUNT_INACTIVE":
    "このアカウントは無効になっています。管理者にお問い合わせください。",
  "errors.code.AUTH_TWO_FACTOR_INVALID":
    "2 段階認証コードが正しくないか、期限切れです。",
  "errors.code.AUTH_TWO_FACTOR_ENABLED": "2 段階認証はすでに有効です。",
  "errors.code.TENANT_SCOPE_TENANT_REQUIRED":
    "先にワークスペースを選んでください。",
  "errors.code.TENANT_SCOPE_USER_REQUIRED": "サインインが必要です。",
  "errors.code.TENANT_SCOPE_MEMBERSHIP_REQUIRED":
    "このワークスペースのメンバーではありません。",
  "errors.code.ROLE_LAST_ADMINISTRATOR":
    "この変更をすると、ここでロールとユーザーを管理できる人がいなくなります。",
  "errors.code.ROLE_BUILT_IN": "組み込みロールは削除できません。",
  "errors.code.ROLE_NAME_REQUIRED": "ロール名を入力してください。",
  "errors.code.ROLE_NOT_FOUND": "ロールが見つかりません。",
  "errors.code.ROLE_DUPLICATE": "同じ名前のロールがすでにあります。",
  "errors.code.ROLE_INVALID_PERMISSION": "無効な権限が含まれています。",
  "errors.code.ROLE_READ_ONLY":
    "組み込みロールとプラットフォームロールは、プラットフォームロールの管理権限がある人だけが変更できます。",
  "errors.code.ROLE_OWNER_FIXED":
    "オーナーロールは常にテナントのすべての権限を持ち、有効なままです。",
  "errors.code.ROLE_PERMISSION_NOT_HELD":
    "あなたが持っていない権限が必要です。ロールと権限の付与・変更・削除は、自分が持つ権限の範囲内でのみ行えます。",
  "errors.code.ROLE_WRONG_SCOPE":
    "プラットフォームロールにはプラットフォーム権限だけ、テナントロールにはテナント権限だけを付与できます。",
  "errors.code.ROLE_TENANT_REQUIRED":
    "先にテナントを選んでください。ロールはテナント内で作成します。",
  "errors.code.ROLE_HAS_ASSIGNMENTS":
    "割り当てられた人がいる間はロールを削除できません。",
  "errors.code.USER_ROLE_NOT_FOUND": "このロールの割り当てが見つかりません。",
  "errors.code.USER_ROLE_USER_NOT_FOUND": "ユーザーが見つかりません。",
  "errors.code.USER_ROLE_ROLE_NOT_FOUND": "ロールが見つかりません。",
  "errors.code.USER_ROLE_USER_ID_MISMATCH":
    "リクエストのユーザーが一致しません。",
  "errors.code.USER_ROLE_INVALID_METADATA": "付随データが正しくありません。",
  "errors.code.USER_ROLE_DUPLICATE": "この人はすでにこのロールを持っています。",
  "errors.code.USER_ROLE_NOT_MEMBER":
    "この人はテナントのメンバーではありません。",
  "errors.code.USER_ROLE_PLATFORM_ROLE_FORBIDDEN":
    "プラットフォームロールの付与・取り消しには、プラットフォームロールの管理権限が必要です。",
  "errors.code.AGENT_ACCESS_DENIED":
    "このエージェントで必要なロールがありません。",
  "errors.code.AGENT_ACCESS_MEMBER_NOT_FOUND":
    "この人はエージェントのメンバーではありません。",
  "errors.code.AGENT_ACCESS_MEMBER_ALREADY_EXISTS":
    "この人はすでにエージェントにアクセスできます。",
  "errors.code.AGENT_ACCESS_CREATOR_IS_IMPLICIT_OWNER":
    "エージェントの作成者は常にオーナーで、変更や削除はできません。",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_FOUND":
    "このワークスペースに部署が見つかりません。",
  "errors.code.AGENT_ACCESS_DEPARTMENT_ALREADY_INVITED":
    "この部署はすでにエージェントにアクセスできます。",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_INVITED":
    "この部署はエージェントにアクセスできません。",
  "errors.code.AGENT_ACCESS_INVALID_ROLE":
    "利用、管理、オーナーのいずれかを選んでください。",
  "errors.code.AGENT_ACCESS_INVITEE_NOT_TENANT_MEMBER":
    "エージェントに招待できるのは、このワークスペースの有効なメンバーだけです。",
  "errors.code.AGENT_CHAT_SESSION_COMPLETED":
    "このセッションは結果を返したため、これ以上メッセージを受け付けません。新しいセッションを始めてください。",
  "errors.code.AGENT_CHAT_ANSWER_WITHOUT_FILES":
    "まずエージェントの質問に答えてください。ファイルは次のメッセージで添付してください。",
  "errors.code.AGENT_CHAT_APPROVALS_REQUIRED":
    "エージェントが待っている各ツール呼び出しを許可または拒否してください。",
  "errors.code.AGENT_CHAT_NO_APPROVAL_WAITING":
    "エージェントは判断を待っていません。",
  "errors.code.AGENT_CHAT_EVENT_WHILE_WAITING":
    "セッションは人の回答を待っているため、今はイベントを受け付けられません。",
  "errors.code.AGENT_CHAT_PROPOSAL_NOT_DECIDED":
    "この会話の提案が決定されてからでないとセッションを続けられません。",
  "errors.code.AGENT_CHAT_INVALID_ATTACHMENT":
    "添付ファイルが利用できないか、未確認か、制限を超えています。",
  "errors.code.AGENT_CHAT_ATTACHMENT_NOT_FOUND":
    "添付ファイルが見つかりません。",
  "errors.code.AGENT_CHAT_INVALID_SESSION_UPDATE":
    "タイトルは 1〜200 文字、状態は有効またはアーカイブにしてください。",
  "errors.code.AGENT_CHAT_SESSION_READ_ONLY":
    "この会話はアーカイブ済みか、変更できません。",
  "errors.code.AGENT_CHAT_MODEL_UNAVAILABLE":
    "このエージェントで有効なチャットモデルを選んでください。",
  "errors.code.AGENT_CHAT_INVALID_PAGINATION":
    "ページ位置またはページサイズが正しくありません。",
  "errors.code.AGENT_CHAT_SESSION_NOT_FOUND": "会話が見つかりません。",
  "errors.code.AGENT_CHAT_RUN_NOT_FOUND":
    "エージェントの実行が見つかりません。",
  "errors.code.AGENT_CHAT_AGENT_NOT_READY":
    "エージェントはまだチャットの準備ができていません。",
  "errors.code.AGENT_CHAT_UNSUPPORTED_AGENT_MODE":
    "現在チャットできるのはテキストのエージェントだけです。",
  "errors.code.AGENT_CHAT_PROVIDER_UNAVAILABLE":
    "AI サービスが応答できませんでした。もう一度お試しください。",
  "errors.code.AGENT_CHAT_GENERATED_FILE_UNAVAILABLE":
    "分析で作成されたファイルを読めませんでした。",
  "errors.code.AGENT_CHAT_FILE_STAGING_UNAVAILABLE":
    "添付ファイルを分析用に準備できませんでした。",
  "errors.code.AGENT_CHAT_KNOWLEDGE_SEARCH_UNAVAILABLE":
    "エージェントのナレッジを検索できませんでした。",
  "errors.code.AGENT_CONNECTOR_NOT_FOUND": "コネクタが見つかりません。",
  "errors.code.AGENT_CONNECTOR_NAME_REQUIRED":
    "コネクタ名を {max} 文字以内で入力してください。",
  "errors.code.AGENT_CONNECTOR_INVALID_LABEL":
    "ラベルは小文字で始め、小文字・数字・'_' だけを使ってください（40 文字以内）。",
  "errors.code.AGENT_CONNECTOR_LABEL_TAKEN":
    "このラベルはワークスペースの別のコネクタで使われています。",
  "errors.code.AGENT_CONNECTOR_INVALID_URL":
    "サーバーアドレスは 500 文字以内の公開 https URL にしてください。",
  "errors.code.AGENT_CONNECTOR_DESCRIPTION_TOO_LONG":
    "説明は {max} 文字以内にしてください。",
  "errors.code.AGENT_CONNECTOR_TOKEN_TOO_LONG":
    "アクセストークンは {max} 文字以内にしてください。",
  "errors.code.AGENT_CONNECTOR_TOOLS_REQUIRED":
    "ツール名は空白なしで 50 個まで指定してください。",
  "errors.code.AGENT_CONNECTOR_INVALID_APPROVAL_MODE":
    "アシスト、毎回確認、すべて許可のいずれかを選んでください。",
  "errors.code.AGENT_CONNECTOR_INVALID_DETAILS":
    "発行元は 100 文字、カテゴリは 40 文字まで、アイコンは公開 https アドレスにしてください。",
  "errors.code.AGENT_CONNECTOR_INVALID_SIGN_IN":
    "サインイン方法を選んでください。個人ごとのサインインにはサーバーアドレスが必要です。",
  "errors.code.AGENT_CONNECTOR_SIGN_IN_UNAVAILABLE":
    "個人ごとのサインインには API の公開アドレス（AgentPlugins:PublicApiBaseUrl または Email:PublicApiBaseUrl）が必要です。",
  "errors.code.AGENT_CONNECTOR_NO_SIGN_IN":
    "このサーバーには Lumora が使える OAuth サインイン（PKCE 付き MCP 認可）がありません。共有を選んでください。",
  "errors.code.AGENT_CONNECTOR_NEEDS_REGISTERED_APP":
    "このサーバーは Lumora の自動登録を許可していません。リダイレクトアドレス {redirectUri} でサービスにアプリを登録し、クライアント ID とシークレットをサーバー設定（AgentPlugins:Apps:<名前>）に入れてから、そのサインインアプリを選んでください。",
  "errors.code.AGENT_CONNECTOR_APP_NOT_CONFIGURED":
    "サインインアプリ '{name}' はこのサーバーで設定されていません。AgentPlugins:Apps:{name}:ClientId と ClientSecret を設定してください（Key Vault、ユーザーシークレット、環境変数）。",
  "errors.code.AGENT_CONNECTOR_TOO_MANY":
    "ワークスペースのコネクタは最大 {max} 個です。",
  "errors.code.AGENT_DELETION_STARTED":
    "エージェントのリソース削除が始まっています。もう一度削除してください。このエージェントは復元できません。",
  "errors.code.AGENT_RETAINED_HISTORY":
    "このエージェントにはチャットまたは利用の履歴があります。削除せずにアーカイブしてください。",
  "errors.code.AGENT_NOT_FOUND": "エージェントが見つかりません。",
  "errors.code.AGENT_NAME_REQUIRED": "エージェント名を入力してください。",
  "errors.code.AGENT_CATEGORY_NOT_FOUND":
    "このワークスペースのエージェントカテゴリから選んでください。",
  "errors.code.AGENT_FUNCTION_NOT_ALLOWED":
    "選んだ関数ツールの 1 つは、このワークスペースのエージェントには提供されていません。",
  "errors.code.AGENT_NAME_ALREADY_EXISTS":
    "同じ名前のエージェントがすでにあります。",
  "errors.code.AGENT_INVALID_STATE":
    "現在の状態ではエージェントを変更できません。",
  "errors.code.AGENT_DEFAULT_MODEL_REQUIRED":
    "有効なチャットモデルを 1 つ以上選び、既定のモデルを 1 つだけ選んでください。",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_FOUND":
    "選んだモデルが見つかりません。",
  "errors.code.AGENT_MODEL_DEPLOYMENT_DISABLED":
    "選んだモデルは無効になっています。",
  "errors.code.AGENT_CHAT_MODEL_REQUIRED":
    "選んだモデルはチャットモデルか音声モデルである必要があります。",
  "errors.code.AGENT_VOICE_MODEL_ONE": "音声モデルは1つまで選べます。",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_VISIBLE":
    "選んだモデルはエージェントの設定に使えません。",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NAME_REQUIRED":
    "選んだモデルにはデプロイ名がありません。",
  "errors.code.AGENT_TEMPERATURE_NOT_SUPPORTED":
    "選んだモデルは温度の変更に対応していません。",
  "errors.code.AGENT_UNSUPPORTED_MODEL_PROVIDER":
    "Microsoft Foundry のモデルデプロイだけが使えます。",
  "errors.code.AGENT_TENANT_CONTEXT_REQUIRED":
    "先にワークスペースを選んでください。",
  "errors.code.AGENT_USER_CONTEXT_REQUIRED": "サインインが必要です。",
  "errors.code.AGENT_TENANT_MEMBERSHIP_REQUIRED":
    "このワークスペースのメンバーではありません。",
  "errors.code.AGENT_DELETION_CLEANUP_FAILED":
    "エージェントの一部のファイルまたは会話を削除できませんでした。エージェントはアーカイブ済みです。もう一度削除してください。",
  "errors.code.AGENT_PICKED_PLUGIN_NOT_READY":
    "選んだプラグインがまだ使えません。先に 設定 › プラグイン で接続するか有効にしてください。",
  "errors.code.AGENT_GROUP_NOT_FOUND": "エージェントグループが見つかりません。",
  "errors.code.AGENT_GROUP_CONVERSATION_NOT_FOUND":
    "グループの会話が見つかりません。",
  "errors.code.AGENT_GROUP_RUN_NOT_FOUND": "グループの実行が見つかりません。",
  "errors.code.AGENT_GROUP_COORDINATOR_NOT_MEMBER":
    "コーディネーターはグループのメンバーである必要があります。",
  "errors.code.AGENT_GROUP_CONVERSATION_READ_ONLY":
    "このグループの会話はアーカイブ済みです。",
  "errors.code.AGENT_GROUP_INVALID_CONVERSATION_UPDATE":
    "タイトルは 1〜200 文字、状態は有効またはアーカイブにしてください。",
  "errors.code.AGENT_GROUP_INVALID_PAGINATION":
    "ページ位置、ページサイズ、または順序が正しくありません。",
  "errors.code.AGENT_GROUP_TARGET_NOT_MEMBER":
    "メンションしたエージェントはこのグループのメンバーではありません。",
  "errors.code.AGENT_GROUP_RUN_NOT_STOPPABLE":
    "停止できるのは待機中または実行中の実行だけです。",
  "errors.code.AGENT_GROUP_RUN_NOT_RETRYABLE":
    "再試行できるのは、他の実行がないときの最新の失敗または停止した実行だけです。",
  "errors.code.AGENT_GROUP_MEMBER_UNAVAILABLE":
    "エージェント「{agentName}」は利用できません。有効で、あなたがチャットでき、既定のチャットモデルがある必要があります。",
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_FOUND":
    "エージェントが見つかりません。",
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_READY":
    "ナレッジファイルを追加する前に、エージェントを Microsoft Foundry で用意する必要があります。",
  "errors.code.AGENT_KNOWLEDGE_FILE_TENANT_MEMBERSHIP_REQUIRED":
    "ナレッジファイルをアップロードするには、ワークスペースの有効なメンバーである必要があります。",
  "errors.code.AGENT_KNOWLEDGE_FILE_INVALID_UPLOAD":
    "アップロードしたナレッジファイルが正しくありません。",
  "errors.code.AGENT_KNOWLEDGE_FILE_ALREADY_ADDED":
    "このファイルはすでにエージェントのナレッジにあります。",
  "errors.code.AGENT_KNOWLEDGE_FILE_UNSUPPORTED_TYPE":
    "この種類のファイルはエージェントのナレッジに追加できません。",
  "errors.code.AGENT_KNOWLEDGE_FILE_QUEUE_PUBLISH_FAILED":
    "ファイルは保存しましたが、処理キューに入れられませんでした。もう一度お試しください。",
  "errors.code.AGENT_KNOWLEDGE_FILE_NOT_FOUND":
    "このエージェントのナレッジファイルが見つかりません。",
  "errors.code.AGENT_KNOWLEDGE_FILE_INDEXING_IN_PROGRESS":
    "ナレッジファイルはインデックス作成中です。完了後にもう一度お試しください。",
  "errors.code.AGENT_KNOWLEDGE_FILE_PROVIDER_CLEANUP_FAILED":
    "ファイルをエージェントの検索インデックスから削除できませんでした。何も削除されていません。もう一度お試しください。",
  "errors.code.AGENT_PROVISIONING_UNSUPPORTED_PROVIDER":
    "このエージェントプロバイダーには対応していません。",
  "errors.code.AGENT_PROVISIONING_FAILED":
    "プロバイダーでエージェントを用意できませんでした。もう一度お試しください。",
  "errors.code.AGENT_PROVISIONING_INVALID_CONFIGURATION":
    "サーバーの Microsoft Foundry 設定が正しくありません。",
  "errors.code.AI_MODEL_DEPLOYMENT_DISABLE_BEFORE_DELETE":
    "削除する前にモデルの登録を無効にしてください。",
  "errors.code.AI_MODEL_DEPLOYMENT_IN_USE":
    "このモデルはエージェントに割り当てられているか、チャット・利用履歴に残っています。削除せず無効のままにしてください。",
  "errors.code.AI_MODEL_DEPLOYMENT_NOT_FOUND": "モデルが見つかりません。",
  "errors.code.AI_MODEL_DEPLOYMENT_DUPLICATE_DEPLOYMENT_NAME":
    "このデプロイ名の登録はすでにあります。",
  "errors.code.TENANT_AGENT_SETTINGS_TENANT_NOT_FOUND":
    "テナントが見つかりません。",
  "errors.code.TENANT_AGENT_SETTINGS_CATEGORIES_REQUIRED":
    "カテゴリの一覧をすべて送ってください。",
  "errors.code.TENANT_AGENT_SETTINGS_TOO_MANY_CATEGORIES":
    "ワークスペースのエージェントカテゴリは最大 50 個です。",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_CATEGORY_NAME":
    "カテゴリ名は 1〜60 文字にしてください。",
  "errors.code.TENANT_AGENT_SETTINGS_DUPLICATE_CATEGORY_NAME":
    "カテゴリ名はそれぞれ 1 回だけ使えます。",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_CATEGORY":
    "このテナントに属さないカテゴリが含まれています。",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_FUNCTION":
    "関数ツールはカタログから 1 回ずつ選んでください。",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_PERSONAL_PLUGIN_LIMIT":
    "個人プラグインの上限は 0〜{max} の数値です。",
  "errors.code.AGENT_EVALUATION_SUITE_NOT_FOUND":
    "評価スイートが見つかりません。",
  "errors.code.AGENT_EVALUATION_CASE_NOT_FOUND": "評価ケースが見つかりません。",
  "errors.code.AGENT_EVALUATION_RUN_NOT_FOUND": "評価の実行が見つかりません。",
  "errors.code.AGENT_EVALUATION_SOURCE_RUN_NOT_FOUND":
    "ケースにできるのは、このエージェントとのあなた自身の直接チャットだけです。",
  "errors.code.AGENT_FEEDBACK_ANSWER_NOT_FOUND": "回答が見つかりません。",
  "errors.code.AGENT_FEEDBACK_INVALID_RATING":
    "回答を「役に立った」または「役に立たなかった」で評価してください。",
  "errors.code.AGENT_FUNCTION_MAPPING_UNKNOWN_FUNCTION":
    "このエージェント機能は存在しません。",
  "errors.code.AGENT_FUNCTION_MAPPING_AGENT_NOT_USABLE":
    "エージェントはこの機能の準備ができていないか、対話方式が違います。",
  "errors.code.AGENT_FUNCTION_MAPPING_MODEL_NOT_AVAILABLE":
    "エージェントの有効なモデルから選んでください。",
  "errors.code.AGENT_FUNCTION_MAPPING_CONFLICT":
    "割り当てが変わりました。再読み込みしてもう一度お試しください。",
  "errors.code.AGENT_PERSONAL_PLUGIN_NOT_SUPPORTED":
    "このワークスペースではそのプラグインは提供されていません。",
  "errors.code.AGENT_PERSONAL_PLUGIN_TURNED_OFF":
    "このワークスペースでは個人プラグインが無効です。",
  "errors.code.AGENT_PERSONAL_PLUGIN_LIMIT_REACHED":
    "オンにできるプラグインは最大 {limit} 個です。先に 1 つオフにしてください。",
  "errors.code.AGENT_PLUGIN_CATALOG_NOT_FOUND":
    "カタログの項目が見つかりません。",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_KEY":
    "キーは小文字で始め、小文字・数字・'_' だけを使ってください（40 文字以内）。",
  "errors.code.AGENT_PLUGIN_CATALOG_KEY_TAKEN":
    "このキーは別の項目で使われています。",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_DETAILS":
    "内容を確認してください：名前は 100 文字以内、サーバーは公開 https アドレス、発行元は 100 文字以内、カテゴリとアイコンが正しいこと。",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_SIGN_IN":
    "サインイン方法を選んでください。スコープは 1,000 文字まで、サインインアプリ名は小文字・数字・'_'・'-' だけです。",
  "errors.code.AGENT_PLUGIN_NOT_FOUND": "プラグインが見つかりません。",
  "errors.code.AGENT_PLUGIN_NOT_PERSONAL":
    "このプラグインは個人ごとのサインインを必要としません。",
  "errors.code.AGENT_PLUGIN_NOT_READY":
    "このプラグインのサインインはまだ設定されていません。管理者に問い合わせてください。",
  "errors.code.SKILL_IMPORT_SOURCE_REQUIRED":
    "GitHub のフォルダーアドレスを入力するか、.zip または .skill ファイルをアップロードしてください。",
  "errors.code.SKILL_IMPORT_NOTHING_FOUND":
    "SKILL.md を含むフォルダーが見つかりませんでした。",
  "errors.code.SKILL_IMPORT_NOTHING_SELECTED":
    "インポートできるスキルを 1 つ以上選んでください。",
  "errors.code.AGENT_FILE_RETENTION_INVALID_DAYS":
    "0（オフ）または 1〜{max} 日を選んでください。",
  "errors.code.AI_USAGE_INVALID_RANGE":
    "利用レポートの期間が正しくありません。",
  "errors.code.AUDIT_LOG_INVALID_FILTERS":
    "監査ログのフィルターが正しくありません。",
  "errors.code.EXTERNAL_LOGIN_PROVIDER_UNAVAILABLE":
    "このサインイン方法は利用できません。",
  "errors.code.EXTERNAL_LOGIN_NOT_LINKED":
    "このサインイン方法はアカウントに連携されていません。",
  "errors.code.USER_INVITATION_INVALID":
    "招待が無効か、期限切れか、すでに承諾されています。",
  "errors.code.USER_INVITATION_UNAVAILABLE":
    "このアカウントまたはメンバーシップは利用できません。管理者にお問い合わせください。",
  "errors.code.USER_INVITATION_FORBIDDEN":
    "招待元テナントの有効なメンバーである必要があります。",
  "errors.code.USER_INVITATION_INVALID_ORIGIN":
    "このテナントの有効な登録済みポータルドメインを使ってください。",
  "errors.code.USER_INVITATION_ALREADY_MEMBER":
    "この人はすでにテナントのメンバーです。",
  "errors.code.USER_INVITATION_COOLDOWN":
    "このメールアドレスに再度招待を送るには 60 秒お待ちください。",
  "errors.code.USER_INVITATION_NOT_FOUND": "招待が見つかりません。",
  "errors.code.USER_INVITATION_ALREADY_ACCEPTED":
    "この招待はすでに承諾されています。",
  "errors.code.USER_INVITATION_SIGN_IN_REQUIRED":
    "承諾する前に、招待されたメールアドレスでサインインしてください。既存のパスワードは招待で変更できません。",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_KEY":
    "銀行フィードの Webhook キーがないか、間違っています。",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_PAYLOAD":
    "銀行の取引データの形式が正しくありません。",
  "errors.code.BANK_TRANSFER_INVALID_RECEIPT_QUERY":
    "一覧の表示を選び、検索は 100 文字以内にしてください。",
  "errors.code.BILLING_CATALOG_ACCESS_DENIED":
    "現在のワークスペースの有効なメンバーである必要があります。",
  "errors.code.BILLING_CATALOG_VERSION_CONFLICT":
    "料金が変更されました。再読み込みしてもう一度お試しください。",
  "errors.code.BILLING_CATALOG_PROMOTION_NOT_FOUND":
    "プロモーションが見つかりません。",
  "errors.code.SUBSCRIPTION_TIER_GRANT_ACCESS_DENIED":
    "プランを手動で設定する権限がありません。",
  "errors.code.BRANDING_IMAGE_NOT_FOUND": "画像が見つかりません。",
  "errors.code.BRANDING_IMAGE_EMPTY": "画像ファイルを選んでください。",
  "errors.code.BRANDING_IMAGE_TOO_LARGE": "画像は 1 MB までです。",
  "errors.code.BRANDING_IMAGE_UNSUPPORTED_FORMAT":
    "PNG、JPEG、WebP の画像を使ってください。",
  "errors.code.CHANNEL_NOT_FOUND": "チャネルが見つかりません。",
  "errors.code.CHANNEL_CONVERSATION_NOT_FOUND": "会話が見つかりません。",
  "errors.code.CHANNEL_AGENT_NOT_FOUND": "エージェントが見つかりません。",
  "errors.code.DATA_LIFECYCLE_UNKNOWN_KIND":
    "この種類のオブジェクトはここでは削除できません。",
  "errors.code.DATA_LIFECYCLE_NOT_FOUND": "オブジェクトが見つかりません。",
  "errors.code.DATA_LIFECYCLE_FORBIDDEN":
    "この種類のオブジェクトは削除できません。",
  "errors.code.DATA_LIFECYCLE_NOT_IN_TRASH": "先にゴミ箱に移動してください。",
  "errors.code.DATA_LIFECYCLE_NAME_MISMATCH":
    "確認のため名前を正確に入力してください。",
  "errors.code.DATA_LIFECYCLE_INVALID_PAGE":
    "ページは 1 以上、ページサイズは 1〜100 にしてください。",
  "errors.code.DATA_LIFECYCLE_INVALID_DAYS":
    "0（削除まで保持）または 1〜3650 日を選んでください。",
  "errors.code.DEPARTMENT_NOT_FOUND": "部署が見つかりません。",
  "errors.code.DEPARTMENT_PARENT_NOT_FOUND": "上位部署が見つかりません。",
  "errors.code.DEPARTMENT_INVALID_NAME": "部署名は 1〜120 文字にしてください。",
  "errors.code.DEPARTMENT_DESCRIPTION_TOO_LONG":
    "説明は 500 文字以内にしてください。",
  "errors.code.DEPARTMENT_DUPLICATE_NAME":
    "同じ上位部署に同じ名前の部署がすでにあります。",
  "errors.code.DEPARTMENT_CYCLE":
    "部署を自分自身やその下位部署の下に移すことはできません。",
  "errors.code.DEPARTMENT_HAS_CHILDREN":
    "先に下位部署を移動または削除してください。",
  "errors.code.DEPARTMENT_INVALID_MEMBERS":
    "ワークスペースの有効なメンバーを 1〜100 人選んでください。",
  "errors.code.DEPARTMENT_MEMBER_NOT_FOUND": "この人は部署に所属していません。",
  "errors.code.DEPARTMENT_SAME_DEPARTMENT":
    "異動先には別の部署を選んでください。",
  "errors.code.DEPARTMENT_TOO_MANY_USERS":
    "一度に指定できるのは 200 人までです。",
  "errors.code.DEPARTMENT_INVALID_QUERY": "検索は 100 文字以内にしてください。",
  "errors.code.EMAIL_CAMPAIGN_NOT_FOUND": "キャンペーンが見つかりません。",
  "errors.code.EMAIL_CAMPAIGN_NOT_EDITABLE":
    "変更できるのは下書きと予約済みのキャンペーンだけです。再送するには複製してください。",
  "errors.code.EMAIL_CAMPAIGN_NOT_CANCELLABLE":
    "キャンセルできるのは予約済みまたは送信中のキャンペーンだけです。",
  "errors.code.EMAIL_CAMPAIGN_NOT_SENDABLE":
    "このキャンペーンは送信済みかキャンセル済みです。",
  "errors.code.EMAIL_CAMPAIGN_SENDING":
    "削除する前にキャンペーンをキャンセルしてください。",
  "errors.code.EMAIL_CAMPAIGN_NO_RECIPIENTS": "対象者がまだ誰もいません。",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_IN_PAST": "未来の日時を選んでください。",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_TOO_FAR":
    "1 年以内の日時を選んでください。",
  "errors.code.EMAIL_CAMPAIGN_NO_TENANT":
    "先にワークスペースを選んでください。",
  "errors.code.EMAIL_CAMPAIGN_INVALID_LINK": "このリンクは無効です。",
  "errors.code.EMAIL_CAMPAIGN_NO_EMAIL":
    "アカウントにメールアドレスがありません。",
  "errors.code.EMAIL_CAMPAIGN_TEST_FAILED":
    "テストメールを送信できませんでした。",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_FOUND":
    "ワークスペースのテンプレートから選んでください（メール › テンプレート）。",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_PUBLISHED":
    "送信する前に、少なくとも 1 つの言語でテンプレートを公開してください。",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_IN_USE":
    "予約済みまたは送信中のキャンペーンがこのテンプレートを使っています。先にキャンセルしてください。",
  "errors.code.EMAIL_SETTINGS_TENANT_REQUIRED":
    "先にワークスペースを選んでください。",
  "errors.code.EMAIL_SETTINGS_FORBIDDEN": "メール設定を変更できません。",
  "errors.code.EMAIL_SETTINGS_NOT_FOUND": "この項目は存在しません。",
  "errors.code.EMAIL_TEMPLATE_NOT_FOUND":
    "このメールまたは言語は存在しません。",
  "errors.code.EMAIL_TEMPLATE_FORBIDDEN":
    "これらのテンプレートは変更できません。",
  "errors.code.EMAIL_TEMPLATE_TENANT_REQUIRED":
    "先にワークスペースを選んでください。",
  "errors.code.EMAIL_TEMPLATE_INVALID_SUBJECT":
    "件名は 1〜200 文字にしてください。",
  "errors.code.EMAIL_TEMPLATE_INVALID_PREHEADER":
    "プリヘッダーは 200 文字以内にしてください。",
  "errors.code.EMAIL_TEMPLATE_INVALID_BODY":
    "本文は 1〜100,000 文字にしてください。",
  "errors.code.EMAIL_TEMPLATE_NO_DRAFT": "公開する下書きがありません。",
  "errors.code.EMAIL_TEMPLATE_NO_OVERRIDE":
    "このワークスペースはこの言語で既定のテンプレートを使っています。",
  "errors.code.EMAIL_TEMPLATE_INVALID_RECIPIENTS":
    "有効なメールアドレスを 1〜5 件入力してください。",
  "errors.code.EMAIL_TEMPLATE_MISSING_VALUES":
    "送信する前に {names} を入力してください。",
  "errors.code.HELP_CENTER_ACCESS_DENIED":
    "現在のワークスペースの有効なメンバーである必要があります。",
  "errors.code.HELP_CENTER_ARTICLE_NOT_FOUND": "ヘルプ記事が見つかりません。",
  "errors.code.HELP_CENTER_VERSION_CONFLICT":
    "記事が変更されました。再読み込みしてもう一度お試しください。",
  "errors.code.HELP_CENTER_TICKET_NOT_FOUND":
    "サポートリクエストが見つかりません。",
  "errors.code.JOB_FORBIDDEN": "バックグラウンドジョブを管理できません。",
  "errors.code.JOB_NOT_FOUND":
    "このジョブは存在しないか、割り当てられていません。",
  "errors.code.JOB_UNKNOWN_JOB": "このジョブは宣言されていません。",
  "errors.code.JOB_INVALID_MAX_DURATION":
    "最大実行時間は {min}〜{max} 分にしてください。",
  "errors.code.JOB_INVALID_TIME_ZONE": "一覧からタイムゾーンを選んでください。",
  "errors.code.JOB_INVALID_RANGE": "開始日は終了日より前にしてください。",
  "errors.code.LEGAL_NOT_FOUND": "この文書またはバージョンは存在しません。",
  "errors.code.LEGAL_FORBIDDEN": "法的文書を変更できません。",
  "errors.code.LEGAL_INVALID_TITLE": "タイトルは 1〜200 文字にしてください。",
  "errors.code.LEGAL_INVALID_BODY": "本文は 1〜200,000 文字にしてください。",
  "errors.code.LEGAL_INVALID_NOTE": "メモは 500 文字以内にしてください。",
  "errors.code.NAVIGATION_LAYOUT_TENANT_REQUIRED":
    "先にワークスペースを選んでください。",
  "errors.code.NOTIFICATION_INVALID_PREFERENCES":
    "通知設定の値を指定してください。",
  "errors.code.NOTIFICATION_NOT_FOUND": "通知が見つかりません。",
  "errors.code.ONTOLOGY_ACTION_NOT_FOUND":
    "このパックのバージョンにアクションタイプが見つかりません。",
  "errors.code.ONTOLOGY_ACTION_PROPOSAL_NOT_FOUND":
    "アクションの提案が見つかりません。",
  "errors.code.ONTOLOGY_ACTION_LOG_ENTRY_NOT_FOUND":
    "アクションログの項目が見つかりません。",
  "errors.code.ONTOLOGY_ACTION_EDITOR_REQUIRED":
    "このアクションを実行するには、パックのワークスペースで編集者ロールが必要です。",
  "errors.code.ONTOLOGY_ACTION_OWNER_REQUIRED":
    "このアクションを承認できるのは、依頼者以外のワークスペースオーナーだけです。",
  "errors.code.ONTOLOGY_ACTION_NOT_REQUESTER":
    "確認できるのは提案の対象者だけです。",
  "errors.code.ONTOLOGY_ACTION_NOT_PENDING":
    "この提案はすでに決定されています。",
  "errors.code.ONTOLOGY_ACTION_EXPIRED":
    "提案は期限切れです。もう一度アクションを提案してください。",
  "errors.code.ONTOLOGY_ACTION_CONFLICT":
    "アクションの実行中にオブジェクトが変わったため、何も適用されていません。もう一度お試しください。",
  "errors.code.ONTOLOGY_ACTION_NOT_REVERTIBLE":
    "このアクションは元に戻せません。",
  "errors.code.ONTOLOGY_ACTION_ALREADY_REVERTED":
    "このアクションはすでに元に戻されています。",
  "errors.code.ONTOLOGY_ACTION_CHANGED_SINCE":
    "このアクションの後にオブジェクトが変わったため、その変更を失わずに元に戻すことはできません。",
  "errors.code.ONTOLOGY_ACTION_APPROVAL_NEEDED":
    "このアクションにはワークスペースオーナーの承認が必要です。承認を依頼してください。",
  "errors.code.ONTOLOGY_ENGINE_DATA_ACCESS_DENIED":
    "このパックのデータにアクセスできません。ワークスペースオーナーに閲覧者として追加してもらってください。",
  "errors.code.ONTOLOGY_ENGINE_OBJECT_NOT_FOUND":
    "オブジェクトが見つかりません。",
  "errors.code.ONTOLOGY_ENGINE_NO_PUBLISHED_VERSION":
    "パックにはオブジェクトを読むための公開バージョンがありません。",
  "errors.code.ONTOLOGY_ENGINE_PROPERTY_RESTRICTED":
    "'{objectType}' の '{property}' はあなたのロールでは制限されているため、絞り込み・並べ替え・グループ化・たどる・返すことはできません。",
  "errors.code.ONTOLOGY_INTEGRATION_NOT_FOUND": "連携が見つかりません。",
  "errors.code.ONTOLOGY_INTEGRATION_DUPLICATE":
    "同じ名前またはホストの連携がすでにあります。",
  "errors.code.ONTOLOGY_PACK_NOT_FOUND": "オントロジーパックが見つかりません。",
  "errors.code.ONTOLOGY_VERSION_NOT_FOUND":
    "オントロジーパックのバージョンが見つかりません。",
  "errors.code.ONTOLOGY_DEFINITION_NOT_FOUND":
    "このバージョンに定義が見つかりません。",
  "errors.code.ONTOLOGY_PACK_API_NAME_EXISTS":
    "この API 名のパックはすでにあります。",
  "errors.code.ONTOLOGY_ACCESS_DENIED":
    "このオントロジーで必要な権限がありません。",
  "errors.code.ONTOLOGY_CREATE_DENIED":
    "オントロジーを作成またはインポートする権限がありません。",
  "errors.code.ONTOLOGY_DEFINITION_EXISTS":
    "このバージョンに同じ API 名の定義がすでにあります。",
  "errors.code.ONTOLOGY_DRAFT_EXISTS":
    "パックにはすでに下書きがあります。先に公開するか破棄してください。",
  "errors.code.ONTOLOGY_VERSION_NOT_DRAFT":
    "変更できるのは下書きのバージョンだけです。",
  "errors.code.ONTOLOGY_PACK_ARCHIVED": "パックはアーカイブされています。",
  "errors.code.ONTOLOGY_TOO_MANY_DEFINITIONS":
    "1 つのバージョンに入れられる定義は 300 個までです。",
  "errors.code.ONTOLOGY_NO_PUBLISHED_VERSION":
    "パックには公開バージョンがありません。",
  "errors.code.ONTOLOGY_VERSION_NOT_PUBLISHED":
    "選べるのはパックの公開バージョンだけです。",
  "errors.code.ONTOLOGY_PACK_NOT_ARCHIVED":
    "データを削除する前にパックをアーカイブしてください。",
  "errors.code.ONTOLOGY_PACK_IN_USE":
    "{agents} 個のエージェントがまだこのパックを使っています。先に別のパックを選んでください。",
  "errors.code.ONTOLOGY_PUBLISH_BLOCKED":
    "このバージョンには検証エラーが {errorCount} 件あります。公開する前に修正してください。",
  "errors.code.AUTH_DEVICE_SESSION_INVALID":
    "このデバイスのセッションは無効か期限切れです。もう一度サインインしてください。",
  "errors.code.AUTH_FIELDS_REQUIRED": "必須項目を入力してください。",
  "errors.code.SUBSCRIPTION_CHECKOUT_NOT_FOUND":
    "チェックアウトが見つかりません。",
  "errors.code.SUBSCRIPTION_NO_BILLING_ACCOUNT":
    "管理できる Stripe サブスクリプションがありません。",
  "errors.code.SUBSCRIPTION_USER_NOT_FOUND": "ユーザーが見つかりません。",
  "errors.code.SUBSCRIPTION_PAYMENT_NOT_FOUND": "支払いが見つかりません。",
  "errors.code.SUBSCRIPTION_INVALID_PAYMENT_COMPLETION":
    "支払い完了の状態が必要です。",
  "errors.code.USER_SELF_LIFECYCLE_CHANGE":
    "自分自身を無効化、削除することはできません。",
  "errors.code.USER_ACCOUNT_INACTIVE":
    "アカウント自体が無効になっているため、テナントで再有効化できません。",
  "errors.code.USER_VERIFICATION_REQUIRED":
    "状態を変更するには、アカウントの確認が必要です。",
  "errors.code.USER_DEACTIVATE_BEFORE_DELETE":
    "削除する前にアカウントを無効にしてください。",
  "errors.code.USER_HAS_RELATED_DATA":
    "アカウントにはメンバーシップまたは保持データがあります。不要なメンバーシップを外すか、無効のままにしてください。",
  "errors.code.USER_NOT_FOUND": "ユーザーが見つかりません。",
  "errors.code.USER_CURRENT_PASSWORD_INVALID":
    "現在のパスワードが正しくありません。",
  "errors.code.USER_PASSWORD_REQUIRED": "パスワードを入力してください。",
  "errors.code.STATISTICS_INVALID_PERIOD":
    "期間は 7、30、90 日から選んでください。",
  "errors.code.TENANT_STATUS_ACTION_REQUIRED":
    "テナントの状態は、専用の有効化・無効化操作で変更してください。",
  "errors.code.TENANT_NOT_FOUND": "このアドレスに有効なテナントはありません。",
  "errors.code.TENANT_INVALID_HOST": "ホストが正しくありません。",
  "errors.code.TENANT_INVALID_TENANT_CONTEXT":
    "指定されたワークスペースが正しくありません。",
  "errors.code.TENANT_MEMBERSHIP_REQUIRED":
    "このワークスペースのメンバーではありません。",
  "errors.code.TENANT_REGISTRATION_DISABLED":
    "このプライベートワークスペースでは自己登録が無効です。",
  "errors.code.TENANT_MANAGEMENT_NOT_FOUND": "テナントが見つかりません。",
  "errors.code.TENANT_INACTIVE": "テナントは無効になっています。",
  "errors.code.TENANT_SLUG_ALREADY_EXISTS":
    "この識別子のテナントはすでにあります。",
  "errors.code.TENANT_DOMAIN_ALREADY_EXISTS":
    "このホストはすでにテナントに割り当てられています。",
  "errors.code.TENANT_DOMAIN_NOT_FOUND": "テナントのドメインが見つかりません。",
  "errors.code.TENANT_MEMBER_NOT_FOUND": "メンバーシップが見つかりません。",
  "errors.code.TENANT_MEMBER_ALREADY_EXISTS":
    "この人はすでにテナントのメンバーです。",
  "errors.code.TENANT_USER_NOT_FOUND":
    "このメールアドレスのアカウントはありません。",
  "errors.code.TENANT_USER_INACTIVE":
    "メンバーシップを有効にする前に、アカウントが確認済みで有効である必要があります。",
  "errors.code.AGENT_ACTIONS_INVALID":
    "アクションタイプは、空でない異なる名前を 100 個までにしてください。",
  "errors.code.AGENT_ACTION_TYPES_TOO_MANY":
    "許可できるアクションタイプは最大 {max} 個です。",
  "errors.code.AGENT_ACTION_TYPE_UNKNOWN":
    "'{actionType}' は {ontology} v{version} のアクションタイプではありません。",
  "errors.code.AGENT_AUTOMATION_EVENT_MESSAGE_REQUIRED":
    "イベントにはメッセージが必要です。",
  "errors.code.AGENT_AUTOMATION_INITIAL_MESSAGE_REQUIRED":
    "自動化から実行するには、エージェントに最初のメッセージが必要です。",
  "errors.code.AGENT_CHAT_ANSWERS_INVALID":
    "回答は {maxFields} 問まで、各 {maxLength} 文字以内にしてください。",
  "errors.code.AGENT_CHAT_APPROVALS_DUPLICATE":
    "待機中の各ツール呼び出しは 1 回だけ判断してください。",
  "errors.code.AGENT_DEFAULT_MODEL_ONE":
    "選んだモデルのうち、ちょうど 1 つを既定にしてください。",
  "errors.code.AGENT_EVALUATION_FUNCTIONS_INVALID":
    "期待する関数は {functions} のいずれかです。",
  "errors.code.AGENT_EVALUATION_MODEL_COUNT_INVALID":
    "エージェントのモデルを 1〜{max} 個選んでください。",
  "errors.code.AGENT_EVALUATION_MODEL_NOT_OFFERED":
    "エージェントが提供するモデルを選んでください。",
  "errors.code.AGENT_EVALUATION_NO_CASES":
    "スイートを実行する前にケースを追加してください。",
  "errors.code.AGENT_EVALUATION_PASS_SCORE_INVALID":
    "合格スコアは 0.1〜1 で、小数点以下 2 桁までです。",
  "errors.code.AGENT_EVALUATION_PHRASES_INVALID":
    "期待するフレーズは 20 個まで、各 200 文字以内です。",
  "errors.code.AGENT_EVALUATION_QUESTION_INVALID":
    "ケースには 4,000 文字以内の質問が必要です。",
  "errors.code.AGENT_EVALUATION_RUBRIC_TOO_LONG":
    "評価基準は 2,000 文字までです。",
  "errors.code.AGENT_EVALUATION_SUITE_NAME_INVALID":
    "スイートには 200 文字以内の名前が必要です。",
  "errors.code.AGENT_EVALUATION_TOO_MANY_CASES":
    "スイートに入れられるケースは最大 {max} 件です。",
  "errors.code.AGENT_FUNCTIONS_INVALID":
    "関数は既知の異なる名前にしてください。",
  "errors.code.AGENT_GROUP_MEMBER_COUNT_INVALID":
    "グループには {min}〜{max} 個のエージェントが必要です。",
  "errors.code.AGENT_GROUP_MEMBER_DUPLICATE":
    "各エージェントはグループに 1 回だけ参加できます。",
  "errors.code.AGENT_GROUP_MESSAGE_INVALID":
    "メッセージは 1〜10,000 文字にしてください。",
  "errors.code.AGENT_GROUP_NAME_INVALID":
    "グループ名は 1〜120 文字にしてください。",
  "errors.code.AGENT_GROUP_TOO_MANY_ATTACHMENTS":
    "添付できる異なるファイルは最大 {max} 個です。",
  "errors.code.AGENT_KNOWLEDGE_CONTENT_TYPE_UNSUPPORTED":
    "この種類のファイルには対応していません。",
  "errors.code.AGENT_MAX_TOKENS_INVALID":
    "トークン上限を指定する場合は 0 より大きくしてください。",
  "errors.code.AGENT_MEMBER_PERMISSIONS_REQUIRED":
    "権限（またはロール）を指定してください。",
  "errors.code.AGENT_MEMBER_PERMISSION_UNKNOWN": "不明なエージェント権限です。",
  "errors.code.AGENT_MODEL_DUPLICATE": "各モデルは 1 回だけ選べます。",
  "errors.code.AGENT_ONTOLOGIES_REQUIRED":
    "エージェントのオントロジーを指定してください。空の一覧ですべて外れます。",
  "errors.code.AGENT_ONTOLOGIES_TOO_MANY":
    "エージェントが読めるオントロジーは最大 {max} 個です。",
  "errors.code.AGENT_ONTOLOGY_DUPLICATE": "各オントロジーは 1 回だけ選べます。",
  "errors.code.AGENT_ONTOLOGY_ID_REQUIRED":
    "各オントロジーには ID が必要です。",
  "errors.code.AGENT_PROVIDER_NAME_VOICE_ONLY":
    "プロバイダーのエージェント名は音声の場合だけ設定できます。",
  "errors.code.AGENT_PROVIDER_UNSUPPORTED":
    "このプロバイダーには対応していません。",
  "errors.code.AGENT_PROVIDER_VERSION_VOICE_ONLY":
    "プロバイダーのエージェントバージョンは音声の場合だけ設定できます。",
  "errors.code.AGENT_TEMPERATURE_INVALID": "温度は 0〜2 にしてください。",
  "errors.code.AGENT_VOICE_CACHED_PRICE_TOO_HIGH":
    "キャッシュ入力の価格はテキスト入力の価格より高くできません。",
  "errors.code.AGENT_VOICE_PRICES_INVALID":
    "音声の価格は 100 万トークンあたり 0〜10,000 USD、小数点以下 8 桁までです。",
  "errors.code.AGENT_VOICE_PRICES_VOICE_ONLY":
    "音声の価格は音声の場合だけ設定できます。",
  "errors.code.AI_MODEL_CACHED_PRICE_TOO_HIGH":
    "キャッシュ入力の価格は入力価格より高くできません。",
  "errors.code.AI_MODEL_CACHE_WRITE_NOT_VOICE":
    "音声モデルにはキャッシュ書き込みの料金がかかりません。キャッシュ書き込みの価格は空のままにしてください。",
  "errors.code.AI_MODEL_AUDIO_PRICE_VOICE_ONLY":
    "音声の価格は音声モデルにのみ設定できます。",
  "errors.code.AI_MODEL_CACHED_AUDIO_PRICE_TOO_HIGH":
    "キャッシュ済み音声入力の価格は音声入力の価格を超えられません。",
  "errors.code.AI_MODEL_AUDIO_PRICE_REQUIRED":
    "音声の入力と出力の価格を入力してください。",
  "errors.code.AI_MODEL_DEPLOYMENT_NAME_INVALID":
    "既存の Microsoft Foundry デプロイの正確な名前を入力してください。",
  "errors.code.AI_MODEL_INPUT_PRICE_REQUIRED":
    "100 万トークンあたりの入力価格を設定してください。",
  "errors.code.AI_MODEL_METADATA_SECRET":
    "メタデータに秘密情報を含めないでください。",
  "errors.code.AI_MODEL_OUTPUT_PRICE_REQUIRED":
    "100 万トークンあたりの出力価格を設定してください。",
  "errors.code.AI_MODEL_PRICE_INVALID":
    "価格は 100 万トークンあたり 0〜{max} USD にしてください。",
  "errors.code.AI_MODEL_REASONING_CHAT_ONLY":
    "推論の強さはチャットモデルにだけ適用されます。",
  "errors.code.AI_USAGE_RANGE_INVALID":
    "利用レポートの期間は 367 日以内で、開始日を終了日より前にしてください。",
  "errors.code.AUDIT_LOG_DATE_RANGE_INVALID":
    "終了日を開始日より前にしないでください。",
  "errors.code.BILLING_BUDGET_INVALID":
    "利用枠は 0.01〜10,000 USD、小数点以下 4 桁までです。",
  "errors.code.BILLING_CAMPAIGN_END_REQUIRED":
    "キャンペーンには終了日が必要です。",
  "errors.code.BILLING_CAMPAIGN_NO_CODE":
    "キャンペーンは自動的に適用され、コードはありません。",
  "errors.code.BILLING_COUPON_CODE_INVALID":
    "クーポンコードは英数字・'-'・'_' の 3〜32 文字で、英字か数字で始めてください。",
  "errors.code.BILLING_GRANT_ACCOUNT_REQUIRED":
    "ユーザー ID またはメールアドレスでアカウントを選んでください。",
  "errors.code.BILLING_GRANT_AMOUNT_INVALID":
    "受領額は 0 以上、小数点以下 2 桁までです。",
  "errors.code.BILLING_GRANT_CURRENCY_INVALID":
    "USD または VND を使ってください。",
  "errors.code.BILLING_GRANT_EXPIRY_INVALID":
    "支払い済み期限は未来の日付で、{years} 年以内にしてください。",
  "errors.code.BILLING_GRANT_EXPIRY_REQUIRED":
    "プランの支払い済み期限を選んでください。",
  "errors.code.BILLING_GRANT_REASON_INVALID":
    "手動でプランを設定する理由を書いてください（3〜{max} 文字）。",
  "errors.code.BILLING_LIMITS_REQUIRED": "利用上限を入力してください。",
  "errors.code.BILLING_LONG_PRICE_TOO_HIGH":
    "6 か月・12 か月の価格はすべて {max} USD 以下にしてください。",
  "errors.code.BILLING_MONTHLY_PRICE_INVALID":
    "月額料金は {min}〜{max} USD、小数点以下 2 桁までです。",
  "errors.code.BILLING_MULTIPLIERS_INCOMPLETE":
    "Free・Max・Ultra の倍率をそれぞれ 1 回ずつ指定してください。Pro を送る場合は 1 のままです。",
  "errors.code.BILLING_MULTIPLIER_INVALID":
    "倍率は {min}〜{max}、小数点以下 2 桁までです。",
  "errors.code.BILLING_PLANS_INCOMPLETE":
    "3 つのプランをそれぞれ 1 回ずつ指定してください。",
  "errors.code.BILLING_PLAN_ONE_ENABLED":
    "少なくとも 1 つのプランを有効にしてください。",
  "errors.code.BILLING_PROMOTION_END_BEFORE_START":
    "終了は開始より後にしてください。",
  "errors.code.BILLING_PROMOTION_PLANS_REQUIRED":
    "少なくとも 1 つのプランを選んでください。",
  "errors.code.BILLING_TAX_REQUIRED": "税の設定を入力してください。",
  "errors.code.BILLING_TIERS_INCOMPLETE":
    "Pro・Max・Ultra をそれぞれ 1 回ずつ指定してください。",
  "errors.code.BILLING_TIER_ONE_ON_SALE":
    "少なくとも 1 つの有料プランを販売中にしてください。",
  "errors.code.BILLING_VAT_INVALID": "VAT は 0〜{max}% にしてください。",
  "errors.code.BILLING_VND_RATE_INVALID":
    "VND レートは {min}〜{max}、小数点以下 2 桁までです。",
  "errors.code.BILLING_WEEKLY_BELOW_SESSION":
    "週の利用枠はセッションの利用枠以上にしてください。",
  "errors.code.CONTENT_TRANSLATION_KEYS_DUPLICATE":
    "キーは重複しないようにしてください。",
  "errors.code.CONTENT_TRANSLATION_KEY_REQUIRED":
    "各テキストにはキーが必要です。",
  "errors.code.CONTENT_TRANSLATION_NOTHING": "翻訳するものがありません。",
  "errors.code.CONTENT_TRANSLATION_SOURCE_REQUIRED":
    "翻訳元の言語を選んでください。",
  "errors.code.CONTENT_TRANSLATION_TARGETS_REQUIRED":
    "翻訳先の言語を選んでください。",
  "errors.code.CONTENT_TRANSLATION_TOO_LONG":
    "内容が長すぎて一度に翻訳できません。",
  "errors.code.CONTENT_TRANSLATION_TOO_MANY":
    "一度に翻訳できるテキストは {max} 件までです。",
  "errors.code.CRON_DAY_OF_MONTH_OUT_OF_RANGE":
    "日は {min}〜{max} にしてください。",
  "errors.code.CRON_DAY_OF_MONTH_STEP_INVALID":
    "日の間隔 '{step}' は正の数ではありません。",
  "errors.code.CRON_DAY_OF_MONTH_VALUE_INVALID":
    "日の値 '{value}' が正しくありません。",
  "errors.code.CRON_DAY_OF_WEEK_OUT_OF_RANGE":
    "曜日は {min}〜{max} にしてください。",
  "errors.code.CRON_DAY_OF_WEEK_STEP_INVALID":
    "曜日の間隔 '{step}' は正の数ではありません。",
  "errors.code.CRON_DAY_OF_WEEK_VALUE_INVALID":
    "曜日の値 '{value}' が正しくありません。",
  "errors.code.CRON_FIELD_COUNT":
    "スケジュールは 5 つの項目（分 時 日 月 曜日）で指定します（{timeZone}）。",
  "errors.code.CRON_HOUR_OUT_OF_RANGE": "時は {min}〜{max} にしてください。",
  "errors.code.CRON_HOUR_STEP_INVALID":
    "時の間隔 '{step}' は正の数ではありません。",
  "errors.code.CRON_HOUR_VALUE_INVALID":
    "時の値 '{value}' が正しくありません。",
  "errors.code.CRON_MINUTE_OUT_OF_RANGE": "分は {min}〜{max} にしてください。",
  "errors.code.CRON_MINUTE_STEP_INVALID":
    "分の間隔 '{step}' は正の数ではありません。",
  "errors.code.CRON_MINUTE_VALUE_INVALID":
    "分の値 '{value}' が正しくありません。",
  "errors.code.CRON_MONTH_OUT_OF_RANGE": "月は {min}〜{max} にしてください。",
  "errors.code.CRON_MONTH_STEP_INVALID":
    "月の間隔 '{step}' は正の数ではありません。",
  "errors.code.CRON_MONTH_VALUE_INVALID":
    "月の値 '{value}' が正しくありません。",
  "errors.code.CRON_TOO_FREQUENT":
    "スケジュールの実行間隔は最短 {minutes} 分です。",
  "errors.code.EMAIL_CAMPAIGN_AUDIENCE_TOO_LARGE":
    "部署は 500、人は 500 までです。それ以上は「全員」を使ってください。",
  "errors.code.EMAIL_CAMPAIGN_DEPARTMENT_NOT_FOUND":
    "選んだ部署がこのワークスペースにありません。",
  "errors.code.EMAIL_CAMPAIGN_KIND_INVALID":
    "プロモーションかお知らせを選んでください。",
  "errors.code.EMAIL_CAMPAIGN_NAME_REQUIRED":
    "キャンペーンに名前を付けてください。",
  "errors.code.EMAIL_CAMPAIGN_NAME_TOO_LONG":
    "名前は 200 文字以内にしてください。",
  "errors.code.EMAIL_CAMPAIGN_PERSON_NOT_MEMBER":
    "選んだ人がこのワークスペースのメンバーではありません。",
  "errors.code.EMAIL_CAMPAIGN_TEST_NOT_SENT":
    "テストメールは送信されませんでした（{reason}）。",
  "errors.code.EMAIL_CAMPAIGN_TEST_RATE_LIMITED":
    "ワークスペースが 1 分あたりのメール上限に達しました。1 分後にもう一度お試しください。",
  "errors.code.EMAIL_CODE_EXPIRED": "確認コードの期限が切れています。",
  "errors.code.EMAIL_CODE_TEMPLATE_UNKNOWN":
    "ワンタイムコード用のメールテンプレートが不明です。",
  "errors.code.EMAIL_LAYOUT_BODY_ONCE":
    "レイアウトには {slot} をちょうど 1 回入れてください。",
  "errors.code.EMAIL_LAYOUT_EMPTY": "レイアウトが空です。",
  "errors.code.EMAIL_LAYOUT_NOTE_TOO_LONG":
    "メモは 200 文字以内にしてください。",
  "errors.code.EMAIL_LAYOUT_TOO_LONG":
    "レイアウトは 100,000 文字以内にしてください。",
  "errors.code.EMAIL_LAYOUT_UNKNOWN_SLOT":
    "{slot} はレイアウトの差し込み位置ではありません。",
  "errors.code.EMAIL_SETTINGS_ACCENT_COLOR_INVALID":
    "アクセントカラーは #rrggbb の形式で入力してください。",
  "errors.code.EMAIL_SETTINGS_EMAIL_INVALID":
    "有効なメールアドレスを入力してください。",
  "errors.code.EMAIL_SETTINGS_FOOTER_TOO_LONG":
    "フッターは 500 文字以内にしてください。",
  "errors.code.EMAIL_SETTINGS_LOCAL_PART_INVALID":
    "@ の前は英字・数字・ドット・- _ + だけ使えます。",
  "errors.code.EMAIL_SETTINGS_RATE_INVALID":
    "1 分あたり 1〜1,000 通にしてください。",
  "errors.code.EMAIL_SETTINGS_REPLY_TO_INVALID":
    "有効な返信先アドレスを入力してください。",
  "errors.code.EMAIL_SETTINGS_RETENTION_INVALID":
    "ログの保存期間は 7〜730 日にしてください。",
  "errors.code.EMAIL_SETTINGS_SENDER_ADDRESS_INCOMPLETE":
    "送信元アドレスは両方の部分を入力するか、どちらも空にしてください。",
  "errors.code.EMAIL_SETTINGS_SENDER_DOMAIN_INVALID":
    "このサーバーで使える送信ドメインを選んでください。",
  "errors.code.EMAIL_SETTINGS_SENDER_NAME_TOO_LONG":
    "送信者名は 100 文字以内にしてください。",
  "errors.code.EMAIL_SETTINGS_SUPPORT_EMAIL_INVALID":
    "有効なサポートアドレスを入力してください。",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_INVALID":
    "有効なテスト用アドレスを入力してください。",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_REQUIRED":
    "テストモードには、すべてのメールの送信先アドレスが必要です。",
  "errors.code.EMAIL_SUPPRESSION_NOTE_TOO_LONG":
    "メモは 500 文字以内にしてください。",
  "errors.code.EMAIL_TEMPLATE_LANGUAGES_REQUIRED":
    "翻訳先の言語を選んでください。",
  "errors.code.EMAIL_TEMPLATE_MISSING_VARIABLE":
    "メールには {variable} を含めてください。",
  "errors.code.EMAIL_TEMPLATE_NAME_INVALID":
    "テンプレート名は 1〜200 文字にしてください。",
  "errors.code.EMAIL_TEMPLATE_UNKNOWN_VARIABLE":
    "{variable} はこのメールの変数ではありません。",
  "errors.code.HELP_ARTICLE_BODY_TOO_LONG":
    "本文は言語ごとに {max} 文字までです。",
  "errors.code.HELP_ARTICLE_CONTENT_REQUIRED":
    "少なくとも英語かベトナム語のタイトルと本文を書いてください。",
  "errors.code.HELP_ARTICLE_SLUG_INVALID":
    "アドレスには小文字・数字・単独のハイフンを使ってください。",
  "errors.code.HELP_ARTICLE_SUMMARY_TOO_LONG":
    "概要は言語ごとに {max} 文字までです。",
  "errors.code.HELP_ARTICLE_TITLE_TOO_LONG":
    "タイトルは言語ごとに {max} 文字までです。",
  "errors.code.JOB_INVALID_CRON": "スケジュールが正しくありません。",
  "errors.code.NAVIGATION_GROUP_EMPTY":
    "各グループには少なくとも 1 ページが必要です。",
  "errors.code.NAVIGATION_GROUP_ID_INVALID":
    "各グループには固有の ID（英字・数字・ハイフン）が必要です。",
  "errors.code.NAVIGATION_GROUP_NAME_REQUIRED":
    "各グループには名前が必要です。",
  "errors.code.NAVIGATION_GROUP_NAME_TOO_LONG":
    "グループ名は {max} 文字以内にしてください。",
  "errors.code.NAVIGATION_GROUP_NAME_UNKNOWN": "不明なグループ名です。",
  "errors.code.NAVIGATION_GROUP_TOO_MANY_PAGES":
    "グループに入れられるページは最大 {max} 個です。",
  "errors.code.NAVIGATION_PAGE_ADDRESS_INVALID":
    'ページのアドレスは 1 つの "/" で始めてください。',
  "errors.code.NAVIGATION_PAGE_IN_TWO_GROUPS":
    "各ページは 1 つのグループにしか入れられません。",
  "errors.code.NAVIGATION_TOO_MANY_GROUPS":
    "メニューのグループは最大 {max} 個です。",
  "errors.code.ONTOLOGY_ACTION_CRITERION_FAILED": "{message}",
  "errors.code.ONTOLOGY_ACTION_NEEDS_CONFIRMATION":
    "'{action}' は確認が必要なため、自動化では実行できません。",
  "errors.code.ONTOLOGY_ACTION_NOT_ALLOWED_FOR_AGENT":
    "'{actionType}' はこのエージェントが提案できるアクションではありません。アクション: {allowed}。",
  "errors.code.ONTOLOGY_ACTION_OBJECT_AMBIGUOUS":
    "'{key}' は {objectTypes} です。'{parameter}' は 1 つのオブジェクトを指定してください。",
  "errors.code.ONTOLOGY_ACTION_OBJECT_EXISTS":
    "{objectType} '{key}' はすでにあります。",
  "errors.code.ONTOLOGY_ACTION_OBJECT_NOT_FOUND":
    "'{parameter}' の {objectType} '{key}' が見つかりません。",
  "errors.code.ONTOLOGY_ACTION_PARAMETERS_NOT_OBJECT":
    "パラメーターは、名前と値の JSON オブジェクトにしてください。",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_INVALID": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_NOT_ALLOWED":
    "'{parameter}' は {allowed} のいずれかにしてください。",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_REQUIRED":
    "'{parameter}'（{apiName}）は必須です。",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_TAKES_KEY":
    "'{parameter}'（{apiName}）は {objectType} のキーを文字列で受け取ります。オブジェクトではありません。",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_VIOLATION": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_EMPTY":
    "'{property}' は空にできません。",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_INVALID": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_VIOLATION": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_SYSTEM_SOURCE_READ_ONLY":
    "システムソース '{source}' は編集できません。",
  "errors.code.ONTOLOGY_ACTION_UNKNOWN_PARAMETER":
    "不明なパラメーター '{parameter}' です。パラメーター: {parameters}。",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_FOUND":
    "'{automation}' は公開バージョンの自動化ではありません。",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_SCHEDULED":
    "今すぐ実行できるのはスケジュールの自動化だけです。その他はオブジェクトやアクションから始まります。",
  "errors.code.ONTOLOGY_BINDING_COLUMNS_FAILED":
    "{objectType}（{source}）: {problem}",
  "errors.code.ONTOLOGY_BINDING_COLUMN_MISSING":
    "{objectType}（{source}）: データベースに列 '{column}' がありません。列: {columns}。",
  "errors.code.ONTOLOGY_CREDENTIAL_HEADER_INVALID":
    "認証ヘッダーは HTTP ヘッダー名にしてください。",
  "errors.code.ONTOLOGY_CREDENTIAL_NAME_INVALID":
    "名前は camelCase の API 名にしてください（例: erp）。",
  "errors.code.ONTOLOGY_CREDENTIAL_REFERENCE_INVALID":
    "認証情報の参照は Connectors:Erp:ApiKey のような設定キー（Key Vault に保存）で、秘密情報そのものではありません。",
  "errors.code.ONTOLOGY_DATABASE_ERROR":
    "データベース '{database}' の応答: {detail}",
  "errors.code.ONTOLOGY_DATABASE_NOT_CONFIGURED":
    "このサーバーではデータベースソースが設定されていません。",
  "errors.code.ONTOLOGY_DATABASE_READ_ONLY":
    "データベースが変更を拒否しました。オントロジーの読み取りは読み取り専用です。",
  "errors.code.ONTOLOGY_DATABASE_TABLE_COUNT_INVALID":
    "テーブルを 1〜{max} 個選んでください。",
  "errors.code.ONTOLOGY_DATABASE_TABLE_UNKNOWN":
    "データベースにテーブル '{table}' がありません。",
  "errors.code.ONTOLOGY_DATABASE_TIMEOUT":
    "データベースの処理が {seconds} 秒を超えました。フィルターで条件を絞ってください。",
  "errors.code.ONTOLOGY_DATABASE_UNAVAILABLE":
    "データベース '{database}' はこの組織では使えません。管理者に設定を依頼してください。",
  "errors.code.ONTOLOGY_DATABASE_UNREACHABLE":
    "データベース '{database}' に接続できませんでした。",
  "errors.code.ONTOLOGY_DATA_FILE_INVALID":
    "10 MiB 以下の .xlsx または .csv ファイルを選んでください。",
  "errors.code.ONTOLOGY_DEFINITION_KIND_UNKNOWN": "不明な定義の種類です。",
  "errors.code.ONTOLOGY_FILES_TOO_LARGE":
    "オントロジーファイルが 2 MiB を超えています。",
  "errors.code.ONTOLOGY_FILE_NOT_OBJECT":
    "オントロジーファイルは JSON オブジェクトにしてください。",
  "errors.code.ONTOLOGY_FILE_UNREADABLE":
    "オントロジーファイルを読めませんでした: {detail}",
  "errors.code.ONTOLOGY_IMPORTS_ITSELF":
    "パックは自分自身をインポートできません。",
  "errors.code.ONTOLOGY_IMPORT_NAME_INVALID":
    "'{name}' はパックの API 名ではありません。",
  "errors.code.ONTOLOGY_INTEGRATION_DESCRIPTION_TOO_LONG": "説明が長すぎます。",
  "errors.code.ONTOLOGY_INTEGRATION_HOST_INVALID":
    "api.example.com のようなホスト名を、スキームやパスなしで入力してください。",
  "errors.code.ONTOLOGY_INTEGRATION_NAME_INVALID":
    "名前は camelCase の API 名にしてください（例: erpOrders）。",
  "errors.code.ONTOLOGY_MAPPING_INVALID":
    "データのマッピングが正しくありません: {detail}",
  "errors.code.ONTOLOGY_MODEL_BEFORE_MAPPING":
    "マッピングの前にオントロジーモデル（.ttl）をアップロードしてください。",
  "errors.code.ONTOLOGY_MODEL_FILE_INVALID":
    "2 MiB 以下の .ttl ファイルを選んでください。",
  "errors.code.ONTOLOGY_MODEL_FIRST":
    "先にオントロジーモデル（.ttl）をアップロードしてください。",
  "errors.code.ONTOLOGY_MODEL_INVALID":
    "モデルにエラーが {count} 件あります: {issues}",
  "errors.code.ONTOLOGY_MODEL_MISSING": "オントロジーモデルがありません。",
  "errors.code.ONTOLOGY_MODEL_UNREADABLE":
    "保存されたオントロジーモデルを読めませんでした。もう一度アップロードしてください。",
  "errors.code.ONTOLOGY_NOTES_TOO_LONG": "メモが 2,000 文字を超えています。",
  "errors.code.ONTOLOGY_NO_LUMORA_DEFAULT":
    "このオントロジーには Lumora の既定がありません。",
  "errors.code.ONTOLOGY_PLAN_ALREADY_LINKED":
    "{from} と {to} はすでにリンクされています。",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_FAILED": "{function}: {problem}",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_VALUE_INVALID":
    "{function}: '{property}': {problem}",
  "errors.code.ONTOLOGY_PLAN_LINK_OBJECTS_REQUIRED":
    "リンクの両方のオブジェクトが必要です。",
  "errors.code.ONTOLOGY_PLAN_LINK_PROPERTY_REQUIRED":
    "{from} と {to} をリンクするには '{property}' が必要です。",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED":
    "{from} と {to} はリンクされていません。",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED_TO":
    "{to} は {from} にリンクされていません。",
  "errors.code.ONTOLOGY_PLAN_PARAMETER_REQUIRED":
    "このアクションには '{parameter}' が必要です。",
  "errors.code.ONTOLOGY_PLAN_PROPERTY_REQUIRED":
    "{objectType} を作成するには '{property}' が必要です。",
  "errors.code.ONTOLOGY_PLAN_RULE_KIND_UNKNOWN": "不明なルールの種類です。",
  "errors.code.ONTOLOGY_QUERY_AGGREGATE_NEEDS_NUMBER":
    "{function} には '{objectType}' の数値プロパティが必要です。",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_INVALID":
    "'{value}' は '{property}' の有効な {valueKind} 値ではありません。",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_REQUIRED":
    "'{property}' のフィルターには値が必要です。",
  "errors.code.ONTOLOGY_QUERY_GROUP_BY_INVALID":
    "'{property}' は '{objectType}' の単一値プロパティではありません。",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_AVERAGE":
    "インターフェース全体では平均を使えません。合計と件数を使ってください。",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_LINKS":
    "リンクはインターフェース '{interface}' ではなく、オブジェクトタイプからたどります。",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_PAGES":
    "インターフェースのクエリにはページがありません。フィルターで絞ってください。",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_PROPERTY_UNKNOWN":
    "'{property}' はインターフェース '{interface}' のプロパティではありません。プロパティ: {properties}。",
  "errors.code.ONTOLOGY_QUERY_IN_VALUES_INVALID":
    "In には 1〜{max} 個の値の一覧が必要です。",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_FOREIGN_KEY":
    "リンク '{link}' には外部キーのプロパティがないため、たどれません。",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_JOIN_TYPE":
    "多対多リンク '{link}' には結合タイプがないため、たどれません。",
  "errors.code.ONTOLOGY_QUERY_LINK_UNKNOWN":
    "'{link}' は '{objectType}' のリンクではありません。リンク: {links}。",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_NOT_APPLICABLE":
    "{operator} は '{property}'（{valueKind}）には使えません。",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_UNKNOWN": "不明な演算子です。",
  "errors.code.ONTOLOGY_QUERY_PROPERTY_UNKNOWN":
    "'{property}' は '{objectType}' のプロパティではありません。プロパティ: {properties}。",
  "errors.code.ONTOLOGY_QUERY_SORT_LIST":
    "'{property}' は一覧のため並べ替えできません。",
  "errors.code.ONTOLOGY_QUERY_TYPE_UNKNOWN":
    "'{objectType}' はこのパックのオブジェクトタイプではありません。タイプ: {objectTypes}。",
  "errors.code.ONTOLOGY_SHARED_DATABASE_NO_TENANT_COLUMN":
    "'{objectType}' は共有データベースを読みますが、テナント列が指定されていません。",
  "errors.code.ONTOLOGY_SHARE_DEPARTMENT_INVALID":
    "追加できるのはこの組織の部署だけです。",
  "errors.code.ONTOLOGY_SHARE_NOT_MEMBER":
    "追加できるのはこの組織の有効なメンバーだけです。",
  "errors.code.ONTOLOGY_SHARE_OWNER_FIXED":
    "オーナーはすべての権限を持ち、変更できません。",
  "errors.code.ONTOLOGY_SHARE_PERMISSION_UNKNOWN":
    "不明な権限です。{permissions} を使ってください。",
  "errors.code.ONTOLOGY_SHARE_SELF": "自分のアクセス権は変更できません。",
  "errors.code.ONTOLOGY_SOURCE_FILE_NAME_INVALID":
    "名前が 300 文字以内の .xlsx または .csv ファイルをアップロードしてください。",
  "errors.code.ONTOLOGY_SOURCE_FILE_SIZE_INVALID":
    "ソースファイルは 1 バイト〜10 MiB にしてください。",
  "errors.code.ONTOLOGY_SOURCE_FILE_TYPE_MISMATCH":
    "ファイルの内容が種類と一致しません。",
  "errors.code.ONTOLOGY_SOURCE_KIND_NOT_CONNECTED":
    "{sourceKind} ソースはまだ接続されていません。",
  "errors.code.ONTOLOGY_SPEC_TOO_LONG": "運用仕様が {max} 文字を超えています。",
  "errors.code.ONTOLOGY_SYSTEM_SOURCE_UNAVAILABLE":
    "システムソース '{source}' は利用できません。",
  "errors.code.ONTOLOGY_THREAD_TITLE_ONLY":
    "変更できるのはスレッドのタイトルだけです。",
  "errors.code.ONTOLOGY_TOO_MANY_IMPORTS":
    "パックがインポートできるのは最大 {max} 個です。",
  "errors.code.ONTOLOGY_TTL_INVALID":
    "Turtle ファイルを読めませんでした: {detail}",
  "errors.code.ONTOLOGY_TTL_NAME_INVALID":
    "名前が 300 文字以内の Turtle ファイル（.ttl）をアップロードしてください。",
  "errors.code.ONTOLOGY_TTL_NOT_UTF8":
    "ファイルが UTF-8 テキストではありません。",
  "errors.code.ONTOLOGY_TTL_SIZE_INVALID":
    "オントロジーファイルは 1 バイト〜2 MiB にしてください。",
  "errors.code.ONTOLOGY_TYPE_NOT_BOUND":
    "'{objectType}' にはデータソースがないため、オブジェクトを読めません。",
  "errors.code.OUTBOUND_HOST_NOT_ALLOWED":
    "'{host}' はテナントの許可ホスト一覧にありません。",
  "errors.code.OUTBOUND_URL_HAS_CREDENTIALS":
    "認証情報は URL ではなく、コネクタの認証情報の参照に入れてください。",
  "errors.code.OUTBOUND_URL_NOT_ABSOLUTE": "絶対 URL を入力してください。",
  "errors.code.OUTBOUND_URL_NOT_HTTPS":
    "HTTPS を使ってください（HTTP はローカルのループバックホストのみ）。",
  "errors.code.SESSION_INPUT_NOT_DATE":
    "{label}: 日付（YYYY-MM-DD）を入力してください。",
  "errors.code.SESSION_INPUT_NOT_NUMBER": "{label}: 数値を入力してください。",
  "errors.code.SESSION_INPUT_NOT_YES_NO":
    "{label}: はい か いいえ を選んでください。",
  "errors.code.SESSION_INPUT_REQUIRED": "{label} を入力してください。",
  "errors.code.SESSION_INPUT_TEXT_INVALID":
    "{label}: 1 行で {max} 文字以内にしてください。",
  "errors.code.SESSION_INPUT_UNKNOWN":
    "エージェントに入力 '{input}' はありません。",
  "errors.code.SKILL_GITHUB_ADDRESS_INVALID":
    "https://github.com/owner/repository/tree/main/skills/name のような GitHub アドレスを使ってください。",
  "errors.code.SKILL_GITHUB_BAD_RESPONSE":
    "GitHub が JSON 以外の応答を返しました。",
  "errors.code.SKILL_GITHUB_FILE_TOO_LARGE": "ファイルが大きすぎます。",
  "errors.code.SKILL_GITHUB_LIST_FAILED":
    "リポジトリのファイル一覧を取得できませんでした。",
  "errors.code.SKILL_GITHUB_NOTHING_FOUND":
    "SKILL.md を含むフォルダーが見つかりませんでした。",
  "errors.code.SKILL_GITHUB_NOT_FOUND":
    "そのリポジトリ、ブランチ、フォルダーが見つかりません（非公開の可能性があります）。",
  "errors.code.SKILL_GITHUB_RATE_LIMITED":
    "GitHub はサインインなしの読み取り回数を制限しています。1 時間後にもう一度試すか、.zip をアップロードしてください。",
  "errors.code.SKILL_GITHUB_REFUSED":
    "GitHub がリクエストを拒否しました（{status}）。",
  "errors.code.SKILL_GITHUB_TIMEOUT": "GitHub が時間内に応答しませんでした。",
  "errors.code.SKILL_GITHUB_TOO_MANY_FILES":
    "フォルダーのファイルが多すぎます。1 つのスキルのフォルダーを選んでください。",
  "errors.code.SKILL_GITHUB_UNREACHABLE": "GitHub に接続できませんでした。",
  "errors.code.SKILL_PACKAGE_DAMAGED":
    "アーカイブが壊れています。展開すると申告より大きくなるファイルがあります。",
  "errors.code.SKILL_PACKAGE_NOT_ZIP":
    "ファイルが zip アーカイブではありません。",
  "errors.code.SKILL_PACKAGE_TOO_LARGE":
    "アーカイブを展開すると 40 MB を超えます。",
  "errors.code.SKILL_PACKAGE_TOO_MANY_FILES":
    "アーカイブのファイルが多すぎます。",
  "errors.code.SUPPORT_ASSIGNEE_NOT_HANDLER":
    "この人はこのワークスペースのサポート担当ではありません。",
  "errors.code.SUPPORT_ASSIGN_ONE_HANDLER":
    "人か部署のどちらか一方を選んでください。",
  "errors.code.SUPPORT_BODY_REQUIRED": "サポートが必要な内容を書いてください。",
  "errors.code.SUPPORT_DEPARTMENT_NOT_FOUND":
    "この部署はこのワークスペースにありません。",
  "errors.code.SUPPORT_MESSAGE_REQUIRED": "メッセージを入力してください。",
  "errors.code.SUPPORT_ROUTING_DUPLICATE_TOPIC":
    "各トピックに設定できるルールは 1 つです。",
  "errors.code.SUPPORT_ROUTING_HANDLER_REQUIRED":
    "ルールには人か部署が必要です。",
  "errors.code.SUPPORT_ROUTING_UNKNOWN_TOPIC": "不明なトピックです。",
  "errors.code.SUPPORT_SUBJECT_REQUIRED": "件名を入力してください。",
  "errors.code.TENANT_COLOR_INVALID":
    "色は #35695F のような 6 桁の 16 進数で入力してください。",
  "errors.code.TENANT_DOMAIN_HOST_INVALID":
    "有効なドメインまたはホスト名を入力してください。",
  "errors.code.TENANT_DOMAIN_PRIMARY_INACTIVE":
    "無効なホストはメインドメインにできません。",
  "errors.code.TENANT_HOST_DUPLICATE": "各ホスト名は 1 回だけ指定できます。",
  "errors.code.TENANT_HOST_INVALID":
    "各ホスト名は有効なドメインまたはホストにしてください。",
  "errors.code.TENANT_LANGUAGE_INVALID": "対応している言語から選んでください。",
  "errors.code.TENANT_MEMBER_DEFAULT_INACTIVE":
    "既定のテナントにできるのは有効なメンバーシップだけです。",
  "errors.code.TENANT_MEMBER_STATUS_INVALID":
    "メンバーシップの状態は「招待済み」「有効」「停止」のいずれかです。",
  "errors.code.TENANT_SLUG_INVALID":
    "識別子には英字・数字・単独のハイフンを使えます。",
  "errors.code.TENANT_TOO_MANY_HOSTS":
    "テナントは最大 {max} 個のホスト名で開始できます。",
  "errors.code.AI_TRANSLATION_FAILED":
    "翻訳を完了できませんでした。少し待ってからもう一度お試しください。",
  "errors.code.AI_TRANSLATOR_NOT_ASSIGNED":
    "コンテンツを翻訳するエージェントがまだありません。設定 › エージェントで「コンテンツ翻訳」に割り当ててください。",
  "errors.code.BILLING_CARD_DISABLED":
    "このワークスペースではカード払いが無効です。別の支払い方法を選んでください。",
  "errors.code.BILLING_CHANGE_NEEDS_TRANSFER":
    "このプランは銀行振込で支払われました。アップグレードも銀行振込でお支払いください。",
  "errors.code.BILLING_CHANGE_PAYMENT_FAILED":
    "カードに請求できなかったため、プランは変更されていません。カードを更新してもう一度お試しください。",
  "errors.code.BILLING_CHECKOUT_EXPIRED":
    "このチェックアウトは期限切れです。新しく始めてください。",
  "errors.code.BILLING_COUPON_CODE_TAKEN":
    "このコードは別のプロモーションで使われています。",
  "errors.code.BILLING_COUPON_REJECTED":
    "このクーポンはこのプランには使えません。確認するか削除してください。",
  "errors.code.BILLING_GRANT_NOT_MEMBER":
    "このアカウントは現在のテナントのメンバーではないため、ここにはプランがありません。",
  "errors.code.BILLING_GRANT_STRIPE_ACTIVE":
    "このアカウントは有効な Stripe サブスクリプションで支払っています。手動でプランを設定する前に Stripe で解約してください。",
  "errors.code.BILLING_NOT_CONFIGURED":
    "このサーバーではカード払いがまだ設定されていません。管理者にお問い合わせください。",
  "errors.code.BILLING_NO_ACTIVE_PLAN":
    "変更できる有料プランがありません。プランを選んでください。",
  "errors.code.BILLING_PERIOD_CHANGE_UNSUPPORTED":
    "下位プランでも請求期間は変わりません。短い期間で支払うには、今の期間が終わったら解約して再登録してください。",
  "errors.code.BILLING_PLAN_UNAVAILABLE":
    "このプランは現在提供されていません。",
  "errors.code.BILLING_PLAN_UNCHANGED": "これはすでに現在のプランです。",
  "errors.code.BILLING_PROMOTION_IN_USE":
    "このプロモーションは支払いで使われています。削除せずに無効にしてください。",
  "errors.code.BILLING_PROVIDER_UNAVAILABLE":
    "決済サービスは現在利用できません。しばらくしてからお試しください。",
  "errors.code.BILLING_SUBSCRIPTION_EXISTS":
    "別のサブスクリプションを始める前に、既存のものを管理してください。",
  "errors.code.BILLING_TENANT_SETTINGS_MISSING":
    "このテナントはプラットフォームの請求設定を使っています。先にこのテナント用に設定してください。",
  "errors.code.BILLING_TRANSFER_CLOSED": "この振込はもう保留中ではありません。",
  "errors.code.BILLING_TRANSFER_UNAVAILABLE":
    "現在、銀行振込は利用できません。カードで支払うか、後でもう一度お試しください。",
  "errors.code.CHANNEL_ALREADY_CONNECTED":
    "このボットまたはページはすでにエージェントに接続されています。",
  "errors.code.CHANNEL_DEPARTMENT_NOT_FOUND": "部署が見つかりません。",
  "errors.code.CHANNEL_EMPTY_TEXT": "メッセージを入力してください。",
  "errors.code.CHANNEL_INVALID_KIND":
    "Telegram または Messenger を選んでください。",
  "errors.code.CHANNEL_INVALID_QUERY": "フィルターが正しくありません。",
  "errors.code.CHANNEL_NOT_CONFIGURED":
    "このチャネルはサーバーでまだ設定されていません。管理者にお問い合わせください。",
  "errors.code.CHANNEL_PAGE_REQUIRED": "ページ ID を入力してください。",
  "errors.code.CHANNEL_REPLY_WINDOW_CLOSED":
    "Messenger では、お客様の最後のメッセージから 24 時間以内しか返信できません。",
  "errors.code.CHANNEL_SEND_FAILED":
    "メッセージを送信できませんでした。もう一度お試しください。",
  "errors.code.CHANNEL_TEXT_TOO_LONG": "メッセージが長すぎます。",
  "errors.code.CHANNEL_TOKEN_REJECTED":
    "アプリがこのトークンを受け付けませんでした。確認してもう一度お試しください。",
  "errors.code.CHANNEL_TOKEN_REQUIRED": "トークンを入力してください。",
  "errors.code.CHANNEL_LINK_INVALID":
    "このリンクは無効になっています。新しいリンクを依頼してください。",
  "errors.code.CHANNEL_LINK_NOT_CONFIGURED":
    "Facebook 接続はまだ設定されていません。",
  "errors.code.CHANNEL_CONNECT_EXPIRED":
    "Facebook のログインの有効期限が切れました。最初からやり直してください。",
  "errors.code.CHANNEL_FACEBOOK_FAILED":
    "Facebook から想定どおりの応答がありませんでした。しばらくしてからお試しください。",
  "errors.code.CHANNEL_NO_PAGES":
    "この Facebook アカウントには接続できるページがありません。",
  "errors.code.CHANNEL_PAGE_NOT_ALLOWED":
    "許可されたアクセスではこのページを接続できません。",
  "errors.code.CHANNEL_PAGE_MISMATCH":
    "このリンクは別のページを再接続するためのものです。そのページを選んでください。",
  "errors.code.CHANNEL_AGENT_HAS_PAGE":
    "このエージェントにはすでに Facebook ページがあります。先に削除するか、再接続リンクを送ってください。",
  "errors.code.CHANNEL_WEBHOOK_FAILED":
    "アプリが Webhook を受け付けませんでした。少し待ってからもう一度お試しください。",
  "errors.code.DEPARTMENT_MEMBER_ELSEWHERE":
    "一部の人はすでに別の部署に所属しています。異動させてください。",
  "errors.code.DEPARTMENT_SELF_JOIN":
    "部署への追加は別の管理者に依頼してください。",
  "errors.code.EMAIL_ALREADY_SUPPRESSED":
    "このアドレスはすでにリストにあります。",
  "errors.code.EMAIL_DELIVERY_NOT_CONFIGURED":
    "このサーバーではメール送信が設定されていないため、テストを送れません。",
  "errors.code.EMAIL_RATE_LIMITED":
    "このワークスペースは 1 分あたりのメール上限に達しました。1 分後にもう一度お試しください。",
  "errors.code.HELP_ARTICLE_INCOMPLETE":
    "公開する前に、英語とベトナム語のタイトル・概要・本文を入力してください。",
  "errors.code.HELP_ARTICLE_SLUG_TAKEN":
    "このアドレスは別の記事で使われています。",
  "errors.code.JOB_ALREADY_ASSIGNED":
    "このジョブはすでに割り当てられています。",
  "errors.code.JOB_ALREADY_RUNNING":
    "このジョブは実行中です。終わるまでお待ちください。",
  "errors.code.JOB_RUN_NOW_PENDING": "このジョブの実行がまもなく始まります。",
  "errors.code.LEGAL_NO_DRAFT": "公開する下書きがありません。",
  "errors.code.LEGAL_NO_TENANT":
    "独自の文書を編集するテナントを選んでください。",
  "errors.code.ROLE_HIGHER_AUTHORITY":
    "自分にない権限を持つロールや人は変更できません。",
  "errors.code.SUPPORT_TICKET_CLOSED": "このリクエストはクローズされています。",
  "errors.code.SUPPORT_TOO_MANY_OPEN":
    "未解決のリクエストが多すぎます。解決したものを閉じてから送信してください。",
}
export default ja
