export const en = {
  "nav.billingAdmin": "Pricing & promotions",
  "nav.help": "Help Center",
  "nav.helpAdmin": "Help Center admin",
  "notifications.supportTitle": "Support replied to your request",
  "billing.couponLabel": "Coupon code",
  "billing.couponPlaceholder": "Enter a code",
  "billing.couponApply": "Apply",
  "billing.transfer.methodLabel": "Payment method",
  "billing.transfer.methodCard": "Card",
  "billing.transfer.methodCardHint": "Renews automatically each period",
  "billing.transfer.methodTransfer": "Bank transfer",
  "billing.transfer.methodTransferHint": "Scan a VietQR code, pay once",
  "billing.transfer.createQr": "Create transfer QR code",
  "billing.transfer.creating": "Creating…",
  "billing.transfer.oneTimeNotice":
    "A transfer pays one period of {plan} and does not renew. Any time you still have is kept and extended.",
  "billing.transfer.banksNotice":
    "Works with any Vietnamese bank app that scans VietQR. Your plan activates within seconds of the money arriving.",
  "billing.transfer.dialogTitle": "Pay by bank transfer",
  "billing.transfer.dialogDescription":
    "Scan the code with your banking app, or enter the details below. Keep the transfer note exactly as shown.",
  "billing.transfer.bank": "Bank",
  "billing.transfer.account": "Account number",
  "billing.transfer.holder": "Account holder",
  "billing.transfer.amount": "Amount",
  "billing.transfer.memo": "Transfer note",
  "billing.transfer.memoHint":
    "This code tells us the transfer is yours; without it the plan cannot activate automatically.",
  "billing.transfer.copy": "Copy",
  "billing.transfer.copied": "Copied",
  "billing.transfer.waiting": "Waiting for your transfer · expires in",
  "billing.transfer.expired":
    "This code expired. If you already paid, your plan still activates when the money arrives.",
  "billing.transfer.newQr": "Create a new code",
  "billing.transfer.cancel": "Cancel transfer",
  "billing.transfer.cancelled": "This transfer was cancelled.",
  "billing.transfer.paid": "Payment received",
  "billing.transfer.paidDescription": "Your {plan} plan is active. Thank you!",
  "billing.transfer.done": "Done",
  "billing.transfer.failed": "We could not create the transfer. Try again.",
  "billing.transfer.qrAlt": "VietQR code to pay {amount}",
  "billingAdmin.transferTitle": "Bank transfer (VietQR)",
  "billingAdmin.transferHint":
    "Learners scan a VietQR code to pay one period; the plan activates when SePay reports the money.",
  "billingAdmin.transferEnabled": "Offer bank transfer",
  "billingAdmin.vndRate": "Rate (VND per 1 USD)",
  "billingAdmin.vndRateHint":
    "Transfer price = USD price × rate, rounded up to the next 1,000 VND. Campaigns and coupons apply first.",
  "billingAdmin.transferNotConfigured":
    "The receiving account and webhook key are not configured on the server yet, so learners do not see this option.",
  "billing.couponRemove": "Remove coupon",
  "billing.couponApplied": "Coupon applied to your first period.",
  "billing.couponCampaignBetter":
    "This coupon is valid, but the current promotion already gives you a larger discount.",
  "billing.couponNotFound": "This code does not exist.",
  "billing.couponNotActive": "This code is not valid right now.",
  "billing.couponNotApplicable":
    "This code does not apply to the selected plan.",
  "billing.couponLimitReached": "This code has reached its usage limit.",
  "billing.couponAlreadyUsed": "You have already used this code.",
  "billing.couponFailed": "Could not check the coupon. Try again.",
  "billing.regularPrice": "Regular price",
  "billing.firstPeriodNotice":
    "The discount covers your first billing period. Renewals are charged at {amount} until you cancel.",
  "billing.trialNotice":
    "Start with {days} free days. Your card is charged {amount} when the trial ends unless you cancel before then.",
  "billing.startTrial": "Start free trial",
  "billing.statusTrialing": "Free trial",
  "billingAdmin.tabPlans": "Plans & trial",
  "billingAdmin.tabCampaigns": "Campaigns",
  "billingAdmin.tabCoupons": "Coupons",
  "billingAdmin.tabTransfers": "Bank transfers",
  "billingAdmin.receiptsTitle": "Transfers received",
  "billingAdmin.receiptsHint":
    "Every transfer your bank account reported. Check the ones that activated nothing and contact the payer to refund or settle them.",
  "billingAdmin.receiptsFilter": "Filter transfers",
  "billingAdmin.receiptsViewAll": "All",
  "billingAdmin.receiptsViewNeedsReview": "Needs review",
  "billingAdmin.receiptsViewMatched": "Activated",
  "billingAdmin.receiptsViewIgnored": "Ignored",
  "billingAdmin.receiptsSearch": "Search code, memo, reference or email",
  "billingAdmin.receiptsReceived": "Received",
  "billingAdmin.receiptsPayer": "Payer",
  "billingAdmin.receiptsCode": "Payment code",
  "billingAdmin.receiptsAmount": "Amount",
  "billingAdmin.receiptsResult": "Result",
  "billingAdmin.receiptsNoCode": "No code",
  "billingAdmin.receiptsUnknownPayer": "Unknown payer",
  "billingAdmin.receiptsEmpty": "No transfers yet.",
  "billingAdmin.receiptsEmptyView": "No transfers in this view.",
  "billingAdmin.receiptsNoMatches": "No transfers match this search.",
  "billingAdmin.receiptsLoadFailed": "Could not load transfers.",
  "billingAdmin.receiptsDetails": "View details",
  "billingAdmin.receiptsDetailTitle": "Transfer details",
  "billingAdmin.receiptsDue": "Amount due",
  "billingAdmin.receiptsShortBy": "Short by {amount}",
  "billingAdmin.receiptsMemo": "Transfer memo",
  "billingAdmin.receiptsBank": "Bank",
  "billingAdmin.receiptsAccount": "Receiving account",
  "billingAdmin.receiptsReference": "Bank reference",
  "billingAdmin.receiptsTransactionId": "Transaction ID",
  "billingAdmin.receiptsBankTime": "Bank time",
  "billingAdmin.receiptsPayment": "Payment",
  "billingAdmin.receiptsPlan": "Plan",
  "billingAdmin.receiptsNextStep": "What to do",
  "billingAdmin.receiptsCopyEmail": "Copy email",
  "billingAdmin.receiptsCopied": "Copied",
  "billingAdmin.receiptOutcome.Matched": "Activated",
  "billingAdmin.receiptOutcome.AlreadyPaid": "Paid twice",
  "billingAdmin.receiptOutcome.Underpaid": "Underpaid",
  "billingAdmin.receiptOutcome.Unmatched": "No matching code",
  "billingAdmin.receiptOutcome.PaymentClosed": "Payment closed",
  "billingAdmin.receiptOutcome.Ignored": "Ignored",
  "billingAdmin.receiptGuide.Matched":
    "The amount was enough and the plan was activated. Nothing to do.",
  "billingAdmin.receiptGuide.AlreadyPaid":
    "This code had already been paid, so the payer sent the money twice. Refund this transfer.",
  "billingAdmin.receiptGuide.Underpaid":
    "Less than the amount due, so the plan was not activated. Refund this transfer; the payer can then pay again with a new code.",
  "billingAdmin.receiptGuide.Unmatched":
    "The memo has no known payment code. Find the payer from the memo or the bank reference, then refund or settle it.",
  "billingAdmin.receiptGuide.PaymentClosed":
    "The payment had been cancelled or replaced by a newer one before the money arrived. Refund this transfer.",
  "billingAdmin.receiptGuide.Ignored":
    "Money out, or into another account. Kept for the record only.",
  "billingAdmin.plansTitle": "Plan prices",
  "billingAdmin.plansHint":
    "Prices in USD for new subscriptions. Existing subscribers keep the price they signed up with.",
  "billingAdmin.priceLabel": "Price (USD)",
  "billingAdmin.planOffered": "Offered",
  "billingAdmin.savingVsMonthly": "saves {percent}% vs monthly",
  "billingAdmin.trialTitle": "Free trial",
  "billingAdmin.trialHint":
    "New accounts enter a card and get free days before the first charge. Each account gets one trial.",
  "billingAdmin.trialEnabled": "Offer a trial",
  "billingAdmin.trialDays": "Trial days",
  "billingAdmin.invalidPlans":
    "Prices must be 5–10,000 USD, at least one plan offered, and trial days 1–90.",
  "billingAdmin.saved": "Saved. New checkouts use these settings.",
  "billingAdmin.saveFailed": "Could not save. Reload and try again.",
  "billingAdmin.loadFailed": "Could not load pricing.",
  "billingAdmin.retry": "Retry",
  "billingAdmin.campaignHint":
    "Campaigns apply automatically to the chosen plans during their dates. The discount covers the first billing period only.",
  "billingAdmin.couponHint":
    "Learners enter a coupon code at checkout. It never stacks with a campaign: the larger discount wins.",
  "billingAdmin.newCampaign": "New campaign",
  "billingAdmin.newCoupon": "New coupon",
  "billingAdmin.editCampaign": "Edit campaign",
  "billingAdmin.editCoupon": "Edit coupon",
  "billingAdmin.noCampaigns": "No campaigns yet.",
  "billingAdmin.noCoupons": "No coupons yet.",
  "billingAdmin.name": "Name",
  "billingAdmin.code": "Code",
  "billingAdmin.percent": "Discount (%)",
  "billingAdmin.plans": "Plans",
  "billingAdmin.window": "Dates",
  "billingAdmin.uses": "Uses",
  "billingAdmin.startsAt": "Starts",
  "billingAdmin.endsAt": "Ends",
  "billingAdmin.endsAtOptional": "Ends (optional)",
  "billingAdmin.noEnd": "no end",
  "billingAdmin.maxRedemptions": "Usage limit",
  "billingAdmin.unlimited": "Unlimited",
  "billingAdmin.active": "Active",
  "billingAdmin.immutableHint":
    "The code and discount cannot change after creation, so past prices stay explainable. Deactivate it and create a new one instead.",
  "billingAdmin.firstPeriodOnly":
    "Applies to the first billing period of a new subscription. Each account can use a promotion once.",
  "billingAdmin.errorName": "Enter a name.",
  "billingAdmin.errorCode":
    "Codes use 3–32 letters, digits, '-' or '_' and start with a letter or digit.",
  "billingAdmin.errorPercent":
    "The discount must be a whole number from 1 to 90.",
  "billingAdmin.errorPlans": "Choose at least one plan.",
  "billingAdmin.errorStart": "Choose a start date.",
  "billingAdmin.errorEndRequired": "A campaign needs an end date.",
  "billingAdmin.errorWindow": "The end must be after the start.",
  "billingAdmin.errorMax": "The usage limit must be between 1 and 1,000,000.",
  "billingAdmin.stateLive": "Live",
  "billingAdmin.stateScheduled": "Scheduled",
  "billingAdmin.stateEnded": "Ended",
  "billingAdmin.stateInactive": "Off",
  "billingAdmin.stateLimitReached": "Limit reached",
  "billingAdmin.planShort1": "1 mo",
  "billingAdmin.planShort6": "6 mo",
  "billingAdmin.planShort12": "12 mo",
  "billingAdmin.deleteHint":
    "Delete this promotion permanently? Only promotions never used at checkout can be deleted.",
  "billingAdmin.deleteUsedHint": "Used at checkout; deactivate it instead.",
  "billingAdmin.deleteFailed": "Could not delete the promotion.",
  "help.heroTitle": "How can we help?",
  "help.heroSubtitle":
    "Search the guides, or send a request and our team will reply here.",
  "help.searchLabel": "Search help articles",
  "help.searchPlaceholder": "Search, e.g. payment, level up, speaking",
  "help.tabArticles": "Guides",
  "help.tabRequests": "My requests",
  "help.newRequest": "New request",
  "help.newRequestHint":
    "Tell us what happened. We reply in the app and notify you.",
  "help.category": "Topic",
  "help.categoryGettingStarted": "Getting started",
  "help.categoryLearning": "Learning",
  "help.categoryAiTutors": "AI tutors",
  "help.categoryBilling": "Billing",
  "help.categoryAccount": "Account",
  "help.categorySchools": "Schools & centers",
  "help.subject": "Subject",
  "help.message": "Message",
  "help.privacyHint": "Do not include passwords or card numbers.",
  "help.send": "Send",
  "help.sendFailed": "Could not send. Try again.",
  "help.loadFailed": "Could not load the Help Center.",
  "help.retry": "Retry",
  "help.noArticles": "No guides yet. Send a request and we will help.",
  "help.noResults": "No guides match your search.",
  "help.askSupport": "Ask our team",
  "help.noRequests": "You have not sent any requests.",
  "help.backToHelp": "Help Center",
  "help.backToRequests": "My requests",
  "help.articleMissing": "This guide is not available.",
  "help.requestMissing": "This request was not found.",
  "help.shownInEnglish": "Shown in another language",
  "help.related": "Related guides",
  "help.stillNeedHelp": "Still need help?",
  "help.statusOpen": "Waiting for support",
  "help.statusAnswered": "Answered",
  "help.statusClosed": "Closed",
  "help.createdOn": "sent",
  "help.supportTeam": "Support team",
  "help.you": "You",
  "help.replyLabel": "Reply",
  "help.reopenLabel": "Reply to reopen this request",
  "help.markSolved": "Mark as solved",
  "help.closeRequest": "Close request",
  "help.closedNotice":
    "This request is closed. The learner can reply to reopen it.",
  "helpAdmin.tabRequests": "Requests",
  "helpAdmin.tabArticles": "Guides",
  "helpAdmin.queueEmpty": "No requests here.",
  "helpAdmin.backToQueue": "Requests",
  "helpAdmin.newArticle": "New guide",
  "helpAdmin.editArticle": "Edit guide",
  "helpAdmin.editorHint":
    "Write in Markdown. English and Vietnamese are required to publish; other languages fall back to English.",
  "helpAdmin.slug": "Address",
  "helpAdmin.slugHint": "Use lowercase letters, digits and single hyphens.",
  "helpAdmin.order": "Order",
  "helpAdmin.title": "Title",
  "helpAdmin.summary": "Summary",
  "helpAdmin.body": "Content",
  "helpAdmin.preview": "Preview",
  "helpAdmin.edit": "Edit",
  "helpAdmin.markdownHint": "Supports headings, lists, links, tables and code.",
  "helpAdmin.published": "Published",
  "helpAdmin.draft": "Draft",
  "helpAdmin.publishNeeds": "Fill English and Vietnamese to publish",
  "helpAdmin.baseNeeded":
    "Write at least the English or Vietnamese title and content.",
  "helpAdmin.missing": "Missing",
  "helpAdmin.missingList": "Missing: {locales}",
  "helpAdmin.allTranslated": "All languages",
  "helpAdmin.translations": "Translations",
  "helpAdmin.noArticles": "No guides yet.",
  "helpAdmin.saveFailed": "Could not save the guide.",
  "helpAdmin.deleteHint": "Delete this guide permanently?",
  "devices.title": "Devices and trusted sessions",
  "devices.description":
    "Trusted browsers keep you signed in, including with 2FA enabled. Trust expires after {days} days without use. Removing cookies or using another browser requires a new sign-in.",
  "devices.confirmTitle": "Trust this device?",
  "devices.confirmDescription":
    "Stay signed in on this browser without entering your password or 2FA code again. Each session refresh renews trust for {days} days.",
  "devices.sharedWarning":
    "Only confirm on a personal device. Do not trust public or shared computers. Signing out or revoking the device ends its trust.",
  "devices.trust": "Trust this device",
  "devices.notNow": "Not on this device",
  "devices.current": "This device",
  "devices.trusted": "Trusted",
  "devices.sessionOnly": "Browser session only",
  "devices.lastSeen": "Last session activity",
  "devices.expires": "Expires",
  "devices.revoke": "Sign out this device",
  "devices.revokeAll": "Sign out all devices",
  "devices.revokeDescription":
    "This immediately ends the selected sessions and removes their trust. Signing in again requires your password and 2FA if enabled.",
  "devices.confirmRevoke": "Confirm sign out",
  "devices.loadFailed": "Could not load devices.",
  "devices.actionFailed": "Could not update device trust. Please try again.",
  "devices.empty": "No active device sessions.",
  "devices.reauthRequired":
    "To trust this device, first confirm your identity by signing in again.",
  "devices.signInAgain": "Sign in again",
  "devices.retry": "Retry",
  "invitation.invite": "Invite user",
  "invitation.description":
    "Invite an email to the current workspace as a Member. The link lasts 48 hours. You can resend or revoke it from the Invitations tab.",
  "invitation.queued":
    "Invitation queued for email delivery. Delivery runs in the background; the recipient can accept once the email arrives.",
  "invitation.saving": "Saving...",
  "invitation.failed":
    "Could not complete this invitation request. Please try again.",
  "invitation.title": "Join your workspace",
  "invitation.invalid":
    "This invitation is invalid, expired or already accepted. Ask your administrator for a new invitation.",
  "invitation.existing":
    "Sign in with the invited account, including two-factor verification if enabled, then accept. Your existing password will not change.",
  "invitation.newAccount":
    "Set your name and a new password to accept this invitation.",
  "invitation.accept": "Accept invitation",
  "invitation.accepted": "Invitation accepted",
  "invitation.acceptedDescription":
    "Your workspace membership is ready. Sign in to enter the app.",
  "invitation.enter": "Open workspace",
  "invitation.wrongAccount":
    "You are signed in with another account. Sign out before accepting this invitation.",
  "invitation.switchAccount": "Sign out and use invited account",
  "invitations.tab": "Invitations",
  "invitations.count": "invitations",
  "invitations.statusFilter": "Filter by status",
  "invitations.status.all": "All statuses",
  "invitations.status.pending": "Pending",
  "invitations.status.accepted": "Joined via link",
  "invitations.status.expired": "Expired",
  "invitations.invitedAt": "Invited",
  "invitations.acceptedOn": "Joined via the invitation link on",
  "invitations.expiredOn": "Expired",
  "invitations.expiresOn": "Link valid until",
  "invitations.sending": "Sending the email…",
  "invitations.resend": "Resend invitation",
  "invitations.resent": "A new invitation was sent to {email}.",
  "invitations.revoke": "Revoke invitation",
  "invitations.revoked": "The invitation to {email} was revoked.",
  "invitations.revokeHelp":
    "The invitation link stops working and the invitation is removed from this list. You can invite the same email again later.",
  "invitations.actionFailed": "The invitation could not be updated.",
  "invitations.loadFailed": "Invitations could not be loaded.",
  "invitations.empty":
    "No invitations yet. Invite someone to this workspace to see them here.",
  "invitations.noMatch": "No invitations match this search or status.",
  "invitations.status.joined": "Already a member",
  "invitations.joinedOn": "Member since",
  "invitations.joinedWithoutLink": "Already a member of this workspace",
  "invitations.column.email": "Invited email",
  "invitations.column.status": "Invitation status",
  "invitations.remove": "Remove from list",
  "invitations.removed": "The invitation to {email} was removed from the list.",
  "invitations.removeHelp":
    "This person is already a member of the workspace, so the invitation is no longer needed. Removing it does not change their account or membership.",
  "settings.agentMapping.title": "Agent mapping",
  "settings.agentMapping.scope":
    "Choose which agent serves each product feature. Features without an agent stay hidden from learners.",
  "settings.agentMapping.loadFailed": "Could not load the agent mapping.",
  "settings.agentMapping.saveFailed": "Could not save the agent mapping.",
  "settings.agentMapping.saved": "Agent mapping saved.",
  "settings.agentMapping.conflict":
    "Someone else changed this mapping. Reload and try again.",
  "settings.agentMapping.reload": "Reload",
  "settings.agentMapping.empty":
    "No feature has an agent yet. Choose Assign agent to turn one on.",
  "settings.agentMapping.noAgents":
    "No agents exist yet. Create and publish an agent first.",
  "settings.agentMapping.agent": "Agent",
  "settings.agentMapping.model": "Model",
  "settings.agentMapping.defaultModel": "Agent's default model",
  "settings.agentMapping.modelInUse": "Uses {model}",
  "settings.agentMapping.none": "Not assigned",
  "settings.agentMapping.confirmRemove":
    "Remove this mapping? The feature will be hidden from learners.",
  "settings.agentMapping.remove": "Unassign",
  "settings.agentMapping.allMapped": "Every feature already has an agent.",
  "settings.agentMapping.chooseAgent": "Choose an agent",
  "settings.agentMapping.chooseKey": "Choose a feature",
  "settings.agentMapping.key": "Feature",
  "settings.agentMapping.addConfirm": "Save",
  "settings.agentMapping.addTitle": "Assign an agent to a feature",
  "settings.agentMapping.add": "Assign agent",
  "settings.agentMapping.notReady": "not ready",
  "settings.agentMapping.status.active": "Active",
  "settings.agentMapping.status.unusable": "Agent not usable",
  "settings.agentMapping.status.unassigned": "Not assigned",
  "settings.agentMapping.unusableHint":
    "The assigned agent is not ready or no longer uses the required mode, so the feature is hidden.",
  "settings.agentMapping.unassignedHint.generic":
    "This feature is hidden until an agent is assigned.",
  "lifecycle.restore": "Restore",
  "lifecycle.agentRestoreHelp":
    "Restore to Ready without publishing. Existing history is retained; no provider resources are recreated.",
  "lifecycle.builtInRole": "Built-in roles cannot be deleted.",
  "lifecycle.roleStatusHelp":
    "Assignments and configured permissions are retained. Disabled roles grant no access, including on existing sessions. Changes that remove the last recovery administrator are blocked.",
  "lifecycle.activate": "Activate",
  "lifecycle.deactivate": "Deactivate",
  "lifecycle.status": "Status",
  "lifecycle.unverified": "Awaiting verification",
  "lifecycle.failed": "Unable to complete this action.",
  "lifecycle.selfBlocked": "You cannot deactivate, remove or delete yourself.",
  "lifecycle.deactivateFirst": "Deactivate before deleting.",
  "lifecycle.userDeleteHelp":
    "Only inactive accounts without memberships or retained application data can be deleted. History is never deleted automatically.",
  "lifecycle.userStatusHelp":
    "This changes access to this workspace only. Their account and other workspaces stay as they are; history is kept.",
  "lifecycle.modelDeleteHelp":
    "Delete this disabled catalog registration only. Models assigned to agents or retained in history cannot be deleted. Provider resources are not removed.",
  "lifecycle.disableFirst": "Disable the model before deleting.",
  "lifecycle.tenantStatusHelp":
    "Change workspace access without deleting domains, memberships or history.",
  "lifecycle.saved": "Status updated.",
  "lifecycle.removeFromTenantHelp":
    "They lose access to this workspace and their roles here. Their account, their other workspaces and their history stay. They can be invited again.",
  "lifecycle.removeFromTenant": "Remove from workspace",
  "lifecycle.deleteAccount": "Delete account",
  "lifecycle.suspended": "Deactivated here",
  "lifecycle.invited": "Invited",
  "agents.modelPermissionRequired":
    "Viewing the model catalog requires CAN_VIEW_AI_MODEL before this form can select and save models.",
  "dashboard.loadFailed": "Unable to load workspace data.",
  "dashboard.noDataAccess":
    "Your role does not grant access to data summaries. Use the available shortcuts.",
  "brand.name": "Lumora",
  "auth.pageTitle.login": "Sign in",
  "auth.pageTitle.register": "Sign up",
  "auth.pageTitle.forgotPassword": "Forgot password",
  "auth.pageTitle.verifyEmail": "Verify email",
  "auth.pageTitle.acceptInvitation": "Accept invitation",
  "nav.billing": "Billing",
  "billing.subtitle": "Your Premium subscription, renewal and payment method.",
  "billing.currentPlan": "Current plan",
  "billing.free": "Free",
  "billing.inactive": "No active subscription",
  "billing.expiresAt": "Expires on",
  "billing.notApplicable": "Not applicable",
  "billing.oneMonth": "One month",
  "billing.sixMonths": "Six months",
  "billing.oneYear": "One year",
  "billing.choosePlan": "Choose a plan",
  "billing.personalPlanNotice":
    "Personal subscription for Premium learning. No per-message billing or automatic overage charges. Current AI chat access is unchanged; this is not an unlimited-AI guarantee.",
  "billing.loadFailed": "Unable to load your subscription.",
  "billing.statusActive": "Active",
  "billing.statusPastDue": "Payment overdue",
  "billing.statusUnpaid": "Unpaid",
  "billing.statusIncomplete": "Awaiting payment",
  "billing.statusPaused": "Paused",
  "billing.statusCanceled": "Canceled",
  "billing.renewsOn": "Renews on",
  "billing.endsOn": "Access ends on",
  "billing.paymentMethod": "Billing",
  "billing.billedByStripe": "Card via Stripe",
  "billing.cancelScheduled":
    "Auto-renewal is off. Your plan stays active until the end of the paid period.",
  "billing.paymentIssue":
    "Stripe could not charge your card. Update the payment method to keep your plan.",
  "billing.manageBilling": "Manage billing",
  "billing.manageHint":
    "Change your card, download invoices, or cancel auto-renewal in the Stripe portal.",
  "billing.redirecting": "Redirecting to Stripe…",
  "billing.testMode": "Test mode",
  "billing.billedMonthly": "Billed monthly",
  "billing.billedEverySixMonths": "Billed every 6 months",
  "billing.billedYearly": "Billed yearly",
  "billing.perMonth": "/ month",
  "billing.autoRenewNotice":
    "Renews automatically at the same price until you cancel. You can cancel anytime from Manage billing.",
  "billing.notConfigured":
    "Card payments are unavailable in this workspace. Contact your administrator for help.",
  "billing.alreadySubscribed":
    "You already have a plan. Use Manage billing to change or cancel it.",
  "billing.continueToCheckout": "Continue to secure checkout",
  "billing.acceptedCards":
    "Visa and Mastercard, processed by Stripe. Card details are entered on Stripe and never reach Lumora.",
  "billing.testCards":
    "Test cards: 4242 4242 4242 4242 (Visa) or 5555 5555 5555 4444 (Mastercard), any future expiry, any CVC.",
  "billing.checkoutFailed":
    "Unable to start checkout. Retry to reuse the same request safely.",
  "billing.portalFailed": "Unable to open the billing portal.",
  "billing.confirming": "Confirming your payment with Stripe…",
  "billing.confirmed": "Payment confirmed. Your plan is now active.",
  "billing.processing":
    "Stripe is still processing your payment. Refresh this page in a moment.",
  "billing.cancelled": "Checkout was cancelled. You have not been charged.",
  "billing.returnInvalid":
    "This checkout link is invalid. Start a new checkout.",
  "billing.confirmFailed":
    "Unable to confirm the payment yet. Refresh this page in a moment.",
  "brand.caption": "A calmer way to work with AI",
  "locale.english": "English",
  "locale.vietnamese": "Vietnamese",
  "locale.japanese": "Japanese",
  "locale.chinese": "Chinese",
  "locale.korean": "Korean",
  "common.search": "Search",
  "common.all": "All",
  "common.status": "Status",
  "common.actions": "Actions",
  "common.moreActions": "More actions",
  "common.description": "Description",
  "common.save": "Save changes",
  "common.cancel": "Cancel",
  "common.create": "Create",
  "common.chooseFile": "Choose file",
  "common.noFileChosen": "No file chosen",
  "common.edit": "Edit",
  "common.delete": "Delete",
  "common.archive": "Archive",
  "common.publish": "Publish",
  "common.users": "users",
  "common.loading": "Loading workspace…",
  "common.chooseLanguage": "Choose language",
  "common.attach": "Attach file",
  "common.time.now": "Now",
  "common.time.fiveMinutes": "5 min ago",
  "common.time.eighteenMinutes": "18 min ago",
  "common.time.fortyTwoMinutes": "42 min ago",
  "common.time.oneHour": "1 hr ago",
  "common.time.yesterday": "Yesterday",
  "common.time.twoDays": "2 days ago",
  "common.pageOne": "Page 1 / 1",
  "common.rowsPerPage": "Rows per page",
  "common.previous": "Previous",
  "common.next": "Next",
  "common.showingRange": "Showing {from}–{to} of {total}",
  "common.invite": "Invite",
  "common.export": "Export",
  "common.viewAll": "View all",
  "common.active": "Active",
  "common.disabled": "Disabled",
  "common.pending": "Pending",
  "common.public": "Public",
  "common.private": "Private",
  "common.role": "Role",
  "common.email": "Email",
  "common.apiDraft":
    "Learning progress is stored locally until the learning service is enabled.",
  "auth.login.eyebrow": "Your workspace, in flow",
  "auth.login.title": "Welcome back",
  "auth.login.description": "Sign in to continue to your AI workspace.",
  "auth.email": "Work email",
  "auth.emailPlaceholder": "you@company.com",
  "auth.password": "Password",
  "auth.passwordPlaceholder": "Enter your password",
  "auth.forgot": "Forgot password?",
  "auth.submit": "Sign in",
  "auth.or": "or continue with",
  "auth.google": "Google",
  "auth.facebook": "Facebook",
  "auth.microsoft": "Microsoft",
  "auth.noAccount": "New to Lumora?",
  "auth.createAccount": "Create an account",
  "auth.hasAccount": "Already have an account?",
  "auth.signIn": "Sign in",
  "auth.register.title": "Create your account",
  "auth.register.description":
    "Start with your email. We will send a one-time code to verify it.",
  "auth.firstName": "First name",
  "auth.lastName": "Last name",
  "auth.confirmPassword": "Confirm password",
  "auth.sendCode": "Send verification code",
  "auth.otp.title": "Check your inbox",
  "auth.verifyUnavailable":
    "Open this page from registration so we know which email to verify.",
  "auth.verificationDescription": "Enter the 6-digit code sent to",
  "auth.codeLabel": "Verification code",
  "auth.verifying": "Verifying…",
  "auth.verifyFailed": "We could not verify this code.",
  "auth.resendFailed": "We could not send a new code.",
  "auth.codeSent": "A new code was sent.",
  "auth.resendCountdown": "Resend available in {seconds}s",
  "auth.resendAvailable": "You can request a new code.",
  "auth.resending": "Sending…",
  "auth.otp.description": "Enter the 6-digit code sent to",
  "auth.verify": "Verify email",
  "auth.resend": "Resend code",
  "auth.backLogin": "Back to sign in",
  "auth.external.signingIn": "Finishing sign-in…",
  "auth.external.failed":
    "We could not sign you in with this provider. Try again or use your email and password.",
  "auth.external.cancelled": "Sign-in was cancelled.",
  "auth.external.expired": "This sign-in attempt expired. Start again.",
  "auth.external.signInFirst":
    "Sign in first, then link the account from Settings.",
  "auth.external.emailNotVerified":
    "An account with this email already exists. Sign in the way you usually do, then link this provider in Settings → Security.",
  "auth.external.emailMissing":
    "This provider did not share your email address. Allow access to your email, or use another way to sign in.",
  "auth.external.linkedElsewhere":
    "This provider account is already linked to another user.",
  "auth.external.providerAlreadyLinked":
    "Another account from this provider is already linked. Remove it first.",
  "auth.external.lastSignInMethod":
    "This is your only way to sign in. Link another account before removing it.",
  "linkedAccounts.title": "Linked accounts",
  "linkedAccounts.description":
    "Sign in with Google, Facebook or Microsoft instead of your password.",
  "linkedAccounts.connected": "Linked",
  "linkedAccounts.notConnected": "Not linked",
  "linkedAccounts.noEmail": "No email shared",
  "linkedAccounts.linkedOn": "linked",
  "linkedAccounts.link": "Link",
  "linkedAccounts.unlink": "Remove",
  "linkedAccounts.unlinkTitle": "Remove {provider}?",
  "linkedAccounts.unlinkDescription":
    "You will no longer be able to sign in with this account. You can link it again later.",
  "linkedAccounts.linked": "{provider} is now linked.",
  "linkedAccounts.unlinked": "{provider} was removed.",
  "linkedAccounts.actionFailed": "The linked account could not be updated.",
  "linkedAccounts.loadFailed": "Linked accounts could not be loaded.",
  "linkedAccounts.noPassword":
    "Your account has no password, so a linked account is your only way to sign in.",
  "auth.security": "Your credentials are never stored in the browser.",
  "auth.side.title": "Work with AI, calmly.",
  "auth.side.description":
    "One workspace for your agents, your people and your data, with the access controls a team needs.",
  "auth.side.point1": "Chat with agents that understand your own data",
  "auth.side.point2": "Users, roles and permissions in one place",
  "auth.side.point3": "Two-factor sign-in, trusted devices and audit logs",
  "auth.showPassword": "Show password",
  "auth.hidePassword": "Hide password",
  "auth.requiredFields": "Complete the required fields to continue.",
  "auth.invalidEmail": "Enter a valid email address.",
  "auth.passwordMismatch": "The passwords do not match.",
  "auth.passwordLength": "Use at least 8 characters.",
  "auth.signingIn": "Signing in…",
  "auth.signInTooManyAttempts":
    "Too many sign-in attempts. Wait a few minutes and try again, or reset your password.",
  "auth.signInFailed":
    "We could not sign you in. Check your credentials and try again.",
  "auth.signOutFailed":
    "Your local session ended, but the backend could not revoke the refresh token.",
  "auth.signingUp": "Creating account…",
  "auth.signUpFailed":
    "We could not create your account. Check the form and try again.",
  "auth.signupSuccess": "Your account was created.",
  "auth.signupSuccessDescription":
    "Check your inbox for the 6-digit verification code before signing in.",
  "auth.signupNote":
    "Your password is sent only to the signup endpoint and is never stored by this browser.",
  "auth.invalidOtp": "That verification code is invalid.",
  "nav.workspace": "Workspace",
  "nav.management": "Administration",
  "nav.dashboard": "Overview",
  "nav.users": "Users",
  "nav.permissions": "Roles & permissions",
  "nav.agents": "Agents",
  "nav.chat": "Agent chat",
  "nav.settings": "Settings",
  "shell.teamWorkspace": "TEAM WORKSPACE",
  "shell.tenantLoading": "Loading tenant…",
  "shell.tenantUnavailable": "Tenant unavailable",
  "shell.switchTenant": "Switch tenant",
  "shell.closeNavigation": "Close navigation",
  "shell.openNavigation": "Open navigation",
  "shell.footerWorkspace": "Lumora workspace",
  "shell.search": "Search anything...",
  "shell.breadcrumb": "Breadcrumb",
  "shell.roles": "Roles",
  "shell.roleUnavailable": "No roles returned",
  "shell.admin": "Super Admin",
  "shell.manager": "Manager",
  "shell.learner": "Learner",
  "roles.builtin.superAdmin": "Super Admin",
  "roles.builtin.admin": "Admin",
  "roles.builtin.member": "Member",
  "theme.appearance": "Appearance",
  "theme.system": "System",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.systemDescription": "Follow your device appearance",
  "theme.palette.title": "Accent color",
  "theme.palette.custom": "Custom color",
  "theme.palette.forest": "Forest",
  "theme.palette.ocean": "Ocean",
  "theme.palette.cobalt": "Cobalt",
  "theme.palette.berry": "Berry",
  "theme.palette.terracotta": "Terracotta",
  "theme.palette.amber": "Amber",
  "theme.palette.teal": "Teal",
  "theme.palette.slate": "Slate",
  "shell.signOut": "Sign out",
  "shell.notifications": "Notifications",
  "shell.noAccess": "You do not have permission to open this page.",
  "shell.backDashboard": "Back to overview",
  "dashboard.chart.conversations": "Conversations",
  "dashboard.chart.tasks": "Completed tasks",
  "dashboard.weekday.mon": "Mon",
  "dashboard.weekday.tue": "Tue",
  "dashboard.weekday.wed": "Wed",
  "dashboard.weekday.thu": "Thu",
  "dashboard.weekday.fri": "Fri",
  "dashboard.weekday.sat": "Sat",
  "dashboard.weekday.sun": "Sun",
  "dashboard.admin.title": "Good morning, Alex",
  "dashboard.admin.subtitle":
    "Here is what is happening across your workspace.",
  "dashboard.user.title": "Your learning space",
  "dashboard.user.subtitle":
    "Pick up where you left off, or start a new conversation.",
  "dashboard.metric.users": "Workspace users",
  "dashboard.workspaceMetrics": "Workspace metrics",
  "dashboard.metric.active": "Active this week",
  "dashboard.metric.agents": "Published agents",
  "dashboard.metric.sessions": "Sessions today",
  "dashboard.chart.title": "Workspace activity",
  "dashboard.chart.subtitle": "Agent conversations · last 7 days",
  "dashboard.chart.range": "Last 7 days",
  "dashboard.metric.trend.agents": "+3 this month",
  "dashboard.quick.description": "Move a team task forward.",
  "dashboard.activity.title": "Recent activity",
  "dashboard.activity.published": "published an agent",
  "dashboard.activity.joined": "joined the workspace",
  "dashboard.activity.started": "started a conversation",
  "dashboard.activity.updated": "updated a role",
  "dashboard.activity.time.now": "Now",
  "dashboard.activity.time.minutes": "min ago",
  "dashboard.activity.time.hour": "hr ago",
  "dashboard.activity.time.yesterday": "Yesterday",
  "dashboard.activity.time.days": "days ago",
  "dashboard.activity.action.published": "published an agent",
  "dashboard.activity.action.joined": "joined the workspace",
  "dashboard.activity.action.started": "started a conversation",
  "dashboard.activity.action.updated": "updated a role",
  "dashboard.quick.title": "Quick actions",
  "dashboard.quick.invite": "Invite a teammate",
  "dashboard.quick.agent": "Create an agent",
  "dashboard.quick.permissions": "Review permissions",
  "users.title": "User management",
  "users.subtitle": "People in this workspace and their roles here.",
  "users.loading": "Loading users and roles…",
  "users.loadFailed": "We could not load users and roles.",
  "users.retry": "Retry",
  "users.roles": "Roles",
  "users.actions": "Actions",
  "users.empty": "No users match this search.",
  "users.loadingRoles": "Loading roles…",
  "users.rolesUnavailable": "Roles unavailable",
  "users.noRoles": "No roles assigned",
  "users.manageRoles": "Manage roles",
  "users.manageRolesTitle": "Manage user roles",
  "users.manageRolesDescription": "Choose the roles assigned to {user}.",
  "users.rolesLoadFailed": "We could not load this user's roles.",
  "users.saveRoles": "Save roles",
  "users.savingRoles": "Saving roles…",
  "users.rolesSaved": "Roles saved.",
  "users.rolesSaveFailed": "We could not save this user's roles.",
  "users.platformRoles": "Platform roles (whole account)",
  "users.tenantRoles": "Roles in this workspace",
  "users.roleAboveYou":
    "This role has permissions you don't have, so you can't give or take it.",
  "users.personAboveYou":
    "This person has permissions you don't have, so you can only view their roles.",
  "users.invite": "Invite user",
  "users.name": "Name",
  "users.lastActive": "Last active",
  "users.assignRole": "Assign role",
  "users.disable": "Disable account",
  "users.enable": "Enable account",
  "users.inviteTitle": "Invite a teammate",
  "users.inviteDescription":
    "Invitation email cannot be sent from this account.",
  "users.team": "Team",
  "users.team.product": "Product",
  "users.team.people": "People",
  "users.team.learning": "Learning",
  "users.team.research": "Research",
  "users.team.operations": "Operations",
  "users.team.newMember": "New member",
  "users.pageSummary": "Showing {shown} of {total} users",
  "users.tableTeam": "Team",
  "users.newMemberTeam": "New member",
  "users.team.header": "Team",
  "permissions.title": "Roles & permissions",
  "permissions.subtitle":
    "Define workspace roles, then choose which permissions each role can use.",
  "permissions.loading": "Loading roles and permissions…",
  "permissions.loadFailed": "We could not load roles and permissions.",
  "permissions.retry": "Retry",
  "permissions.saved": "Role saved.",
  "permissions.saveFailed": "We could not save this role.",
  "permissions.deleted": "Role deleted.",
  "permissions.deleteFailed": "We could not delete this role.",
  "permissions.readOnly": "Read-only",
  "permissions.notHeld":
    "You don't have this permission, so you can't give it to a role.",
  "permissions.platformRoleHelp":
    "Applies to the whole account in every workspace and takes only platform permissions. Leave unchecked for a role of this workspace.",
  "permissions.platformRole": "Platform role",
  "permissions.sharedReadOnly": "Shared by every workspace",
  "permissions.platform": "Platform",
  "permissions.code": "Permission code",
  "permissions.groupHint":
    "Select a role to review the permissions returned by the backend.",
  "permissions.area": "Area",
  "permissions.access": "Access",
  "permissions.add": "Create role",
  "permissions.editTitle": "Edit role",
  "permissions.newTitle": "Create a role",
  "permissions.permissionName": "Role name",
  "permissions.permissionCode": "Permission",
  "permissions.permissionArea": "Permission group",
  "permissions.noEditApi":
    "Role and permission changes are saved through the backend.",
  "permissions.rolesSummary": "Workspace roles",
  "permissions.permissionSummary": "Available permissions",
  "permissions.assignedSummary": "Role assignments",
  "permissions.roleMembers": "Assigned users",
  "permissions.permissionCount": "Permissions",
  "permissions.roleType": "Role type",
  "permissions.builtIn": "Built-in",
  "permissions.custom": "Custom",
  "permissions.searchRole": "Search roles",
  "permissions.searchPermissions": "Search permissions",
  "permissions.selectAll": "Select all permissions",
  "permissions.selectGroup": "Select all in group",
  "permissions.chooseRole": "Choose a role",
  "permissions.selectRoleHint":
    "Select a role to review and assign its permissions.",
  "permissions.noRoles": "No roles match this search.",
  "permissions.noPermissions": "No permissions match this search.",
  "permissions.permissionAssigned": "Permission assigned",
  "permissions.permissionRemoved": "Permission removed",
  "permissions.roleSaved": "Role saved to the backend.",
  "permissions.roleDeleted": "Role deleted from the backend.",
  "permissions.roleInUse":
    "This role still has assigned users and cannot be deleted.",
  "permissions.systemRoleProtected": "Built-in roles cannot be deleted.",
  "permissions.deleteConfirm":
    "Delete {role}? Users assigned to a role cannot be left without a role.",
  "permissions.group.users": "Users",
  "permissions.group.roles": "Roles & access",
  "permissions.group.agents": "Agents",
  "permissions.group.learning": "Learning",
  "permissions.defaultAdminDescription":
    "Manage workspace access, roles, and agents.",
  "permissions.defaultSuperAdminDescription":
    "Own the workspace-wide access, tenant, role, and agent configuration.",
  "permissions.defaultManagerDescription":
    "Coordinate people, agents, and learning activity.",
  "permissions.defaultMemberDescription":
    "Use workspace agents and learning tools.",
  "permissions.defaultLearnerDescription":
    "Focus on personal learning and conversations.",
  "agents.title": "Agent library",
  "agents.subtitle": "Build focused assistants for the way your team works.",
  "agents.loading": "Loading agents…",
  "agents.loadFailed": "We could not load agents.",
  "agents.retry": "Retry",
  "agents.empty": "No agents match this search.",
  "agents.liveCount": "Live tenant-scoped records",
  "agents.totalAgents": "Total agents",
  "agents.updated": "Updated",
  "agents.notAvailable": "Not available",
  "agents.actionSaved": "Agent status updated.",
  "agents.publishFailed": "We could not publish this agent.",
  "agents.publishRequiresReady":
    "Provision this agent first. Only ready agents can be published.",
  "agents.chatRequiresReady":
    "Provision this agent first. Only ready agents can be used for chat.",
  "agents.agentReady": "Agent is ready",
  "agents.archiveFailed": "We could not archive this agent.",
  "agents.deleteTitle": "Delete agent",
  "agents.deleteConfirm":
    "Only unused agents can be deleted. Retained chat, attachments or usage history block deletion; archive instead. Unused knowledge/provider resources are cleaned up before removal.",
  "agents.deleteFailed": "We could not delete this agent.",
  "agents.deleted": "Agent deleted.",
  "agents.editUnavailable": "Agent details are loaded from the backend editor.",
  "agents.editorDescription":
    "Create or update agent metadata and select enabled chat deployments from the catalog.",
  "agents.saveFailed": "We could not save this agent.",
  "agents.tableSummary": "{shown} / {total} agents",
  "agents.inviteRole.use": "Can use agent",
  "agents.inviteRole.manage": "Can manage agent",
  "agents.newAgent": "Create agent",
  "agents.name": "Agent name",
  "agents.category": "Category",
  "agents.visibility": "Visibility",
  "agents.owner": "Owner",
  "agents.createAgent": "New agent",
  "agents.agentDescription": "Role & expertise",
  "agents.agentDescriptionPlaceholder":
    "e.g. Project manager: plans the work, splits it into tasks and assigns them. Cannot search the internet.",
  "agents.agentDescriptionHint":
    "Group coordinators read this to decide what to assign. Say what this agent can and cannot do.",
  "agents.instructions": "Instructions",
  "agents.instructionsWrite": "Write",
  "agents.instructionsPreview": "Preview",
  "agents.instructionsEmptyPreview": "Nothing to preview yet.",
  "agents.instructionsTemplate": "Insert template",
  "agents.instructionsPolicy": "Policy",
  "agents.instructionsCount": "{count} / {max}",
  "agents.inviteRole": "Member role",
  "agents.inviteRole.owner": "Owner: manage, delete and invite",
  "agents.visibility.private": "Private",
  "agents.visibility.public": "Public",
  "agents.visibilityDescription":
    "Public agents appear in chat for everyone in the workspace. Private agents are visible only to you and invited members.",
  "agents.display.functions": "Show the functions it runs",
  "agents.display.functionsHint":
    "People see each function call above a reply: name, query, status, time and details. Off only hides it from the chat screens.",
  "agents.members": "Members",
  "agents.membersTitle": "Agent members",
  "agents.inviteMember": "Invite",
  "agents.noCandidates": "No workspace members match your search.",
  "agents.noMembers": "No one has been invited yet.",
  "agents.removeMember": "Remove member",
  "agents.leaveAgent": "Leave agent",
  "agents.memberAdded": "Member invited.",
  "agents.memberRoleChanged": "Permissions updated.",
  "agents.memberRemoved": "Member removed.",
  "agents.memberActionFailed": "The member change could not be saved.",
  "agents.membersLoadFailed": "Agent members could not be loaded.",
  "agents.membersReadOnly":
    "Only the agent owner can invite or change members.",
  "agents.selectedModels": "Models",
  "agents.selectedModelsDescription":
    "Chat models answer in text conversations. The voice model, if chosen, answers in voice conversations.",
  "agents.functions": "LumoraOntology functions",
  "agents.functionsDescription":
    "Choose what this agent may do when it answers. A function is offered only when it can work, for example when knowledge files or chat attachments exist.",
  "agents.functionsLoading": "Loading functions…",
  "agents.functionsLoadFailed":
    "Functions could not be loaded. Saving keeps the current selection.",
  "agents.functionsNone":
    "No functions selected: the agent answers only from its instructions and the conversation.",
  "agents.function.knowledgeSearch": "Knowledge search",
  "agents.function.knowledgeSearchDescription":
    "Searches this agent's knowledge files and cites the passages it uses.",
  "agents.function.filesAnalyze": "Files and code",
  "agents.function.filesAnalyzeDescription":
    "Runs Python in a sandbox to analyze files attached in chat, such as Excel and CSV, and to create files to download, such as PDF, Word or Excel.",
  "agents.session.type.text": "Text",
  "agents.session.type.number": "Number",
  "agents.session.type.date": "Date",
  "agents.session.type.boolean": "Yes / no",
  "agents.session.type.object": "Object key",
  "agents.session.title": "Session setup",
  "agents.session.description":
    "Inputs a session starts with, objects read from the ontology before the agent answers, and the object types it may read. Objects are always read with the person's permissions; variables never change data.",
  "agents.session.initialMessage": "Initial message",
  "agents.session.initialMessageHint":
    "The task when a session starts without a typed message, for example from a test or an automation.",
  "agents.session.inputs": "Inputs",
  "agents.session.addInput": "Add input",
  "agents.session.noInputs": "No inputs.",
  "agents.session.inputName": "Name (used as {{input.name}})",
  "agents.session.inputLabel": "Label shown to people",
  "agents.session.inputType": "Type",
  "agents.session.required": "Required",
  "agents.session.remove": "Remove",
  "agents.session.objectType": "Object type",
  "agents.session.variables": "Variables",
  "agents.session.addQuery": "Add object query",
  "agents.session.addLink": "Add linked objects",
  "agents.session.variablesHint":
    "Variables run in order before every reply. A filter value of $input.name uses that input; a filter on an optional input that was not given is skipped.",
  "agents.session.placeholders": "Use in instructions:",
  "agents.session.variableName": "Name",
  "agents.session.fromVariable": "Start from",
  "agents.session.link": "Link",
  "agents.session.limit": "Max objects",
  "agents.session.hidden": "Hidden",
  "agents.session.hiddenHint":
    "Hidden variables are not shown to the agent; they only feed later variables or Object query.",
  "agents.session.property": "Property",
  "agents.session.operator": "Operator",
  "agents.session.value": "Value",
  "agents.session.valueHint": "Value, $input.name or JSON",
  "agents.session.removeFilter": "Remove filter",
  "agents.session.addFilter": "Add filter",
  "agents.session.properties": "Properties",
  "agents.session.propertiesHint":
    "Properties to include, separated by commas (empty: all)",
  "agents.session.limitScope": "Limit the object types this agent may read",
  "agents.session.scopeHint":
    "Without a limit the agent may read every type of its ontology. Listed properties narrow a type; the primary key and title are always readable.",
  "agents.session.addObjectType": "Add object type",
  "agents.session.objectKeyHint": "Primary key of the object",
  "agents.session.previewTitle": "Preview a session",
  "agents.session.previewDescription":
    "Runs the saved inputs and variables with your permissions, without calling a model. Save changes first.",
  "agents.session.runPreview": "Run preview",
  "agents.session.previewFailed": "The preview could not run.",
  "agents.session.noVariables": "No variables.",
  "agents.session.unavailable": "Unavailable",
  "agents.session.objects": "objects",
  "agents.session.instructionsPreview": "Instructions the agent would receive",
  "agents.session.noInstructions": "No instructions.",
  "chat.session.inputsTitle": "Before you start",
  "chat.session.inputsHint":
    "This agent needs these values for the new conversation.",
  "chat.session.start": "Start",
  "chat.session.inputs": "Session inputs",
  "chat.question.yes": "Yes",
  "chat.question.no": "No",
  "chat.question.other": "Other",
  "chat.question.otherPlaceholder": "Write your answer",
  "chat.question.required": "Answer this question.",
  "chat.question.submit": "Submit",
  "chat.question.count": "{count} questions · scroll for more",
  "agents.sessions.asOf": "As of",
  "agents.sessions.now": "Now",
  "agents.sessions.all": "All",
  "agents.sessions.search": "Search sessions",
  "agents.sessions.noMatch": "No session matches.",
  "chat.session.timeline": "Session timeline",
  "chat.session.timelineDescription":
    "What happened in this conversation, in order: questions, answers, decisions, results and version changes.",
  "chat.session.result": "Result",
  "chat.session.emptyResult": "The agent returned no fields.",
  "chat.session.waiting":
    "The agent asked a question; your next message answers it.",
  "chat.session.completed":
    "This session is complete. Start a new chat to run the task again.",
  "chat.session.olderVersion":
    "This chat uses version {current} of the agent; version {latest} is available.",
  "chat.session.useLatest": "Use version {latest}",
  "chat.session.versionFailed": "The version could not be changed.",
  "chat.session.question": "Question from the agent",
  "chat.session.answerPlaceholder": "Answer the agent's question",
  "agents.session.type.enum": "One of a list",
  "agents.session.endsWithOutput": "End the session with a result",
  "agents.session.outputHint":
    "The agent works on the initial message and ends the session by returning these fields. Without them the session stays a conversation.",
  "agents.session.outputName": "Field name",
  "agents.session.outputDescription": "What the field holds",
  "agents.session.outputValues": "Allowed values, separated by commas",
  "agents.session.addOutputField": "Add field",
  "agents.function.clarificationRequest": "Ask a question",
  "agents.function.clarificationRequestDescription":
    "Pauses the session to ask the person something the agent needs, then continues with the answer.",
  "agents.function.webSearch": "Web search",
  "agents.function.webSearchDescription":
    "Searches the public web for current information such as news, prices or documentation, and links the pages used. Each search costs extra and the query leaves your organization.",
  "agents.sessions.open": "Sessions",
  "agents.sessions.title": "Sessions",
  "agents.sessions.description":
    "Sessions that automations started with this agent. People's own chats stay private.",
  "agents.sessions.back": "All sessions",
  "agents.sessions.loading": "Loading sessions…",
  "agents.sessions.loadFailed": "Sessions could not be loaded.",
  "agents.sessions.refresh": "Refresh",
  "agents.sessions.empty":
    "No automation has started a session with this agent yet.",
  "agents.sessions.session": "Session",
  "agents.sessions.version": "Version",
  "agents.sessions.state.idle": "Open",
  "agents.sessions.state.waiting": "Waiting for an answer",
  "agents.sessions.state.completed": "Completed",
  "agents.sessions.event.started": "Session started",
  "agents.sessions.event.userMessage": "Message",
  "agents.sessions.event.assistantMessage": "Agent reply",
  "agents.sessions.event.clarificationAsked": "Agent asked a question",
  "agents.sessions.event.clarificationAnswered": "Question answered",
  "agents.sessions.event.proposalDecided": "Proposal decided",
  "agents.sessions.event.eventReceived": "Event from an automation",
  "agents.sessions.event.outputReturned": "Result returned",
  "agents.sessions.event.versionChanged": "Version changed",
  "agents.sessions.event.runFailed": "Run failed",
  "agents.function.objectsQuery": "Object query",
  "agents.function.objectsQueryDescription":
    "Reads, filters, counts and links the objects of the agent's ontology pack.",
  "agents.function.actionsPropose": "Propose actions",
  "agents.function.actionsProposeDescription":
    "Proposes changes through the pack's action types. Nothing changes until a person confirms. Off by default.",
  "agents.loadingModels": "Loading available deployments…",
  "agents.modelsLoadFailed": "We could not load available chat deployments.",
  "agents.noAvailableModels":
    "No enabled Microsoft Foundry chat deployments are visible. Add or enable one in AI model deployments first.",
  "agents.defaultModel": "Default model",
  "agents.defaultModelPlaceholder": "Choose the default model",
  "agents.noVoiceModels":
    "No voice models are enabled and visible to admins. Add a Voice model in AI models so the agent can talk.",
  "agents.noVoiceModelHint": "The chat shows no voice button.",
  "agents.noVoiceModel": "No voice",
  "agents.voiceModelHint": "Choose one model for voice conversations, or none.",
  "agents.voiceModel": "Voice",
  "agents.chatModelsHint": "Choose one or more models, then the default.",
  "agents.chatModels": "Chat",
  "agents.selectDefaultModel":
    "Select at least one model and choose its default.",
  "agents.saveAgent": "Save agent",
  "agents.draft": "Draft",
  "agents.published": "Published",
  "agents.ready": "Ready",
  "agents.provisioning": "Provisioning",
  "agents.archived": "Archived",
  "agents.failed": "Failed",
  "chat.title": "Agent chat",
  "chat.activity.thinking": "Thinking…",
  "chat.activity.thoughtFor": "Thought for {seconds} s",
  "chat.activity.title": "Activity",
  "chat.activity.ranIn": "ran in {duration}",
  "chat.activity.showDetails": "Show details",
  "chat.activity.hideDetails": "Hide details",
  "chat.activity.status.running": "Running",
  "chat.activity.status.succeeded": "Done",
  "chat.activity.status.failed": "Failed",
  "chat.activity.status.cancelled": "Stopped",
  "chat.activity.input": "Input",
  "chat.activity.output": "Output",
  "chat.activity.code": "Code",
  "chat.activity.error": "Error",
  "chat.activity.loadingDetails": "Loading details…",
  "chat.activity.detailsFailed": "Details could not be loaded.",
  "chat.citation.source": "Source",
  "chat.citation.consulted": "Sources consulted",
  "chat.citation.openObject": "Open object",
  "chat.citation.web": "Web sources",
  "chat.citation.openPage": "Open page",
  "chat.knowledge.add": "Add to knowledge",
  "chat.knowledge.addNamed": "Add {name} to the agent's knowledge",
  "chat.knowledge.inKnowledge": "Added to knowledge",
  "chat.knowledge.added":
    "{name} was added to the agent's knowledge; indexing starts shortly.",
  "chat.knowledge.failed":
    "The file could not be added to the agent's knowledge.",
  "chat.action.proposed": "Proposed action",
  "chat.action.confirm": "Confirm",
  "chat.action.approve": "Approve",
  "chat.action.reject": "Reject",
  "chat.action.withdraw": "Withdraw",
  "chat.action.waitingForYou": "Nothing changes until you confirm.",
  "chat.action.waitingForOwner": "Waiting for an ontology owner's approval.",
  "chat.action.appliedBy": "Applied by {name}.",
  "chat.action.rejectedBy": "Rejected by {name}.",
  "chat.action.failed": "The proposal could not be decided.",
  "chat.subtitle": "Choose an assistant and work through the next idea.",
  "chat.newChat": "New conversation",
  "chat.rename": "Rename conversation",
  "chat.renameDescription": "Choose a title for this conversation.",
  "chat.threadTitle": "Conversation title",
  "chat.archive": "Archive conversation",
  "chat.restore": "Restore conversation",
  "chat.archived": "Archived",
  "chat.archivedNotice":
    "This conversation is archived. Restore it to continue chatting.",
  "chat.delete": "Delete conversation",
  "chat.deleteConfirm":
    "Hide this conversation and its messages, and remove its private attachments. This cannot be undone here.",
  "chat.deleteAll": "Delete all chats",
  "chat.deleteAllConfirm":
    "Delete all of your conversations with this agent, including messages and attachments. This cannot be undone.",
  "chat.save": "Save",
  "chat.cancel": "Cancel",
  "chat.manageFailed": "Could not update this conversation.",
  "chat.attach": "Attach files",
  "chat.fileLimits":
    "Up to 5 files per message, 10 MB each: images (JPG, PNG, WebP; resized to 2400 px), PDF, Word, PowerPoint, Excel, CSV, text, Markdown, HTML, JSON, XML, CSS, JS and TS. You can also drag files here or paste them.",
  "chat.filesDuplicate": "{count} file(s) already attached were skipped.",
  "chat.filesOverLimit":
    "{count} file(s) were not added: a message holds at most {max} files.",
  "chat.fileRejected": "this file type or size is not supported.",
  "chat.imageSize": "images must be 10 to 10,000 pixels on each side.",
  "chat.imageUnreadable": "the image cannot be read; it may be damaged.",
  "chat.dropFiles": "Drop files to attach them",
  "chat.uploading": "Uploading",
  "chat.uploadFailed":
    "Could not upload or verify this file. Check the supported types and size limits.",
  "chat.removeAttachment": "Remove attachment",
  "chat.downloadFailed": "Could not download this attachment.",
  "chat.sheetsAsCsv": "Sheets as CSV",
  "chat.sheetsLoading": "Loading sheets…",
  "chat.sheetsNone": "This workbook has no readable sheets.",
  "chat.sheetsFailed": "Could not load the sheets.",
  "chat.closePreview": "Close preview",
  "chat.cleanup": "Retry unused-file cleanup",
  "chat.cleanupFailed": "Could not clean up unused files. Please retry.",
  "chat.chooseAgent": "Choose an agent",
  "chat.chooseModel": "Model",
  "chat.thinking": "Thinking",
  "chat.stop": "Stop",
  "chat.voice.title": "Voice",
  "chat.voice.start": "Start voice conversation",
  "chat.voice.connecting": "Connecting…",
  "chat.voice.listening": "Listening…",
  "chat.voice.speaking": "Speaking…",
  "chat.voice.thinking": "Waiting for replies…",
  "chat.voice.lookingUp": "Looking it up…",
  "chat.voice.muted": "Microphone muted",
  "chat.voice.error": "Voice paused",
  "chat.voice.mute": "Mute microphone",
  "chat.voice.unmute": "Unmute microphone",
  "chat.voice.interrupt": "Interrupt response",
  "chat.voice.exit": "End voice conversation",
  "chat.voice.language": "Spoken language",
  "chat.voice.consent":
    "Your voice is sent to an AI service so the agent can hear and answer you. Lumora keeps the conversation as text, not the audio.",
  "chat.voice.unsupported":
    "Voice is unavailable. Use a supported Chrome or Safari browser over HTTPS or localhost. Text chat is still available.",
  "chat.voice.permission":
    "Microphone access was denied. Allow it in your browser settings, then retry.",
  "chat.voice.device":
    "No microphone is available. Check your audio device, then retry.",
  "chat.voice.network":
    "The voice connection was lost. Check your network, then retry.",
  "chat.voice.playback":
    "Audio playback failed. Your reply is still in the conversation. Retry voice to continue.",
  "chat.voice.unavailable":
    "Voice isn't available for this agent right now. You can keep chatting by text.",
  "chat.voice.agentNotReady":
    "This agent isn't ready yet. Try again in a moment.",
  "chat.voice.providerUnavailable":
    "Voice couldn't start right now. Try again in a moment, or keep chatting by text.",
  "chat.voice.usageLimit":
    "You've used your plan's chat allowance, so the voice conversation ended. See your plan for when it resets.",
  "chat.stopped": "Response stopped. Partial text is not saved to history.",
  "chat.history": "Conversations",
  "chat.messages": "Messages",
  "chat.loadingOlder": "Loading older messages...",
  "chat.scrollToBottom": "Scroll to latest message",
  "chat.loadingChat": "Loading chat…",
  "chat.loadingHistory": "Loading conversations…",
  "chat.historyFailed": "Conversation history could not be loaded.",
  "chat.noHistory": "No conversations yet.",
  "chat.olderThreads": "Older conversations",
  "chat.recentThreads": "Back to recent",
  "chat.olderMessages": "Load older messages",
  "chat.retry": "Try again",
  "chat.modelsFailed": "Available models could not be loaded.",
  "chat.noModels":
    "Assign an enabled Chat model to this agent to start chatting.",
  "chat.copy": "Copy message",
  "chat.copied": "Copied",
  "chat.copyFailed": "The message could not be copied.",
  "chat.popup.open": "Open quick chat",
  "chat.popup.move": "Click to chat. Drag to move, or use Alt + arrow keys.",
  "chat.popup.minimize": "Minimize chat",
  "chat.emptyTitle": "What are we working on?",
  "chat.emptyDescription": "Choose an agent, then share a question or a task.",
  "chat.placeholder": "Message your agent...",
  "chat.composerDisclaimer":
    "Lumora Chat can make mistakes. Check important info.",
  "chat.send": "Send message",
  "chat.plugins.button": "Use a plugin",
  "chat.plugins.label": "Plugin",
  "chat.plugins.title": "This agent's plugins",
  "chat.plugins.none": "No plugins in this conversation yet.",
  "chat.plugins.connectFirst": "Connect it in Settings › Plugins first",
  "chat.plugins.connect": "Connect",
  "chat.plugins.picked": "Picked",
  "chat.plugins.manage": "Manage your plugins",
  "chat.plugins.pickedList": "Plugins for this message",
  "chat.plugins.remove": "Remove plugin",
  "chat.plugins.turnOn": "Turn on",
  "chat.plugins.allowHere": "Allow them on this agent",
  "chat.plugins.blocked": "This agent does not take your own plugins",
  "chat.plugins.off": "Off under Settings › Plugins",
  "chat.plugins.mine": "Your plugins",
  "chat.loadingAgents": "Loading agents…",
  "chat.loadFailed": "Available agents could not be loaded.",
  "chat.noReadyAgents":
    "No agent is ready to chat yet. An administrator creates and turns on an agent in AI and agents.",
  "chat.sendFailed": "Your message could not be sent. Try again.",
  "chat.codeRunFailed":
    "The code run failed or was cut off. Try again, or ask for a smaller step.",
  "chat.modelBusy":
    "The model is busy right now (its rate limit was reached). Wait a minute and try again.",
  "chat.sending": "Sending…",
  "chat.role.user": "You",
  "chat.role.assistant": "Agent",
  "chat.today": "Today",
  "chat.yesterday": "Yesterday",
  "workspace.inbox": "Chats",
  "workspace.search": "Search agents and groups",
  "workspace.agents": "Agents",
  "workspace.groups": "Groups",
  "workspace.newGroup": "New group",
  "workspace.loadingAgents": "Loading agents…",
  "workspace.agentsFailed": "Agents could not be loaded.",
  "workspace.noAgents": "No agents are ready for chat yet.",
  "workspace.loadingGroups": "Loading groups…",
  "workspace.groupsFailed": "Groups could not be loaded.",
  "workspace.noGroups":
    "No groups yet. Create one to chat with several agents together.",
  "workspace.noResults": "No agents or groups match “{query}”.",
  "workspace.memberCount": "{count} members",
  "workspace.coordinatorBadge": "Coordinator: {name}",
  "workspace.back": "Back to chats",
  "workspace.aiLabel": "AI",
  "groupChat.loading": "Loading group…",
  "groupChat.notFound":
    "This group does not exist or you no longer have access to it.",
  "groupChat.loadFailed": "The group could not be loaded.",
  "groupChat.loadingMessages": "Loading messages…",
  "groupChat.messagesFailed": "Messages could not be loaded.",
  "groupChat.conversationNotFound": "This conversation no longer exists.",
  "groupChat.emptyTitle": "Start a conversation with {name}",
  "groupChat.emptyDescription":
    "Describe what you need. The coordinator splits the work and assigns it to the right members.",
  "groupChat.emptyHint": "Type @ to address a specific member.",
  "groupChat.settings": "Group settings",
  "groupChat.coordinator": "Coordinator",
  "groupChat.unknownAgent": "Agent",
  "groupChat.messages": "Group messages",
  "groupChat.olderFailed": "Older messages could not be loaded.",
  "groupChat.loadOlder": "Load older messages",
  "groupChat.toAgent": "To @{name}",
  "groupChat.assignmentLabel": "{from} assigned a task to {to}",
  "groupChat.kind.question": "Question for you",
  "groupChat.kind.final": "Summary",
  "groupChat.kind.declined": "Declined",
  "groupChat.retry": "Retry",
  "groupChat.retryFailed": "The run could not be retried.",
  "groupChat.stopFailed": "The run could not be stopped.",
  "groupChat.typing": "{agent} is typing",
  "groupChat.run.waitingForUser":
    "The coordinator needs your answer to continue.",
  "groupChat.run.failed": "The group could not finish this request.",
  "groupChat.run.stopped": "The run was stopped.",
  "groupChat.run.reconnecting": "Reconnecting…",
  "groupChat.archivedNotice":
    "This conversation is archived. Restore it to continue.",
  "groupChat.sendFailed": "Your message could not be sent. Try again.",
  "groupChat.composer": "Message the group",
  "groupChat.mentionPicker": "Group members",
  "groupChat.placeholder": "Message the group, type @ to mention a member",
  "groupChat.send": "Send",
  "groupChat.characterCount": "{count}/{max}",
  "groupChat.history": "Group conversations",
  "groupChat.newConversation": "New conversation",
  "groupChat.noConversations": "No conversations yet.",
  "groupChat.deleteConversationConfirm":
    "Delete this conversation and all of its messages? This cannot be undone.",
  "groupChat.deleteAllConversations": "Delete all conversations",
  "groupChat.deleteAllConversationsConfirm":
    "Delete every conversation in this group and all of its messages? Running replies are stopped. This cannot be undone.",
  "groupDialog.createTitle": "New agent group",
  "groupDialog.editTitle": "Group settings",
  "groupDialog.description":
    "Choose the agents that work together. The coordinator plans the work and assigns it to members.",
  "groupDialog.name": "Group name",
  "groupDialog.namePlaceholder": "e.g. Product launch team",
  "groupDialog.groupDescription": "Description",
  "groupDialog.descriptionPlaceholder": "What this group helps with (optional)",
  "groupDialog.members": "Members",
  "groupDialog.membersHint": "{count} selected · choose 2 to {max} agents",
  "groupDialog.coordinator": "Coordinator",
  "groupDialog.chooseCoordinator": "Choose a coordinator",
  "groupDialog.coordinatorHint":
    "The coordinator talks to you, plans the work and assigns tasks to the other members.",
  "groupDialog.rolesFromProfile":
    "Each agent's role comes from “Role & expertise” in its profile. Edit it on the Agents page.",
  "groupDialog.missingRoles":
    "No role described yet: {names}. The coordinator may assign them the wrong work.",
  "groupDialog.save": "Save changes",
  "groupDialog.create": "Create group",
  "groupDialog.delete": "Delete group",
  "groupDialog.deleteTitle": "Delete this group?",
  "groupDialog.deleteConfirm":
    "“{name}” and all of its conversations will be deleted. This cannot be undone.",
  "groupDialog.saveFailed": "The group could not be saved.",
  "groupDialog.deleteFailed": "The group could not be deleted.",
  "groupDialog.error.nameRequired": "Enter a group name.",
  "groupDialog.error.nameTooLong": "Use at most {max} characters.",
  "groupDialog.error.descriptionTooLong": "Use at most {max} characters.",
  "groupDialog.error.membersRange": "Choose between 2 and {max} agents.",
  "groupDialog.error.coordinatorMissing":
    "Choose a coordinator from the selected members.",
  "settings.notifications": "Notifications",
  "settings.notificationsDescription":
    "Choose which updates you would receive.",
  "settings.emailSummary": "Email activity summary",
  "settings.emailSummaryDescription": "A short view of workspace activity.",
  "settings.productAnnouncements": "Product announcements",
  "settings.productAnnouncementsDescription":
    "New workspace capabilities and release notes.",
  "settings.notIssued": "Issued in memory",
  "settings.uiSessionOnly": "In-memory only",
  "settings.securityNotice":
    "Security settings are read-only for your role. Contact an administrator if you need changes.",
  "settings.twoFactorTitle": "Two-factor authentication",
  "settings.twoFactorDescription":
    "Add an extra layer of protection with a code from your authenticator app.",
  "settings.twoFactorEnabled": "Enabled",
  "settings.twoFactorDisabled": "Not enabled",
  "settings.twoFactorEnable": "Enable two-factor authentication",
  "settings.twoFactorDisable": "Disable two-factor authentication",
  "settings.twoFactorLoading": "Loading...",
  "settings.twoFactorRetry": "Retry",
  "settings.twoFactorUnavailable": "Unavailable",
  "settings.twoFactorSetupTitle": "Set up two-factor authentication",
  "settings.twoFactorSetupInstructions":
    "Scan this QR code with an authenticator app, or enter the setup key manually.",
  "settings.twoFactorManualKey": "Manual setup key",
  "settings.twoFactorCopy": "Copy",
  "settings.twoFactorCopied": "Copied",
  "settings.twoFactorCopyFailed": "Unable to copy the setup key.",
  "settings.twoFactorCode": "Six-digit verification code",
  "settings.twoFactorEnableConfirm": "Verify and enable",
  "settings.twoFactorDisableTitle": "Disable two-factor authentication",
  "settings.twoFactorDisableInstructions":
    "Enter a current code from your authenticator app to confirm.",
  "settings.twoFactorDisableConfirm": "Confirm and disable",
  "settings.twoFactorCancel": "Cancel",
  "settings.twoFactorInvalidCode":
    "The verification code is incorrect, expired, or the challenge has expired. Sign in again if needed.",
  "settings.twoFactorStatusLoadError": "Unable to load security status.",
  "settings.twoFactorSetupError": "Unable to start two-factor setup.",
  "settings.twoFactorGenericError":
    "The security setting could not be updated.",
  "settings.twoFactorLoginTitle": "Verify your identity",
  "settings.twoFactorLoginDescription":
    "Enter the six-digit code from your authenticator app. This sign-in challenge expires shortly.",
  "settings.twoFactorVerify": "Verify",
  "settings.twoFactorVerifying": "Verifying...",
  "settings.twoFactorBackToLogin": "Back to password sign-in",
  "settings.sessionStarted": "Session started {time}",
  "settings.apiTarget": "API target",
  "settings.profileTodoShort": "Edit profile details on the Profile page.",
  "settings.accountDetails": "Your account profile details.",
  "settings.notificationsPrompt": "Choose which updates you would receive.",
  "settings.emailSummaryLabel": "Email activity summary",
  "settings.emailSummaryHelp": "A short view of workspace activity.",
  "settings.productAnnouncementsLabel": "Product announcements",
  "settings.productAnnouncementsHelp":
    "New workspace capabilities and release notes.",
  "settings.securityBoundary": "Authenticated security boundary",
  "dashboard.quick.heading": "Quick actions",
  "dashboard.metric.trend.sessions": "-2.4%",
  "settings.title": "Settings",
  "settings.subtitle":
    "Manage your profile, preferences, and session security.",
  "settings.general": "General",
  "settings.profile": "Profile",
  "settings.language": "Language",
  "settings.security": "Security & sessions",
  "shell.collapseNavigation": "Collapse navigation",
  "shell.expandNavigation": "Expand navigation",
  "nav.tenants": "Tenants",
  "nav.notifications": "Notifications",
  "nav.statistics": "Statistics",
  "statistics.title": "Statistics",
  "statistics.period": "Period",
  "statistics.days": "{days} days",
  "statistics.kpi.aiRequests": "AI requests",
  "statistics.kpi.activeUsers": "People using AI",
  "statistics.kpi.cost": "Estimated model cost",
  "statistics.kpi.newMembers": "New members",
  "statistics.costHint": "Estimated from each model's prices, before tax.",
  "statistics.change": "{change} vs the previous {days} days",
  "statistics.noPrevious": "No data for the previous period",
  "statistics.daily.title": "AI requests per day",
  "statistics.daily.description":
    "Every model call by an agent: chat replies, voice, evaluations and product features.",
  "statistics.daily.empty": "No AI use in this period.",
  "statistics.topAgents": "Most used agents",
  "statistics.topPeople": "People using AI most",
  "statistics.requestsShort": "{count} requests",
  "statistics.deletedAgent": "Deleted agent",
  "statistics.unknownPerson": "Deleted user",
  "statistics.noTop": "No data yet.",
  "statistics.members.title": "Members by plan",
  "statistics.members.description": "{count} active members",
  "statistics.plan.free": "Free",
  "statistics.support.title": "Support requests",
  "statistics.support.waiting": "Waiting",
  "statistics.support.opened": "Opened in period",
  "statistics.support.closed": "Closed in period",
  "statistics.support.open": "Open support",
  "statistics.loadFailed": "Statistics could not be loaded.",
  "dashboard.aiActivity.title": "AI activity",
  "dashboard.aiActivity.description":
    "Model use in this workspace over the last {days} days.",
  "dashboard.aiActivity.open": "View statistics",
  "agents.page.channels": "Channels",
  "nav.inbox": "Customer inbox",
  "notifications.customerHandoffTitle": "{customer} needs a person",
  "notifications.channelConnectedTitle": "{page} is connected to {agent}",
  "channels.title": "Messaging channels",
  "channels.description":
    "The agent answers customers on Telegram and Facebook Messenger. When a customer needs a person, the conversation moves to the customer inbox.",
  "channels.connect": "Connect a channel",
  "channels.empty":
    "No channel yet. Connect a Telegram bot or a Facebook Page so the agent can answer customers.",
  "channels.kind.Telegram": "Telegram",
  "channels.kind.Messenger": "Messenger",
  "channels.enabled": "On",
  "channels.paused": "Paused",
  "channels.lastEvent": "Last message {time}",
  "channels.noEvents": "No message yet",
  "channels.owner": "Connected by {name}",
  "channels.lastError": "Last delivery error: {error}",
  "channels.handoff": "Hand over to",
  "channels.handoffEveryone": "Everyone with the inbox",
  "channels.pause": "Pause",
  "channels.resume": "Turn back on",
  "channels.remove": "Remove channel",
  "channels.actions": "Channel actions",
  "channels.saved": "Saved",
  "channels.saveFailed": "The channel could not be saved.",
  "channels.removed": "Channel removed",
  "channels.loadFailed": "Channels could not be loaded.",
  "channels.safety":
    "On channels the agent only uses its knowledge and web search: it never reads ontology data, runs actions or plugins, or remembers customers. It runs with the access and AI allowance of the person who connected the channel.",
  "channels.removeTitle": "Remove {name}?",
  "channels.removeDescription":
    "The agent stops answering on this channel, and the channel's conversations are deleted.",
  "channels.connected": "Connected {name}",
  "channels.dialog.title": "Connect a channel",
  "channels.dialog.description":
    "Choose the app and paste its token. The token is encrypted and never shown again.",
  "channels.dialog.app": "App",
  "channels.unavailable.telegram":
    "The server has no public address to receive Telegram messages yet.",
  "channels.unavailable.messenger":
    "Messenger is not set up on the server yet (Meta app secret and verify token).",
  "channels.telegram.step1": "In Telegram, open @BotFather and send /newbot.",
  "channels.telegram.step2":
    "Give the bot a name and a username ending in “bot”.",
  "channels.telegram.step3":
    "Copy the token BotFather sends (it looks like 123456789:AA…) and paste it below.",
  "channels.messenger.step1":
    "In Meta for Developers, the server admin sets the app's Messenger webhook to the address below and subscribes to messages.",
  "channels.messenger.step2":
    "Generate a Page access token for your Page in the app's Messenger settings.",
  "channels.messenger.step3":
    "Enter the Page id (in the Page's About section) and the token below.",
  "channels.messenger.webhook": "Webhook address:",
  "channels.messenger.pageId": "Page id",
  "channels.telegram.token": "Bot token",
  "channels.messenger.token": "Page access token",
  "channels.invalidPageId": "A Page id is digits only.",
  "channels.invalidToken": "This does not look like a token for this app.",
  "channels.tokenHint": "Checked with the app when you connect.",
  "channels.link.mode": "How to connect",
  "channels.link.modeLink": "Send a link",
  "channels.link.modePaste": "Paste a token",
  "channels.link.intro":
    "Send this link to the Page's owner. They sign in with Facebook and choose their Page; you never need their password or token.",
  "channels.link.create": "Create connect link",
  "channels.link.reconnect": "Create reconnect link",
  "channels.link.reconnectNote":
    "This agent already has a Page. A new link only reconnects that Page and replaces its access; conversations and settings stay.",
  "channels.link.urlLabel": "Connect link",
  "channels.link.copy": "Copy link",
  "channels.link.copied": "Link copied",
  "channels.link.copyFailed":
    "The link could not be copied. Select it and copy it yourself.",
  "channels.link.expires": "Works once, until {time}.",
  "channels.link.shownOnce":
    "This link is shown only now. If you lose it, create a new one; the old one then stops working.",
  "channels.link.pending": "Waiting for the customer to connect",
  "channels.link.pendingDetail": "Link from {name}, works until {time}",
  "channels.link.revoke": "Revoke link",
  "channels.link.revoked": "Link revoked",
  "channels.link.failed": "The link could not be created.",
  "channels.link.unavailable":
    "Connecting with Facebook is not set up on the server yet. Paste a token instead.",
  "channels.link.done": "Done",
  "inbox.title": "Customer inbox",
  "inbox.filters": "Conversations",
  "inbox.filter.needsPerson": "Needs a person",
  "inbox.filter.agent": "Agent answering",
  "inbox.filter.closed": "Closed",
  "inbox.filter.all": "All",
  "inbox.search": "Search customers or messages",
  "inbox.loadFailed": "The inbox could not be loaded.",
  "inbox.emptyNeedsPerson": "No customer is waiting for a person.",
  "inbox.empty": "No conversation.",
  "inbox.pick": "Choose a conversation to read it.",
  "inbox.waiting": "Waiting for a reply",
  "inbox.back": "Conversations",
  "inbox.sendFailed": "The message could not be sent.",
  "inbox.status.Agent": "Agent answering",
  "inbox.status.Human": "With a person",
  "inbox.status.Closed": "Closed",
  "inbox.assignee": "handled by {name}",
  "inbox.reason": "Handed over: {reason}",
  "inbox.takeOver": "Take over",
  "inbox.returnToAgent": "Give back to the agent",
  "inbox.close": "Close",
  "inbox.windowClosed":
    "Messenger allows replies only for 24 hours after the customer's last message.",
  "inbox.reply": "Reply",
  "inbox.replyPlaceholder": "Write a reply…",
  "inbox.replyHint": "Replying pauses the agent in this conversation.",
  "inbox.lastCustomerMessage": "Customer's last message {time}",
  "inbox.send": "Send",
  "inbox.author.customer": "Customer",
  "inbox.author.agent": "Agent",
  "inbox.author.staff": "Colleague",
  "inbox.failed": "Not delivered",
  "inbox.failure.token":
    "the channel's connection is no longer valid (its token changed or expired); reconnect the channel",
  "inbox.failure.blocked":
    "the customer blocked this channel or does not accept its messages",
  "inbox.failure.rateLimited":
    "sent too fast and briefly blocked; try again in a few minutes",
  "inbox.failure.window":
    "more than 24 hours since the customer's last message; Messenger no longer allows a reply",
  "inbox.failure.network": "the platform could not be reached; try again later",
  "inbox.failure.rejected": "the platform refused the message",
  "inbox.attachment": "[The customer sent a file or sticker]",
  "inbox.attachmentPreview": "[Attachment]",
  "inbox.fileNotKept.Unsupported":
    "not kept: this kind of file can't be opened here",
  "inbox.fileNotKept.TooLarge": "not kept: over 10 MB",
  "inbox.fileNotKept.Failed": "not kept: the download failed",
  "inbox.fileKind.photo": "Photo",
  "inbox.fileKind.file": "File",
  "inbox.fileKind.sticker": "Sticker",
  "inbox.fileKind.video": "Video",
  "inbox.fileKind.audio": "Audio",
  "inbox.fileKind.voice": "Voice message",
  "inbox.handoff.agentAsked": "The agent asked for a person",
  "inbox.handoff.empty": "The agent gave no answer",
  "inbox.handoff.noModel": "The agent has no model to answer with",
  "inbox.handoff.allowance":
    "The AI allowance of the person who connected the channel is used up",
  "inbox.handoff.ownerAccess":
    "The person who connected the channel can no longer use the agent",
  "inbox.handoff.agentUnavailable": "The agent is no longer available",
  "inbox.handoff.retries": "The agent could not answer after several tries",
  "inbox.handoff.failed": "The agent could not answer ({code})",
  "inbox.note.tookOver": "{name} took over",
  "inbox.note.returned": "{name} gave the conversation back to the agent",
  "inbox.note.closed": "{name} closed the conversation",
  "inbox.handoff.pageReply": "Someone replied from the Page inbox",
  "inbox.author.page": "Page inbox",
  "inbox.customerFallback": "{app} customer …{ref}",
  "nav.auditLogs": "Audit logs",
  "profile.title": "My profile",
  "profile.fullName": "Full name",
  "profile.unknownUser": "Authenticated user",
  "profile.saved": "Profile updated.",
  "profile.saveFailed": "We could not update your profile.",
  "profile.passwordTitle": "Change password",
  "profile.passwordDescription": "Use your current password to set a new one.",
  "profile.currentPassword": "Current password",
  "profile.newPassword": "New password",
  "profile.changePassword": "Change password",
  "profile.passwordLength": "New password must be at least 8 characters.",
  "profile.passwordSaved": "Password changed.",
  "profile.passwordFailed": "We could not change your password.",
  "profile.signOutTitle": "End this session",
  "profile.signOutDescription":
    "Sign out of Lumora on this device. You will need to sign in again to come back.",
  "tenants.title": "Tenant management",
  "tenants.subtitle":
    "Review tenant identity, access mode, branding, and related records.",
  "tenants.createDescription":
    "Name the tenant, choose who can sign up, and add the domains it opens on.",
  "tenants.loading": "Resolving the current tenant…",
  "tenants.loadFailed": "We could not resolve the current tenant.",
  "tenants.resolveFallback":
    "This host is not mapped to an active tenant. Showing the tenant selected for this account.",
  "tenants.retry": "Retry",
  "tenants.host": "Current host",
  "tenants.primaryDomain": "Primary domain",
  "tenants.tenantId": "Tenant ID",
  "tenants.notConfigured": "Not configured",
  "tenants.membershipUnavailable":
    "No active tenant memberships were returned by the backend.",
  "tenants.membershipsTitle": "Your tenant memberships",
  "tenants.membershipsDescription":
    "Switch only between active memberships returned by the backend.",
  "tenants.current": "Current",
  "tenants.switch": "Switch",
  "tenants.search": "Search tenants",
  "tenants.listTitle": "Tenants",
  "tenants.overview": "Overview",
  "tenants.backToList": "Back to tenants",
  "tenants.listEmpty": "No tenants match this search.",
  "tenants.emptyTitle": "No tenant selected",
  "tenants.emptyDescription":
    "Select a tenant from the list or create one to get started.",
  "tenants.edit": "Edit tenant",
  "tenants.activate": "Activate",
  "tenants.deactivate": "Deactivate",
  "tenants.accessPublicHelp":
    "Anyone can sign up on this tenant's configured domains.",
  "tenants.accessPrivateHelp":
    "Only users with an active membership can sign in.",
  "tenants.registrationPrivate":
    "This tenant is private. Contact an administrator if you need access.",
  "tenants.registrationUnavailable":
    "Self-registration is unavailable because this host is not mapped to an active public tenant.",
  "tenants.resolvingTenant": "Checking tenant access…",
  "tenants.validationFailed": "Check the tenant details and try again.",
  "tenants.saveFailed": "We could not save the tenant.",
  "tenants.tenantCreated": "Tenant created.",
  "tenants.tenantUpdated": "Tenant updated.",
  "tenants.tenantDeactivated": "Tenant deactivated.",
  "tenants.domainSection": "Domains",
  "tenants.addDomain": "Add domain",
  "tenants.hostName": "Host name",
  "tenants.domainEmpty": "No domains are configured.",
  "tenants.domainAdded": "Domain added.",
  "tenants.domainUpdated": "Domain updated.",
  "tenants.domainRemoved": "Domain removed.",
  "tenants.domainSaveFailed": "We could not save the domain.",
  "tenants.removeDomain": "Remove domain",
  "tenants.primary": "Primary",
  "tenants.setPrimary": "Make primary",
  "tenants.membersSection": "Memberships",
  "tenants.addMember": "Add member",
  "tenants.accountDeactivated": "Account deactivated",
  "tenants.membersAdded": "{count} people added.",
  "tenants.addMembersCount": "Add {count}",
  "tenants.noCandidates": "No account found.",
  "tenants.searchAccounts": "Search accounts by name or email…",
  "tenants.addPeople": "Add people",
  "tenants.memberEmail": "Existing user's email",
  "tenants.memberEmpty": "No memberships are configured.",
  "tenants.memberAdded": "Member added.",
  "tenants.memberUpdated": "Membership updated.",
  "tenants.memberRemoved": "Member removed.",
  "tenants.memberSaveFailed": "We could not update this membership.",
  "tenants.invited": "Invited",
  "tenants.suspended": "Suspended",
  "tenants.removed": "Removed",
  "tenants.defaultTenant": "Default",
  "tenants.makeDefault": "Make default",
  "tenants.suspend": "Suspend",
  "tenants.activateMember": "Activate membership",
  "tenants.removeMember": "Remove member",
  "tenants.pendingVerification": "Waiting for the user to verify their email.",
  "tenants.verified": "Verified",
  "tenants.unverified": "Unverified",
  "tenants.confirmDeactivateTitle": "Deactivate tenant?",
  "tenants.confirmDeactivateDescription":
    "This blocks new sign-ins and tenant access until the tenant is activated again.",
  "tenants.confirmDeactivate": "Deactivate tenant",
  "tenants.create": "Create tenant",
  "tenants.name": "Name",
  "tenants.slug": "Slug",
  "tenants.displayName": "Display name",
  "tenants.description": "Description",
  "tenants.accessMode": "Access mode",
  "tenants.logo": "Tenant logo",
  "tenants.logoContainer": "Logo blob container",
  "tenants.logoBlobName": "Logo blob name",
  "tenants.primaryColor": "Primary color",
  "tenants.metadata": "Metadata JSON",
  "tenants.metadataHint": "Optional JSON object stored as tenant metadata.",
  "tenants.agentTab": "Agents",
  "tenants.agentLoading": "Loading agent settings…",
  "tenants.agentLoadFailed": "Could not load agent settings.",
  "tenants.agentRetry": "Retry",
  "tenants.agentSaveFailed": "Could not save. Try again.",
  "tenants.agentCategories": "Agent categories",
  "tenants.agentCategoriesHint":
    "The categories this tenant's agents can be filed under, in the order people see them.",
  "tenants.agentNoCategories": "No categories. Agents stay uncategorized.",
  "tenants.agentCategoryName": "Category name",
  "tenants.agentCount": "{count} agents",
  "tenants.agentNew": "New",
  "tenants.agentMoveUp": "Move up",
  "tenants.agentMoveDown": "Move down",
  "tenants.agentNewCategory": "New category name",
  "tenants.agentAdd": "Add",
  "tenants.agentRemovedWarning": "{count} agents will become uncategorized.",
  "tenants.agentUnsaved": "You have unsaved changes.",
  "tenants.agentDiscard": "Discard",
  "tenants.agentSaveCategories": "Save categories",
  "tenants.agentFunctions": "Agent tools",
  "tenants.agentFunctionsHint":
    "The tools this tenant's agents may call. Agents keep tools turned off here, but stop using them.",
  "tenants.agentNoFunctions": "No tools are offered.",
  "tenants.agentAllowAll": "Allow every tool, including ones added later",
  "tenants.agentNoToolsWarning":
    "With no tools selected, agents only answer from their instructions.",
  "tenants.agentFunctionsUnsaved": "You have unsaved changes.",
  "tenants.agentSaveFunctions": "Save tools",
  "tenants.agentTooMany": "A tenant can have at most 50 categories.",
  "tenants.agentNameInvalid":
    "Each category needs a name of up to 60 characters.",
  "tenants.agentNameDuplicate": "Each category name can be used once.",
  "agents.categoryNone": "No category",
  "agents.functionNotOffered": "no longer offered",
  "nav.departments": "Departments",
  "nav.emailTemplates": "Email templates",
  "profile.avatar": "Profile picture",
  "branding.upload": "Upload image",
  "branding.replace": "Replace",
  "branding.remove": "Remove",
  "branding.avatarHint": "PNG, JPEG or WebP. You choose the part to show.",
  "branding.logoHint":
    "PNG, JPEG or WebP, ideally with a transparent background.",
  "branding.unsupported": "Choose a PNG, JPEG or WebP image.",
  "branding.crop.title": "Adjust your picture",
  "branding.crop.description":
    "Drag to move the picture and zoom with the slider. The circle shows what others see.",
  "branding.crop.area":
    "Picture area. Use the arrow keys to move it and + or − to zoom.",
  "branding.crop.zoom": "Zoom",
  "branding.crop.zoomIn": "Zoom in",
  "branding.crop.zoomOut": "Zoom out",
  "branding.crop.save": "Save picture",
  "branding.tooLarge":
    "The image is too large even after resizing (1 MB at most).",
  "branding.uploadFailed": "Could not upload the image.",
  "branding.removeFailed": "Could not remove the image.",
  "tenants.hostNames": "Host names",
  "tenants.hostNamesHelp":
    "Every address people open this workspace on, for example localhost and the staging host. The first one is the primary. You can add more later in Domains.",
  "tenants.hostNamesInvalid":
    "Each host name must be a domain like staging.example.com or localhost.",
  "tenants.primaryIs": "Primary: {host}",
  "tenants.emailLanguage": "Email language",
  "tenants.emailLanguageHelp":
    "Emails to this workspace's people use this language when the template is translated, otherwise English.",
  "departments.subtitle":
    "Group the workspace's people into departments; a person can belong to several.",
  "departments.create": "New department",
  "departments.createTitle": "New department",
  "departments.editTitle": "Edit department",
  "departments.editorDescription":
    "Departments can sit under another department, as deep as you need.",
  "departments.name": "Name",
  "departments.nameRequired": "Enter a name.",
  "departments.parent": "Parent department",
  "departments.topLevel": "None (top level)",
  "departments.description": "Description",
  "departments.saveFailed": "Could not save the department.",
  "departments.saved": "Department saved.",
  "departments.deleted": "Department deleted.",
  "departments.deleteFailed": "Could not delete the department.",
  "departments.deleteHint":
    "Its {count} memberships are removed; the people stay in the workspace. Agents, ontologies and support rules shared with this department stop being shared with them.",
  "departments.deleteHasChildren": "Move or delete its sub-departments first",
  "departments.edit": "Edit",
  "departments.addChild": "Add sub-department",
  "departments.addMembers": "Add people",
  "departments.addMembersTitle": "Add people to {name}",
  "departments.addMembersDescription":
    "Search the workspace's members and pick as many as you need.",
  "departments.addCount": "Add {count}",
  "departments.addFailed": "Could not add these people.",
  "departments.membersAdded": "{count} people added.",
  "departments.searchPeople": "Search by name or email",
  "departments.searchMembers": "Search members",
  "departments.selected": "Selected people",
  "departments.unselect": "Unselect",
  "departments.noMatches": "No one matches this search.",
  "departments.everyoneAdded":
    "Everyone already has a department. Turn on the switch above to transfer someone.",
  "departments.noMembers": "No one in this department yet.",
  "departments.empty": "No departments yet.",
  "departments.startHint":
    "Create the first department to start grouping people.",
  "departments.loadFailed": "Could not load departments.",
  "departments.retry": "Retry",
  "departments.memberCount": "{count} members",
  "departments.childCount": "{count} sub-departments",
  "departments.person": "Person",
  "departments.addedAt": "Added",
  "departments.removeMember": "Remove from department",
  "departments.removeConfirm":
    "{person} leaves {name}; they stay in the workspace and their other departments.",
  "departments.remove": "Remove",
  "departments.removeFailed": "Could not remove this person.",
  "emailTemplates.subtitle":
    "Every email Lumora sends, in each language, with this workspace's own versions.",
  "emailTemplates.scope": "Templates for",
  "emailTemplates.scopeTenant": "This workspace",
  "emailTemplates.scopeDefault": "Platform defaults",
  "emailTemplates.scopeTenantHint":
    "Changes here apply to this workspace only. Languages you have not changed use the platform default.",
  "emailTemplates.scopeDefaultHint":
    "The defaults every workspace uses unless it has its own version.",
  "emailTemplates.search": "Search templates",
  "emailTemplates.template": "Template",
  "emailTemplates.languages": "Languages",
  "emailTemplates.status": "Status",
  "emailTemplates.lastModified": "Last modified",
  "emailTemplates.open": "Open",
  "emailTemplates.noMatches": "No templates match this search.",
  "emailTemplates.loadFailed": "Could not load email templates.",
  "emailTemplates.retry": "Retry",
  "emailTemplates.customisedCount": "{count} languages customised",
  "emailTemplates.draftCount": "{count} unpublished drafts",
  "emailTemplates.usesDefault": "Uses the platform default",
  "emailTemplates.usesBuiltIn": "Uses the built-in content",
  "emailTemplates.unpublishedChanges": "unpublished changes",
  "emailTemplates.state.BuiltIn": "Built-in",
  "emailTemplates.state.Inherited": "Default",
  "emailTemplates.state.Draft": "Draft",
  "emailTemplates.state.Published": "Published",
  "emailTemplates.back": "Back to email templates",
  "emailTemplates.useDefault": "Use default",
  "emailTemplates.useDefaultHint":
    "This workspace's {language} version and its history are deleted; emails use the platform default again.",
  "emailTemplates.usingDefault": "This language uses the default again.",
  "emailTemplates.discard": "Discard",
  "emailTemplates.saveDraft": "Save draft",
  "emailTemplates.publish": "Publish",
  "emailTemplates.draftSaved": "Draft saved.",
  "emailTemplates.published": "Published. New emails use this version.",
  "emailTemplates.draftDiscarded": "Draft discarded.",
  "emailTemplates.restored":
    "The version is in the draft; publish it to use it.",
  "emailTemplates.saveFailed": "Could not save the template.",
  "emailTemplates.unsaved": "Unsaved changes",
  "emailTemplates.workspaceLanguage":
    "This workspace's emails are sent in {language} when translated.",
  "emailTemplates.languageHint":
    "Emails are sent in the workspace's email language when translated, otherwise in English.",
  "emailTemplates.tabContent": "Content",
  "emailTemplates.tabPreview": "Preview & test",
  "emailTemplates.tabVersions": "Version history",
  "emailTemplates.inheritedHint":
    "This language uses the platform default. Saving creates this workspace's own version.",
  "emailTemplates.builtInHint":
    "This language still uses the content shipped with Lumora.",
  "emailTemplates.subject": "Subject",
  "emailTemplates.preheader": "Preheader",
  "emailTemplates.preheaderHint":
    "The line inboxes show after the subject. Left empty, they show the first words of the body.",
  "emailTemplates.body": "Body",
  "emailTemplates.bodyHint":
    "The message only: the shared layout adds the page, the card, the workspace name and the footer.",
  "emailTemplates.unknownVariables": "Not variables of this email: {names}",
  "emailTemplates.missingVariables": "The email must include {names}",
  "emailTemplates.variables": "Variables",
  "emailTemplates.clickToInsert": "Click to insert",
  "emailTemplates.mustAppear": "Must appear in the email",
  "emailTemplates.required": "Always has a value",
  "emailTemplates.optional": "Optional",
  "emailTemplates.desktop": "Desktop",
  "emailTemplates.mobile": "Mobile",
  "emailTemplates.rerender": "Re-render",
  "emailTemplates.previewTitle": "Email preview",
  "emailTemplates.previewHint":
    "Rendered by the same code that sends emails, with the sample data on the right.",
  "emailTemplates.previewFailed": "Could not render the preview.",
  "emailTemplates.sendTest": "Send a test",
  "emailTemplates.recipients": "Recipients",
  "emailTemplates.addAddress": "Add an address…",
  "emailTemplates.testHint":
    "Up to 5 addresses. A test is a real email with the sample data, marked [Test].",
  "emailTemplates.deliveryNotConfigured":
    "Email sending is not set up on this server, so tests cannot be sent. The preview still works.",
  "emailTemplates.sendTestButton": "Send test",
  "emailTemplates.testSent": "Test sent to {count} addresses.",
  "emailTemplates.testFailed": "Could not send the test.",
  "emailTemplates.sampleData": "Sample data",
  "emailTemplates.noVersions": "No published versions in this language yet.",
  "emailTemplates.version": "Version",
  "emailTemplates.publishedBy": "Published by",
  "emailTemplates.current": "In use",
  "emailTemplates.restoreToDraft": "Restore to draft",
  "tenants.language.en": "English",
  "emailTemplates.language.en": "English",
  "tenants.language.vi": "Vietnamese",
  "emailTemplates.language.vi": "Vietnamese",
  "tenants.language.ja": "Japanese",
  "emailTemplates.language.ja": "Japanese",
  "tenants.language.ko": "Korean",
  "emailTemplates.language.ko": "Korean",
  "tenants.language.zh": "Chinese",
  "emailTemplates.language.zh": "Chinese",
  "emailTemplates.event.userInvited": "Workspace invitation",
  "emailTemplates.event.emailVerification": "Email verification code",
  "emailTemplates.event.passwordReset": "Password reset code",
  "departments.includeAssigned":
    "Also show people in other departments (to transfer them)",
  "departments.currentlyIn": "In {name}",
  "departments.willTransfer":
    "{count} people will move to {name} and leave their current department.",
  "departments.membersAddedMoved":
    "{count} people added and {moved} transferred.",
  "departments.transfer": "Transfer to another department",
  "departments.transferTitle": "Transfer {person}",
  "departments.transferDescription":
    "A person is in one department at a time; they leave {name}.",
  "departments.transferTo": "Move to",
  "departments.chooseDepartment": "Choose a department",
  "departments.noOtherDepartments": "There is no other department yet.",
  "departments.transferFailed": "Could not transfer this person.",
  "departments.transferred": "{person} moved to {name}.",
  "tenants.members": "Members",
  "tenants.agents": "Agents",
  "tenants.domains": "Domains",
  "tenants.jobs": "Jobs",
  "tenants.deleteBlocked":
    "Deletion is blocked while related records exist: {members} members, {agents} agents, {domains} domains, {jobs} jobs.",
  "tenants.deleteTitle": "Delete tenant?",
  "tenants.deleteConfirm": "Delete {name} from this workspace?",
  "tenants.deleteReady": "No related records are attached to this workspace.",
  "tenants.invalidMetadata": "Metadata must be valid JSON.",
  "tenants.saved":
    "Tenant changes remain local until tenant management is enabled.",
  "tenants.updated": "Updated",
  "tenants.slugExists": "This slug is already in use.",
  "agents.knowledgeFiles": "Knowledge files",
  "agents.knowledgeDescription": "Add reference files used by this agent.",
  "agents.uploadFiles": "Upload files",
  "agents.fileTypes": "PDF, Word, PowerPoint, Markdown, TXT, and JSON",
  "agents.fileUploadApiNote":
    "Files are stored privately and indexed by Microsoft Foundry before they are searchable.",
  "agents.knowledgeArchived":
    "Archived agents cannot take knowledge files. Restore the agent to add files.",
  "agents.fileUploadQueued": "File uploaded. Foundry is indexing it now.",
  "agents.fileUploadFailed": "The file could not be uploaded.",
  "agents.fileListFailed": "Knowledge file status could not be loaded.",
  "agents.knowledgeDelete": "Remove",
  "agents.knowledgeDeleteNamed": "Remove {name} from the agent's knowledge",
  "agents.knowledgeDeleteTitle": "Remove knowledge file",
  "agents.knowledgeDeleteConfirm":
    "The agent will no longer search this file. A copy attached in a chat stays there.",
  "agents.knowledgeDeleteWhileIndexing":
    "Wait until indexing finishes to remove this file.",
  "agents.knowledgeDeleteFailed":
    "The file could not be removed from the agent's knowledge.",
  "agents.noFiles": "No knowledge files added.",
  "agents.fileStatusUploaded": "Uploaded",
  "agents.fileStatusQueued": "Queued",
  "agents.fileStatusIngesting": "Indexing",
  "agents.fileStatusIndexed": "Ready for chat",
  "agents.fileStatusFailed": "Indexing failed",
  "agents.fileStatusDeleted": "Deleted",
  "agents.fileFailure.upload":
    "Microsoft Foundry did not accept the file. An administrator needs to check Foundry's access, then upload the file again.",
  "agents.fileFailure.indexing":
    "Foundry could not read the file's content. Check the file, then upload it again.",
  "agents.fileFailure.timeout":
    "Indexing took too long. Upload the file again.",
  "agents.fileFailure.notConfigured":
    "The Microsoft Foundry connection is not configured. Contact your administrator.",
  "agents.fileFailure.storeNotReady":
    "The agent's knowledge store is not ready yet. Try again in a few minutes.",
  "agents.fileFailure.unsupportedAgent":
    "This kind of agent does not use knowledge files.",
  "agents.fileFailure.fileMissing":
    "The stored copy of the file was not found. Upload the file again.",
  "agents.fileFailure.unknown":
    "The file could not be indexed. Remove it, then upload it again.",
  "agents.viewFile": "View file",
  "agents.renameFile": "Rename file",
  "agents.deleteFile": "Remove file",
  "agents.fileName": "File name",
  "agents.fileQueued": "Local file",
  "notifications.title": "Notifications",
  "notifications.subtitle": "Updates and activity from your account.",
  "notifications.all": "All",
  "notifications.approvalRequestedTitle": "Approval requested: {summary}",
  "notifications.approvalRequestedBody":
    "{person} asked to run this in {pack}. Approve or reject it in the pack's Actions tab.",
  "notifications.approvalApprovedTitle": "Approved: {summary}",
  "notifications.approvalApprovedBody":
    "{person} approved your request in {pack}.",
  "notifications.approvalRejectedTitle": "Rejected: {summary}",
  "notifications.approvalRejectedBody":
    "{person} rejected your request in {pack}.",
  "notifications.unread": "Unread",
  "notifications.markAllRead": "Mark all read",
  "notifications.markRead": "Mark as read",
  "notifications.empty": "No notifications in this view.",
  "notifications.loadFailed": "We could not load notifications.",
  "notifications.welcomeTitle": "Welcome to Lumora",
  "notifications.welcomeBody":
    "Your account is ready. Start exploring your learning workspace.",
  "notifications.seeMore": "See more",
  "notifications.loadMore": "Load more",
  "notifications.showingCount": "Showing {loaded} of {total} notifications",
  "notifications.preferencesTitle": "Notification preferences",
  "notifications.preferencesDescription":
    "Choose which channels can receive future notifications.",
  "audit.title": "Audit logs",
  "audit.subtitle":
    "Review system activity and billing audit trails for this workspace.",
  "audit.loadFailed": "Could not load audit logs.",
  "audit.retry": "Retry",
  "audit.invalidDates": "The end date must not precede the start date.",
  "audit.source": "Log source",
  "audit.source.all": "All sources",
  "audit.source.system": "System audit",
  "audit.source.payment": "Payment audit",
  "audit.outcome": "Outcome",
  "audit.outcome.all": "All outcomes",
  "audit.outcome.succeeded": "Succeeded",
  "audit.outcome.failed": "Failed",
  "audit.outcome.denied": "Denied",
  "audit.outcome.pending": "Pending",
  "audit.search": "Search actor, action, entity, or correlation ID",
  "audit.dateFrom": "From date",
  "audit.dateTo": "To date",
  "audit.clearFilters": "Clear filters",
  "audit.systemCount": "System events",
  "audit.paymentCount": "Payment events",
  "audit.exceptionCount": "Failed or denied",
  "audit.timestamp": "Timestamp",
  "audit.actor": "Actor",
  "audit.action": "Action",
  "audit.entity": "Entity",
  "audit.result": "Outcome",
  "audit.correlation": "Correlation ID",
  "audit.details": "View details",
  "audit.noResults": "No audit entries match these filters.",
  "audit.systemActor": "System / anonymous",
  "audit.tenantId": "Tenant ID",
  "audit.userId": "User ID",
  "audit.entityType": "Entity type",
  "audit.entityId": "Entity ID",
  "audit.ipAddress": "IP address",
  "audit.userAgent": "User agent",
  "audit.metadata": "Metadata",
  "audit.paymentId": "Payment ID",
  "audit.idempotencyKey": "Idempotency key",
  "audit.fromStatus": "Previous status",
  "audit.toStatus": "New status",
  "audit.message": "Message",
  "audit.detailTitle": "Audit entry details",
  "audit.recordId": "Audit log ID",
  "audit.schemaSystem": "AuditLogEntity fields",
  "audit.schemaPayment": "PaymentAuditLogEntity fields",
  "audit.paymentStatus.pending": "Pending",
  "audit.paymentStatus.succeeded": "Succeeded",
  "audit.paymentStatus.failed": "Failed",
  "common.close": "Close",
  "nav.aiModels": "AI models",
  "aiModels.eyebrow": "AI OPERATIONS",
  "aiModels.title": "Model deployment catalog",
  "aiModels.subtitle":
    "Register existing Microsoft Foundry deployments so Agents can select them.",
  "aiModels.add": "Add deployment",
  "aiModels.loading": "Loading model deployments…",
  "aiModels.loadFailed": "We could not load model deployments.",
  "aiModels.retry": "Retry",
  "aiModels.empty":
    "No model deployments yet. Add the Foundry deployments configured in your AI project.",
  "aiModels.saved": "Model deployment saved.",
  "aiModels.saveFailed": "We could not save this model deployment.",
  "aiModels.statusSaved": "Model deployment status updated.",
  "aiModels.statusSaveFailed":
    "We could not change this model deployment status.",
  "aiModels.validationFailed": "Check the highlighted values and try again.",
  "aiModels.filters": "Catalog filters",
  "aiModels.filterDescription": "Filter the global Foundry deployment catalog.",
  "aiModels.count": "deployments",
  "aiModels.all": "All",
  "aiModels.allTypes": "All types",
  "aiModels.enabledFilter": "Enabled status",
  "aiModels.visibleToAdmins": "Visible to admins",
  "aiModels.visibleToUsers": "Visible to users",
  "aiModels.visible": "Visible",
  "aiModels.hidden": "Hidden",
  "aiModels.enabled": "Enabled",
  "aiModels.disabled": "Disabled",
  "aiModels.default": "Default",
  "aiModels.agentSelectable": "Agent chat model",
  "aiModels.systemInternal": "System / internal",
  "aiModels.view": "View details",
  "aiModels.enable": "Enable",
  "aiModels.disable": "Disable",
  "aiModels.yes": "Yes",
  "aiModels.no": "No",
  "aiModels.notAvailable": "Not available",
  "aiModels.adminsShort": "Admins",
  "aiModels.usersShort": "Users",
  "aiModels.name": "Name",
  "aiModels.displayName": "Display name",
  "aiModels.typeLabel": "Model type",
  "aiModels.provider": "Provider",
  "aiModels.modelName": "Model name",
  "aiModels.deploymentName": "Deployment name",
  "aiModels.deploymentNameHint":
    "Enter the exact name of the deployment already created in Microsoft Foundry.",
  "aiModels.region": "Region",
  "aiModels.version": "Version",
  "aiModels.modelAndDeployment": "Model / deployment",
  "aiModels.regionAndVersion": "Region / version",
  "aiModels.status": "Status",
  "aiModels.visibility": "Visibility",
  "aiModels.createdAt": "Created",
  "aiModels.updatedAt": "Updated",
  "aiModels.isDefault": "Default deployment",
  "aiModels.isEnabled": "Enabled",
  "aiModels.enabledManagedSeparately": "Enabled status is managed separately",
  "aiModels.identitySection": "Deployment identity",
  "aiModels.visibilitySection": "Status and visibility",
  "aiModels.metadataSection": "Catalog metadata",
  "aiModels.capabilities": "Capabilities",
  "aiModels.noCapabilities": "No capability flags",
  "aiModels.embeddingSystemHint":
    "Embedding deployments are internal/system models used for knowledge/RAG. They are not selectable as Agent chat models.",
  "aiModels.advancedOptions": "Advanced catalog options",
  "aiModels.optionalFields": "Optional catalog fields",
  "aiModels.maxInputTokens": "Max input tokens",
  "aiModels.maxOutputTokens": "Max output tokens",
  "aiModels.pricingMetadata": "Pricing metadata JSON",
  "aiModels.pricingAdvanced": "Advanced pricing metadata",
  "aiModels.pricingMetadataHint":
    "Optional advanced metadata. Add JSON pricing details only when needed; it is not required to register a deployment.",
  "aiModels.modelId": "Model ID",
  "aiModels.deployment": "Deployment",
  "aiModels.deploymentHint": "The exact deployment name in Microsoft Foundry.",
  "aiModels.reasoningEffort": "Reasoning effort",
  "aiModels.reasoningDefault": "Model default",
  "aiModels.reasoningClear": "Clear reasoning effort",
  "aiModels.reasoningHint":
    "For reasoning models only. When set, agents do not send a temperature.",
  "aiModels.reasoningWarning":
    "Each model accepts its own set of levels, and some do not work with an agent's tools: Minimal fails with Files and code or Web search. With a wrong level, chat only says the reply could not be completed. If unsure, keep the model default.",
  "aiModels.reasoningSummaryHint":
    "Show thinking summary: turn it on for reasoning models only. Another model may refuse the request, and chat then fails.",
  "aiModels.reasoning.None": "None",
  "aiModels.reasoning.Minimal": "Minimal",
  "aiModels.reasoning.Low": "Low",
  "aiModels.reasoning.Medium": "Medium",
  "aiModels.reasoning.High": "High",
  "aiModels.reasoning.XHigh": "Extra high",
  "aiModels.inputPrice": "Input (USD / 1M tokens)",
  "aiModels.cachedInputPrice": "Cached input (USD / 1M tokens)",
  "aiModels.outputPrice": "Output (USD / 1M tokens)",
  "aiModels.pricingSection": "Pricing",
  "aiModels.pricingHint":
    "Copy the prices from your provider's price list. They are used to estimate usage cost; cached input is charged at the input price when left empty.",
  "aiModels.priceRequired": "Enter the input and output prices.",
  "aiModels.priceInvalid":
    "Prices must be numbers from 0 to 10,000 with at most 8 decimals.",
  "aiModels.cachedAboveInput":
    "The cached input price cannot be higher than the input price.",
  "aiModels.priceColumn": "Price / 1M tokens",
  "aiModels.priceInOut": "In {input} · Out {output}",
  "aiModels.unpriced": "Not priced",
  "aiModels.statusSection": "Type and status",
  "aiModels.metadata": "Metadata JSON",
  "aiModels.metadataHint":
    "Optional JSON for extra capability flags. Keys, tokens, passwords and connection strings are rejected.",
  "aiModels.invalidJson": "Enter valid JSON.",
  "aiModels.secretsNotAllowed": "Secrets are not allowed in model metadata.",
  "aiModels.createTitle": "Add model deployment",
  "aiModels.createDescription":
    "Add a deployment that already exists in Microsoft Foundry so agents can use it.",
  "aiModels.editTitle": "Edit model deployment",
  "aiModels.editDescription":
    "Update the deployment's details and prices. Turn it on or off from the list.",
  "aiModels.detailsTitle": "AI model deployment details",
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
  "aiModels.type.realtimeAudio": "Voice (realtime)",
  "aiModels.type.moderation": "Moderation",
  "errors.forbiddenTitle": "Access denied",
  "errors.forbiddenDescription":
    "You do not have permission to view this page. If you think this is a mistake, contact your administrator.",
  "errors.notFoundTitle": "Page not found",
  "errors.notFoundDescription":
    "The page you are looking for does not exist or may have been moved.",
  "errors.maintenanceTitle": "Maintenance in progress",
  "errors.maintenanceDescription":
    "We are making a few improvements behind the scenes. Please check back shortly.",
  "errors.maintenanceStatusUnavailable":
    "System status is temporarily unavailable. Please try again.",
  "errors.retry": "Retry",
  "errors.backDashboard": "Back to dashboard",
  "errors.startedAt": "Started",
  "errors.estimatedEndAt": "Estimated end",
  "dashboard.welcome": "Welcome back, {name}",
  "dashboard.roles": "Your roles",
  "dashboard.retry": "Retry",
  "dashboard.more": "+{count} more",
  "dashboard.hint.total": "{count} in total",
  "dashboard.view.label": "Dashboard view",
  "dashboard.view.admin": "Administration",
  "dashboard.view.member": "My workspace",
  "dashboard.metric.agentsTotal": "Agents",
  "dashboard.metric.agentsHint": "{count} ready to chat",
  "dashboard.metric.agentsFailed": "{count} failed provisioning",
  "dashboard.metric.models": "Enabled AI models",
  "dashboard.metric.modelsHint": "of {total} deployments",
  "dashboard.metric.rolesHint": "{count} active",
  "dashboard.metric.audit": "Audit events",
  "dashboard.metric.auditAttention": "{count} failed or denied",
  "dashboard.metric.auditBreakdown": "{system} system · {payment} payment",
  "dashboard.agentStatus.title": "Agents by status",
  "dashboard.agentStatus.description": "Where every agent is in its lifecycle.",
  "dashboard.agentStatus.empty": "No agents yet",
  "dashboard.agentStatus.emptyHint":
    "Create an agent to follow its lifecycle here.",
  "dashboard.activity.description": "Latest system and payment audit entries.",
  "dashboard.activity.empty": "No activity yet",
  "dashboard.activity.emptyHint":
    "Audit entries appear here as people use the workspace.",
  "dashboard.users.description": "People with access to this workspace.",
  "dashboard.users.empty": "No users to show yet.",
  "dashboard.tenants.description": "Workspaces you can administer.",
  "dashboard.tenants.empty": "No tenants to show yet.",
  "dashboard.notifications.description": "The latest updates for your account.",
  "dashboard.chat.title": "Talk to an agent",
  "dashboard.chat.description":
    "Start a conversation with an agent that is ready to chat.",
  "dashboard.chat.start": "Start chat",
  "dashboard.chat.metric": "Agents to chat with",
  "users.views": "User views",
  "users.view.accounts": "All users",
  "nav.ontology": "Ontology",
  "agents.ontology": "Data this agent can read (ontology)",
  "agents.ontologyDescription":
    "Choose the ontologies the agent answers data questions from. It only reads; any change needs a person to confirm.",
  "agents.ontologyVersion": "Version",
  "agents.ontologyLatest": "Latest published",
  "agents.ontologyLoadFailed":
    "Ontologies could not be loaded. Saving keeps the current ones.",
  "agents.actionTypes": "Actions the agent may propose",
  "agents.actionTypesHint":
    "Used when the agent may propose actions. A person still confirms every proposal.",
  "agents.actionTypesAll": "All actions of this ontology",
  "agents.actionTypesLoadFailed":
    "The pack's action types could not be loaded. Saving keeps the current choice.",
  "agents.ontologyUnavailable": "{name} (not available to you)",
  "ontology.title": "Ontology",
  "ontology.area.label": "Ontology area",
  "ontology.area.ontologies": "Ontologies",
  "ontology.area.ontology": "Ontology",
  "ontology.area.objectsDescription":
    "Browse the objects of a published ontology, as agents read them.",
  "ontology.area.actionsDescription":
    "Run the action types of a published ontology, approve requests and review the action log.",
  "ontology.area.automationsDescription":
    "Automations that run actions or call out when objects change, and the integrations they use.",
  "ontology.area.noPublishedPacks":
    "No published ontology yet. Publish one from its Versions page.",
  "ontology.editPack": "Edit ontology",
  "ontology.visibility.private": "Private",
  "ontology.visibility.shared": "Shared",
  "ontology.moreActions": "More actions",
  "ontology.list.title": "Ontology list",
  "ontology.list.search": "Search ontologies…",
  "ontology.list.name": "Name",
  "ontology.list.noMatch": "No ontology matches the search.",
  "ontology.description.page":
    "An ontology describes your data (customers, orders, members…) so agents can answer questions about it. Open one to see its data, structure and the agents that use it.",
  "ontology.description": "Description",
  "ontology.loading": "Loading…",
  "ontology.loadFailed": "The ontology could not be loaded.",
  "ontology.saveFailed": "The change could not be saved.",
  "ontology.retry": "Retry",
  "ontology.close": "Close",
  "ontology.role.viewer": "Viewer",
  "ontology.role.editor": "Editor",
  "ontology.role.owner": "Owner",
  "ontology.newPack": "New pack",
  "ontology.newPackHint":
    "A pack starts with an empty draft version. Add definitions, then publish.",
  "ontology.packApiNameHint":
    "Letters, digits and underscores, starting with a letter. It cannot change later. Example: Estimates_Demo.",
  "ontology.noPacks": "No ontologies yet.",
  "ontology.lumora.title": "Lumora default",
  "ontology.lumora.hint":
    "This ontology ships with Lumora. Customize it freely: Lumora's updates keep your changes, and you can restore the default at any time.",
  "ontology.lumora.follows":
    "It follows Lumora's default; new versions from Lumora are applied automatically.",
  "ontology.lumora.customized": "{count} item(s) differ from Lumora's default.",
  "ontology.lumora.restore": "Restore",
  "ontology.lumora.restoreAll": "Restore all",
  "ontology.lumora.restored":
    "Restored in draft v{number}. Publish it to use it.",
  "ontology.lumora.restoredAll":
    "Lumora's default restored in draft v{number}. Publish it to use it.",
  "ontology.lumora.updateAvailable": "Lumora has an update ({count} item(s)).",
  "ontology.lumora.apply": "Apply update",
  "ontology.lumora.applyHint":
    "Your changes are kept. Where you and Lumora changed the same item, yours is kept and listed for review. The result is a draft you publish.",
  "ontology.lumora.applied":
    "Update merged into draft v{number}. Review it, then publish.",
  "ontology.lumora.conflicts":
    "{count} item(s) were changed by both you and Lumora; yours were kept. Check them before publishing.",
  "ontology.lumora.change.added": "Added",
  "ontology.lumora.change.changed": "Changed",
  "ontology.lumora.change.removed": "Removed",
  "ontology.lumora.item.spec": "Operational spec",
  "ontology.lumora.item.imports": "Imported ontologies",
  "ontology.lumora.draftNote":
    "A draft is open: this compares the draft with the default until you publish or discard it.",
  "ontology.pack.tab.overview": "Overview",
  "ontology.pack.tab.data": "Data",
  "ontology.pack.tab.structure": "Structure",
  "ontology.pack.tab.advanced": "Advanced",
  "ontology.pack.advanced.sources": "Data sources",
  "ontology.pack.advanced.more": "Functions & spec",
  "ontology.pack.viewingDraft": "Showing draft v{number}",
  "ontology.pack.viewingVersion": "Showing v{number}",
  "ontology.pack.noDescription": "No description yet.",
  "ontology.pack.overview.status": "Status",
  "ontology.pack.overview.published":
    "Agents read version {number} (published {date}).",
  "ontology.pack.overview.notPublished":
    "Not published yet: agents cannot read it until you publish.",
  "ontology.pack.overview.draft":
    "Draft v{number} has changes that agents do not see yet.",
  "ontology.pack.overview.startEditing": "Edit (new draft)",
  "ontology.pack.overview.agents": "Agents reading this ontology",
  "ontology.pack.overview.noAgents":
    "No agent reads it yet. Choose it in an agent's Functions & ontology tab.",
  "ontology.pack.overview.types": "What agents can answer about ({count})",
  "ontology.pack.overview.noTypes":
    "Nothing yet. Create it from a database, or upload a model in Advanced › Data sources.",
  "ontology.pack.overview.fields": "{count} fields",
  "ontology.pack.overview.seeData": "See the data",
  "ontology.pack.overview.seeStructure": "Structure",
  "ontology.pack.overview.sources": "Read from:",
  "ontology.pack.source.database": "Database",
  "ontology.pack.source.file": "Uploaded files",
  "ontology.pack.source.lumora": "Lumora",
  "ontology.pack.source.connector": "Connector",
  "ontology.pack.source.native": "Entered in Lumora",
  "ontology.list.showArchived": "Show archived ({count})",
  "agents.ontologyNeedsQuery":
    "This agent cannot read any data yet: Object query is off.",
  "agents.ontologyEnableQuery": "Turn on Object query",
  "agents.ontologyImports": "+ {name}",
  "agents.ontologyNoTypes": "This ontology has no data types yet.",
  "agents.ontologyEmpty": "No ontology is shared with you yet.",
  "agents.ontologyConflict": "These ontologies cannot be used together:",
  "agents.ontologyTruncated":
    "There is more description than the model has room for. The agent receives only part of: {names}.",
  "agents.ontologyAccessNote":
    "People chatting see only the data of ontologies shared with them (administrators see all).",
  "agents.ontologyAccessLink": "Share in Ontology",
  "ontology.database.button": "From a database",
  "ontology.database.title": "Create an ontology from a database",
  "ontology.database.hint":
    "Choose the tables to describe. Lumora creates a draft with one object type per table, links from foreign keys and the queries; columns that look like secrets are left out. Rename and describe them before you publish.",
  "ontology.database.none":
    "No database is configured for this organization. An administrator adds one in the server configuration (OntologyDatabases).",
  "ontology.database.database": "Database",
  "ontology.database.tables": "Tables",
  "ontology.database.chosen": "{count} chosen",
  "ontology.database.columns": "{count} columns",
  "ontology.database.sensitive":
    "{count} column(s) that look like secrets are left out",
  "ontology.database.schemaFailed": "The database's tables could not be read.",
  "ontology.database.failed": "The ontology could not be created.",
  "ontology.database.create": "Create draft",
  "ontology.system.badge": "Lumora",
  "ontology.system.hint":
    "Ships with Lumora and reads Lumora's own records live. It cannot be changed here; import it into your own ontology to build on it.",
  "ontology.imports.title": "Imported ontologies",
  "ontology.imports.hint":
    "Their object types and links are read with this ontology and you can link to them; they are not copied and cannot be changed here. At most 5.",
  "ontology.imports.saved": "Imports saved. Validate the draft to check them.",
  "ontology.imports.none": "No other published ontology to import.",
  "ontology.column.published": "Published",
  "ontology.column.sharedWith": "Shared with",
  "ontology.sharing.none": "Not shared",
  "ontology.sharing.one": "1 person",
  "ontology.sharing.many": "{count} people",
  "ontology.sharing.departmentMany": "{count} departments",
  "ontology.sharing.departmentOne": "1 department",
  "ontology.column.details": "Details",
  "ontology.column.actions": "Actions",
  "ontology.notPublished": "Not published",
  "ontology.versionLabel": "v{number}",
  "ontology.import": "Import",
  "ontology.importTitle": "Import an ontology pack",
  "ontology.importDescription":
    "Import a lumora.ontology/v1 file. It becomes a new draft version; published versions never change.",
  "ontology.ontologyFile": "Ontology file (JSON)",
  "ontology.mappingFile": "Mapping file (optional, JSON)",
  "ontology.fileInvalid": "The file is not a JSON object.",
  "ontology.fileTooLarge": "The file is larger than 2 MB.",
  "ontology.importFailed": "The pack could not be imported.",
  "ontology.imported": "Imported as draft version {number}.",
  "ontology.openPack": "Open pack",
  "ontology.backToOntology": "Ontology",
  "ontology.version": "Version",
  "ontology.noVersions": "This pack has no versions. Start a draft.",
  "ontology.status.draft": "Draft",
  "ontology.status.published": "Published",
  "ontology.status.archived": "Archived",
  "ontology.newDraft": "New draft",
  "ontology.validate": "Validate",
  "ontology.publish": "Publish",
  "ontology.published": "Version {number} is published.",
  "ontology.publishConfirmTitle": "Publish version {number}?",
  "ontology.publishConfirmDescription":
    "A published version can no longer change. Agents that follow the latest version use it from their next reply.",
  "ontology.discardDraft": "Discard draft",
  "ontology.discardConfirmTitle": "Discard this draft?",
  "ontology.discardConfirmDescription":
    "Its changes are deleted. Published versions are not affected.",
  "ontology.export": "Export",
  "ontology.archivePack": "Archive pack",
  "ontology.archived": "The pack is archived.",
  "ontology.purgePack": "Delete pack data",
  "ontology.purgeConfirmTitle": "Delete this pack's data?",
  "ontology.purgeConfirmDescription":
    "Its uploaded files, objects, edits and proposals are deleted for good. The definitions and the action log stay. Agents must use another pack first.",
  "ontology.purged":
    "Deleted {files} file(s) and {objects} object(s). The definitions and the action log are kept.",
  "ontology.archiveConfirmTitle": "Archive this pack?",
  "ontology.archiveConfirmDescription":
    "Agents keep their selected version, but the pack can no longer be edited or selected.",
  "ontology.readOnlyPublished":
    "Published versions are read-only. Start a new draft to make changes.",
  "ontology.readOnlyRole":
    "You can view this pack. Editors change drafts; owners publish.",
  "ontology.readOnlyArchived": "This pack is archived and read-only.",
  "ontology.tab.overview": "Overview",
  "ontology.tab.data": "Data",
  "ontology.tab.objects": "Objects",
  "ontology.tab.actions": "Actions",
  "ontology.actions.title": "Actions",
  "ontology.actions.viewOnly":
    "Running actions needs the Editor role on this ontology.",
  "ontology.actions.run": "Run action",
  "ontology.actions.request": "Request approval",
  "ontology.actions.approvalHint":
    "An owner of the ontology approves it before anything changes.",
  "ontology.actions.revertibleHint":
    "It is logged and can be reverted from the Actions tab.",
  "ontology.actions.finalHint": "It is logged and cannot be reverted.",
  "ontology.actions.optional": "(optional)",
  "ontology.actions.choose": "Choose…",
  "ontology.actions.keyOf": "Key of a {type}",
  "ontology.actions.required": "Required.",
  "ontology.actions.notNumber": "Enter a number.",
  "ontology.actions.failed": "The action could not be completed.",
  "ontology.actions.applied": "Applied: {summary}.",
  "ontology.actions.requested":
    "Requested: {summary}. An owner of the ontology approves it on the Actions page.",
  "ontology.actions.pendingTitle": "Pending approvals",
  "ontology.actions.pendingHint":
    "Actions people asked to run that need an ontology owner's approval. Owners approve or reject; requesters can withdraw.",
  "ontology.actions.noPending": "No approvals are waiting.",
  "ontology.actions.approvalRequest": "Approval request",
  "ontology.actions.requestedBy": "Requested by {name}.",
  "ontology.actions.approved": "Approved: {summary}.",
  "ontology.actions.rejected": "Rejected: {summary}.",
  "ontology.actions.logTitle": "Action log",
  "ontology.actions.logHint":
    "Every applied action and revert, newest first, with the values before and after.",
  "ontology.actions.refreshLog": "Refresh the action log",
  "ontology.actions.noLog": "No actions have run yet.",
  "ontology.actions.column.changes": "Changes",
  "ontology.actions.kind.Revert": "Revert",
  "ontology.actions.reverted": "Reverted",
  "ontology.actions.byAgent": "Agent",
  "ontology.actions.operation.Created": "created",
  "ontology.actions.operation.Modified": "modified",
  "ontology.actions.operation.Deleted": "deleted",
  "ontology.actions.someone": "Someone with access",
  "ontology.actions.approvedBy": "Approved by {name}",
  "ontology.actions.revert": "Revert",
  "ontology.actions.revertTitle": "Revert “{summary}”?",
  "ontology.actions.revertDescription":
    "The objects get back the values they had before this action. This only works if nothing changed them since; the revert is logged too.",
  "ontology.actions.revertedNotice": "Reverted: {summary}.",
  "ontology.actions.logPages": "Action log pages",
  "ontology.actions.newer": "Newer",
  "ontology.actions.older": "Older",
  "ontology.actions.status.Pending": "Pending",
  "ontology.actions.status.Applied": "Applied",
  "ontology.actions.status.Rejected": "Rejected",
  "ontology.actions.status.Expired": "Expired",
  "ontology.actions.status.Failed": "Failed",
  "ontology.actions.status.Cancelled": "Cancelled",
  "ontology.field.foreignKey": "Foreign key",
  "ontology.foreignKeyHint":
    "The target type's property that holds the source object's key. Needed to follow the link.",
  "ontology.noForeignKey": "None",
  "ontology.data.title": "Source files",
  "ontology.data.hint":
    "Upload the Excel or CSV files that the published datasources read. Each upload replaces the file with the same name and is indexed at once.",
  "ontology.data.upload": "Upload file",
  "ontology.data.uploading": "Uploading…",
  "ontology.data.uploaded":
    "{name} indexed: {objects} objects, {errors} row errors.",
  "ontology.data.uploadedWithErrors":
    "{name} could not be indexed ({errors} errors).",
  "ontology.data.uploadFailed": "The file could not be uploaded.",
  "ontology.data.reindex": "Re-index",
  "ontology.data.reindexed":
    "{name} re-indexed: {objects} objects, {errors} row errors.",
  "ontology.data.deleted": "{name} and its objects were deleted.",
  "ontology.data.deleteTitle": "Delete {name}?",
  "ontology.data.deleteDescription":
    "The file and every object indexed from it are deleted. Agents can no longer read them.",
  "ontology.data.noPublished":
    "Publish a version first; files are indexed with the latest published version.",
  "ontology.data.expected": "Files the published version expects",
  "ontology.data.present": "Uploaded",
  "ontology.data.missing": "Missing",
  "ontology.data.empty": "No source files yet.",
  "ontology.data.file": "File",
  "ontology.data.status": "Status",
  "ontology.data.objects": "Objects",
  "ontology.data.errors": "Row errors",
  "ontology.data.indexedAt": "Indexed",
  "ontology.data.showErrors": "Show {count} errors",
  "ontology.data.moreErrors": "{count} more errors are not shown.",
  "ontology.data.row": "row {row}",
  "ontology.data.problem.type": "Only .xlsx and .csv files can be uploaded.",
  "ontology.data.problem.size": "The file is larger than 10 MB.",
  "ontology.data.problem.empty": "The file is empty.",
  "ontology.data.statusValue.Uploaded": "Uploaded",
  "ontology.data.statusValue.Indexed": "Indexed",
  "ontology.data.statusValue.Failed": "Failed",
  "ontology.data.statusValue.Queued": "Queued",
  "ontology.data.statusValue.Indexing": "Indexing…",
  "ontology.data.queued":
    "{name} is uploaded. It is large, so it is indexed in the background; this list updates when it is done.",
  "ontology.objects.title": "Records",
  "ontology.objects.hint":
    "Objects are read with published version v{number}, as agents read them.",
  "ontology.objects.noTypes": "The published version has no object types.",
  "ontology.objects.activeFilters": "Active filters",
  "ontology.objects.removeFilter": "Remove filter on {name}",
  "ontology.objects.addFilter": "Add filter",
  "ontology.objects.property": "Property",
  "ontology.objects.operator": "Operator",
  "ontology.objects.value": "Value",
  "ontology.objects.inPlaceholder": "a, b, c",
  "ontology.objects.badValue": "The value does not fit a {type} property.",
  "ontology.objects.sortBy": "Sort by",
  "ontology.objects.sortDefault": "Key (default)",
  "ontology.objects.ascending": "Ascending",
  "ontology.objects.descending": "Descending",
  "ontology.objects.refresh": "Refresh objects",
  "ontology.objects.empty":
    "No objects yet. Upload the source files in the Data tab.",
  "ontology.objects.noMatches": "No objects match the filters.",
  "ontology.objects.sortedTruncated":
    "Only the first results are shown; narrow the filters to see others.",
  "ontology.objects.pages": "Object pages",
  "ontology.objects.page": "Page {number}",
  "ontology.objects.previous": "Previous",
  "ontology.objects.next": "Next",
  "ontology.objects.links": "Links",
  "ontology.objects.noLinked": "No linked objects.",
  "ontology.objects.unknownType":
    "This object type is not in the published version.",
  "ontology.operator.Equals": "equals",
  "ontology.operator.NotEquals": "does not equal",
  "ontology.operator.GreaterThan": "greater than",
  "ontology.operator.GreaterOrEqual": "at least",
  "ontology.operator.LessThan": "less than",
  "ontology.operator.LessOrEqual": "at most",
  "ontology.operator.Contains": "contains",
  "ontology.operator.In": "is one of",
  "ontology.operator.IsNull": "is empty",
  "ontology.operator.IsNotNull": "is not empty",
  "ontology.kind.objectType": "Object types",
  "ontology.kind.linkType": "Link types",
  "ontology.kind.valueType": "Value types",
  "ontology.kind.actionType": "Action types",
  "ontology.kind.function": "Functions",
  "ontology.kind.datasource": "Datasources",
  "ontology.addKind": "Add to {kind}",
  "ontology.emptyKind": "Nothing here yet.",
  "ontology.edit": "Edit",
  "ontology.view": "View",
  "ontology.delete": "Delete",
  "ontology.deleteConfirmTitle": "Delete {name}?",
  "ontology.deleteConfirmDescription":
    "It is removed from this draft. Run Validate to find definitions that referred to it.",
  "ontology.spec": "Operational spec",
  "ontology.specHint":
    "Markdown that explains the workflows this pack supports. Agents read it as reference data.",
  "ontology.write": "Write",
  "ontology.preview": "Preview",
  "ontology.saveSpec": "Save spec",
  "ontology.specSaved": "Saved.",
  "ontology.emptySpec": "No operational spec.",
  "ontology.issuesNone": "No errors. This version can be published.",
  "ontology.issuesErrors": "{count} error(s) must be fixed before publishing.",
  "ontology.severity.error": "Error",
  "ontology.severity.warning": "Warning",
  "ontology.definitionHint":
    "Changes are checked when you save; references between definitions are checked by Validate.",
  "ontology.readOnlyDefinition": "Read-only: this version cannot be changed.",
  "ontology.field.apiName": "API name",
  "ontology.field.displayName": "Display name",
  "ontology.field.pluralDisplayName": "Plural name",
  "ontology.field.properties": "Properties",
  "ontology.field.type": "Type",
  "ontology.field.required": "Required",
  "ontology.field.list": "List",
  "ontology.field.primaryKey": "Primary key",
  "ontology.primaryKeyHint":
    "A required, single string or integer property that identifies each object.",
  "ontology.field.titleProperty": "Title property",
  "ontology.addProperty": "Add property",
  "ontology.removeProperty": "Remove property",
  "ontology.field.baseType": "Base type",
  "ontology.field.pattern": "Pattern (regular expression)",
  "ontology.field.minimum": "Minimum",
  "ontology.field.maximum": "Maximum",
  "ontology.field.allowedValues": "Allowed values (one per line)",
  "ontology.field.cardinality": "Cardinality",
  "ontology.field.source": "From",
  "ontology.field.target": "To",
  "ontology.field.objectType": "Data type",
  "ontology.field.sideName": "Link name",
  "ontology.sideNameHint":
    "How this side names the link, for example projects on office.",
  "ontology.field.sideLabel": "Link label",
  "ontology.field.through": "Join type",
  "ontology.throughHint":
    "A many-to-many link is followed through an object type whose objects pair a source key with a target key.",
  "ontology.noThrough": "None (cannot be followed)",
  "ontology.field.throughSourceKey": "Source key property",
  "ontology.field.throughTargetKey": "Target key property",
  "ontology.field.json": "Definition (JSON)",
  "ontology.jsonHint":
    "Edit the definition as JSON in the lumora.ontology/v1 format. It is validated when you save.",
  "ontology.jsonInvalid": "The definition is not a valid JSON object.",
  "ontology.kind.interface": "Interfaces",
  "ontology.kind.automation": "Automations",
  "ontology.tab.automations": "Automations",
  "ontology.automations.title": "Automations",
  "ontology.automations.hint":
    "Automations of the published version. Each run works for the person who published it and is checked again before it runs.",
  "ontology.automations.none": "The published version has no automations.",
  "ontology.automations.name": "Automation",
  "ontology.automations.trigger": "Trigger",
  "ontology.automations.effect": "Effect",
  "ontology.automations.nextRun": "Next run (local time)",
  "ontology.automations.off": "Off",
  "ontology.automations.runNow": "Run now",
  "ontology.automations.queued":
    "{name} is queued; the run log updates when it finishes.",
  "ontology.automations.failed": "The automation could not be started.",
  "ontology.automations.runs": "Run log",
  "ontology.automations.noRuns": "No runs yet.",
  "ontology.automations.when": "When",
  "ontology.automations.cause": "Started by",
  "ontology.automations.status": "Status",
  "ontology.automations.detail": "Details",
  "ontology.automations.scheduledFor": "Schedule {time}",
  "ontology.automations.depth": "chain step {depth}",
  "ontology.automations.attempts": "{count} attempts",
  "ontology.automations.trigger.Schedule": "Schedule",
  "ontology.automations.trigger.ObjectChanged": "Object changed",
  "ontology.automations.trigger.ActionApplied": "Action applied",
  "ontology.automations.effect.RunAction": "Run an action",
  "ontology.automations.effect.Notify": "Notify",
  "ontology.automations.effect.Webhook": "Call a webhook",
  "ontology.automations.effect.RunAgent": "Run an agent",
  "ontology.automations.effect.SendSessionEvent":
    "Send an event to an agent session",
  "ontology.agentEffect.title": "Agent effect",
  "ontology.agentEffect.hint":
    "Run an agent, or send an event to the session an automation started with it. Use in automation writes the effect into the JSON below; check it, then save.",
  "ontology.agentEffect.agent": "Agent",
  "ontology.agentEffect.chooseAgent": "Choose an agent",
  "ontology.agentEffect.needsInitialMessage":
    "This agent has no initial message; add one in its session setup before an automation runs it.",
  "ontology.agentEffect.noInputs": "This agent takes no inputs.",
  "ontology.agentEffect.valueHint": "$object.property, $object, $today or text",
  "ontology.agentEffect.message": "Event",
  "ontology.agentEffect.messageHint":
    "What happened; {object} is replaced by the object's title",
  "ontology.agentEffect.session": "Session (optional)",
  "ontology.agentEffect.sessionHint":
    "$object.property holding the session id; empty: the newest open session",
  "ontology.agentEffect.apply": "Use in automation",
  "ontology.automations.status.Queued": "Queued",
  "ontology.automations.status.Running": "Running",
  "ontology.automations.status.Succeeded": "Succeeded",
  "ontology.automations.status.Failed": "Failed",
  "ontology.automations.status.Skipped": "Skipped",
  "ontology.connectors.title": "Connected data",
  "ontology.connectors.hint":
    "Object types read from the tenant's connectors. They sync after each publish and every hour.",
  "ontology.connectors.syncNow": "Sync now",
  "ontology.connectors.failed": "The sync could not be started.",
  "ontology.connectors.source": "Connector / path",
  "ontology.connectors.objects": "Objects",
  "ontology.connectors.errors": "{count} skipped",
  "ontology.connectors.synced": "Last sync",
  "ontology.connectors.olderVersion": "from an earlier version",
  "ontology.connectors.status.Queued": "Queued",
  "ontology.connectors.status.Indexing": "Syncing",
  "ontology.connectors.status.Indexed": "Synced",
  "ontology.connectors.status.Failed": "Failed",
  "ontology.connectors.status.Uploaded": "Waiting",
  "ontology.integrations.title": "Integrations",
  "ontology.integrations.description":
    "Where automations and connectors may call. Credentials are configuration keys kept in Key Vault, never values.",
  "ontology.integrations.failed": "The change could not be saved.",
  "ontology.integrations.hosts": "Allowed hosts",
  "ontology.integrations.hostsHint":
    "Only these hosts can be called, over HTTPS (HTTP only for localhost). Removing a host stops its webhooks and connectors at once.",
  "ontology.integrations.noHosts": "No hosts are allowed yet.",
  "ontology.integrations.host": "Host",
  "ontology.integrations.addHost": "Allow host",
  "ontology.integrations.remove": "Remove {name}",
  "ontology.integrations.webhooks": "Webhooks",
  "ontology.integrations.webhooksHint":
    "Automations call a webhook by its name. Each call is signed (X-Lumora-Signature) with the webhook's secret.",
  "ontology.integrations.noWebhooks": "No webhooks yet.",
  "ontology.integrations.name": "Name",
  "ontology.integrations.url": "URL",
  "ontology.integrations.addWebhook": "Add webhook",
  "ontology.integrations.secretOnce":
    "Signing secret for {name}. Copy it now: it is not shown again.",
  "ontology.integrations.copySecret": "Copy signing secret",
  "ontology.integrations.connectors": "Connectors",
  "ontology.integrations.connectorsHint":
    "Read-only REST services that External object types read from (GET, JSON).",
  "ontology.integrations.noConnectors": "No connectors yet.",
  "ontology.integrations.baseUrl": "Base URL",
  "ontology.integrations.credentialHeader": "Credential header (optional)",
  "ontology.integrations.credentialReference":
    "Credential configuration key (optional)",
  "ontology.integrations.addConnector": "Add connector",
  "ontology.integrations.credentialSet": "Credential configured",
  "ontology.integrations.credentialMissing": "Credential missing",
  "agents.evaluations.open": "Evaluations",
  "agents.evaluations.failed": "The evaluation change could not be saved.",
  "agents.evaluations.newSuite": "New suite",
  "agents.evaluations.noSuites":
    "No suites yet. Add one to start measuring the agent.",
  "agents.evaluations.noCases": "No cases yet.",
  "agents.evaluations.question": "Question",
  "agents.evaluations.expectedFunctions": "Functions the agent must call",
  "agents.evaluations.phrases":
    "Phrases the answer must contain (comma-separated)",
  "agents.evaluations.rubric": "Rubric",
  "agents.evaluations.addCase": "Add case",
  "agents.evaluations.deleteCase": "Delete case {number}",
  "agents.evaluations.fromRun": "From a chat",
  "agents.evaluations.runs": "Runs",
  "agents.evaluations.models": "Models",
  "agents.evaluations.run": "Run suite",
  "agents.evaluations.noRuns": "No runs yet.",
  "agents.evaluations.passed": "{passed} of {total} passed",
  "agents.evaluations.showResults": "Show results",
  "agents.evaluations.hideResults": "Hide results",
  "agents.evaluations.waiting": "Results appear as each case finishes.",
  "agents.evaluations.model": "Model",
  "agents.evaluations.result": "Result",
  "agents.evaluations.checks": "Checks",
  "agents.evaluations.answer": "Answer",
  "agents.evaluations.pass": "Pass",
  "agents.evaluations.fail": "Fail",
  "agents.evaluations.status.Queued": "Queued",
  "agents.evaluations.status.Running": "Running",
  "agents.evaluations.status.Completed": "Completed",
  "agents.evaluations.status.Failed": "Failed",
  "agents.evaluations.status.Cancelled": "Cancelled",
  "chat.previewText": "Preview text",
  "chat.previewTextHint":
    "Text extracted from the file. Layout, images and scanned pages are not shown.",
  "chat.textLoading": "Loading the text…",
  "chat.textFailed": "This file has no text to preview.",
  "chat.textTruncated":
    "Only the beginning is shown; download the file for the rest.",
  "ontology.integrations.rotate": "Rotate the signing secret of {name}",
  "ontology.integrations.oauthHint":
    "For OAuth 2.0 client credentials, set the header to OAuth2 and the reference to a configuration section with TokenUrl, ClientId, ClientSecret and optional Scope.",
  "agents.evaluations.schedule": "Schedule (UTC cron)",
  "agents.evaluations.saveSchedule": "Save schedule",
  "agents.evaluations.clearSchedule": "Clear schedule",
  "agents.evaluations.scheduleHint":
    "Choose models above and a cron such as 0 6 * * 1 to run the suite automatically.",
  "agents.evaluations.scheduled": "Runs on {cron}; next run {time}.",
  "agents.evaluations.compareRun": "Compare the run of {time}",
  "agents.evaluations.comparison": "Comparison",
  "agents.evaluations.before": "Earlier run",
  "agents.evaluations.after": "Later run",
  "agents.evaluations.change": "Change",
  "ontology.menu": "Ontology sections",
  "ontology.menu.group.model": "Data model",
  "ontology.menu.group.release": "Governance and release",
  "ontology.advanced.hint":
    "What the uploaded model cannot describe: action types, functions, interfaces, automations, the operational spec and source files for File bindings.",
  "ontology.model.objectTypes": "Data types",
  "ontology.model.properties": "Fields",
  "ontology.model.propertiesShort": "Properties",
  "ontology.model.linkTypes": "Links",
  "ontology.model.valueTypes": "Value lists",
  "ontology.model.model": "Diagram",
  "ontology.model.lineage": "Lineage",
  "ontology.model.name": "Name",
  "ontology.model.status": "Status",
  "ontology.model.group": "Group",
  "ontology.model.description": "Description",
  "ontology.model.datasource": "Datasource",
  "ontology.model.type": "Type",
  "ontology.model.unitSource": "Unit · source",
  "ontology.model.backingColumn": "Backing column",
  "ontology.model.sourceTarget": "Source → Target",
  "ontology.model.pointsTo": "points to",
  "ontology.model.keyColumn": "Key property",
  "ontology.model.notFollowable": "No key mapped",
  "ontology.model.valueType": "Value type",
  "ontology.model.constraints": "Constraints",
  "ontology.model.usedBy": "Used by",
  "ontology.model.valueTypesHint":
    "A value type is a base type plus constraints (such as a code list) that several properties share by name.",
  "ontology.model.searchTypes": "Search object types…",
  "ontology.model.searchProperties": "Search properties…",
  "ontology.model.searchLinks": "Search link types…",
  "ontology.model.noModel": "No model yet",
  "ontology.model.noModelDescription":
    "Create one from a database on the Ontology page, or upload a model (.ttl) in Advanced › Data sources.",
  "ontology.model.noLinks": "No link types",
  "ontology.model.noLinksDescription":
    "Links come from the model's object properties.",
  "ontology.model.noValueTypes": "No value types yet",
  "ontology.model.noValueTypesDescription":
    "Code lists in the model (SKOS concept schemes) become value types.",
  "ontology.model.noMapping": "No mapping file",
  "ontology.model.noMappingDescription":
    "This model defines {count} object types, but no R2RML mapping file has been uploaded, so nothing says which table or column feeds them.",
  "ontology.model.uploadInSettings": "Upload it above",
  "ontology.model.lineageSummary":
    "{bound} of {total} object types are bound to data.",
  "ontology.model.mainQuery": "main query",
  "ontology.model.extraQuery": "additional columns",
  "ontology.model.tables": "Tables",
  "ontology.model.key": "Key",
  "ontology.model.showQuery": "Show SQL",
  "ontology.model.noDatasource": "No datasource",
  "ontology.model.bound": "Bound to data",
  "ontology.model.otherNames": "Other names",
  "ontology.model.links": "Links",
  "ontology.model.statusActive": "Active",
  "ontology.model.statusExperimental": "Experimental",
  "ontology.model.statusDeprecated": "Deprecated",
  "ontology.model.zoomIn": "Zoom in",
  "ontology.model.zoomOut": "Zoom out",
  "ontology.model.reset": "Reset layout",
  "ontology.model.colourBy": "Colour by",
  "ontology.model.canvasLabel":
    "Model canvas: {types} object types and {links} links",
  "ontology.model.nodeCounts": "{properties} properties · {links} links",
  "ontology.model.unboundCount": "No datasource: {count}",
  "ontology.model.fit": "Fit to view",
  "ontology.model.typesAndLinks": "Object types and their links · {count}",
  "ontology.model.typeSummary":
    "Data properties: {properties} · Object links: {links} · {datasource}",
  "ontology.model.sameForAll":
    "Every type has the same {by}, so colour cannot separate them.",
  "ontology.model.details": "Object type details",
  "ontology.model.closeDetails": "Close details",
  "ontology.model.seeAllProperties": "See all properties ({count})",
  "ontology.model.fewerProperties": "Show fewer",
  "ontology.policies.title": "Row & field access",
  "ontology.policies.hint":
    "Policies are part of the working model: they take effect after the version is published.",
  "ontology.policies.create": "Create policy",
  "ontology.policies.empty": "No policies yet",
  "ontology.policies.emptyDescription":
    "Create a row policy or a property mask. It takes effect after the next version is published.",
  "ontology.policies.kind": "Kind",
  "ontology.policies.appliesTo": "Applies to",
  "ontology.policies.rule": "Rule",
  "ontology.policies.rowPolicy": "Row policy",
  "ontology.policies.propertyMask": "Property mask",
  "ontology.policies.allRows": "all rows",
  "ontology.policies.readOnly":
    "Policies are edited in the working model by its editors.",
  "ontology.policies.dialogHint":
    "A row policy shows only the matching objects; a property mask hides properties from roles that are not listed.",
  "ontology.policies.property": "Property",
  "ontology.policies.chooseProperty": "Choose a property",
  "ontology.policies.operator": "Operator",
  "ontology.policies.value": "Value",
  "ontology.policies.valueHint":
    "Use $user.email or $user.id for the person reading; separate several values with commas for In.",
  "ontology.policies.allRowsRoles": "Roles that see every row",
  "ontology.policies.maskedProperties": "Properties to hide",
  "ontology.policies.visibleTo": "Visible to",
  "ontology.policies.save": "Save policy",
  "ontology.versions.title": "Versions",
  "ontology.versions.hint":
    "The working model is the draft that uploads and edits change. Publishing freezes it, and agents use the newest published version.",
  "ontology.versions.newDraft": "New working model",
  "ontology.versions.empty": "No versions yet.",
  "ontology.versions.version": "Version",
  "ontology.versions.created": "Created",
  "ontology.versions.published": "Published",
  "ontology.versions.workingModel": "Working model",
  "ontology.versions.shown": "shown",
  "ontology.publications.title": "Publications",
  "ontology.publications.hint":
    "The newest published version is the one agents and object reads use.",
  "ontology.publications.empty": "Not published yet",
  "ontology.publications.emptyDescription":
    "No version of this ontology has been published. Publish one from Versions.",
  "ontology.publications.event": "Event",
  "ontology.publications.active": "In use",
  "ontology.publications.superseded": "Replaced",
  "ontology.settings.title": "Model files (.ttl)",
  "ontology.settings.hint":
    "The ontology comes from these two files. Uploading or removing one rebuilds the working model; policies, actions and automations made in Lumora stay.",
  "ontology.settings.modelFile": "Ontology file",
  "ontology.settings.modelHint":
    "Turtle (.ttl) file describing the ontology model.",
  "ontology.settings.mappingFile": "Mapping file",
  "ontology.settings.mappingHint":
    "R2RML (.ttl) file mapping the model to the datasource.",
  "ontology.settings.noFile": "No file uploaded",
  "ontology.settings.upload": "Upload",
  "ontology.settings.replace": "Replace",
  "ontology.settings.remove": "Remove",
  "ontology.settings.modelFirst": "Upload the ontology file first.",
  "ontology.settings.modelRead":
    "Object types: {types} · Link types: {links} · Properties: {properties} · Value types: {valueTypes}",
  "ontology.settings.bound":
    "Object types bound to data: {bound} of {total}. Without a datasource: {unbound}.",
  "ontology.settings.repaired":
    "{count} labels with broken characters were repaired.",
  "ontology.settings.warnings": "{count} notes from reading the files",
  "ontology.settings.modelUploaded":
    "The ontology file was read and the working model rebuilt.",
  "ontology.settings.mappingUploaded":
    "The mapping was read and the object types bound to their tables.",
  "ontology.settings.uploadFailed": "The file could not be used.",
  "ontology.settings.removed":
    "The file was removed and the working model rebuilt.",
  "ontology.settings.removeModelTitle": "Remove the ontology file?",
  "ontology.settings.removeModelDescription":
    "The mapping is removed too, and the working model loses its object types, properties and links. Published versions do not change.",
  "ontology.settings.removeMappingTitle": "Remove the mapping file?",
  "ontology.settings.removeMappingDescription":
    "Object types stay, without a datasource. Published versions do not change.",
  "ontology.share.button": "Share",
  "ontology.share.title": "Share this ontology",
  "ontology.share.description":
    "Give people or whole departments in your organization access to this ontology. A department's members get what it is given, people who join it later too. The owner keeps full access.",
  "ontology.share.add": "Add people or departments",
  "ontology.share.searchPeople": "Search people or departments…",
  "ontology.share.noPeople": "No person or department found.",
  "ontology.share.addPerson": "Add",
  "ontology.share.person": "Person or department",
  "ontology.share.owner": "Owner",
  "ontology.share.view": "View",
  "ontology.share.manage": "Manage",
  "ontology.share.publish": "Publish",
  "ontology.share.delete": "Delete",
  "ontology.share.share": "Share",
  "ontology.share.remove": "Remove access",
  "ontology.share.empty": "Not shared with anyone yet.",
  "ontology.share.addCount": "Add {count}",
  "ontology.share.memberOne": "1 member",
  "ontology.share.memberCount": "{count} members",
  "ontology.share.hint":
    "Manage: edit the working model, upload files and policies. Publish: publish versions. Delete: archive and purge. Share: change who has access. You can only give permissions you have.",
  "ontology.spec.title": "Operational spec",
  "ontology.spec.generated":
    "Generated from the files on {date}: names in other languages, units, sources, code lists and tables, for agents.",
  "ontology.spec.keptEdited":
    "The spec was edited by hand, so the upload on {date} kept it. Regenerate to replace it with the one from the files.",
  "ontology.spec.regenerate": "Regenerate",
  "ontology.spec.regenerated":
    "The operational spec was regenerated from the files.",
  "settings.retention.title": "Files of archived agents",
  "settings.retention.scope":
    "How long the chat attachments and knowledge files of archived agents are kept before they are deleted. Conversations and the agents themselves are kept.",
  "settings.retention.label": "Delete files after",
  "settings.retention.off": "Keep while archived (off)",
  "settings.retention.days": "{days} days after archiving",
  "settings.retention.custom": "Custom…",
  "settings.retention.customLabel": "Days (0–3650)",
  "settings.retention.invalid": "Enter a whole number of days from 0 to 3650.",
  "settings.retention.current":
    "Now: files are deleted {days} days after an agent is archived.",
  "settings.retention.currentOff":
    "Now: files are kept while an agent is archived.",
  "settings.retention.updated": "changed {date}",
  "settings.retention.saved":
    "Saved: files of archived agents are deleted after {days} days.",
  "settings.retention.savedOff": "Saved: files of archived agents are kept.",
  "settings.retention.saveFailed": "The setting could not be saved.",
  "settings.retention.loadFailed": "The setting could not be loaded.",
  "settings.retention.readOnly":
    "Only administrators who can delete agents can change this.",
  "chat.viewLarger": "View larger",
  "chat.downloadImage": "Download image",
  "chat.imageLoading": "Loading image…",
  "chat.code.copy": "Copy",
  "chat.code.copied": "Copied",
  "chat.code.showDiagram": "Show diagram",
  "chat.code.showCode": "Show code",
  "chat.code.diagram": "Diagram",
  "chat.code.diagramHint": "Drag to move the diagram; use the buttons to zoom.",
  "chat.code.diagramLoading": "Drawing the diagram…",
  "chat.code.diagramFailed":
    "This diagram could not be drawn. Show the code to check it.",
  "chat.code.downloadDiagram": "Download diagram",
  "chat.code.fullscreen": "Full screen",
  "chat.code.zoomIn": "Zoom in",
  "chat.code.zoomOut": "Zoom out",
  "chat.code.reset": "Reset view",
  "chat.code.panUp": "Move up",
  "chat.code.panDown": "Move down",
  "chat.code.panLeft": "Move left",
  "chat.code.panRight": "Move right",
  "chat.jumpToMessage": "Go to your message",
  "common.closeNotification": "Close notification",
  "connection.offlineTitle": "You're offline",
  "connection.offlineDescription":
    "Check your network. We'll reconnect automatically.",
  "connection.serverTitle": "Can't reach the server",
  "connection.serverDescription":
    "Your network is fine, but the server isn't answering. Retrying automatically…",
  "connection.retry": "Try now",
  "connection.restored": "Back online",
  "connection.restoredDescription": "Your connection has been restored.",
  "nav.emailSettings": "Email settings",
  "nav.emailDeliveries": "Delivery log",
  "emailSettings.saved": "Email settings saved.",
  "emailSettings.saveFailed": "The email settings could not be saved.",
  "emailSettings.loadFailed": "The email settings could not be loaded.",
  "emailSettings.readOnly":
    "You can view these settings. Changing them needs the permission to manage email templates.",
  "emailSettings.invalidEmail": "Enter a valid email address.",
  "emailSettings.charactersLeft": "{count} characters left",
  "emailSettings.notConfiguredTitle":
    "Email sending is not set up on this server",
  "emailSettings.notConfiguredBody":
    "Emails are not sent; each one is recorded in the delivery log as skipped. You can still prepare the settings below.",
  "emailSettings.tab.sender": "Sender & domain",
  "emailSettings.tab.branding": "Branding",
  "emailSettings.tab.rules": "Delivery rules",
  "emailSettings.tab.suppressions": "Suppression list",
  "emailSettings.tab.layout": "Layout",
  "emailSettings.sender.title": "Sender",
  "emailSettings.sender.description":
    "Who this workspace's emails come from and where replies go.",
  "emailSettings.sender.fromName": "Sender name",
  "emailSettings.sender.fromNamePlaceholder": "The workspace name",
  "emailSettings.sender.fromNameHint":
    "Shown in the inbox. Empty uses the workspace name.",
  "emailSettings.sender.replyTo": "Reply-to address",
  "emailSettings.sender.replyToHint":
    "Replies go here instead of the sender address. Optional.",
  "emailSettings.sender.fromAddress": "Sender address",
  "emailSettings.sender.localPart": "Part before @",
  "emailSettings.sender.serverAddress": "The server's address",
  "emailSettings.sender.willSendFrom": "Emails will be sent from {address}.",
  "emailSettings.sender.noDomains":
    "This server has no sender domains of its own yet, so emails are sent from {address}.",
  "emailSettings.sender.localPartInvalid":
    "Use letters, digits, dots and - _ + only, without a dot at either end.",
  "emailSettings.dns.verified": "Verified",
  "emailSettings.dns.missing": "Not found",
  "emailSettings.dns.mismatch": "Different value",
  "emailSettings.dns.lookupFailed": "Could not check",
  "emailSettings.dns.notConfigured": "Ask your mail provider",
  "emailSettings.dns.checkNow": "Check DNS now",
  "emailSettings.dns.title": "Domain records",
  "emailSettings.dns.description":
    "Add these TXT records at your DNS provider so mail servers trust emails from the domain. The status is a live DNS lookup; new records can take up to a few hours to appear.",
  "emailSettings.dns.failed": "The DNS records could not be checked.",
  "emailSettings.dns.ready": "Ready",
  "emailSettings.dns.notReady": "Records needed",
  "emailSettings.dns.checkedAt": "Checked at {time}",
  "emailSettings.dns.record": "Record",
  "emailSettings.dns.host": "Host",
  "emailSettings.dns.value": "Value",
  "emailSettings.dns.status": "Status",
  "emailSettings.dns.foundInstead": "Found: {value}",
  "emailSettings.dns.copy": "Copy",
  "emailSettings.branding.title": "Branding",
  "emailSettings.branding.description":
    "How every email from this workspace looks around its content.",
  "emailSettings.branding.showLogo": "Show the workspace logo",
  "emailSettings.branding.showLogoHint":
    "Shown at the top of every email. Off shows the workspace name instead.",
  "emailSettings.branding.noLogo":
    "This workspace has no logo yet, so emails show its name. A platform admin can add one under Tenants.",
  "emailSettings.branding.accent": "Accent colour",
  "emailSettings.branding.accentPicker": "Pick the accent colour",
  "emailSettings.branding.resetAccent": "Use default",
  "emailSettings.branding.accentHint": "Used for buttons and links.",
  "emailSettings.branding.accentInvalid":
    "Enter the colour as #rrggbb, for example #0e7490.",
  "emailSettings.branding.support": "Support address",
  "emailSettings.branding.supportHint":
    "Shown in the footer as the place to ask for help. Optional.",
  "emailSettings.branding.footer": "Footer text",
  "emailSettings.branding.footerPlaceholder":
    "For example the company name and address",
  "emailSettings.branding.sample": "Sample",
  "emailSettings.branding.workspaceName": "Workspace name",
  "emailSettings.branding.sampleHeading": "You're invited",
  "emailSettings.branding.sampleButton": "Accept invitation",
  "emailSettings.rules.testModeOnTitle": "Test mode is on",
  "emailSettings.rules.testModeOnBody":
    "Every email from this workspace goes to {address} instead of its real recipient.",
  "emailSettings.rules.title": "Delivery rules",
  "emailSettings.rules.description":
    "Limits and safety switches for this workspace's emails.",
  "emailSettings.rules.retention": "Keep the delivery log for (days)",
  "emailSettings.rules.retentionHint":
    "Older entries are deleted. 7 to 730 days.",
  "emailSettings.rules.retentionInvalid": "Enter a whole number from 7 to 730.",
  "emailSettings.rules.perMinute": "Emails per minute",
  "emailSettings.rules.perMinuteHint":
    "Above this, emails wait and are sent a little later.",
  "emailSettings.rules.perMinuteInvalid":
    "Enter a whole number from 1 to 1,000.",
  "emailSettings.rules.testMode": "Test mode",
  "emailSettings.rules.testModeHint":
    "Send every email to one test address instead of the real recipient. The subject shows who it was for.",
  "emailSettings.rules.testRecipient": "Test address",
  "emailSettings.rules.testRecipientRequired":
    "Test mode needs a test address.",
  "emailSettings.rules.blockUntranslated":
    "Only send in the workspace language",
  "emailSettings.rules.blockUntranslatedHint":
    "Skip an email that has no text in the workspace language instead of sending it in English. Every Lumora email has text in all five languages today, so this matters when a language is added.",
  "emailSettings.suppressions.title": "Suppression list",
  "emailSettings.suppressions.description":
    "Addresses this workspace never emails. Addresses the mail server refuses for good are added automatically.",
  "emailSettings.suppressions.add": "Add address",
  "emailSettings.suppressions.search": "Search addresses",
  "emailSettings.suppressions.loadFailed": "The list could not be loaded.",
  "emailSettings.suppressions.noMatches": "No address matches.",
  "emailSettings.suppressions.empty":
    "No blocked addresses. Emails go to everyone.",
  "emailSettings.suppressions.email": "Email address",
  "emailSettings.suppressions.reason": "Reason",
  "emailSettings.suppressions.note": "Note",
  "emailSettings.suppressions.noteOptional": "Note (optional)",
  "emailSettings.suppressions.added": "Added",
  "emailSettings.suppressions.addedToast":
    "{email} will not receive emails any more.",
  "emailSettings.suppressions.reasonManual": "Added by hand",
  "emailSettings.suppressions.reasonRejected": "Refused by the mail server",
  "emailSettings.suppressions.bySystem": "Added automatically",
  "emailSettings.suppressions.remove": "Allow emails again",
  "emailSettings.suppressions.removeTitle":
    "Allow emails to this address again?",
  "emailSettings.suppressions.removeBody":
    "{email} will receive this workspace's emails again.",
  "emailSettings.suppressions.removed": "{email} can receive emails again.",
  "emailSettings.suppressions.removeFailed":
    "The address could not be removed from the list.",
  "emailSettings.suppressions.addTitle": "Stop emailing an address",
  "emailSettings.suppressions.addDescription":
    "This workspace will skip every email to this address, including invitations.",
  "emailSettings.suppressions.addFailed": "The address could not be added.",
  "emailSettings.layout.loadFailed": "The layout could not be loaded.",
  "emailSettings.layout.previewFailed": "The preview could not be shown.",
  "emailSettings.layout.saved":
    "Layout version {version} is now used for every email.",
  "emailSettings.layout.saveFailed": "The layout could not be saved.",
  "emailSettings.layout.restored": "Restored as version {version}.",
  "emailSettings.layout.builtIn": "Built-in layout",
  "emailSettings.layout.builtInNote": "The layout Lumora ships with.",
  "emailSettings.layout.version": "Version {version}",
  "emailSettings.layout.title": "Platform email layout",
  "emailSettings.layout.description":
    "The HTML every email from every workspace is placed in. Each workspace's branding fills the slots.",
  "emailSettings.layout.html": "Layout HTML",
  "emailSettings.layout.problem.empty": "The layout is empty.",
  "emailSettings.layout.problem.tooLong":
    "The layout can have at most 100,000 characters.",
  "emailSettings.layout.problem.unknownSlot":
    "It uses a slot that does not exist. Use only the slots listed below.",
  "emailSettings.layout.problem.body":
    "The layout must contain {{body}} exactly once.",
  "emailSettings.layout.ok": "The layout is valid.",
  "emailSettings.layout.slots": "Slots",
  "emailSettings.layout.slot.body": "The email's content (required, once)",
  "emailSettings.layout.slot.subject": "The subject line",
  "emailSettings.layout.slot.preheader": "Preview text shown after the subject",
  "emailSettings.layout.slot.brand": "The logo, or the workspace name",
  "emailSettings.layout.slot.workspaceName": "The workspace name",
  "emailSettings.layout.slot.accentColor": "The accent colour, such as #1a4d39",
  "emailSettings.layout.slot.supportEmail": "The support address, or nothing",
  "emailSettings.layout.slot.footer":
    "Footer text, support address and workspace name",
  "emailSettings.layout.slot.language": "The language code, such as vi",
  "emailSettings.layout.note": "Note",
  "emailSettings.layout.notePlaceholder": "What changed (optional)",
  "emailSettings.layout.discard": "Discard changes",
  "emailSettings.layout.save": "Save as new version",
  "emailSettings.layout.preview": "Preview",
  "emailSettings.layout.render": "Render preview",
  "emailSettings.layout.previewEmpty":
    "Render a preview to see an invitation email in this layout.",
  "emailSettings.layout.previewHint":
    "Uses the unsaved HTML with this workspace's branding and sample values.",
  "emailSettings.layout.versions": "Layout versions",
  "emailSettings.layout.versionsDescription":
    "Every save is kept. Restoring an older version saves it again as the newest.",
  "emailSettings.layout.versionColumn": "Version",
  "emailSettings.layout.savedBy": "Saved by",
  "emailSettings.layout.current": "In use",
  "emailSettings.layout.restore": "Restore",
  "emailDeliveries.reason.suppressed": "The address is on the suppression list",
  "emailDeliveries.reason.notConfigured":
    "Email sending is not set up on the server",
  "emailDeliveries.reason.untranslated": "No text in the workspace language",
  "emailDeliveries.reason.renderFailed": "The email could not be prepared",
  "emailDeliveries.reason.rejected": "The mail server refused the address",
  "emailDeliveries.reason.smtpError":
    "The mail server could not be reached or failed",
  "emailDeliveries.reason.other": "Other reason",
  "emailDeliveries.status.Sent": "Sent",
  "emailDeliveries.status.Failed": "Failed",
  "emailDeliveries.status.Skipped": "Skipped",
  "emailDeliveries.exportFailed": "The log could not be exported.",
  "emailDeliveries.export": "Export CSV",
  "emailDeliveries.subtitle":
    "Every email Lumora tried to send, with the reason when it was not sent. Kept for {days} days.",
  "emailDeliveries.scope": "Emails of",
  "emailDeliveries.scopePlatform": "Platform emails",
  "emailDeliveries.statusFilter": "Status",
  "emailDeliveries.all": "All",
  "emailDeliveries.search": "Search",
  "emailDeliveries.searchPlaceholder": "Recipient or subject",
  "emailDeliveries.type": "Email",
  "emailDeliveries.allTypes": "All emails",
  "emailDeliveries.from": "From",
  "emailDeliveries.to": "To",
  "emailDeliveries.loadFailed": "The delivery log could not be loaded.",
  "emailDeliveries.noMatches": "No email matches these filters.",
  "emailDeliveries.empty": "No email has been sent yet.",
  "emailDeliveries.time": "Time",
  "emailDeliveries.email": "Email",
  "emailDeliveries.recipient": "Recipient",
  "emailDeliveries.result": "Result",
  "emailDeliveries.sentTo": "Test mode: sent to {address}",
  "emailDeliveries.test": "Test send",
  "billing.billingPeriod": "Billing period",
  "billing.plansTitle": "Choose a plan",
  "billing.plansSubtitle":
    "Learning and chat in one plan. Upgrade or change anytime; prices exclude tax.",
  "billing.period.label": "Billing period",
  "billing.period.month": "Monthly",
  "billing.period.sixMonths": "6 months",
  "billing.period.year": "Yearly",
  "billing.billedAmountMonthly": "Billed {amount} every month",
  "billing.billedAmountSixMonths": "Billed {amount} every 6 months",
  "billing.billedAmountYearly": "Billed {amount} every year",
  "billing.firstPeriodThenRegular":
    "{amount} for the first period, then {regular}",
  "billing.currentPlanBadge": "Your current plan",
  "billing.freeAlwaysAvailable": "Always included",
  "billing.freeForever": "Free forever, no card needed",
  "billing.perMonthShort": "/ month",
  "billing.freeTagline": "Try Lumora and learn at your own pace",
  "billing.freeIncludes": "Included",
  "billing.recommended": "Recommended",
  "billing.premium": "Premium",
  "billing.premiumTagline": "Every lesson, for steady progress",
  "billing.premiumIncludes": "Premium adds",
  "billing.everythingInFree": "Everything in Free",
  "billing.saveVsMonthly": "Save {percent}% vs monthly",
  "billing.trialBadge": "{days}-day free trial",
  "billing.notIncluded": "Not included",
  "billing.startTrialDays": "Start {days}-day free trial",
  "billing.upgrade": "Upgrade to Premium",
  "billing.extendPremium": "Extend Premium",
  "billing.paidByTransfer": "One-time payment (no auto-renewal)",
  "billing.noPermissionToSubscribe":
    "Your role cannot buy a plan. Ask a workspace admin.",
  "billing.plansFootnote":
    "Prices exclude tax. Chat limits reset on their own; there are no per-message charges.",
  "billing.checkoutTitle": "Upgrade to Premium",
  "billing.checkoutDescription":
    "Choose the billing period, add a coupon if you have one, and pay by card or bank transfer.",
  "billing.feature.agentChat": "Chat with the workspace's AI agents",
  "billing.feature.helpCenter": "Help Center and support requests",
  "settings.tab.account": "Account",
  "settings.tab.workspace": "Workspace",
  "settings.emailSummaryHint": "A short email about your recent activity.",
  "settings.productAnnouncementsHint":
    "New features and changes, shown in Notifications.",
  "settings.workspaceIntro":
    "These settings apply to everyone in the workspace.",
  "nav.legal": "Legal documents",
  "legal.privacy": "Privacy Policy",
  "legal.terms": "Terms of Use",
  "legal.versionUpdated": "Version {version} · Updated {date}",
  "legal.builtInVersion": "Standard version",
  "legal.fallbackNotice":
    "This document is not available in your language yet, so it is shown in English.",
  "legal.loadFailed": "The document could not be loaded.",
  "legal.contents": "Contents",
  "legal.backToLumora": "Back to Lumora",
  "legal.agreeSentence":
    "I have read and agree to the {terms} and the {privacy}.",
  "legal.mustAgree":
    "Please agree to the Terms of Use and Privacy Policy to continue.",
  "legal.acceptFailed": "Your agreement could not be saved. Try again.",
  "legal.gateTitle": "Please review our terms",
  "legal.gateDescription":
    "To keep using Lumora, read and agree to these documents.",
  "legal.gateUpdatedTitle": "We updated our terms",
  "legal.gateUpdatedDescription":
    "Please read what changed and agree to continue.",
  "legal.signOutInstead": "Sign out",
  "legal.accept": "Agree and continue",
  "legal.admin.intro":
    "The documents every user agrees to when signing up. Edit each language, then publish a new version; you can ask everyone to accept it again. Have a lawyer review the text before relying on it.",
  "legal.admin.currentVersion": "Version {version} is public",
  "legal.admin.draftLanguages": "Unpublished changes in: {languages}",
  "legal.admin.noDrafts": "No unpublished changes.",
  "legal.admin.viewPublic": "View public page",
  "legal.admin.publish": "Publish",
  "legal.admin.hasDraft": "Has unpublished changes",
  "legal.admin.versions": "Published versions",
  "legal.admin.versionsHint":
    "Each version is kept with the date and who published it; users' agreements point to a version.",
  "legal.admin.version": "Version",
  "legal.admin.note": "What changed",
  "legal.admin.acceptance": "Agreement",
  "legal.admin.published": "Published",
  "legal.admin.current": "Public",
  "legal.admin.askedAgain": "Everyone asked again",
  "legal.admin.notAsked": "Not asked again",
  "legal.admin.noVersions":
    "Nothing published yet: the standard text is shown.",
  "legal.admin.draftSaved": "Draft saved. Publish to make it public.",
  "legal.admin.saveFailed": "The draft could not be saved.",
  "legal.admin.draft": "Draft",
  "legal.admin.title": "Title",
  "legal.admin.write": "Write",
  "legal.admin.preview": "Preview",
  "legal.admin.body": "Text",
  "legal.admin.markdownHint":
    "Markdown: ## for section headings, - for lists, **bold**.",
  "legal.admin.saveDraft": "Save draft",
  "legal.admin.undoChanges": "Undo changes",
  "legal.admin.discardDraft": "Discard draft",
  "legal.admin.publishedToast": "Version {version} is now public.",
  "legal.admin.publishFailed": "The document could not be published.",
  "legal.admin.publishTitle": "Publish version {version}",
  "legal.admin.publishDescription":
    "Your drafts in {languages} become public. Other languages keep their current text.",
  "legal.admin.notePlaceholder": "Shown to users who are asked to agree again",
  "legal.admin.askAgain": "Ask everyone to agree again",
  "legal.admin.askAgainHint":
    "For important changes: users must accept this version the next time they open Lumora.",
  "emailSettings.layout.slot.privacyUrl":
    "Address of the Privacy Policy, or nothing",
  "emailSettings.layout.slot.termsUrl":
    "Address of the Terms of Use, or nothing",
  "settings.agents.tabs": "Agent settings",
  "settings.agents.tab.categories": "Categories",
  "settings.agents.tab.tools": "Tools",
  "settings.agents.tab.plugins": "Plugins",
  "settings.agents.tab.functions": "Feature agents",
  "settings.agents.title": "Categories and tools",
  "settings.agents.description":
    "The categories agents can be filed under and the function tools they may call in this workspace.",
  "settings.agents.allTools":
    "Every tool is allowed, including ones added later.",
  "settings.agents.pluginLimitFailed": "The limit could not be saved.",
  "settings.agents.pluginLimitSaved": "Plugin limit saved",
  "settings.agents.pluginLimitHint":
    "Counts only plugins people add themselves, not those built into agents. 0 turns personal plugins off; at most 10. A message can reach at most 10 services, the agent's own first.",
  "settings.agents.pluginLimit": "Own plugins each person may have on",
  "settings.agents.editTitle": "Edit agents",
  "settings.agents.editDescription":
    "Changes apply to everyone in this workspace. Agent editors only offer the tools you allow here.",
  "tenants.agentSearchTools": "Search tools",
  "tenants.agentNoToolMatches": "No tool matches.",
  "markdown.editor": "Markdown editor",
  "markdown.formatting": "Formatting",
  "markdown.bold": "Bold",
  "markdown.italic": "Italic",
  "markdown.heading": "Heading",
  "markdown.quote": "Quote",
  "markdown.code": "Code",
  "markdown.link": "Link",
  "markdown.bulletList": "Bulleted list",
  "markdown.numberedList": "Numbered list",
  "markdown.taskList": "Task list",
  "markdown.copy": "Copy text",
  "markdown.copied": "Copied",
  "markdown.view": "View",
  "markdown.write": "Write",
  "markdown.preview": "Preview",
  "markdown.split": "Split",
  "markdown.expand": "Full screen",
  "markdown.collapse": "Exit full screen",
  "markdown.empty": "Nothing to preview yet.",
  "markdown.supported": "Markdown supported",
  "markdown.placeholderText": "text",
  "settings.group.personal": "Personal",
  "settings.group.workspace": "Workspace",
  "settings.area.accountDescription": "Your profile, password and plan usage.",
  "settings.area.securityDescription":
    "Signed-in devices and two-step sign-in.",
  "settings.area.notificationsDescription": "What Lumora sends you.",
  "settings.area.plugins": "Plugins",
  "settings.area.pluginsDescription":
    "The plugins you use with agents, and tools you always allow.",
  "settings.area.agents": "Agents",
  "settings.area.agentsDescription":
    "How agents are grouped, which tools they may use, plugins, and which agent serves each feature.",
  "settings.area.general": "General",
  "settings.area.generalDescription":
    "Other settings for everyone in this workspace.",
  "nav.group.people": "People",
  "nav.group.ai": "AI and agents",
  "nav.group.email": "Email",
  "shell.accountNavigation": "Settings menu",
  "shell.accountMenu": "Your account",
  "shell.department": "Department",
  "shell.accountSettings": "Account settings",
  "settings.area.menu": "Menu",
  "settings.area.menuDescription":
    "How the side menu groups pages for everyone in this workspace.",
  "navigation.title": "Menu groups",
  "navigation.description":
    "Pages in a group fold under one entry. Pages you do not group stay on their own.",
  "navigation.default": "Default",
  "navigation.custom": "Arranged for this workspace",
  "navigation.noGroups": "No groups: every page is listed on its own.",
  "navigation.loadFailed": "The menu groups could not be loaded.",
  "navigation.editTitle": "Arrange menu groups",
  "navigation.editDescription":
    "Changes apply to everyone in this workspace. A group shows where its first page is, and people see only the pages they may open.",
  "navigation.groupName": "Group name",
  "navigation.groupNumber": "Group {number}",
  "navigation.removeGroup": "Remove group {name}",
  "navigation.removePage": "Remove {name} from the group",
  "navigation.addPage": "Add a page",
  "navigation.addPageTo": "Add a page to {name}",
  "navigation.addGroup": "Add group",
  "navigation.restoreDefault": "Restore default",
  "navigation.saved": "Menu groups saved.",
  "navigation.restored": "The default menu is back.",
  "navigation.saveFailed": "The menu groups could not be saved.",
  "navigation.needName": "Every group needs a name.",
  "navigation.needPages": "Every group needs at least one page.",
  "settings.subtitleByApp":
    "Settings for this workspace, grouped by what uses them. You see the sections your role may open.",
  "settings.group.platform": "Platform",
  "settings.group.ai": "AI",
  "settings.area.email": "Email",
  "settings.area.emailDescription":
    "Who this workspace's emails come from, how they look and the sending rules.",
  "settings.updatedBy": "Updated {time} by {name}",
  "settings.updatedAt": "Updated {time}",
  "settings.email.delivery": "Sending",
  "settings.email.deliveryReady": "Mail server connected",
  "settings.email.deliveryOff": "Mail server not set up",
  "settings.email.yes": "Yes",
  "settings.email.no": "No",
  "settings.email.off": "Off",
  "settings.email.testModeTo": "On: everything goes to {address}",
  "settings.email.open": "Open email settings",
  "billing.tier.pro": "Pro",
  "billing.tier.max": "Max",
  "billing.tier.ultra": "Ultra",
  "billing.tier.freeTagline": "Try Lumora with a smaller chat allowance",
  "billing.tier.proTagline": "For steady, everyday use",
  "billing.tier.maxTagline": "For heavy daily use",
  "billing.tier.ultraTagline": "For the heaviest use",
  "billing.tier.proUsage":
    "Chat with a {hours}-hour session allowance and a weekly allowance",
  "billing.tier.multipleUsage":
    "{times}× Pro usage every {hours} hours and every week",
  "billing.tier.shareUsage":
    "{times} of Pro usage every {hours} hours and every week",
  "billing.tier.splitUsage":
    "{session} Pro per {hours}-hour session · {week} Pro per week",
  "billing.tier.everythingInPro": "Everything in Pro",
  "billing.perMonthTax": "/ month + tax",
  "billing.upgradeTo": "Upgrade to {plan}",
  "billing.switchAtRenewal": "Switch to {plan} at renewal",
  "billing.renewAs": "Renew as {plan}",
  "billing.startsOn": "Starts {date}",
  "billing.included": "Included",
  "billing.comparePlans": "Compare all plans",
  "billing.compareFeature": "What you get",
  "billing.otherPlansTitle": "Other plans",
  "billing.otherPlansHint":
    "Upgrades apply now and you pay only the difference for the rest of this period. A lower plan starts at your next renewal.",
  "billing.scheduledChange": "Switches to {plan} on {date}.",
  "billing.extendPlan": "Extend",
  "billing.extendPlanTitle": "Extend {plan}",
  "billing.extendHint":
    "This plan does not renew itself. Extending buys one more period: the new time starts after {date}, so you lose no days.",
  "billing.renewLaterHint":
    "This plan is a one-time payment and does not renew itself. From {date} (7 days before it ends), an Extend button appears here to buy one more period; the new time starts after the current end date.",
  "billing.extendDescription":
    "Buy one more period of your current plan. The new time starts after the current end date, so you lose no days.",
  "billing.paidManually": "Set by an administrator",
  "billing.usage.title": "Usage",
  "billing.usage.hint":
    "Chat, voice and AI-graded exercises use your plan's allowance; larger models and voice use it faster.",
  "billing.usage.session": "Current session",
  "billing.usage.week": "This week",
  "billing.usage.percentUsed": "{percent}% used",
  "billing.usage.resets": "Resets {time}",
  "billing.usage.startsWithNext": "Starts with your next message",
  "billing.usage.loadFailed": "Unable to load your usage.",
  "billing.usage.limitReached": "You have reached your chat limit.",
  "billing.usage.limitReachedUntil":
    "You have reached your chat limit. It resets {time}.",
  "billing.usage.nearSession":
    "{percent}% of this session's limit used · resets {time}",
  "billing.usage.nearWeek":
    "{percent}% of this week's limit used · resets {time}",
  "billing.usage.seePlans": "See plans",
  "billing.change.upgradeDescription":
    "The new plan applies now. You pay only the difference for the rest of this period.",
  "billing.change.downgradeTitle": "Switch to {plan}",
  "billing.change.downgradeDescription":
    "Your current plan stays until the end of this period. Nothing is charged now.",
  "billing.change.dueNow": "Due now",
  "billing.change.startsOn": "New plan starts",
  "billing.change.now": "Now",
  "billing.change.prorationNote":
    "Charged to your card for the days left in this period, before tax. Renewals are at the new plan's price.",
  "billing.change.transferNote":
    "Paid by bank transfer for the days left in this period. Your end date stays the same.",
  "billing.change.downgradeNote":
    "You keep your current plan until {date}, then the new plan renews at its own price.",
  "billing.change.confirmUpgrade": "Upgrade now",
  "billing.change.confirmDowngrade": "Switch at renewal",
  "billing.change.payByTransfer": "Pay by bank transfer",
  "billing.change.working": "Working…",
  "billing.change.previewFailed": "Unable to price this change.",
  "billing.change.failed": "Unable to change your plan.",
  "billing.change.upgraded": "You are now on {plan}.",
  "billing.change.scheduled": "{plan} starts on {date}.",
  "billingAdmin.tiersTitle": "Plans",
  "billingAdmin.tiersHint":
    "Monthly price of each paid plan, before tax. Longer periods use the discounts below.",
  "billingAdmin.monthlyPrice": "Monthly price",
  "billingAdmin.periodsTitle": "Billing periods",
  "billingAdmin.periodsHint":
    "Which periods are sold, and how much paying for 6 or 12 months at once saves.",
  "billingAdmin.noDiscount": "Full price",
  "billingAdmin.periodDiscount": "Discount",
  "billingAdmin.limitsTitle": "Chat limits",
  "billingAdmin.limitsHint":
    "Every plan, Free included, gets an allowance per session and per week. Set Pro's in USD of model cost; every other plan is a multiple of it. Learning is never limited.",
  "billingAdmin.allowanceTier": "Plan",
  "billingAdmin.allowanceSession": "Per session (× Pro)",
  "billingAdmin.allowanceWeek": "Per week (× Pro)",
  "billingAdmin.allowanceResult": "Allowance (session · week)",
  "billingAdmin.allowanceBase": "base",
  "billingAdmin.freeCost":
    "A Free account costs up to {amount} a month in model use.",
  "billingAdmin.sessionHours": "Session length",
  "billingAdmin.proSessionBudget": "Pro allowance per session",
  "billingAdmin.proWeeklyBudget": "Pro allowance per week",
  "billingAdmin.budgetHint":
    "Model cost in USD (input, cached and output tokens at each model's price). Users see only percentages.",
  "billingAdmin.multiplier": "{plan} × Pro per {window}",
  "billingAdmin.marginTitle": "Cost check",
  "billingAdmin.marginHint":
    "What each plan earns per month next to its model cost if someone uses every weekly allowance. Above 70% is flagged.",
  "billingAdmin.marginPlan": "Plan",
  "billingAdmin.marginRevenue": "Revenue / month",
  "billingAdmin.marginCost": "Highest model cost / month",
  "billingAdmin.marginShare": "Cost share",
  "billingAdmin.marginFlagged": "{count} over 70%",
  "billingAdmin.taxTitle": "Tax",
  "billingAdmin.taxHint":
    "Prices are shown before tax. Stripe Tax adds tax at card checkout; bank transfers add VAT at a fixed rate.",
  "billingAdmin.stripeTax": "Stripe Tax at card checkout",
  "billingAdmin.stripeTaxHint":
    "Needs Stripe Tax set up in the Stripe account; checkout then asks for the billing address.",
  "billingAdmin.transferVat": "Add VAT to bank transfers",
  "billingAdmin.transferVatPercent": "VAT rate",
  "billingAdmin.invalidSettings":
    "Check the highlighted values: prices 5–10,000 USD, discounts 0–50%, a weekly allowance at least the session allowance.",
  "billingAdmin.tabSubscribers": "Subscribers",
  "billingAdmin.subscribersTitle": "Paid accounts",
  "billingAdmin.subscribersHint":
    "Accounts with a paid plan now or before. Set a plan by hand when someone pays another way, for example in cash.",
  "billingAdmin.subscribersAll": "All",
  "billingAdmin.subscribersEnded": "Ended",
  "billingAdmin.subscribersFilter": "Filter by plan",
  "billingAdmin.subscribersSearch": "Search email or name",
  "billingAdmin.subscribersAccount": "Account",
  "billingAdmin.subscribersUntil": "Paid until",
  "billingAdmin.subscribersMethod": "Paid with",
  "billingAdmin.subscribersEndedOn": "Ended {date}",
  "billingAdmin.subscribersEmpty": "No paid accounts yet.",
  "billingAdmin.subscribersNoMatches": "No accounts match this search.",
  "billingAdmin.method.Stripe": "Card (Stripe)",
  "billingAdmin.method.BankTransfer": "Bank transfer",
  "billingAdmin.method.Manual": "Set by hand",
  "billingAdmin.method.Simulated": "Test payment",
  "billingAdmin.grantTitle": "Set plan by hand",
  "billingAdmin.grantSetPlan": "Set plan",
  "billingAdmin.grantDescription":
    "For a payment made another way, for example in cash. The reason is kept in the payment history and the audit log.",
  "billingAdmin.grantAccountPlaceholder": "Search a member by name or email",
  "billingAdmin.grantAccountNone": "No active member matches.",
  "billingAdmin.grantAccountLoadFailed": "Members could not be loaded.",
  "billingAdmin.grantEmail": "Account",
  "billingAdmin.grantPlan": "Plan",
  "billingAdmin.grantUntil": "Paid until",
  "billingAdmin.grantAmount": "Amount received (optional)",
  "billingAdmin.grantCurrency": "Currency",
  "billingAdmin.grantReason": "Reason",
  "billingAdmin.grantReasonPlaceholder":
    "Paid 1,200,000 VND in cash at the office",
  "billingAdmin.grantReasonHint":
    "Required. Saved with the grant and shown in the account's history.",
  "billingAdmin.grantSubmit": "Set plan",
  "billingAdmin.grantSaved": "{plan} set.",
  "billingAdmin.grantEnded": "Paid access ended.",
  "billingAdmin.grantFailed": "Unable to set the plan.",
  "billingAdmin.grantStripeBlocked":
    "Pays by card through Stripe; cancel it there first.",
  "billingAdmin.adjustTitle": "Adjust plan",
  "billingAdmin.adjustSubmit": "Save changes",
  "billingAdmin.planUntil": "{plan} · until {date}",
  "billingAdmin.grantCurrent": "Now",
  "billingAdmin.grantAfter": "After saving",
  "billingAdmin.grantDowngradeWarning":
    "This lowers the plan from {from} to {to}.",
  "billingAdmin.grantShortenWarning":
    "This ends access earlier than the current date, {date}.",
  "billingAdmin.grantScheduledWarning":
    "The scheduled plan change is cancelled.",
  "billingAdmin.revokeTitle": "Revoke plan",
  "billingAdmin.revokeSubmit": "Revoke plan",
  "billingAdmin.revokeHint": "The account returns to Free immediately.",
  "billingAdmin.revokeReasonPlaceholder": "Granted to the wrong account",
  "billingAdmin.revokeReasonHint":
    "Required. Kept with this change and shown in the account's history.",
  "billingAdmin.revokeFailed": "The plan could not be revoked.",
  "billingAdmin.historyTitle": "Payment history",
  "billingAdmin.historyDescription":
    "Payments and plans set by hand, newest first.",
  "billingAdmin.historyEmpty": "No payments yet.",
  "billingAdmin.recordedBy": "Recorded by {email}",
  "billingAdmin.window.session": "session",
  "billingAdmin.window.week": "week",
  "auth.continueWithProvider": "Continue with {provider}",
  "auth.reset.title": "Forgot your password?",
  "auth.reset.description":
    "Enter your work email and we'll send a 6-digit code to set a new password.",
  "auth.reset.invalidEmail": "Enter a valid email address.",
  "auth.reset.sendCode": "Send code",
  "auth.reset.sendFailed": "The code could not be sent. Try again in a moment.",
  "auth.reset.newPasswordTitle": "Set a new password",
  "auth.reset.codeSentTo": "If an account uses this email, we sent a code to",
  "auth.reset.newPassword": "New password",
  "auth.reset.confirmPassword": "Confirm new password",
  "auth.reset.passwordHint": "At least {count} characters.",
  "auth.reset.passwordTooShort": "Use at least {count} characters.",
  "auth.reset.passwordMismatch": "The two passwords don't match.",
  "auth.reset.save": "Save new password",
  "auth.reset.saving": "Saving…",
  "auth.reset.failed": "The password could not be changed.",
  "auth.reset.changeEmail": "Use another email",
  "auth.reset.done":
    "Your password has been changed and you were signed out on other devices. Sign in with the new password.",
  "auth.reset.codeInvalid":
    "The code is wrong or has expired. Check the latest email or send a new code.",
  "auth.reset.wait":
    "A code was sent a moment ago. Wait a little before asking for another.",
  "help.messageCount": "{count} messages",
  "help.conversation": "Conversation",
  "help.replyPlaceholder": "Write a reply to the support team…",
  "help.replyPlaceholderSupport": "Write a reply to the requester…",
  "help.sendShortcut": "⌘/Ctrl + Enter to send",
  "help.details": "Request details",
  "help.status": "Status",
  "help.requester": "Requester",
  "help.createdAt": "Sent",
  "help.lastActivity": "Last activity",
  "help.closedAt": "Closed",
  "helpAdmin.settings": "Settings",
  "helpAdmin.owner": "Owner",
  "helpAdmin.unassigned": "Unassigned",
  "helpAdmin.ownerAll": "All",
  "helpAdmin.ownerMine": "Assigned to me",
  "helpAdmin.ownerPeople": "Support people",
  "helpAdmin.ownerDepartments": "Departments",
  "helpAdmin.ownerUnknown": "No longer available",
  "helpAdmin.assigned": "Request assigned",
  "helpAdmin.unassignedDone": "Owner removed",
  "helpAdmin.assignFailed": "Couldn't assign the request.",
  "helpAdmin.waitingHint": "Requests waiting for support",
  "helpAdmin.queueEmptyMine": "No requests for you or your department.",
  "nav.waitingCount": "{count} waiting",
  "notifications.supportRequestedTitle": "{person} asked for support",
  "notifications.supportRepliedTitle": "{person} replied to a support request",
  "notifications.supportAssignedTitle": "A support request was assigned to you",
  "notifications.supportMessageBody": "{subject}: {message}",
  "notifications.supportAssignedBody": "{subject} · assigned by {person}",
  "helpRouting.title": "New request routing",
  "helpRouting.description":
    "Choose who receives new requests for each topic. Topics without an owner notify everyone who handles support.",
  "helpRouting.everyone": "Everyone who handles support",
  "helpRouting.saved": "Routing saved",
  "helpRouting.saveFailed": "Couldn't save the routing.",
  "helpRouting.loadFailed": "Couldn't load the routing.",
  "settings.area.help": "Help & support",
  "settings.area.helpDescription":
    "Who receives new support requests, by topic",
  "settings.area.helpOpenQueue": "Open requests",
  "emailTemplates.event.supportRequestCreated": "New support request",
  "emailTemplates.event.supportRequestReplied": "Requester replied",
  "emailTemplates.event.supportRequestAssigned": "Support request assigned",
  "audit.phrase": "{subject} {verb}",
  "audit.subject.tenant": "Workspace",
  "audit.subject.tenantDomain": "Workspace domain",
  "audit.subject.tenantUser": "Workspace member",
  "audit.subject.tenantAgentCategories": "Agent categories",
  "audit.subject.tenantAgentFunctions": "Agent function tools",
  "audit.subject.user": "User",
  "audit.subject.userInvitation": "Invitation",
  "audit.subject.agent": "Agent",
  "audit.subject.agentRetentionSettings": "Agent file retention",
  "audit.subject.agentProviderProvisioning": "Agent setup",
  "audit.subject.agentKnowledgeFile": "Knowledge file",
  "audit.subject.agentKnowledgeFileIngestion": "Knowledge file processing",
  "audit.subject.agentFunctionMapping": "Agent assignment",
  "audit.subject.agentMember": "Agent member",
  "audit.subject.agentDepartment": "Agent department",
  "audit.subject.department": "Department",
  "audit.subject.departmentMember": "Department member",
  "audit.subject.ingestionJob": "Processing job",
  "audit.subject.chatSession": "Chat",
  "audit.subject.learningUnit": "Learning unit",
  "audit.subject.course": "Course",
  "audit.subject.level": "Level",
  "audit.subject.unit": "Unit",
  "audit.subject.lesson": "Lesson",
  "audit.subject.workbook": "Workbook",
  "audit.subject.grammarTopic": "Grammar topic",
  "audit.subject.studyPath": "Study path",
  "audit.subject.studyLearningSettings": "Learning settings",
  "audit.subject.studyLesson": "Study lesson",
  "audit.subject.studyQuestion": "Question",
  "audit.subject.readingListeningLesson": "Reading & listening lesson",
  "audit.subject.integratedStudyLevel": "Integrated study level",
  "audit.subject.integratedStudyUnit": "Integrated study unit",
  "audit.subject.integratedStudyQuestion": "Integrated study question",
  "audit.subject.leaderboard": "Leaderboard",
  "audit.subject.leaderboardSchedule": "Leaderboard schedule",
  "audit.subject.leaderboardRefresh": "Leaderboard refresh",
  "audit.subject.billingSettings": "Billing settings",
  "audit.subject.billingPromotion": "Promotion",
  "audit.subject.subscription": "Subscription",
  "audit.subject.payment": "Payment",
  "audit.subject.helpArticle": "Help article",
  "audit.subject.supportTicket": "Support request",
  "audit.subject.supportRouting": "Support routing",
  "audit.subject.workspace": "Workspace (legacy)",
  "audit.subject.workspaceMember": "Workspace member (legacy)",
  "audit.subject.ontologyPack": "Ontology pack",
  "audit.subject.ontologyPackVersion": "Ontology version",
  "audit.subject.ontologyVersion": "Ontology version",
  "audit.subject.ontologyModelFile": "Ontology data file",
  "audit.subject.ontologyAction": "Ontology action",
  "audit.subject.ontologyActionProposal": "Action proposal",
  "audit.subject.ontologyActionLogEntry": "Action log entry",
  "audit.subject.platform": "Platform",
  "audit.subject.rolePermission": "Role permissions",
  "audit.subject.userRole": "User role",
  "audit.subject.role": "Role",
  "audit.verb.created": "created",
  "audit.verb.updated": "updated",
  "audit.verb.deleted": "deleted",
  "audit.verb.archived": "archived",
  "audit.verb.published": "published",
  "audit.verb.unpublished": "unpublished",
  "audit.verb.added": "added",
  "audit.verb.removed": "removed",
  "audit.verb.roleChanged": "role changed",
  "audit.verb.imported": "imported",
  "audit.verb.uploaded": "uploaded",
  "audit.verb.shared": "shared",
  "audit.verb.applied": "applied",
  "audit.verb.requested": "requested",
  "audit.verb.approved": "approved",
  "audit.verb.rejected": "rejected",
  "audit.verb.reverted": "reverted",
  "audit.verb.reordered": "reordered",
  "audit.verb.granted": "granted",
  "audit.verb.answered": "answered",
  "audit.verb.closed": "closed",
  "audit.verb.assigned": "assigned",
  "audit.verb.succeeded": "succeeded",
  "audit.verb.failed": "failed",
  "audit.verb.started": "started",
  "audit.verb.completed": "completed",
  "audit.verb.resent": "resent",
  "audit.verb.revoked": "revoked",
  "audit.verb.dataPurged": "data purged",
  "audit.verb.loggedIn": "signed in",
  "audit.verb.loggedOut": "signed out",
  "audit.verb.registered": "registered",
  "audit.verb.resolved": "opened",
  "audit.verb.accessDenied": "access denied",
  "audit.verb.queued": "queued",
  "audit.verb.upserted": "saved",
  "audit.verb.moved": "moved",
  "audit.verb.deactivated": "turned off",
  "audit.verb.activated": "turned on",
  "audit.whole.platformSystemEvent": "Platform event",
  "audit.whole.manualGrant": "Plan granted manually",
  "agents.inUse": "In use",
  "chat.feedback.helpful": "Helpful",
  "chat.feedback.notHelpful": "Not helpful",
  "chat.feedback.failed": "Could not save your rating. Try again.",
  "chat.starters": "Example prompts",
  "agents.session.conversation": "Conversation start",
  "agents.session.conversationHint":
    "What an empty chat shows: the message box placeholder and up to four example prompts people can click to start.",
  "agents.session.inputPlaceholder": "Message box placeholder",
  "agents.session.starterPrompt": "Example prompt",
  "agents.session.addStarter": "Add example prompt",
  "agents.session.skills": "Skills",
  "agents.session.skillsHint":
    "Instructions for specific tasks. The agent sees each skill's name and when to use it, and reads the instructions only when a request needs them, so long workflows do not cost tokens on every message.",
  "agents.session.addSkill": "Add skill",
  "agents.session.skillName": "Name, for example check-damage",
  "agents.session.skillDescription": "When to use it",
  "agents.session.skillContent": "Instructions (Markdown)",
  "agents.evaluations.runCase": "Run case {number}",
  "agents.evaluations.feedback": "Feedback from chats",
  "agents.evaluations.feedbackNone": "No answers rated yet.",
  "agents.evaluations.feedbackRate": "{rate} helpful",
  "agents.evaluations.feedbackRecent":
    "Last {days} days: {helpful} helpful, {notHelpful} not helpful ({rate})",
  "agents.evaluations.feedbackPrivacy":
    "Counts only: conversations stay private.",
  "agents.evaluations.passScore": "Pass score",
  "agents.evaluations.passScoreHint":
    "A rubric score at or above this passes (0.1 to 1).",
  "agents.evaluations.myNotHelpful": "Your answers rated not helpful",
  "agents.evaluations.noRatedAnswers":
    "None yet. Rate answers in chat with the thumbs buttons.",
  "agents.evaluations.addAsCase": "Add as case",
  "agents.evaluations.added": "Added",
  "aiModels.cacheWritePrice": "Cache write (USD / 1M tokens)",
  "aiModels.cacheWriteHint":
    "GPT-5.6 and later may bill tokens written to the prompt cache. Empty: billed as input.",
  "aiModels.audioInputPrice": "Audio input (USD / 1M tokens)",
  "aiModels.audioOutputPrice": "Audio output (USD / 1M tokens)",
  "aiModels.audioPriceHint":
    "Voice conversations are billed for the audio the model hears and speaks. Copy these prices from the model's Azure pricing; cached audio is billed as audio input when its price is empty.",
  "aiModels.audioPriceRequired": "Enter the audio input and output prices.",
  "aiModels.cachedAudioAboveInput":
    "The cached audio input price cannot be higher than the audio input price.",
  "aiModels.cachedAudioInputPrice": "Cached audio input (USD / 1M tokens)",
  "aiModels.audioPrices": "Audio",
  "aiModels.textPricesHint":
    "Voice still uses text tokens: the agent's instructions, tool results, the transcript read back and any text the agent writes.",
  "aiModels.textPrices": "Text",
  "agents.page.sections": "Agent sections",
  "agents.page.notFound": "This agent does not exist or you cannot open it.",
  "nav.jobSchedule": "Job schedule",
  "jobs.tabJobs": "Jobs",
  "jobs.tabHistory": "History",
  "jobs.title": "Background jobs",
  "jobs.hint": "Set when background jobs run. Changes apply right away.",
  "jobs.timesIn": "Times are in {zone}.",
  "jobs.timeZone": "Time zone",
  "jobs.assign": "Assign job",
  "jobs.searchLabel": "Search jobs",
  "jobs.searchPlaceholder": "Search by job or feature",
  "jobs.statusFilter": "Job status",
  "jobs.filter.all": "All",
  "jobs.col.job": "Job",
  "jobs.col.schedule": "Schedule",
  "jobs.col.status": "Status",
  "jobs.col.nextRun": "Next run",
  "jobs.col.lastRun": "Last run",
  "jobs.status.onSchedule": "On schedule",
  "jobs.status.off": "Off",
  "jobs.status.running": "Running",
  "jobs.status.overtime": "Overtime",
  "jobs.status.starting": "Starting…",
  "jobs.startedAt": "Started {time}",
  "jobs.never": "Not run yet",
  "jobs.today": "Today {time}",
  "jobs.tomorrow": "Tomorrow {time}",
  "jobs.yesterday": "Yesterday {time}",
  "jobs.empty": "No jobs are assigned. Assign one to run it on a schedule.",
  "jobs.noMatches": "No jobs match this search.",
  "jobs.loadFailed": "Could not load the jobs.",
  "jobs.action.runNow": "Run now",
  "jobs.action.edit": "Edit schedule",
  "jobs.action.history": "View history",
  "jobs.action.unassign": "Un-assign",
  "jobs.runningHint": "It is running now.",
  "jobs.startingHint": "A run starts in a moment.",
  "jobs.runNowStarted": "{job} starts in a moment.",
  "jobs.runNowFailed": "Could not start the job.",
  "jobs.unassignTitle": "Un-assign {job}?",
  "jobs.unassignHint":
    "The job stops running and leaves this list. Its history is kept, and you can assign it again later.",
  "jobs.unassignRunningHint": "The run in progress finishes first.",
  "jobs.unassignFailed": "Could not un-assign the job.",
  "jobs.unassignedNotice": "{job} was un-assigned.",
  "jobs.repeat.everyMinutes": "Every {count} minutes",
  "jobs.repeat.everyHour": "Every hour at :{minute}",
  "jobs.repeat.everyHours": "Every {count} hours at :{minute}",
  "jobs.repeat.daily": "Daily at {times}",
  "jobs.repeat.weekly": "{days} at {time}",
  "jobs.repeat.weekdays": "Weekdays at {time}",
  "jobs.repeat.monthly": "Monthly on day {day} at {time}",
  "jobs.repeat.custom": "Custom schedule",
  "jobs.editTitle": "Edit schedule: {job}",
  "jobs.runOnSchedule": "Run on schedule",
  "jobs.runOnScheduleHint":
    "Off: the job runs only when someone clicks Run now.",
  "jobs.howToSet": "How to set it",
  "jobs.quickPick": "Quick pick",
  "jobs.enterCron": "Enter cron",
  "jobs.repeat": "Repeat",
  "jobs.mode.minutes": "Every few minutes",
  "jobs.mode.hours": "Every few hours",
  "jobs.mode.daily": "Daily",
  "jobs.mode.weekly": "Weekly",
  "jobs.mode.monthly": "Monthly",
  "jobs.interval": "Interval",
  "jobs.everyHourOption": "Every hour",
  "jobs.everyHoursOption": "Every {count} hours",
  "jobs.atMinute": "At minute",
  "jobs.time": "Time",
  "jobs.days": "Days",
  "jobs.dayOfMonth": "Day of month",
  "jobs.dayOfMonthHint":
    "Months without this day are skipped (for example day 31 in April).",
  "jobs.problem.time": "Enter a time as HH:MM.",
  "jobs.problem.weekdays": "Choose at least one day.",
  "jobs.problem.day": "Choose a day from 1 to 31.",
  "jobs.cron": "Cron",
  "jobs.cronHint":
    "Five fields: minute hour day month weekday, read in {zone}. At least {minutes} minutes between runs.",
  "jobs.cronInvalid":
    "This schedule is not valid. Use five fields, at least {minutes} minutes apart.",
  "jobs.cronToSave": "Cron to save",
  "jobs.inZone": "In {zone}",
  "jobs.nextRuns": "Next {count} runs",
  "jobs.noNextRuns": "This schedule never runs.",
  "jobs.offPreviewHint": "While it is off, these runs are skipped.",
  "jobs.maxDuration": "Maximum duration (minutes)",
  "jobs.maxDurationPlaceholder": "Default: {minutes}",
  "jobs.maxDurationHint":
    "Leave empty to use the job's default ({minutes} minutes). From 5 to 720. A run that takes longer keeps running and is marked Overtime in History.",
  "jobs.maxDurationInvalid": "Enter a number from 5 to 720, or leave it empty.",
  "jobs.recentRuns": "Recent runs",
  "jobs.noRecentRuns": "No runs yet.",
  "jobs.updatedBy": "Updated {time} by {name}",
  "jobs.updatedBySystem": "Assigned {time} by Lumora",
  "jobs.saved": "Schedule of {job} saved.",
  "jobs.saveFailed": "Could not save the schedule.",
  "jobs.assignTitle": "Assign job",
  "jobs.assignHint": "Pick a job, then when it runs.",
  "jobs.feature": "Feature",
  "jobs.job": "Job",
  "jobs.featureCount": "{open} of {total} free",
  "jobs.featureAllAssigned": "Every job of this feature is assigned.",
  "jobs.noUnassigned": "Every job is already assigned.",
  "jobs.defaultSchedule": "Default: {schedule}",
  "jobs.assignAction": "Assign",
  "jobs.assignedNotice": "{job} was assigned.",
  "jobs.assignFailed": "Could not assign the job.",
  "jobs.timeZoneTitle": "Time zone",
  "jobs.timeZoneHint":
    "Every schedule is read in this time zone, and this page shows times in it. Next runs move right away.",
  "jobs.timeZoneSearch": "Search time zones",
  "jobs.timeZoneNone": "No time zone matches.",
  "jobs.timeZoneMore": "Type more to narrow the list.",
  "jobs.timeZoneSaved": "Time zone changed to {zone}.",
  "jobs.timeZoneFailed": "Could not change the time zone.",
  "jobs.name.expireActionProposals": "Expire action proposals",
  "jobs.description.expireActionProposals":
    "Marks agent action proposals that waited longer than 24 hours as expired.",
  "jobs.name.releaseArchivedFiles": "Release files of archived agents",
  "jobs.description.releaseArchivedFiles":
    "Releases the files of agents archived longer than their workspace's retention period.",
  "jobs.name.purgeRunHistory": "Clean up job history",
  "jobs.description.purgeRunHistory":
    "Deletes job runs older than {days} days. Schedule changes are kept.",
  "jobs.name.resumeBackgroundWork": "Resume background work",
  "jobs.description.resumeBackgroundWork":
    "Announces every background work queue once, so work left by a restart or a lost message continues.",
  "jobs.name.queueScheduledAutomations": "Start scheduled automations",
  "jobs.description.queueScheduledAutomations":
    "Starts ontology automations whose schedule is due.",
  "jobs.name.queueScheduledEvaluations": "Start scheduled evaluations",
  "jobs.description.queueScheduledEvaluations":
    "Starts agent evaluation suites whose schedule is due.",
  "jobs.name.queueConnectorSyncs": "Refresh connected data",
  "jobs.description.queueConnectorSyncs":
    "Queues a refresh of connected (external) data sources that changed or are older than an hour.",
  "jobs.feature.ontology": "Ontology",
  "jobs.feature.agents": "Agents",
  "jobs.feature.jobs": "Job schedule",
  "jobs.feature.background": "Background work",
  "jobs.duration.underSecond": "< 1 s",
  "jobs.duration.seconds": "{count} s",
  "jobs.duration.minutes": "{minutes} min {seconds} s",
  "jobs.result.Running": "Running",
  "jobs.result.Succeeded": "Succeeded",
  "jobs.result.Failed": "Failed",
  "jobs.result.Interrupted": "Interrupted",
  "jobs.result.Overtime": "Overtime",
  "jobs.trigger.Schedule": "On schedule",
  "jobs.trigger.RunNow": "Run now",
  "jobs.change.Assigned": "Assigned",
  "jobs.change.ScheduleChanged": "Schedule changed",
  "jobs.change.TurnedOn": "Turned on",
  "jobs.change.TurnedOff": "Turned off",
  "jobs.change.MaxDurationChanged": "Max duration changed",
  "jobs.change.Unassigned": "Un-assigned",
  "jobs.change.TimeZoneChanged": "Time zone changed",
  "jobs.history.view": "History view",
  "jobs.history.runs": "Runs",
  "jobs.history.changes": "Schedule changes",
  "jobs.history.export": "Export CSV",
  "jobs.history.exportFailed": "Could not export the history.",
  "jobs.history.allFeatures": "All features",
  "jobs.history.allJobs": "All jobs",
  "jobs.history.allJobsRow": "All jobs",
  "jobs.history.result": "Result",
  "jobs.history.allResults": "All results",
  "jobs.history.trigger": "Trigger",
  "jobs.history.allTriggers": "All triggers",
  "jobs.history.change": "Change",
  "jobs.history.allChanges": "All changes",
  "jobs.history.from": "From",
  "jobs.history.to": "To",
  "jobs.history.col.time": "Time",
  "jobs.history.col.trigger": "Trigger",
  "jobs.history.col.result": "Result",
  "jobs.history.col.duration": "Duration",
  "jobs.history.col.output": "Output",
  "jobs.history.col.person": "Person",
  "jobs.history.col.change": "Change",
  "jobs.history.col.detail": "Detail",
  "jobs.history.system": "Lumora",
  "jobs.history.systemHint": "Default schedule",
  "jobs.history.on": "On",
  "jobs.history.defaultDuration": "Default",
  "jobs.history.minutes": "{count} min",
  "jobs.history.stopped": "Schedule stopped",
  "jobs.history.emptyRuns": "No runs yet.",
  "jobs.history.emptyChanges": "No schedule changes yet.",
  "jobs.history.noMatches": "Nothing matches these filters.",
  "jobs.history.loadFailed": "Could not load the history.",
  "jobs.output.nothing": "Nothing to do",
  "jobs.output.expired": "Expired {count}",
  "jobs.output.deleted": "Deleted {count}",
  "jobs.output.agents": "Agents processed: {count}",
  "jobs.output.queues": "Queues announced: {count}",
  "jobs.output.started": "Started {count}",
  "jobs.output.queued": "Queued {count}",
  "agents.page.general": "General",
  "agents.page.tools": "Functions & ontology",
  "agents.members.inviteTitle": "Invite",
  "agents.members.inviteHint":
    "Choose people or whole departments and what they may do with this agent.",
  "agents.members.whom": "People or departments",
  "agents.members.whomPlaceholder": "Search by name, email or department",
  "agents.members.inviteCount": "Invite {count}",
  "agents.members.invited": "Invited {count}",
  "agents.members.departmentHint":
    "Each person or department is added with Use; tick more permissions in the table.",
  "agents.members.departments": "Departments",
  "agents.members.people": "People",
  "agents.permission.hint":
    "Use: chat with the agent. Manage: edit its setup, knowledge files and functions. Publish: publish versions. Delete: delete the agent. Share: invite people and departments. A department's members get its permissions, people who join later too. You can only give permissions you have.",
  "agents.permission.share": "Share",
  "agents.permission.delete": "Delete",
  "agents.permission.publish": "Publish",
  "agents.permission.manage": "Manage",
  "agents.permission.use": "Use",
  "agents.members.whoColumn": "Person or department",
  "agents.members.departmentCount": "{count} members",
  "agents.evaluations.howTitle": "How evaluations work",
  "agents.evaluations.how1":
    "Write cases: a question the agent should handle, and what a good answer contains.",
  "agents.evaluations.how2":
    "Run them with one or more models after you change the instructions or the model.",
  "agents.evaluations.how3":
    "Read the results: which cases passed, why, and how two runs compare.",
  "agents.evaluations.suite": "Evaluation suite",
  "agents.evaluations.suiteOption": "{name} ({count} cases)",
  "agents.evaluations.settings": "Suite settings",
  "agents.evaluations.suiteHint":
    "A suite groups the cases you run together, for example one per topic.",
  "agents.evaluations.suiteName": "Name",
  "agents.evaluations.suiteNamePlaceholder": "For example: Rental prices",
  "agents.evaluations.casesTab": "Cases ({count})",
  "agents.evaluations.runsTab": "Runs & results",
  "agents.evaluations.casesHint":
    "▶ runs one case with the models chosen under Runs (the default model if none).",
  "agents.evaluations.caseHint":
    "Every check you add must pass for the case to pass.",
  "agents.evaluations.questionPlaceholder":
    "For example: How much is a city bike for a whole day?",
  "agents.evaluations.functionsHint":
    "The answer must come from these functions, for example a search in the knowledge files.",
  "agents.evaluations.phrasesPlaceholder": "12 euros, helmet",
  "agents.evaluations.phrasesHint":
    "Separated by commas; letter case is ignored.",
  "agents.evaluations.rubricPlaceholder":
    "For example: Gives the day price and mentions that a helmet is included.",
  "agents.evaluations.rubricHint":
    "A grading model scores the answer from 0 to 1 against this; the suite's pass score decides.",
  "agents.function.memoryUpdate": "Memory",
  "agents.function.memoryUpdateDescription":
    "Remembers lasting facts each person shares (name, role, preferences) across their chats with this agent. Each person sees and deletes only their own.",
  "aiModels.reasoningSummary": "Show thinking summary",
  "connectors.title": "Plugins",
  "connectors.description":
    "The outside services (MCP servers) and skills this workspace supports: build them into agents, or let each person add them under Settings › Plugins. The AI provider calls servers over the internet, so they must be publicly reachable.",
  "connectors.add": "Add connector",
  "connectors.addTitle": "Add an MCP connector",
  "connectors.editTitle": "Edit MCP connector",
  "connectors.dialogDescription":
    "Agents choose connectors on their Functions tab. Calls run without asking for confirmation, so offer only the tools you trust.",
  "connectors.empty": "No connectors yet.",
  "connectors.loadFailed": "The connectors could not be loaded.",
  "connectors.name": "Name",
  "connectors.label": "Label",
  "connectors.labelHint":
    "How the model names it, e.g. docs: lowercase letters, digits and _.",
  "connectors.url": "Server address",
  "connectors.urlHint":
    "The MCP endpoint over https, reachable from the internet.",
  "connectors.purpose": "What it is for",
  "connectors.purposeHint":
    "Told to the model so it knows when to use this service.",
  "connectors.token": "Access token (optional)",
  "connectors.tokenKeep": "A token is saved; leave empty to keep it",
  "connectors.tokenRemove": "Remove the saved token",
  "connectors.readOnly": "Only read-only tools",
  "connectors.readOnlyHint":
    "Recommended: agents can use only the tools the server marks read-only. Turn off to list the tools agents may use, including ones that change data.",
  "connectors.tools": "Allowed tools",
  "connectors.toolsOptional": "Limit to these tools (optional)",
  "connectors.toolsHint": "Tool names as the server lists them, one per line.",
  "connectors.toolsRequired":
    "List the tools agents may use, or offer only read-only tools.",
  "connectors.enabled": "Enabled",
  "connectors.off": "Off",
  "connectors.readOnlyBadge": "Read-only",
  "connectors.toolsBadge": "{count} tools",
  "connectors.tokenBadge": "Token",
  "connectors.saved": "Connector saved",
  "connectors.saveFailed": "The connector could not be saved.",
  "connectors.deleted": "Connector removed",
  "connectors.deleteTitle": "Remove connector?",
  "connectors.deleteConfirm": "Agents that chose {name} stop using it.",
  "connectors.fieldTitle": "Plugins",
  "connectors.fieldDescription":
    "Built into this agent, at most 5: everyone who chats with it gets them (those that need a sign-in are connected by each person). Administrators add plugins under Settings › Agents.",
  "connectors.fieldNone": "No connectors in this workspace yet.",
  "connectors.fieldMax": "An agent can build in at most 5 plugins.",
  "connectors.removed": "A connector that was removed",
  "connectors.personalSwitchHint":
    "Direct chats also get the plugins each person turned on under Settings › Plugins. Keep it off when this agent reads data that must not reach outside services.",
  "connectors.personalSwitch": "Let people use their own plugins",
  "connectors.allToolsBadge": "All tools",
  "chat.memory.button": "Memory",
  "chat.memory.title": "What {agent} remembers about you",
  "chat.memory.description":
    "Only you can see this. The agent uses it in your chats with it; it saves things when you share them or ask it to remember.",
  "chat.memory.empty": "Nothing remembered yet.",
  "chat.memory.forget": "Forget",
  "chat.memory.forgetAll": "Forget everything",
  "chat.memory.forgotten": "Forgotten",
  "chat.memory.forgetFailed": "It could not be forgotten. Try again.",
  "chat.memory.loadFailed": "The memory could not be loaded.",
  "chat.approval.titleOne": "The agent wants to use a tool",
  "chat.approval.titleMany": "The agent wants to use these tools",
  "chat.approval.hint":
    "Check what it will send before you allow it. Always allow stops asking for this tool.",
  "chat.approval.allow": "Allow",
  "chat.approval.always": "Always allow",
  "chat.approval.deny": "Deny",
  "chat.approval.send": "Send decisions",
  "chat.approval.allowed": "Allowed",
  "chat.approval.denied": "Denied",
  "chat.approval.note": "Waiting for your approval to use: {tools}.",
  "connectors.approval": "When calls need your approval",
  "connectors.approvalAssisted": "Assisted",
  "connectors.approvalAssistedHint":
    "Tools the server marks read-only run at once; anything that may change data waits for the person in chat.",
  "connectors.approvalAsk": "Ask every time",
  "connectors.approvalAskHint":
    "Every call waits for the person, unless they chose Always allow for that tool.",
  "connectors.approvalAllowAll": "Allow all",
  "connectors.approvalAllowAllHint":
    "Calls never wait, including ones that change data. Use only for services you fully trust.",
  "connectors.recommended": "Recommended",
  "accounts.connect": "Connect",
  "accounts.disconnect": "Disconnect",
  "accounts.notConnected": "Not connected",
  "allowedTools.title": "Always-allowed tools",
  "allowedTools.description":
    "Tools you chose Always allow for in chat. Remove one and agents ask you again before using it.",
  "allowedTools.empty": "None yet.",
  "allowedTools.remove": "Ask again",
  "allowedTools.removed": "The agent will ask again",
  "allowedTools.failed": "Allowed tools could not be loaded or changed.",
  "plugins.fromCatalog": "From catalog",
  "plugins.catalogTitle": "Plugin catalog",
  "plugins.catalogDescription":
    "Public MCP servers known to work with Lumora. Add one, check its settings, then choose it on an agent's Functions tab.",
  "plugins.by": "by {publisher}",
  "plugins.add": "Add",
  "plugins.added": "Added",
  "plugins.personalBadge": "Each person signs in",
  "plugins.needsApp": "Needs an app registered first",
  "plugins.noSignIn": "No sign-in",
  "plugins.skillsBadge": "{count} skills",
  "plugins.redirectHint":
    "For services that need an app registered first, use this redirect address:",
  "plugins.publisher": "Publisher",
  "plugins.category": "Category",
  "plugins.icon": "Icon address",
  "plugins.signIn": "How people sign in",
  "plugins.signInPersonal": "Each person signs in",
  "plugins.signInPersonalHint":
    "People press Connect and sign in to the service with their own account; agents use it only in their own chats.",
  "plugins.signInShared": "Shared",
  "plugins.signInSharedHint":
    "No sign-in, or one access token for the whole workspace.",
  "plugins.scopes": "Permissions to ask for (scopes)",
  "plugins.scopesAll": "Empty: every scope the service lists",
  "plugins.scopesHint":
    "Space-separated. Start with read-only scopes; people see them on the service's consent page.",
  "nav.pluginCatalog": "Plugin catalog",
  "pluginCatalog.description":
    "The plugins every workspace can add from Settings › Agents › Plugins. Changing or removing an entry does not touch plugins workspaces already added.",
  "pluginCatalog.listTitle": "Available plugins",
  "pluginCatalog.appsTitle": "Sign-in apps (server configuration)",
  "pluginCatalog.appsHint":
    "Services that do not let Lumora register itself need an app registered at the service. Its client ID and secret live in the server configuration (Key Vault in production, user secrets or environment variables in development), never in this page or the database. An entry only names the app.",
  "pluginCatalog.appsConfigured": "Configured on this server:",
  "pluginCatalog.appsNone": "none yet",
  "pluginCatalog.loadFailed": "The plugin catalog could not be loaded.",
  "pluginCatalog.empty":
    "The catalog is empty. Add the plugins workspaces may use.",
  "pluginCatalog.appBadge": "App: {name}",
  "pluginCatalog.appMissingBadge": "App {name} not configured",
  "pluginCatalog.hiddenBadge": "Hidden",
  "pluginCatalog.hide": "Hide from workspaces",
  "pluginCatalog.show": "Show to workspaces",
  "pluginCatalog.hidden": "Hidden from workspaces",
  "pluginCatalog.shown": "Shown to workspaces",
  "pluginCatalog.deleted": "Catalog entry deleted",
  "pluginCatalog.saved": "Catalog entry saved",
  "pluginCatalog.saveFailed": "The catalog entry could not be saved.",
  "pluginCatalog.deleteTitle": "Delete this catalog entry?",
  "pluginCatalog.deleteConfirm":
    "{name} leaves the catalog. Workspaces that already added it keep their plugin.",
  "pluginCatalog.add": "Add entry",
  "pluginCatalog.addTitle": "Add a catalog entry",
  "pluginCatalog.editTitle": "Edit catalog entry",
  "pluginCatalog.dialogDescription":
    "A remote MCP server workspaces can add as a plugin.",
  "pluginCatalog.key": "Key",
  "pluginCatalog.appFieldHint":
    "For services that do not let Lumora register itself: the app name in AgentPlugins:Apps (for example google). Leave empty when Lumora can register itself.",
  "pluginCatalog.visible": "Shown to workspaces",
  "plugins.app": "Sign-in app",
  "plugins.appAuto": "Lumora registers itself",
  "plugins.appHint":
    "Services that do not let Lumora register itself use an app from the server configuration (AgentPlugins:Apps), registered at the service with this redirect address:",
  "plugins.appMissing":
    'The platform administrator has not configured the "{name}" sign-in app yet.',
  "plugins.appMissingShort": "{name} (not configured)",
  "plugins.skills": "Skills",
  "plugins.skillsHint":
    "Instructions agents load when a request needs them. A plugin may have only skills and no server.",
  "plugins.mineTitle": "Your plugins",
  "plugins.mineDescription":
    "The plugins your agents may use in your own chats. Turning one off keeps your sign-in; removing it deletes the sign-in.",
  "plugins.mineEmpty":
    "You have not added a plugin yet. Choose from those this workspace supports.",
  "plugins.connectedState": "Connected",
  "plugins.connected": "Plugin connected",
  "plugins.cancelled": "Connecting was cancelled",
  "plugins.disconnected": "Plugin disconnected",
  "plugins.connectFailed": "The plugin could not be connected. Try again.",
  "plugins.changeFailed": "The plugin could not be changed.",
  "plugins.usedBy": "Used by: {agents}",
  "plugins.worksNowhere":
    "No agent takes own plugins yet, so these do not run. Someone who manages an agent can allow it under Agent › Functions tab.",
  "plugins.worksWith": "Your plugins work with: {agents}",
  "plugins.builtInHint":
    "No need to add these. Turn one off and no agent uses it in your own chats.",
  "plugins.builtInTitle": "From your agents",
  "plugins.overLimit":
    "The limit is now {limit}: only the {limit} you turned on first are used. Turn the others off.",
  "plugins.limitOff": "This workspace has turned personal plugins off.",
  "plugins.limitReached":
    "You already have {limit} plugins on. Turn one off first.",
  "plugins.switchLabel": "Use {name}",
  "plugins.removeConfirm":
    "{name} leaves your plugins and your sign-in to it is deleted.",
  "plugins.removeTitle": "Remove this plugin?",
  "plugins.removed": "{name} removed",
  "plugins.remove": "Remove",
  "plugins.turnedOff": "{name} turned off",
  "plugins.turnedOn": "{name} turned on",
  "plugins.addedOff":
    "{name} added but off: you already have {limit} plugins on.",
  "plugins.addedOn": "{name} added",
  "plugins.addMineEmpty":
    "Nothing left to add: the other plugins already come with your agents.",
  "plugins.addMineDescription": "The plugins this workspace supports.",
  "plugins.addMineTitle": "Add to your plugins",
  "plugins.addMine": "Add plugin",
  "plugins.onCount": "On: {count}/{limit}",
  "skills.importButton": "Import skills",
  "skills.importTitle": "Import skills",
  "skills.importDescription":
    "A skill is a folder with SKILL.md (its name, when to use it and the instructions) and any files it refers to. Each skill becomes a plugin agents can choose.",
  "skills.gitHubLabel": "Public GitHub folder",
  "skills.preview": "Preview",
  "skills.orUpload": "or",
  "skills.upload": "Upload .zip or .skill",
  "skills.trustHint":
    "Skills are instructions your agents follow, and their scripts can run in the code sandbox. Import only skills from sources you trust, and check their licence.",
  "skills.found": "Skills found",
  "skills.foundFrom": "{count} skills from {publisher}",
  "skills.replaces": "Replaces the installed one",
  "skills.files": "{count} files",
  "skills.skipped": "{count} skipped (binary or too large)",
  "skills.importCount": "Import {count}",
  "skills.imported": "{count} skills imported",
  "skills.previewFailed": "The skills could not be read.",
  "skills.importFailed": "The skills could not be imported.",
  "skills.licensed": "Licence",
  // Deletion and retention (2026-11-26).
  "retention.area": "Retention",
  "retention.areaDescription":
    "How long deleted things are kept, the trash and permanent deletions",
  "retention.keepUntilDeleted": "Keep until deleted",
  "retention.days": "{days} days",
  "retention.loadFailed": "Could not load retention settings.",
  "retention.saved": "{kind}: kept {period}",
  "retention.saveFailed": "The retention period could not be saved.",
  "retention.periodFor": "Retention period for {kind}",
  "retention.periods.title": "Retention periods",
  "retention.periods.description":
    "Deleted items go to the trash first. After this period they are deleted for good, with everything related.",
  "retention.periods.kind": "Kind",
  "retention.periods.scope": "Applies to",
  "retention.periods.period": "Kept in the trash",
  "retention.periods.inTrash": "In the trash",
  "retention.periods.personal":
    "Deleted by their owner; not listed in the trash",
  "retention.scope.tenant": "This workspace",
  "retention.scope.platform": "Whole platform",
  "retention.trash.title": "Trash",
  "retention.trash.description":
    "Restore an item, or delete it for good now with everything related.",
  "retention.trash.filter": "Kind",
  "retention.trash.all": "All kinds",
  "retention.trash.empty": "The trash is empty.",
  "retention.trash.search": "Search by name",
  "retention.trash.noMatch": "Nothing in the trash matches “{search}”.",
  "retention.trash.name": "Name",
  "retention.trash.kind": "Kind",
  "retention.trash.deleted": "Deleted",
  "retention.trash.deletesAt": "Deleted for good",
  "retention.trash.by": "by {name}",
  "retention.trash.actionsFor": "Actions for {name}",
  "retention.trash.restore": "Restore",
  "retention.trash.restored": "{name} restored",
  "retention.trash.restoreFailed": "It could not be restored.",
  "retention.trash.deletePermanently": "Delete permanently",
  "agents.page.identity": "Identity",
  "agents.page.identityHint":
    "How people and other agents recognize this agent, and who may see it.",
  "agents.page.chat": "In the chat",
  "agents.page.chatHint": "What people see while the agent answers.",
  "agents.page.instructionsHint":
    "The role, rules and style the agent follows in every conversation.",
  "retention.purge.empty": "Nothing has been deleted permanently.",
  "settings.account.details": "Your details",
  "settings.account.detailsHint":
    "The photo and name people see in your workspaces.",
  "settings.account.viewPlan": "View your plan",
  "retention.purge.title": "Permanent deletions",
  "retention.purge.description": "Permanent deletions run in the background.",
  "retention.purge.requested": "Requested",
  "retention.purge.statusLabel": "Status",
  "retention.purge.showAll": "Show all {count}",
  "retention.purge.status.Queued": "Waiting",
  "retention.purge.status.Running": "Deleting",
  "retention.purge.status.Done": "Deleted",
  "retention.purge.status.Failed": "Failed",
  "retention.delete.title": "Delete permanently: {name}",
  "retention.delete.description":
    "It is deleted for good with everything related. This cannot be undone.",
  "retention.delete.impactsTitle": "This also deletes:",
  "retention.delete.nothingElse": "Nothing else is related to it.",
  "retention.delete.typeName": "Type {name} to confirm",
  "retention.delete.confirm": "Delete permanently",
  "retention.delete.queued": "Deleting {name} in the background",
  "retention.delete.failed": "It could not be deleted.",
  "retention.delete.loadFailed": "What it relates to could not be loaded.",
  "retention.trashDialog.title": "Delete {name}?",
  "retention.trashDialog.description":
    "It moves to the trash and can be restored from Settings → Retention.",
  "retention.trashDialog.descriptionDays":
    "It moves to the trash and can be restored from Settings → Retention for {days} days. Then it is deleted for good with everything related.",
  "retention.trashDialog.descriptionKeep":
    "It moves to the trash and stays there until someone deletes it for good from Settings → Retention.",
  "retention.trashDialog.confirm": "Move to trash",
  "retention.trashDialog.done": "{name} moved to the trash",
  "retention.trashDialog.failed": "It could not be moved to the trash.",
  "retention.blocker.unknown": "It cannot be deleted right now.",
  "retention.blocker.activeSubscription":
    "A paid subscription is still running. It can be deleted after the subscription ends.",
  "retention.blocker.systemPack":
    "This is one of Lumora's own packs. Restore its defaults instead.",
  "retention.blocker.self":
    "You cannot delete your own account or the workspace you are working in.",
  "retention.blocker.purgeQueued": "It is already being deleted for good.",
  "retention.kind.agents": "Agents",
  "retention.kind.ontology-packs": "Ontology packs",
  "retention.kind.evaluation-suites": "Evaluation suites",
  "retention.kind.conversations": "Deleted conversations",
  "retention.kind.agent-groups": "Deleted agent groups",
  "retention.kind.users": "Accounts",
  "retention.kind.tenants": "Tenants",
  "retention.kind.ai-models": "AI models",
  "retention.impact.members": "Members: {count}",
  "retention.impact.agents": "Agents: {count}",
  "retention.impact.agentGroups": "Agent groups: {count}",
  "retention.impact.conversations": "Conversations: {count}",
  "retention.impact.messages": "Messages: {count}",
  "retention.impact.files": "Files: {count}",
  "retention.impact.knowledgeFiles": "Knowledge files: {count}",
  "retention.impact.ontologyPacks": "Ontology packs: {count}",
  "retention.impact.versions": "Versions: {count}",
  "retention.impact.objects": "Objects: {count}",
  "retention.impact.runs": "Runs: {count}",
  "retention.impact.evaluationCases": "Evaluation cases: {count}",
  "retention.impact.usageRecords": "Usage records: {count}",
  "retention.impact.payments": "Payments: {count}",
  "retention.impact.supportTickets": "Support requests: {count}",
  "retention.impact.tenants": "Workspace memberships: {count}",
  "retention.impact.agentsUnlinked":
    "Agents that stop using it (they keep running): {count}",
  // Email campaigns (2026-11-28).
  "nav.emailCampaigns": "Campaigns",
  "retention.kind.email-campaigns": "Email campaigns",
  "retention.impact.emailRecipients": "Recipients: {count}",
  "emailCampaigns.subtitle":
    "Write one email to everyone in the workspace, or to departments and people: a promotion or an announcement.",
  "emailCampaigns.new": "New campaign",
  "emailCampaigns.newHint": "A promotion or an announcement, written once.",
  "emailCampaigns.all": "All",
  "emailCampaigns.statusFilter": "Status",
  "emailCampaigns.search": "Search campaigns",
  "emailCampaigns.searchPeople": "Search people",
  "emailCampaigns.loadFailed": "The campaigns could not be loaded.",
  "emailCampaigns.retry": "Retry",
  "emailCampaigns.empty":
    "No campaigns yet. Write your first promotion or announcement.",
  "emailCampaigns.noMatches": "No campaign matches.",
  "emailCampaigns.campaign": "Campaign",
  "emailCampaigns.audience": "Audience",
  "emailCampaigns.statusColumn": "Status",
  "emailCampaigns.results": "Results",
  "emailCampaigns.updated": "Updated",
  "emailCampaigns.sentOf": "{sent} of {total} sent",
  "emailCampaigns.failedCount": "{count} failed",
  "emailCampaigns.edit": "Edit",
  "emailCampaigns.open": "Open",
  "emailCampaigns.duplicate": "Duplicate",
  "emailCampaigns.duplicated": "Duplicated as a new draft.",
  "emailCampaigns.copyName": "{name} (copy)",
  "emailCampaigns.cancel": "Cancel",
  "emailCampaigns.cancelOnlyActive":
    "Only scheduled campaigns or campaigns being sent can be cancelled.",
  "emailCampaigns.delete": "Delete",
  "emailCampaigns.deleteSending": "Cancel it before deleting it.",
  "emailCampaigns.cancelTitle": "Cancel {name}?",
  "emailCampaigns.cancelSendingHelp":
    "Emails already sent stay sent. The people still waiting will not receive it.",
  "emailCampaigns.cancelScheduledHelp":
    "It will not be sent. You can edit it and schedule it again.",
  "emailCampaigns.keep": "Keep",
  "emailCampaigns.cancelled": "Cancelled.",
  "emailCampaigns.status.Draft": "Draft",
  "emailCampaigns.status.Scheduled": "Scheduled",
  "emailCampaigns.status.Sending": "Sending",
  "emailCampaigns.status.Sent": "Sent",
  "emailCampaigns.status.Cancelled": "Cancelled",
  "emailCampaigns.recipientStatus.Waiting": "Waiting",
  "emailCampaigns.recipientStatus.Sent": "Sent",
  "emailCampaigns.recipientStatus.Failed": "Failed",
  "emailCampaigns.recipientStatus.Skipped": "Skipped",
  "emailCampaigns.kind.Promotion": "Promotion",
  "emailCampaigns.kind.Announcement": "Announcement",
  "emailCampaigns.kindHint.Promotion":
    "Marketing news and offers. People can unsubscribe, and every email has an unsubscribe link.",
  "emailCampaigns.kindHint.Announcement":
    "A notice everyone chosen must get, such as a change or an event. Nobody can unsubscribe.",
  "emailCampaigns.everyone": "Everyone in the workspace",
  "emailCampaigns.departmentCount": "{count} departments",
  "emailCampaigns.personCount": "{count} people",
  "emailCampaigns.noAudience": "Nobody chosen",
  "emailCampaigns.memberCount": "{count} members",
  "emailCampaigns.reason.opted_out": "Unsubscribed from promotions",
  "emailCampaigns.reason.cancelled": "Campaign cancelled",
  "emailCampaigns.reason.no_longer_member": "No longer a member",
  "emailCampaigns.reason.suppressed": "On the do-not-email list",
  "emailCampaigns.reason.not_configured": "Email sending is not set up",
  "emailCampaigns.reason.untranslated": "No translation",
  "emailCampaigns.reason.render_failed": "The email could not be built",
  "emailCampaigns.reason.recipient_rejected": "The address was refused",
  "emailCampaigns.reason.smtp_error": "The mail server failed",
  "emailCampaigns.back": "Back to campaigns",
  "emailCampaigns.saveDraft": "Save draft",
  "emailCampaigns.saved": "Saved.",
  "emailCampaigns.saveFailed": "The campaign could not be saved.",
  "emailCampaigns.sendTest": "Send me a test",
  "emailCampaigns.testSent": "Test sent to {email}.",
  "emailCampaigns.testFailed": "The test could not be sent.",
  "emailCampaigns.sendOrSchedule": "Send…",
  "emailCampaigns.cancelSchedule": "Cancel schedule",
  "emailCampaigns.scheduledFor": "Scheduled for {date}.",
  "emailCampaigns.scheduledEditHint": "Changing it returns it to draft.",
  "emailCampaigns.basics": "Basics",
  "emailCampaigns.basicsHint": "Only people who manage campaigns see the name.",
  "emailCampaigns.name": "Name",
  "emailCampaigns.namePlaceholder": "Spring offer for members",
  "emailCampaigns.type": "Type",
  "emailCampaigns.audienceHint":
    "Who receives it. Departments count their direct members.",
  "emailCampaigns.everyoneLabel": "Everyone in the workspace",
  "emailCampaigns.everyoneHint":
    "Every active member, including people who join later.",
  "emailCampaigns.pickAudience": "Departments and people",
  "emailCampaigns.pickAudiencePlaceholder": "Pick departments or people",
  "emailCampaigns.noPeopleMatch": "No department or person matches.",
  "emailCampaigns.departmentRule":
    "A department counts its direct members when sending starts. Someone in several picks gets one email.",
  "emailCampaigns.noAudienceYet": "Choose who receives it.",
  "emailCampaigns.reaches": "Reaches {count} people",
  "emailCampaigns.optedOutCount": "{count} unsubscribed from promotions",
  "emailCampaigns.alsoNotify": "Also show it in the notification bell",
  "emailCampaigns.alsoNotifyHint":
    "Each recipient also sees the subject in Lumora.",
  "emailCampaigns.alsoNotifyShort": "Also in the bell",
  "emailCampaigns.promotionRule":
    "Promotions skip people who unsubscribed, and add an unsubscribe link.",
  "emailCampaigns.subject": "Subject",
  "emailCampaigns.preview": "Preview",
  "emailCampaigns.previewEmpty": "Write a subject and the email to see it.",
  "emailCampaigns.previewFailed": "The preview could not be shown.",
  "emailCampaigns.previewHint":
    "As you would receive it, with your name in the placeholders.",
  "emailCampaigns.sendTitle": "Send the campaign",
  "emailCampaigns.sendHintPromotion":
    "The emails go out in batches within the workspace's sending limit. People who unsubscribed from promotions are skipped.",
  "emailCampaigns.sendHintAnnouncement":
    "The emails go out in batches within the workspace's sending limit.",
  "emailCampaigns.recipients": "Recipients",
  "emailCampaigns.sendNow": "Send now",
  "emailCampaigns.sendLater": "Schedule for later",
  "emailCampaigns.scheduleAt": "Send at",
  "emailCampaigns.scheduleHint":
    "Your local time. The recipient list is fixed when sending starts.",
  "emailCampaigns.schedule": "Schedule",
  "emailCampaigns.scheduledToast": "Scheduled.",
  "emailCampaigns.sendingToast": "Sending started.",
  "emailCampaigns.sendFailed": "The campaign could not be sent.",
  "emailCampaigns.startedAt": "Started",
  "emailCampaigns.completedAt": "Finished",
  "emailCampaigns.cancelledAt": "Cancelled",
  "emailCampaigns.sentBy": "Sent by",
  "emailCampaigns.theEmail": "The email",
  "emailCampaigns.noRecipients": "Nobody here.",
  "emailCampaigns.person": "Person",
  "emailCampaigns.detail": "Details",
  "emailCampaigns.sentAt": "Sent at",
  "emailCampaigns.promotionsLabel": "Promotional emails",
  "emailCampaigns.promotionsHint":
    "Offers and news from {workspace}. Announcements still reach you.",
  "emailCampaigns.promotionsOn": "You will receive promotions again.",
  "emailCampaigns.promotionsOff": "You will no longer receive promotions.",
  "emailUnsubscribe.title": "Unsubscribe from {workspace} promotions?",
  "emailUnsubscribe.body":
    "{email} will no longer receive promotional emails from {workspace}. Announcements will still reach you.",
  "emailUnsubscribe.doneTitle": "You are unsubscribed",
  "emailUnsubscribe.doneBody":
    "{email} will no longer receive promotional emails from {workspace}.",
  "emailUnsubscribe.confirm": "Unsubscribe",
  "emailUnsubscribe.resubscribe": "Receive promotions again",
  "emailUnsubscribe.home": "Go to Lumora",
  "emailUnsubscribe.note":
    "You can also change this in Settings › Notifications after signing in.",
  "emailUnsubscribe.invalidTitle": "This link does not work",
  "emailUnsubscribe.invalid": "The link is not valid or no longer works.",
  "emailUnsubscribe.failed": "Your choice could not be saved.",
  "connectMessenger.title": "Connect your Facebook Page",
  "connectMessenger.intro":
    "{workspace} invites you to connect a Facebook Page to their assistant “{agent}”. It answers messages people send to your Page and passes them to a person when needed.",
  "connectMessenger.reconnectIntro":
    "{workspace} asks you to reconnect the Page “{page}” to their assistant “{agent}”.",
  "connectMessenger.privacyTitle": "What Lumora gets",
  "connectMessenger.privacy1":
    "The list of Pages you manage, so you can choose one.",
  "connectMessenger.privacy2":
    "For the Page you choose only: the messages people send it, and the right to answer them.",
  "connectMessenger.privacy3":
    "Not your password or your other Pages. You can remove the access in your Facebook settings at any time.",
  "connectMessenger.privacyLink": "Privacy Policy",
  "connectMessenger.continue": "Continue with Facebook",
  "connectMessenger.starting": "Opening Facebook…",
  "connectMessenger.expires": "This link works until {time}.",
  "connectMessenger.inAppHint":
    "If Facebook sign-in does not open, for example inside Zalo or Messenger, open this link in Chrome or Safari.",
  "connectMessenger.copyLink": "Copy this link",
  "connectMessenger.linkCopied": "Link copied",
  "connectMessenger.invalidTitle": "This link does not work",
  "connectMessenger.invalid":
    "The link is not valid or no longer works. Ask for a new one.",
  "connectMessenger.failed": "Something went wrong. Try again.",
  "connectMessenger.retry": "Try again",
  "connectMessenger.loadingPages": "Reading your Pages…",
  "connectMessenger.cancelledTitle": "You cancelled",
  "connectMessenger.cancelled":
    "Nothing was connected. You can try again whenever you are ready.",
  "connectMessenger.missingLinkTitle": "Open your link again",
  "connectMessenger.missingLink":
    "This browser no longer has the link you started from. Open the link you received again.",
  "connectMessenger.chooseTitle": "Choose the Page to connect",
  "connectMessenger.chooseIntro":
    "Choose one Page. Only this Page is connected.",
  "connectMessenger.pagesLabel": "Your Pages",
  "connectMessenger.search": "Search Pages",
  "connectMessenger.noMatch": "No Page matches.",
  "connectMessenger.truncated":
    "You manage more Pages than can be listed; the first {count} are shown.",
  "connectMessenger.reason.missingTasks":
    "Your role on this Page cannot answer messages.",
  "connectMessenger.reason.notReconnectPage":
    "This link reconnects another Page.",
  "connectMessenger.reason.alreadyConnected":
    "Already connected to another assistant.",
  "connectMessenger.connect": "Connect this Page",
  "connectMessenger.doneTitle": "Connected",
  "connectMessenger.done":
    "“{page}” now answers with “{agent}”. You can close this page.",
  "connectMessenger.reconnectedDone":
    "“{page}” is reconnected to “{agent}”. You can close this page.",
  "connectMessenger.startAgain": "Start again",
  "emailCampaigns.templateMissing": "Template deleted",
  "emailCampaigns.templateHint":
    "The email that is sent: one of the workspace's own templates.",
  "emailCampaigns.template": "Email template",
  "emailCampaigns.noTemplates":
    "No templates yet. Write one in Email templates, publish it, then choose it here.",
  "emailCampaigns.createTemplate": "Create a template",
  "emailCampaigns.chooseTemplate": "Template",
  "emailCampaigns.chooseTemplatePlaceholder": "Choose a template",
  "emailCampaigns.templateNotPublished": "Not published yet",
  "emailCampaigns.publishedIn":
    "Published in {languages}. The workspace's language is used when it exists.",
  "emailCampaigns.templateNotPublishedHint":
    "Publish it in at least one language before sending.",
  "emailCampaigns.editTemplate": "Edit template",
  "emailCampaigns.templateMissingHint":
    "The template was deleted. Choose another one.",
  "emailCampaigns.templateFooter": "Write and publish templates in",
  "emailCampaigns.manageTemplates": "Email templates › Your templates",
  "emailTemplates.customTab": "Your templates",
  "emailTemplates.customEditorHint": "Your own template for email campaigns.",
  "emailTemplates.customHint":
    "Templates you write for email campaigns. Publish a language to send it.",
  "emailTemplates.createCustom": "New template",
  "emailTemplates.customEmpty":
    "No templates yet. Create one, write it and publish it to use it in campaigns.",
  "emailTemplates.renameCustom": "Rename template",
  "emailTemplates.customCreateHint":
    "A name for your team; recipients see the subject you write in the template.",
  "emailTemplates.customName": "Name",
  "emailTemplates.customNamePlaceholder": "Spring newsletter",
  "emailTemplates.saveName": "Save name",
  "emailTemplates.createAndEdit": "Create and write",
  "emailTemplates.editContent": "Edit content",
  "emailTemplates.deleteCustom": "Delete template",
  "emailTemplates.customRenamed": "Template renamed.",
  "emailTemplates.customCreated": "Template created.",
  "emailTemplates.customStarterHint":
    "Not written yet: it starts from a short greeting. Write it and publish it to send it in campaigns.",
  "emailTemplates.state.NotWritten": "Not written",
  "retention.kind.email-templates": "Email templates",
  "emailTemplates.customPublished": "Published in {count} languages",
  "emailTemplates.customNotPublished": "Not published yet",
  // AI translation (2026-11-28).
  "settings.agentMapping.function.contentTranslator": "Content translator",
  "settings.agentMapping.functionHint.contentTranslator":
    "Translates multi-language content with AI: email templates, Help Center articles and lessons. Needs a ready text agent.",
  "settings.agentMapping.unassignedHint.contentTranslator":
    '"Translate with AI" buttons explain that an agent must be assigned here first.',
  "aiTranslation.button": "Translate with AI",
  "aiTranslation.title": "Translate with AI",
  "aiTranslation.from": "From {language}",
  "aiTranslation.into": "Into",
  "aiTranslation.replace": "Replace existing text",
  "aiTranslation.working": "Translating… this can take a minute.",
  "aiTranslation.notAssigned": "No agent translates content yet.",
  "aiTranslation.assign": "Assign one in Settings › Agents.",
  "aiTranslation.failed":
    "The translation could not be finished. Try again in a moment.",
  "aiTranslation.translate": "Translate",
  "aiTranslation.emailDescription":
    "The AI translates this language and saves the result as drafts. Review them, then publish each language.",
  "aiTranslation.emailReplaceHint":
    "Off: languages that already have their own text are kept.",
  "aiTranslation.emailDone":
    "Drafts ready in {languages}. Review and publish them.",
  "aiTranslation.skipped": "Kept as they were: {languages}.",
  "aiTranslation.someFailed":
    "Some text could not be translated safely in {languages}; check those languages.",
  "aiTranslation.formDescription":
    "The AI fills the other languages of this form from the one you are editing. Review them, then save.",
  "aiTranslation.formReplaceHint": "Off: only empty languages are filled.",
  "aiTranslation.formDone":
    "Translated into {languages}. Review the text, then save.",
  "emailTemplates.event.billingPlanActivated": "Plan activated",
  "emailTemplates.event.billingPlanRenewed": "Plan renewed",
  "emailTemplates.event.billingPlanUpgraded": "Plan upgraded",
  "emailTemplates.event.billingPlanChangeScheduled": "Plan change scheduled",
  "emailTemplates.event.billingPlanCanceled": "Plan renewal turned off",
  "emailTemplates.event.billingPaymentFailed": "Renewal payment failed",
  "emailTemplates.event.billingPlanGranted": "Plan set by an admin",
  "emailTemplates.event.billingExpiringSoon": "Plan ending soon",
  "emailTemplates.event.billingPlanExpired": "Plan ended",
  "jobs.feature.billing": "Billing",
  "jobs.name.billingReminders": "Send plan reminders",
  "jobs.description.billingReminders":
    "Emails subscribers whose plan ends within {days} days and does not renew by itself, and those whose plan has just ended.",
  "jobs.output.sent": "Sent {count}",
  "billingAdmin.cardTitle": "Card (Stripe)",
  "billingAdmin.cardHint":
    "People pay by card on Stripe's checkout page; the plan renews by itself every period.",
  "billingAdmin.cardEnabled": "Offer card payments",
  "billingAdmin.cardNotConfigured":
    "The server has no Stripe keys yet, so people do not see this method.",
  "billingAdmin.cardOffNote":
    "Turning cards off stops new card purchases only: plans already paid by card keep renewing and can still be managed.",
  "billingAdmin.noPaymentMethod":
    "Card and bank transfer are both off: people cannot buy a plan. Admins can still set plans by hand.",
  "billing.noPaymentMethod":
    "This workspace does not take online payments yet. Contact your administrator.",
  "errors.api.unauthorized": "Your session has ended. Please sign in again.",
  "errors.api.forbidden": "You do not have permission to do this.",
  "errors.api.notFound": "This item was not found. It may have been deleted.",
  "errors.api.concurrency":
    "Someone changed this at the same time. Reload and try again.",
  "errors.api.rateLimited": "Too many requests. Wait a moment and try again.",
  "errors.api.timeout": "The server took too long to answer. Try again.",
  "errors.api.maintenance": "The system is under maintenance. Try again later.",
  "errors.api.network":
    "Cannot reach the server. Check your connection and try again.",
  "errors.api.withReference": "{message} (Reference: {id})",
  "errors.code.AUTH_REAUTHENTICATION_REQUIRED":
    "Sign in again before trusting this device.",
  "errors.code.AUTH_INVALID_CREDENTIALS":
    "The email or password is not correct.",
  "errors.code.AUTH_EMAIL_TAKEN":
    "An account with this email already exists. Sign in instead.",
  "errors.code.AUTH_CODE_INVALID":
    "The verification code is not correct or has expired.",
  "errors.code.AUTH_CODE_COOLDOWN":
    "Wait a little before asking for a new code.",
  "errors.code.AUTH_EMAIL_NOT_VERIFIED": "Verify your email before signing in.",
  "errors.code.AUTH_ACCOUNT_INACTIVE":
    "This account is turned off. Contact your administrator.",
  "errors.code.AUTH_TWO_FACTOR_INVALID":
    "The two-factor code is not correct or has expired.",
  "errors.code.AUTH_TWO_FACTOR_ENABLED":
    "Two-factor authentication is already on.",
  "errors.code.TENANT_SCOPE_TENANT_REQUIRED": "A tenant claim is required.",
  "errors.code.TENANT_SCOPE_USER_REQUIRED":
    "An authenticated user is required.",
  "errors.code.TENANT_SCOPE_MEMBERSHIP_REQUIRED":
    "The user is not an active member of this tenant.",
  "errors.code.ROLE_LAST_ADMINISTRATOR":
    "This change would leave no active person able to manage roles and users here.",
  "errors.code.ROLE_BUILT_IN": "Built-in roles cannot be deleted.",
  "errors.code.ROLE_NAME_REQUIRED": "A role name is required.",
  "errors.code.ROLE_NOT_FOUND": "The role was not found.",
  "errors.code.ROLE_DUPLICATE": "A role with this name already exists.",
  "errors.code.ROLE_INVALID_PERMISSION":
    "One or more permission IDs are invalid.",
  "errors.code.ROLE_READ_ONLY":
    "Built-in and platform roles can only be changed with the permission to manage platform roles.",
  "errors.code.ROLE_OWNER_FIXED":
    "The Owner role always has every tenant permission and stays active.",
  "errors.code.ROLE_PERMISSION_NOT_HELD":
    "This needs permissions you don't have: you can only give, change or remove roles and permissions within your own.",
  "errors.code.ROLE_WRONG_SCOPE":
    "A platform role takes only platform permissions, and a tenant role only tenant permissions.",
  "errors.code.ROLE_TENANT_REQUIRED":
    "Choose a tenant first: roles are made inside a tenant.",
  "errors.code.ROLE_HAS_ASSIGNMENTS":
    "The role cannot be deleted while it has user assignments.",
  "errors.code.USER_ROLE_NOT_FOUND": "The user role assignment was not found.",
  "errors.code.USER_ROLE_USER_NOT_FOUND": "The user was not found.",
  "errors.code.USER_ROLE_ROLE_NOT_FOUND": "The role was not found.",
  "errors.code.USER_ROLE_USER_ID_MISMATCH":
    "The user in the request does not match.",
  "errors.code.USER_ROLE_INVALID_METADATA": "Metadata must be valid JSON.",
  "errors.code.USER_ROLE_DUPLICATE": "The user already has this role assigned.",
  "errors.code.USER_ROLE_NOT_MEMBER":
    "The person is not a member of this tenant.",
  "errors.code.USER_ROLE_PLATFORM_ROLE_FORBIDDEN":
    "Platform roles can only be given or taken away with the permission to manage platform roles.",
  "errors.code.AGENT_ACCESS_DENIED":
    "You do not have the required role on this agent.",
  "errors.code.AGENT_ACCESS_MEMBER_NOT_FOUND":
    "The user is not a member of this agent.",
  "errors.code.AGENT_ACCESS_MEMBER_ALREADY_EXISTS":
    "The user already has access to this agent.",
  "errors.code.AGENT_ACCESS_CREATOR_IS_IMPLICIT_OWNER":
    "The agent creator is always its owner and cannot be changed or removed.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_FOUND":
    "The department was not found in this workspace.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_ALREADY_INVITED":
    "The department already has access to this agent.",
  "errors.code.AGENT_ACCESS_DEPARTMENT_NOT_INVITED":
    "The department has no access to this agent.",
  "errors.code.AGENT_ACCESS_INVALID_ROLE": "Choose Use, Manage or Owner.",
  "errors.code.AGENT_ACCESS_INVITEE_NOT_TENANT_MEMBER":
    "Only active members of this workspace can be invited to an agent.",
  "errors.code.AGENT_CHAT_SESSION_COMPLETED":
    "This session has returned its result and takes no more messages. Start a new one.",
  "errors.code.AGENT_CHAT_ANSWER_WITHOUT_FILES":
    "Answer the agent's question first; attach files in your next message.",
  "errors.code.AGENT_CHAT_APPROVALS_REQUIRED":
    "Allow or deny each tool call the agent waits for.",
  "errors.code.AGENT_CHAT_NO_APPROVAL_WAITING":
    "The agent is not waiting for a tool call decision.",
  "errors.code.AGENT_CHAT_EVENT_WHILE_WAITING":
    "The session waits for a person's answer and cannot take an event now.",
  "errors.code.AGENT_CHAT_PROPOSAL_NOT_DECIDED":
    "The session can continue only after a decided proposal of this conversation.",
  "errors.code.AGENT_CHAT_INVALID_ATTACHMENT":
    "The attachment is unavailable, unverified, or outside the supported file limits.",
  "errors.code.AGENT_CHAT_ATTACHMENT_NOT_FOUND":
    "Chat attachment was not found.",
  "errors.code.AGENT_CHAT_INVALID_SESSION_UPDATE":
    "Use a title of 1-200 characters and an active or archived session status.",
  "errors.code.AGENT_CHAT_SESSION_READ_ONLY":
    "This conversation is archived or uses an unsupported storage mode.",
  "errors.code.AGENT_CHAT_MODEL_UNAVAILABLE":
    "Select an enabled Chat model assigned to this agent.",
  "errors.code.AGENT_CHAT_INVALID_PAGINATION":
    "The chat cursor or page size is invalid.",
  "errors.code.AGENT_CHAT_SESSION_NOT_FOUND": "Chat session was not found.",
  "errors.code.AGENT_CHAT_RUN_NOT_FOUND": "Agent run was not found.",
  "errors.code.AGENT_CHAT_AGENT_NOT_READY": "The agent is not ready for chat.",
  "errors.code.AGENT_CHAT_UNSUPPORTED_AGENT_MODE":
    "Only text prompt agents are currently supported for chat.",
  "errors.code.AGENT_CHAT_PROVIDER_UNAVAILABLE":
    "Microsoft Foundry could not complete the chat request.",
  "errors.code.AGENT_CHAT_GENERATED_FILE_UNAVAILABLE":
    "A file the analysis produced could not be read.",
  "errors.code.AGENT_CHAT_FILE_STAGING_UNAVAILABLE":
    "The attached file could not be prepared for analysis.",
  "errors.code.AGENT_CHAT_KNOWLEDGE_SEARCH_UNAVAILABLE":
    "The agent's knowledge could not be searched.",
  "errors.code.AGENT_CONNECTOR_NOT_FOUND": "The connector was not found.",
  "errors.code.AGENT_CONNECTOR_NAME_REQUIRED":
    "Give the connector a name of at most {max} characters.",
  "errors.code.AGENT_CONNECTOR_INVALID_LABEL":
    "The label must start with a lowercase letter and use only lowercase letters, digits and '_' (at most 40).",
  "errors.code.AGENT_CONNECTOR_LABEL_TAKEN":
    "Another connector of this workspace uses this label.",
  "errors.code.AGENT_CONNECTOR_INVALID_URL":
    "The server address must be a public https URL of at most 500 characters.",
  "errors.code.AGENT_CONNECTOR_DESCRIPTION_TOO_LONG":
    "The description can have at most {max} characters.",
  "errors.code.AGENT_CONNECTOR_TOKEN_TOO_LONG":
    "The access token can have at most {max} characters.",
  "errors.code.AGENT_CONNECTOR_TOOLS_REQUIRED":
    "List at most 50 tool names, without spaces.",
  "errors.code.AGENT_CONNECTOR_INVALID_APPROVAL_MODE":
    "Choose Assisted, Ask every time or Allow all.",
  "errors.code.AGENT_CONNECTOR_INVALID_DETAILS":
    "The publisher can have at most 100 characters, the category 40, and the icon must be a public https address.",
  "errors.code.AGENT_CONNECTOR_INVALID_SIGN_IN":
    "Choose how people sign in; signing in each person needs the server address.",
  "errors.code.AGENT_CONNECTOR_SIGN_IN_UNAVAILABLE":
    "Signing each person in needs the API's public address (AgentPlugins:PublicApiBaseUrl or Email:PublicApiBaseUrl).",
  "errors.code.AGENT_CONNECTOR_NO_SIGN_IN":
    "This server offers no OAuth sign-in Lumora can use (MCP authorization with PKCE). Choose Shared instead.",
  "errors.code.AGENT_CONNECTOR_NEEDS_REGISTERED_APP":
    "This server does not let Lumora register itself. Register an app at the service with the redirect address {redirectUri}, put its client ID and secret in the server configuration (AgentPlugins:Apps:<name>), then choose that sign-in app.",
  "errors.code.AGENT_CONNECTOR_APP_NOT_CONFIGURED":
    "The sign-in app '{name}' is not configured on this server. Set AgentPlugins:Apps:{name}:ClientId and ClientSecret (Key Vault, user secrets or environment variables).",
  "errors.code.AGENT_CONNECTOR_TOO_MANY":
    "A workspace can have at most {max} connectors.",
  "errors.code.AGENT_DELETION_STARTED":
    "Agent resource deletion has started. Retry deletion; this agent can no longer be restored.",
  "errors.code.AGENT_RETAINED_HISTORY":
    "This agent has retained chat or usage history. Archive it instead of deleting it.",
  "errors.code.AGENT_NOT_FOUND": "Agent was not found.",
  "errors.code.AGENT_NAME_REQUIRED": "Agent name is required.",
  "errors.code.AGENT_CATEGORY_NOT_FOUND":
    "Choose one of this workspace's agent categories.",
  "errors.code.AGENT_FUNCTION_NOT_ALLOWED":
    "One of the selected function tools is not offered to this workspace's agents.",
  "errors.code.AGENT_NAME_ALREADY_EXISTS":
    "An agent with this name already exists in the tenant.",
  "errors.code.AGENT_INVALID_STATE":
    "The agent cannot be changed in its current state.",
  "errors.code.AGENT_DEFAULT_MODEL_REQUIRED":
    "Select one or more enabled chat models and choose exactly one of them as the default.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_FOUND":
    "The selected model deployment was not found.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_DISABLED":
    "The selected model deployment is disabled.",
  "errors.code.AGENT_CHAT_MODEL_REQUIRED":
    "The selected model must be a chat or voice model.",
  "errors.code.AGENT_VOICE_MODEL_ONE": "Choose at most one voice model.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NOT_VISIBLE":
    "The selected model deployment is not available for Agent configuration.",
  "errors.code.AGENT_MODEL_DEPLOYMENT_NAME_REQUIRED":
    "The selected model deployment has no deployment name.",
  "errors.code.AGENT_TEMPERATURE_NOT_SUPPORTED":
    "The selected model deployment does not support a custom temperature.",
  "errors.code.AGENT_UNSUPPORTED_MODEL_PROVIDER":
    "Only Microsoft Foundry model deployments can be used by the configured Agent runtime.",
  "errors.code.AGENT_TENANT_CONTEXT_REQUIRED": "A tenant claim is required.",
  "errors.code.AGENT_USER_CONTEXT_REQUIRED":
    "An authenticated user is required.",
  "errors.code.AGENT_TENANT_MEMBERSHIP_REQUIRED":
    "The user is not an active member of this tenant.",
  "errors.code.AGENT_DELETION_CLEANUP_FAILED":
    "Some agent files or conversations could not be deleted. The agent is archived; retry the deletion.",
  "errors.code.AGENT_PICKED_PLUGIN_NOT_READY":
    "A picked plugin is not available to you: connect it or turn it on under Settings › Plugins first.",
  "errors.code.AGENT_GROUP_NOT_FOUND": "Agent group was not found.",
  "errors.code.AGENT_GROUP_CONVERSATION_NOT_FOUND":
    "Group conversation was not found.",
  "errors.code.AGENT_GROUP_RUN_NOT_FOUND": "Group run was not found.",
  "errors.code.AGENT_GROUP_COORDINATOR_NOT_MEMBER":
    "The coordinator must be one of the group members.",
  "errors.code.AGENT_GROUP_CONVERSATION_READ_ONLY":
    "This group conversation is archived.",
  "errors.code.AGENT_GROUP_INVALID_CONVERSATION_UPDATE":
    "Use a title of 1-200 characters and an active or archived status.",
  "errors.code.AGENT_GROUP_INVALID_PAGINATION":
    "The cursor, page size or sequence is invalid.",
  "errors.code.AGENT_GROUP_TARGET_NOT_MEMBER":
    "The mentioned agent is not a member of this group.",
  "errors.code.AGENT_GROUP_RUN_NOT_STOPPABLE":
    "Only queued or running group runs can be stopped.",
  "errors.code.AGENT_GROUP_RUN_NOT_RETRYABLE":
    "Only the latest failed or stopped run can be retried while no other run is active.",
  "errors.code.AGENT_GROUP_MEMBER_UNAVAILABLE":
    'Agent "{agentName}" is unavailable: it must be active, chat-enabled for you and have a default Chat model.',
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_FOUND":
    "Agent was not found in the tenant.",
  "errors.code.AGENT_KNOWLEDGE_FILE_AGENT_NOT_READY":
    "The agent must be provisioned in Microsoft Foundry before adding knowledge files.",
  "errors.code.AGENT_KNOWLEDGE_FILE_TENANT_MEMBERSHIP_REQUIRED":
    "An active tenant membership is required to upload Agent knowledge files.",
  "errors.code.AGENT_KNOWLEDGE_FILE_INVALID_UPLOAD":
    "The knowledge file upload is invalid.",
  "errors.code.AGENT_KNOWLEDGE_FILE_ALREADY_ADDED":
    "This file is already in the agent's knowledge.",
  "errors.code.AGENT_KNOWLEDGE_FILE_UNSUPPORTED_TYPE":
    "This type of file cannot be added to an agent's knowledge.",
  "errors.code.AGENT_KNOWLEDGE_FILE_QUEUE_PUBLISH_FAILED":
    "The ingestion job was stored but could not be queued.",
  "errors.code.AGENT_KNOWLEDGE_FILE_NOT_FOUND":
    "The knowledge file was not found for this agent.",
  "errors.code.AGENT_KNOWLEDGE_FILE_INDEXING_IN_PROGRESS":
    "The knowledge file is being indexed. Try again when indexing has finished.",
  "errors.code.AGENT_KNOWLEDGE_FILE_PROVIDER_CLEANUP_FAILED":
    "The knowledge file could not be removed from the agent's search index. Nothing was deleted; try again.",
  "errors.code.AGENT_PROVISIONING_UNSUPPORTED_PROVIDER":
    "The requested Agent provider is not supported.",
  "errors.code.AGENT_PROVISIONING_FAILED":
    "Agent provider provisioning failed.",
  "errors.code.AGENT_PROVISIONING_INVALID_CONFIGURATION":
    "Microsoft Foundry provisioning configuration is invalid.",
  "errors.code.AI_MODEL_DEPLOYMENT_DISABLE_BEFORE_DELETE":
    "Disable the model registration before deleting it.",
  "errors.code.AI_MODEL_DEPLOYMENT_IN_USE":
    "This model registration is assigned to an agent or retained in chat/usage history. Keep it disabled instead.",
  "errors.code.AI_MODEL_DEPLOYMENT_NOT_FOUND":
    "The AI model deployment was not found.",
  "errors.code.AI_MODEL_DEPLOYMENT_DUPLICATE_DEPLOYMENT_NAME":
    "A registration with this deployment name already exists in the Lumora catalog.",
  "errors.code.TENANT_AGENT_SETTINGS_TENANT_NOT_FOUND":
    "The tenant was not found.",
  "errors.code.TENANT_AGENT_SETTINGS_CATEGORIES_REQUIRED":
    "Send the complete list of categories.",
  "errors.code.TENANT_AGENT_SETTINGS_TOO_MANY_CATEGORIES":
    "A workspace can have at most 50 agent categories.",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_CATEGORY_NAME":
    "Category names need 1 to 60 characters.",
  "errors.code.TENANT_AGENT_SETTINGS_DUPLICATE_CATEGORY_NAME":
    "Each category name can be used once.",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_CATEGORY":
    "A category in the list does not belong to this tenant.",
  "errors.code.TENANT_AGENT_SETTINGS_UNKNOWN_FUNCTION":
    "Choose function tools from the catalog, each once.",
  "errors.code.TENANT_AGENT_SETTINGS_INVALID_PERSONAL_PLUGIN_LIMIT":
    "The personal plugin limit is a number from 0 to {max}.",
  "errors.code.AGENT_EVALUATION_SUITE_NOT_FOUND":
    "The evaluation suite was not found.",
  "errors.code.AGENT_EVALUATION_CASE_NOT_FOUND":
    "The evaluation case was not found.",
  "errors.code.AGENT_EVALUATION_RUN_NOT_FOUND":
    "The evaluation run was not found.",
  "errors.code.AGENT_EVALUATION_SOURCE_RUN_NOT_FOUND":
    "Only your own direct-chat runs with this agent can become cases.",
  "errors.code.AGENT_FEEDBACK_ANSWER_NOT_FOUND": "The answer was not found.",
  "errors.code.AGENT_FEEDBACK_INVALID_RATING":
    "Rate the answer Helpful or NotHelpful.",
  "errors.code.AGENT_FUNCTION_MAPPING_UNKNOWN_FUNCTION":
    "The agent function does not exist.",
  "errors.code.AGENT_FUNCTION_MAPPING_AGENT_NOT_USABLE":
    "The agent is not ready for this function or uses the wrong interaction mode.",
  "errors.code.AGENT_FUNCTION_MAPPING_MODEL_NOT_AVAILABLE":
    "Choose one of the agent's enabled models.",
  "errors.code.AGENT_FUNCTION_MAPPING_CONFLICT":
    "The mapping changed; reload it and retry.",
  "errors.code.AGENT_PERSONAL_PLUGIN_NOT_SUPPORTED":
    "This workspace does not offer that plugin.",
  "errors.code.AGENT_PERSONAL_PLUGIN_TURNED_OFF":
    "This workspace has turned personal plugins off.",
  "errors.code.AGENT_PERSONAL_PLUGIN_LIMIT_REACHED":
    "You can have at most {limit} plugins on. Turn one off first.",
  "errors.code.AGENT_PLUGIN_CATALOG_NOT_FOUND":
    "The catalog entry was not found.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_KEY":
    "The key must start with a lowercase letter and use only lowercase letters, digits and '_' (at most 40).",
  "errors.code.AGENT_PLUGIN_CATALOG_KEY_TAKEN":
    "Another catalog entry uses this key.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_DETAILS":
    "Check the details: a name of at most 100 characters, a public https server address, a publisher of at most 100 characters, and a valid category and icon.",
  "errors.code.AGENT_PLUGIN_CATALOG_INVALID_SIGN_IN":
    "Choose how people sign in. Scopes take at most 1,000 characters, and a sign-in app name uses only lowercase letters, digits, '_' or '-'.",
  "errors.code.AGENT_PLUGIN_NOT_FOUND": "The plugin was not found.",
  "errors.code.AGENT_PLUGIN_NOT_PERSONAL":
    "This plugin does not ask each person to sign in.",
  "errors.code.AGENT_PLUGIN_NOT_READY":
    "This plugin's sign-in is not set up yet; ask your administrator.",
  "errors.code.SKILL_IMPORT_SOURCE_REQUIRED":
    "Give a GitHub folder address or upload a .zip or .skill file.",
  "errors.code.SKILL_IMPORT_NOTHING_FOUND":
    "No folder with a SKILL.md was found there.",
  "errors.code.SKILL_IMPORT_NOTHING_SELECTED":
    "Choose at least one skill that can be imported.",
  "errors.code.AGENT_FILE_RETENTION_INVALID_DAYS":
    "Choose 0 (off) or a number of days from 1 to {max}.",
  "errors.code.AI_USAGE_INVALID_RANGE":
    "The usage report date range is invalid.",
  "errors.code.AUDIT_LOG_INVALID_FILTERS": "The audit log filters are invalid.",
  "errors.code.EXTERNAL_LOGIN_PROVIDER_UNAVAILABLE":
    "This sign-in provider is not available.",
  "errors.code.EXTERNAL_LOGIN_NOT_LINKED":
    "This provider is not linked to your account.",
  "errors.code.USER_INVITATION_INVALID":
    "The invitation is invalid, expired or already accepted.",
  "errors.code.USER_INVITATION_UNAVAILABLE":
    "This account or tenant membership is unavailable. Contact an administrator.",
  "errors.code.USER_INVITATION_FORBIDDEN":
    "Active membership of the invitation tenant is required.",
  "errors.code.USER_INVITATION_INVALID_ORIGIN":
    "Use an active, registered portal domain for this tenant.",
  "errors.code.USER_INVITATION_ALREADY_MEMBER":
    "This user is already an active member of this tenant.",
  "errors.code.USER_INVITATION_COOLDOWN":
    "Wait 60 seconds before sending another invitation to this email.",
  "errors.code.USER_INVITATION_NOT_FOUND": "The invitation was not found.",
  "errors.code.USER_INVITATION_ALREADY_ACCEPTED":
    "This invitation was already accepted.",
  "errors.code.USER_INVITATION_SIGN_IN_REQUIRED":
    "Sign in with the invited email address before accepting. Existing passwords cannot be changed through an invitation.",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_KEY":
    "The bank-feed webhook key is missing or wrong.",
  "errors.code.BANK_TRANSFER_INVALID_WEBHOOK_PAYLOAD":
    "The bank-feed transaction is malformed.",
  "errors.code.BANK_TRANSFER_INVALID_RECEIPT_QUERY":
    "Choose a listed view and a search of at most 100 characters.",
  "errors.code.BILLING_CATALOG_ACCESS_DENIED":
    "An active membership of the current workspace is required.",
  "errors.code.BILLING_CATALOG_VERSION_CONFLICT":
    "The pricing changed; reload it and retry with its current version.",
  "errors.code.BILLING_CATALOG_PROMOTION_NOT_FOUND":
    "The promotion was not found.",
  "errors.code.SUBSCRIPTION_TIER_GRANT_ACCESS_DENIED":
    "You do not have permission to set plans by hand.",
  "errors.code.BRANDING_IMAGE_NOT_FOUND": "The image was not found.",
  "errors.code.BRANDING_IMAGE_EMPTY": "Choose an image file.",
  "errors.code.BRANDING_IMAGE_TOO_LARGE": "Images can be at most 1 MB.",
  "errors.code.BRANDING_IMAGE_UNSUPPORTED_FORMAT":
    "Use a PNG, JPEG or WebP image.",
  "errors.code.CHANNEL_NOT_FOUND": "The channel was not found.",
  "errors.code.CHANNEL_CONVERSATION_NOT_FOUND":
    "The conversation was not found.",
  "errors.code.CHANNEL_AGENT_NOT_FOUND": "The agent was not found.",
  "errors.code.DATA_LIFECYCLE_UNKNOWN_KIND":
    "This kind of object cannot be deleted here.",
  "errors.code.DATA_LIFECYCLE_NOT_FOUND": "The object was not found.",
  "errors.code.DATA_LIFECYCLE_FORBIDDEN":
    "You cannot delete this kind of object.",
  "errors.code.DATA_LIFECYCLE_NOT_IN_TRASH": "Move it to the trash first.",
  "errors.code.DATA_LIFECYCLE_NAME_MISMATCH": "Type the exact name to confirm.",
  "errors.code.DATA_LIFECYCLE_INVALID_PAGE":
    "Choose a page from 1 and a page size from 1 to 100.",
  "errors.code.DATA_LIFECYCLE_INVALID_DAYS":
    "Choose 0 (keep until deleted) or 1 to 3650 days.",
  "errors.code.DEPARTMENT_NOT_FOUND": "The department was not found.",
  "errors.code.DEPARTMENT_PARENT_NOT_FOUND":
    "The parent department was not found.",
  "errors.code.DEPARTMENT_INVALID_NAME":
    "Department names need 1 to 120 characters.",
  "errors.code.DEPARTMENT_DESCRIPTION_TOO_LONG":
    "Descriptions can have at most 500 characters.",
  "errors.code.DEPARTMENT_DUPLICATE_NAME":
    "Another department under the same parent already has this name.",
  "errors.code.DEPARTMENT_CYCLE":
    "A department cannot move under itself or one of its own sub-departments.",
  "errors.code.DEPARTMENT_HAS_CHILDREN":
    "Move or delete the sub-departments first.",
  "errors.code.DEPARTMENT_INVALID_MEMBERS":
    "Choose 1 to 100 people who are active members of this workspace.",
  "errors.code.DEPARTMENT_MEMBER_NOT_FOUND":
    "This person is not in the department.",
  "errors.code.DEPARTMENT_SAME_DEPARTMENT":
    "Choose a different department to transfer to.",
  "errors.code.DEPARTMENT_TOO_MANY_USERS":
    "Ask for at most 200 people at a time.",
  "errors.code.DEPARTMENT_INVALID_QUERY":
    "Searches can have at most 100 characters.",
  "errors.code.EMAIL_CAMPAIGN_NOT_FOUND": "The campaign was not found.",
  "errors.code.EMAIL_CAMPAIGN_NOT_EDITABLE":
    "Only drafts and scheduled campaigns can be changed. Duplicate it to send it again.",
  "errors.code.EMAIL_CAMPAIGN_NOT_CANCELLABLE":
    "Only scheduled campaigns and campaigns being sent can be cancelled.",
  "errors.code.EMAIL_CAMPAIGN_NOT_SENDABLE":
    "This campaign was already sent or cancelled.",
  "errors.code.EMAIL_CAMPAIGN_SENDING":
    "Cancel the campaign before deleting it.",
  "errors.code.EMAIL_CAMPAIGN_NO_RECIPIENTS":
    "The audience reaches nobody yet.",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_IN_PAST": "Choose a time in the future.",
  "errors.code.EMAIL_CAMPAIGN_SCHEDULE_TOO_FAR": "Choose a time within a year.",
  "errors.code.EMAIL_CAMPAIGN_NO_TENANT": "Choose a workspace first.",
  "errors.code.EMAIL_CAMPAIGN_INVALID_LINK": "This link is not valid.",
  "errors.code.EMAIL_CAMPAIGN_NO_EMAIL": "Your account has no email address.",
  "errors.code.EMAIL_CAMPAIGN_TEST_FAILED": "The test email could not be sent.",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_FOUND":
    "Choose one of the workspace's templates (Email › Templates).",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_NOT_PUBLISHED":
    "Publish the template in at least one language before sending it.",
  "errors.code.EMAIL_CAMPAIGN_TEMPLATE_IN_USE":
    "A scheduled campaign or one being sent uses this template. Cancel it first.",
  "errors.code.EMAIL_SETTINGS_TENANT_REQUIRED": "Choose a workspace first.",
  "errors.code.EMAIL_SETTINGS_FORBIDDEN":
    "You cannot change the email settings.",
  "errors.code.EMAIL_SETTINGS_NOT_FOUND": "This item does not exist.",
  "errors.code.EMAIL_TEMPLATE_NOT_FOUND":
    "This email or language does not exist.",
  "errors.code.EMAIL_TEMPLATE_FORBIDDEN": "You cannot change these templates.",
  "errors.code.EMAIL_TEMPLATE_TENANT_REQUIRED": "Choose a workspace first.",
  "errors.code.EMAIL_TEMPLATE_INVALID_SUBJECT":
    "The subject needs 1 to 200 characters.",
  "errors.code.EMAIL_TEMPLATE_INVALID_PREHEADER":
    "The preheader can have at most 200 characters.",
  "errors.code.EMAIL_TEMPLATE_INVALID_BODY":
    "The body needs 1 to 100,000 characters.",
  "errors.code.EMAIL_TEMPLATE_NO_DRAFT": "There is no draft to publish.",
  "errors.code.EMAIL_TEMPLATE_NO_OVERRIDE":
    "This workspace uses the default for this language.",
  "errors.code.EMAIL_TEMPLATE_INVALID_RECIPIENTS":
    "Enter 1 to 5 valid email addresses.",
  "errors.code.EMAIL_TEMPLATE_MISSING_VALUES":
    "Fill in {names} before sending.",
  "errors.code.HELP_CENTER_ACCESS_DENIED":
    "An active membership of the current workspace is required.",
  "errors.code.HELP_CENTER_ARTICLE_NOT_FOUND":
    "The help article was not found.",
  "errors.code.HELP_CENTER_VERSION_CONFLICT":
    "The article changed; reload it and retry with its current version.",
  "errors.code.HELP_CENTER_TICKET_NOT_FOUND":
    "The support request was not found.",
  "errors.code.JOB_FORBIDDEN": "You cannot manage background jobs.",
  "errors.code.JOB_NOT_FOUND": "This job does not exist or is not assigned.",
  "errors.code.JOB_UNKNOWN_JOB": "This job is not declared.",
  "errors.code.JOB_INVALID_MAX_DURATION":
    "The maximum duration must be between {min} and {max} minutes.",
  "errors.code.JOB_INVALID_TIME_ZONE": "Choose a time zone from the list.",
  "errors.code.JOB_INVALID_RANGE":
    "The start date must be before the end date.",
  "errors.code.LEGAL_NOT_FOUND": "This document or version does not exist.",
  "errors.code.LEGAL_FORBIDDEN": "You cannot change the legal documents.",
  "errors.code.LEGAL_INVALID_TITLE": "The title needs 1 to 200 characters.",
  "errors.code.LEGAL_INVALID_BODY": "The text needs 1 to 200,000 characters.",
  "errors.code.LEGAL_INVALID_NOTE": "The note can have at most 500 characters.",
  "errors.code.NAVIGATION_LAYOUT_TENANT_REQUIRED": "Choose a workspace first.",
  "errors.code.NOTIFICATION_INVALID_PREFERENCES":
    "Notification preference values are required.",
  "errors.code.NOTIFICATION_NOT_FOUND": "The notification was not found.",
  "errors.code.ONTOLOGY_ACTION_NOT_FOUND":
    "The action type was not found in this pack version.",
  "errors.code.ONTOLOGY_ACTION_PROPOSAL_NOT_FOUND":
    "The action proposal was not found.",
  "errors.code.ONTOLOGY_ACTION_LOG_ENTRY_NOT_FOUND":
    "The action log entry was not found.",
  "errors.code.ONTOLOGY_ACTION_EDITOR_REQUIRED":
    "Running this action needs the Editor role in the pack's workspace.",
  "errors.code.ONTOLOGY_ACTION_OWNER_REQUIRED":
    "Only a workspace owner other than the requester can approve this action.",
  "errors.code.ONTOLOGY_ACTION_NOT_REQUESTER":
    "Only the person the proposal was made for can confirm it.",
  "errors.code.ONTOLOGY_ACTION_NOT_PENDING":
    "The proposal has already been decided.",
  "errors.code.ONTOLOGY_ACTION_EXPIRED":
    "The proposal expired; propose the action again.",
  "errors.code.ONTOLOGY_ACTION_CONFLICT":
    "An object changed while the action ran; nothing was applied. Try again.",
  "errors.code.ONTOLOGY_ACTION_NOT_REVERTIBLE":
    "This action cannot be reverted.",
  "errors.code.ONTOLOGY_ACTION_ALREADY_REVERTED":
    "This action has already been reverted.",
  "errors.code.ONTOLOGY_ACTION_CHANGED_SINCE":
    "The objects changed after this action, so it cannot be reverted without losing those changes.",
  "errors.code.ONTOLOGY_ACTION_APPROVAL_NEEDED":
    "This action needs a workspace owner's approval; request it instead.",
  "errors.code.ONTOLOGY_ENGINE_DATA_ACCESS_DENIED":
    "You do not have access to this pack's data. Ask a workspace owner to add you as a viewer.",
  "errors.code.ONTOLOGY_ENGINE_OBJECT_NOT_FOUND": "The object was not found.",
  "errors.code.ONTOLOGY_ENGINE_NO_PUBLISHED_VERSION":
    "The pack has no published version to read objects with.",
  "errors.code.ONTOLOGY_ENGINE_PROPERTY_RESTRICTED":
    "'{property}' of '{objectType}' is restricted for your workspace role, so it cannot be filtered, sorted, grouped, followed or returned.",
  "errors.code.ONTOLOGY_INTEGRATION_NOT_FOUND":
    "The integration was not found.",
  "errors.code.ONTOLOGY_INTEGRATION_DUPLICATE":
    "An integration with this name or host already exists.",
  "errors.code.ONTOLOGY_PACK_NOT_FOUND": "The ontology pack was not found.",
  "errors.code.ONTOLOGY_VERSION_NOT_FOUND":
    "The ontology pack version was not found.",
  "errors.code.ONTOLOGY_DEFINITION_NOT_FOUND":
    "The definition was not found in this version.",
  "errors.code.ONTOLOGY_PACK_API_NAME_EXISTS":
    "A pack with this API name already exists in this organization.",
  "errors.code.ONTOLOGY_ACCESS_DENIED":
    "You do not have the permission this needs on this ontology.",
  "errors.code.ONTOLOGY_CREATE_DENIED":
    "You may not create or import ontologies.",
  "errors.code.ONTOLOGY_DEFINITION_EXISTS":
    "A definition with this API name already exists in this version.",
  "errors.code.ONTOLOGY_DRAFT_EXISTS":
    "The pack already has a draft. Publish or discard it first.",
  "errors.code.ONTOLOGY_VERSION_NOT_DRAFT":
    "Only a draft version can be changed.",
  "errors.code.ONTOLOGY_PACK_ARCHIVED": "The pack is archived.",
  "errors.code.ONTOLOGY_TOO_MANY_DEFINITIONS":
    "A version can hold at most 300 definitions.",
  "errors.code.ONTOLOGY_NO_PUBLISHED_VERSION":
    "The pack has no published version.",
  "errors.code.ONTOLOGY_VERSION_NOT_PUBLISHED":
    "Only a published version of this pack can be selected.",
  "errors.code.ONTOLOGY_PACK_NOT_ARCHIVED":
    "Archive the pack before deleting its data.",
  "errors.code.ONTOLOGY_PACK_IN_USE":
    "{agents} agent(s) still use this pack. Choose another pack for them first.",
  "errors.code.ONTOLOGY_PUBLISH_BLOCKED":
    "The version has {errorCount} validation error(s). Fix them before publishing.",
  "errors.code.AUTH_DEVICE_SESSION_INVALID":
    "The device session is invalid or expired.",
  "errors.code.AUTH_FIELDS_REQUIRED": "Fill in the required fields.",
  "errors.code.SUBSCRIPTION_CHECKOUT_NOT_FOUND":
    "Checkout session was not found.",
  "errors.code.SUBSCRIPTION_NO_BILLING_ACCOUNT":
    "No Stripe subscription is available to manage.",
  "errors.code.SUBSCRIPTION_USER_NOT_FOUND": "User was not found",
  "errors.code.SUBSCRIPTION_PAYMENT_NOT_FOUND": "Payment was not found",
  "errors.code.SUBSCRIPTION_INVALID_PAYMENT_COMPLETION":
    "Payment completion status is required.",
  "errors.code.USER_SELF_LIFECYCLE_CHANGE":
    "You cannot deactivate, remove or delete yourself.",
  "errors.code.USER_ACCOUNT_INACTIVE":
    "The account itself is deactivated; it cannot be reactivated in a tenant.",
  "errors.code.USER_VERIFICATION_REQUIRED":
    "Account lifecycle changes require a verified account.",
  "errors.code.USER_DEACTIVATE_BEFORE_DELETE":
    "Deactivate the account before deleting it.",
  "errors.code.USER_HAS_RELATED_DATA":
    "The account has memberships or retained application data. Remove unused memberships or keep the account deactivated.",
  "errors.code.USER_NOT_FOUND": "The user was not found.",
  "errors.code.USER_CURRENT_PASSWORD_INVALID":
    "The current password is invalid.",
  "errors.code.USER_PASSWORD_REQUIRED": "A password is required.",
  "errors.code.STATISTICS_INVALID_PERIOD":
    "Choose a period of 7, 30 or 90 days.",
  "errors.code.TENANT_STATUS_ACTION_REQUIRED":
    "Use the separately authorized activate or deactivate action to change tenant status.",
  "errors.code.TENANT_NOT_FOUND":
    "No active tenant is configured for the provided host.",
  "errors.code.TENANT_INVALID_HOST": "The provided host is invalid.",
  "errors.code.TENANT_INVALID_TENANT_CONTEXT":
    "The requested tenant context is invalid.",
  "errors.code.TENANT_MEMBERSHIP_REQUIRED":
    "The user is not an active member of this tenant.",
  "errors.code.TENANT_REGISTRATION_DISABLED":
    "Self-registration is disabled for this private tenant.",
  "errors.code.TENANT_MANAGEMENT_NOT_FOUND": "The tenant was not found.",
  "errors.code.TENANT_INACTIVE": "The tenant is inactive.",
  "errors.code.TENANT_SLUG_ALREADY_EXISTS":
    "A tenant with this slug already exists.",
  "errors.code.TENANT_DOMAIN_ALREADY_EXISTS":
    "This host is already assigned to a tenant.",
  "errors.code.TENANT_DOMAIN_NOT_FOUND": "The tenant domain was not found.",
  "errors.code.TENANT_MEMBER_NOT_FOUND": "The tenant membership was not found.",
  "errors.code.TENANT_MEMBER_ALREADY_EXISTS":
    "The user already has a membership in this tenant.",
  "errors.code.TENANT_USER_NOT_FOUND":
    "No user account exists with this email.",
  "errors.code.TENANT_USER_INACTIVE":
    "The user account must be verified and active before the membership can be activated.",
  "errors.code.AGENT_ACTIONS_INVALID":
    "Action types must be at most 100 distinct, non-empty action type names.",
  "errors.code.AGENT_ACTION_TYPES_TOO_MANY":
    "At most {max} action types can be allowed.",
  "errors.code.AGENT_ACTION_TYPE_UNKNOWN":
    "'{actionType}' is not an action type of {ontology} v{version}.",
  "errors.code.AGENT_AUTOMATION_EVENT_MESSAGE_REQUIRED":
    "The event needs a message.",
  "errors.code.AGENT_AUTOMATION_INITIAL_MESSAGE_REQUIRED":
    "The agent needs an initial message to run from an automation.",
  "errors.code.AGENT_CHAT_ANSWERS_INVALID":
    "Answer at most {maxFields} questions, each in at most {maxLength} characters.",
  "errors.code.AGENT_CHAT_APPROVALS_DUPLICATE":
    "Decide each waiting tool call once.",
  "errors.code.AGENT_DEFAULT_MODEL_ONE":
    "Exactly one selected model must be the default.",
  "errors.code.AGENT_EVALUATION_FUNCTIONS_INVALID":
    "Expected functions can be {functions}.",
  "errors.code.AGENT_EVALUATION_MODEL_COUNT_INVALID":
    "Choose 1 to {max} of the agent's models.",
  "errors.code.AGENT_EVALUATION_MODEL_NOT_OFFERED":
    "Choose models the agent offers.",
  "errors.code.AGENT_EVALUATION_NO_CASES":
    "Add a case before running the suite.",
  "errors.code.AGENT_EVALUATION_PASS_SCORE_INVALID":
    "The pass score is between 0.1 and 1, with at most two decimals.",
  "errors.code.AGENT_EVALUATION_PHRASES_INVALID":
    "Up to 20 expected phrases of up to 200 characters.",
  "errors.code.AGENT_EVALUATION_QUESTION_INVALID":
    "A case needs a question of up to 4,000 characters.",
  "errors.code.AGENT_EVALUATION_RUBRIC_TOO_LONG":
    "The rubric is up to 2,000 characters.",
  "errors.code.AGENT_EVALUATION_SUITE_NAME_INVALID":
    "A suite needs a name of up to 200 characters.",
  "errors.code.AGENT_EVALUATION_TOO_MANY_CASES":
    "A suite holds at most {max} cases.",
  "errors.code.AGENT_FUNCTIONS_INVALID":
    "Functions must be distinct, known function names.",
  "errors.code.AGENT_GROUP_MEMBER_COUNT_INVALID":
    "A group needs {min}-{max} agents.",
  "errors.code.AGENT_GROUP_MEMBER_DUPLICATE":
    "Each agent can join a group only once.",
  "errors.code.AGENT_GROUP_MESSAGE_INVALID":
    "A message needs 1 to 10,000 characters.",
  "errors.code.AGENT_GROUP_NAME_INVALID":
    "A group name needs 1 to 120 characters.",
  "errors.code.AGENT_GROUP_TOO_MANY_ATTACHMENTS":
    "Attach at most {max} different files.",
  "errors.code.AGENT_KNOWLEDGE_CONTENT_TYPE_UNSUPPORTED":
    "This type of file is not supported.",
  "errors.code.AGENT_MAX_TOKENS_INVALID":
    "The token limit must be greater than zero when set.",
  "errors.code.AGENT_MEMBER_PERMISSIONS_REQUIRED":
    "Give the permissions (or a role).",
  "errors.code.AGENT_MEMBER_PERMISSION_UNKNOWN": "Unknown agent permission.",
  "errors.code.AGENT_MODEL_DUPLICATE": "A model can be selected only once.",
  "errors.code.AGENT_ONTOLOGIES_REQUIRED":
    "List the agent's ontologies; an empty list removes them all.",
  "errors.code.AGENT_ONTOLOGIES_TOO_MANY":
    "An agent reads at most {max} ontologies.",
  "errors.code.AGENT_ONTOLOGY_DUPLICATE":
    "An ontology can be chosen only once.",
  "errors.code.AGENT_ONTOLOGY_ID_REQUIRED": "Every ontology needs its ID.",
  "errors.code.AGENT_PROVIDER_NAME_VOICE_ONLY":
    "A provider agent name can only be set for voice.",
  "errors.code.AGENT_PROVIDER_UNSUPPORTED": "This provider is not supported.",
  "errors.code.AGENT_PROVIDER_VERSION_VOICE_ONLY":
    "A provider agent version can only be set for voice.",
  "errors.code.AGENT_TEMPERATURE_INVALID":
    "Temperature must be between 0 and 2.",
  "errors.code.AGENT_VOICE_CACHED_PRICE_TOO_HIGH":
    "The cached input price cannot be higher than the text input price.",
  "errors.code.AGENT_VOICE_PRICES_INVALID":
    "Voice prices are numbers from 0 to 10,000 USD per million tokens, with at most 8 decimals.",
  "errors.code.AGENT_VOICE_PRICES_VOICE_ONLY":
    "Voice prices can only be set for voice.",
  "errors.code.AI_MODEL_CACHED_PRICE_TOO_HIGH":
    "The cached input price cannot be higher than the input price.",
  "errors.code.AI_MODEL_CACHE_WRITE_NOT_VOICE":
    "Voice models are not billed for cache writes. Leave the cache write price empty.",
  "errors.code.AI_MODEL_AUDIO_PRICE_VOICE_ONLY":
    "Only voice models have audio prices.",
  "errors.code.AI_MODEL_CACHED_AUDIO_PRICE_TOO_HIGH":
    "The cached audio input price cannot be higher than the audio input price.",
  "errors.code.AI_MODEL_AUDIO_PRICE_REQUIRED":
    "Enter the audio input and output prices.",
  "errors.code.AI_MODEL_DEPLOYMENT_NAME_INVALID":
    "Enter the exact name of an existing Microsoft Foundry deployment.",
  "errors.code.AI_MODEL_INPUT_PRICE_REQUIRED":
    "Set the input price per million tokens.",
  "errors.code.AI_MODEL_METADATA_SECRET": "Metadata must not contain secrets.",
  "errors.code.AI_MODEL_OUTPUT_PRICE_REQUIRED":
    "Set the output price per million tokens.",
  "errors.code.AI_MODEL_PRICE_INVALID":
    "Prices must be between 0 and {max} USD per million tokens.",
  "errors.code.AI_MODEL_REASONING_CHAT_ONLY":
    "Reasoning effort applies to chat models only.",
  "errors.code.AI_USAGE_RANGE_INVALID":
    "Usage reports need a date range of at most 367 days, start before end.",
  "errors.code.AUDIT_LOG_DATE_RANGE_INVALID":
    "The end date must not be before the start date.",
  "errors.code.BILLING_BUDGET_INVALID":
    "Allowances must be between 0.01 and 10,000 USD, with at most four decimals.",
  "errors.code.BILLING_CAMPAIGN_END_REQUIRED": "A campaign needs an end date.",
  "errors.code.BILLING_CAMPAIGN_NO_CODE":
    "Campaigns apply automatically and have no code.",
  "errors.code.BILLING_COUPON_CODE_INVALID":
    "Coupon codes use 3–32 letters, digits, '-' or '_' and start with a letter or digit.",
  "errors.code.BILLING_GRANT_ACCOUNT_REQUIRED":
    "Choose the account by user id or email.",
  "errors.code.BILLING_GRANT_AMOUNT_INVALID":
    "The amount received must be zero or more, with at most two decimals.",
  "errors.code.BILLING_GRANT_CURRENCY_INVALID": "Use USD or VND.",
  "errors.code.BILLING_GRANT_EXPIRY_INVALID":
    "The paid-until date must be in the future and within {years} years.",
  "errors.code.BILLING_GRANT_EXPIRY_REQUIRED":
    "Choose the date the plan is paid until.",
  "errors.code.BILLING_GRANT_REASON_INVALID":
    "Write why the plan is set by hand (3–{max} characters).",
  "errors.code.BILLING_LIMITS_REQUIRED": "Provide the usage limits.",
  "errors.code.BILLING_LONG_PRICE_TOO_HIGH":
    "Every price for 6 or 12 months must stay at or below {max} USD.",
  "errors.code.BILLING_MONTHLY_PRICE_INVALID":
    "Monthly prices must be between {min} and {max} USD, with at most two decimals.",
  "errors.code.BILLING_MULTIPLIERS_INCOMPLETE":
    "Provide the multipliers of Free, Max and Ultra exactly once; Pro, when sent, stays 1.",
  "errors.code.BILLING_MULTIPLIER_INVALID":
    "Multipliers must be between {min} and {max}, with at most two decimals.",
  "errors.code.BILLING_PLANS_INCOMPLETE":
    "Provide each of the three plans exactly once.",
  "errors.code.BILLING_PLAN_ONE_ENABLED": "Keep at least one plan enabled.",
  "errors.code.BILLING_PROMOTION_END_BEFORE_START":
    "The end must be after the start.",
  "errors.code.BILLING_PROMOTION_PLANS_REQUIRED": "Choose at least one plan.",
  "errors.code.BILLING_TAX_REQUIRED": "Provide the tax settings.",
  "errors.code.BILLING_TIERS_INCOMPLETE":
    "Provide Pro, Max and Ultra exactly once.",
  "errors.code.BILLING_TIER_ONE_ON_SALE":
    "Keep at least one paid plan on sale.",
  "errors.code.BILLING_VAT_INVALID": "VAT must be between 0 and {max}%.",
  "errors.code.BILLING_VND_RATE_INVALID":
    "The VND rate must be between {min} and {max}, with at most two decimals.",
  "errors.code.BILLING_WEEKLY_BELOW_SESSION":
    "The weekly allowance must be at least the session allowance.",
  "errors.code.CONTENT_TRANSLATION_KEYS_DUPLICATE": "Keys must be unique.",
  "errors.code.CONTENT_TRANSLATION_KEY_REQUIRED": "Every text needs a key.",
  "errors.code.CONTENT_TRANSLATION_NOTHING": "There is nothing to translate.",
  "errors.code.CONTENT_TRANSLATION_SOURCE_REQUIRED":
    "Choose the language to translate from.",
  "errors.code.CONTENT_TRANSLATION_TARGETS_REQUIRED":
    "Choose the languages to translate into.",
  "errors.code.CONTENT_TRANSLATION_TOO_LONG":
    "The content is too long to translate at once.",
  "errors.code.CONTENT_TRANSLATION_TOO_MANY":
    "Translate at most {max} texts at once.",
  "errors.code.CRON_DAY_OF_MONTH_OUT_OF_RANGE":
    "The day of month must be between {min} and {max}.",
  "errors.code.CRON_DAY_OF_MONTH_STEP_INVALID":
    "The day of month step '{step}' is not a positive number.",
  "errors.code.CRON_DAY_OF_MONTH_VALUE_INVALID":
    "The day of month '{value}' is not valid.",
  "errors.code.CRON_DAY_OF_WEEK_OUT_OF_RANGE":
    "The day of week must be between {min} and {max}.",
  "errors.code.CRON_DAY_OF_WEEK_STEP_INVALID":
    "The day of week step '{step}' is not a positive number.",
  "errors.code.CRON_DAY_OF_WEEK_VALUE_INVALID":
    "The day of week '{value}' is not valid.",
  "errors.code.CRON_FIELD_COUNT":
    "A schedule has five fields: minute hour day-of-month month day-of-week ({timeZone}).",
  "errors.code.CRON_HOUR_OUT_OF_RANGE":
    "The hour must be between {min} and {max}.",
  "errors.code.CRON_HOUR_STEP_INVALID":
    "The hour step '{step}' is not a positive number.",
  "errors.code.CRON_HOUR_VALUE_INVALID": "The hour '{value}' is not valid.",
  "errors.code.CRON_MINUTE_OUT_OF_RANGE":
    "The minute must be between {min} and {max}.",
  "errors.code.CRON_MINUTE_STEP_INVALID":
    "The minute step '{step}' is not a positive number.",
  "errors.code.CRON_MINUTE_VALUE_INVALID": "The minute '{value}' is not valid.",
  "errors.code.CRON_MONTH_OUT_OF_RANGE":
    "The month must be between {min} and {max}.",
  "errors.code.CRON_MONTH_STEP_INVALID":
    "The month step '{step}' is not a positive number.",
  "errors.code.CRON_MONTH_VALUE_INVALID": "The month '{value}' is not valid.",
  "errors.code.CRON_TOO_FREQUENT":
    "A schedule may run at most every {minutes} minutes.",
  "errors.code.EMAIL_CAMPAIGN_AUDIENCE_TOO_LARGE":
    "Choose at most 500 departments and 500 people; use Everyone for more.",
  "errors.code.EMAIL_CAMPAIGN_DEPARTMENT_NOT_FOUND":
    "A chosen department is not in this workspace.",
  "errors.code.EMAIL_CAMPAIGN_KIND_INVALID":
    "Choose promotion or announcement.",
  "errors.code.EMAIL_CAMPAIGN_NAME_REQUIRED": "Give the campaign a name.",
  "errors.code.EMAIL_CAMPAIGN_NAME_TOO_LONG":
    "The name can have at most 200 characters.",
  "errors.code.EMAIL_CAMPAIGN_PERSON_NOT_MEMBER":
    "A chosen person is not a member of this workspace.",
  "errors.code.EMAIL_CAMPAIGN_TEST_NOT_SENT":
    "The test email was not sent ({reason}).",
  "errors.code.EMAIL_CAMPAIGN_TEST_RATE_LIMITED":
    "The workspace reached its emails-per-minute limit. Try again in a minute.",
  "errors.code.EMAIL_CODE_EXPIRED": "The verification code has expired.",
  "errors.code.EMAIL_CODE_TEMPLATE_UNKNOWN":
    "Unknown email template for a one-time code.",
  "errors.code.EMAIL_LAYOUT_BODY_ONCE":
    "The layout must contain {slot} exactly once.",
  "errors.code.EMAIL_LAYOUT_EMPTY": "The layout is empty.",
  "errors.code.EMAIL_LAYOUT_NOTE_TOO_LONG":
    "The note can have at most 200 characters.",
  "errors.code.EMAIL_LAYOUT_TOO_LONG":
    "The layout can have at most 100,000 characters.",
  "errors.code.EMAIL_LAYOUT_UNKNOWN_SLOT": "{slot} is not a layout slot.",
  "errors.code.EMAIL_SETTINGS_ACCENT_COLOR_INVALID":
    "Enter the accent colour as #rrggbb.",
  "errors.code.EMAIL_SETTINGS_EMAIL_INVALID": "Enter a valid email address.",
  "errors.code.EMAIL_SETTINGS_FOOTER_TOO_LONG":
    "The footer can have at most 500 characters.",
  "errors.code.EMAIL_SETTINGS_LOCAL_PART_INVALID":
    "The part before @ can use letters, digits, dots and - _ + only.",
  "errors.code.EMAIL_SETTINGS_RATE_INVALID":
    "Allow 1 to 1,000 emails per minute.",
  "errors.code.EMAIL_SETTINGS_REPLY_TO_INVALID":
    "Enter a valid reply-to address.",
  "errors.code.EMAIL_SETTINGS_RETENTION_INVALID":
    "Keep the log for 7 to 730 days.",
  "errors.code.EMAIL_SETTINGS_SENDER_ADDRESS_INCOMPLETE":
    "Enter both parts of the sender address, or neither.",
  "errors.code.EMAIL_SETTINGS_SENDER_DOMAIN_INVALID":
    "Choose one of the sender domains this server can use.",
  "errors.code.EMAIL_SETTINGS_SENDER_NAME_TOO_LONG":
    "The sender name can have at most 100 characters.",
  "errors.code.EMAIL_SETTINGS_SUPPORT_EMAIL_INVALID":
    "Enter a valid support address.",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_INVALID":
    "Enter a valid test address.",
  "errors.code.EMAIL_SETTINGS_TEST_ADDRESS_REQUIRED":
    "Test mode needs an address to send every email to.",
  "errors.code.EMAIL_SUPPRESSION_NOTE_TOO_LONG":
    "The note can have at most 500 characters.",
  "errors.code.EMAIL_TEMPLATE_LANGUAGES_REQUIRED":
    "Choose the languages to translate into.",
  "errors.code.EMAIL_TEMPLATE_MISSING_VARIABLE":
    "The email must include {variable}.",
  "errors.code.EMAIL_TEMPLATE_NAME_INVALID":
    "Give the template a name of 1 to 200 characters.",
  "errors.code.EMAIL_TEMPLATE_UNKNOWN_VARIABLE":
    "{variable} is not a variable of this email.",
  "errors.code.HELP_ARTICLE_BODY_TOO_LONG":
    "Bodies are up to {max} characters per language.",
  "errors.code.HELP_ARTICLE_CONTENT_REQUIRED":
    "Write at least the English or Vietnamese title and body.",
  "errors.code.HELP_ARTICLE_SLUG_INVALID":
    "Use lowercase letters, digits and single hyphens for the address.",
  "errors.code.HELP_ARTICLE_SUMMARY_TOO_LONG":
    "Summaries are up to {max} characters per language.",
  "errors.code.HELP_ARTICLE_TITLE_TOO_LONG":
    "Titles are up to {max} characters per language.",
  "errors.code.JOB_INVALID_CRON": "The schedule is not valid.",
  "errors.code.NAVIGATION_GROUP_EMPTY": "Every group needs at least one page.",
  "errors.code.NAVIGATION_GROUP_ID_INVALID":
    "Every group needs its own id (letters, digits and dashes).",
  "errors.code.NAVIGATION_GROUP_NAME_REQUIRED": "Every group needs a name.",
  "errors.code.NAVIGATION_GROUP_NAME_TOO_LONG":
    "A group name can have at most {max} characters.",
  "errors.code.NAVIGATION_GROUP_NAME_UNKNOWN": "Unknown group name.",
  "errors.code.NAVIGATION_GROUP_TOO_MANY_PAGES":
    "A group can hold at most {max} pages.",
  "errors.code.NAVIGATION_PAGE_ADDRESS_INVALID":
    'A page address must start with one "/".',
  "errors.code.NAVIGATION_PAGE_IN_TWO_GROUPS":
    "A page can be in one group only.",
  "errors.code.NAVIGATION_TOO_MANY_GROUPS":
    "A menu can have at most {max} groups.",
  "errors.code.ONTOLOGY_ACTION_CRITERION_FAILED": "{message}",
  "errors.code.ONTOLOGY_ACTION_NEEDS_CONFIRMATION":
    "'{action}' needs confirmation, so an automation cannot run it.",
  "errors.code.ONTOLOGY_ACTION_NOT_ALLOWED_FOR_AGENT":
    "'{actionType}' is not an action this agent may propose. Actions: {allowed}.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_AMBIGUOUS":
    "'{key}' is a {objectTypes}; '{parameter}' must name one object.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_EXISTS":
    "A {objectType} '{key}' already exists.",
  "errors.code.ONTOLOGY_ACTION_OBJECT_NOT_FOUND":
    "No {objectType} '{key}' was found for '{parameter}'.",
  "errors.code.ONTOLOGY_ACTION_PARAMETERS_NOT_OBJECT":
    "Parameters must be a JSON object of parameter name to value.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_INVALID": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_NOT_ALLOWED":
    "'{parameter}' must be one of {allowed}.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_REQUIRED":
    "'{parameter}' ({apiName}) is required.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_TAKES_KEY":
    "'{parameter}' ({apiName}) takes the {objectType} key as text, not an object.",
  "errors.code.ONTOLOGY_ACTION_PARAMETER_VIOLATION": "'{parameter}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_EMPTY": "'{property}' cannot be empty.",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_INVALID": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_PROPERTY_VIOLATION": "'{property}': {problem}",
  "errors.code.ONTOLOGY_ACTION_SYSTEM_SOURCE_READ_ONLY":
    "The system source '{source}' cannot be edited.",
  "errors.code.ONTOLOGY_ACTION_UNKNOWN_PARAMETER":
    "Unknown parameter '{parameter}'. Parameters: {parameters}.",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_FOUND":
    "'{automation}' is not an automation of the published version.",
  "errors.code.ONTOLOGY_AUTOMATION_NOT_SCHEDULED":
    "Only scheduled automations can be run now; the others start from their object or action.",
  "errors.code.ONTOLOGY_BINDING_COLUMNS_FAILED":
    "{objectType} ({source}): {problem}",
  "errors.code.ONTOLOGY_BINDING_COLUMN_MISSING":
    "{objectType} ({source}): the database has no column '{column}'. Columns: {columns}.",
  "errors.code.ONTOLOGY_CREDENTIAL_HEADER_INVALID":
    "The credential header is an HTTP header name.",
  "errors.code.ONTOLOGY_CREDENTIAL_NAME_INVALID":
    "The name is a camelCase API name, for example erp.",
  "errors.code.ONTOLOGY_CREDENTIAL_REFERENCE_INVALID":
    "The credential reference is a configuration key such as Connectors:Erp:ApiKey (stored in Key Vault), never the secret itself.",
  "errors.code.ONTOLOGY_DATABASE_ERROR":
    "The database '{database}' answered: {detail}",
  "errors.code.ONTOLOGY_DATABASE_NOT_CONFIGURED":
    "Database sources are not configured on this server.",
  "errors.code.ONTOLOGY_DATABASE_READ_ONLY":
    "The database refused a change: ontology reads are read-only.",
  "errors.code.ONTOLOGY_DATABASE_TABLE_COUNT_INVALID":
    "Choose between 1 and {max} tables.",
  "errors.code.ONTOLOGY_DATABASE_TABLE_UNKNOWN":
    "The database has no table '{table}'.",
  "errors.code.ONTOLOGY_DATABASE_TIMEOUT":
    "The database took longer than {seconds} seconds; narrow the question with filters.",
  "errors.code.ONTOLOGY_DATABASE_UNAVAILABLE":
    "The database '{database}' is not available to this organization. Ask an administrator to configure it.",
  "errors.code.ONTOLOGY_DATABASE_UNREACHABLE":
    "The database '{database}' could not be reached.",
  "errors.code.ONTOLOGY_DATA_FILE_INVALID":
    "Choose an .xlsx or .csv file of at most 10 MiB.",
  "errors.code.ONTOLOGY_DEFINITION_KIND_UNKNOWN": "Unknown definition kind.",
  "errors.code.ONTOLOGY_FILES_TOO_LARGE":
    "The ontology files are larger than 2 MiB.",
  "errors.code.ONTOLOGY_FILE_NOT_OBJECT":
    "The ontology file must be a JSON object.",
  "errors.code.ONTOLOGY_FILE_UNREADABLE":
    "The ontology file could not be read: {detail}",
  "errors.code.ONTOLOGY_IMPORTS_ITSELF": "A pack cannot import itself.",
  "errors.code.ONTOLOGY_IMPORT_NAME_INVALID":
    "'{name}' is not a pack API name.",
  "errors.code.ONTOLOGY_INTEGRATION_DESCRIPTION_TOO_LONG":
    "The description is too long.",
  "errors.code.ONTOLOGY_INTEGRATION_HOST_INVALID":
    "Enter a host name such as api.example.com, without a scheme or path.",
  "errors.code.ONTOLOGY_INTEGRATION_NAME_INVALID":
    "The name is a camelCase API name, for example erpOrders.",
  "errors.code.ONTOLOGY_MAPPING_INVALID":
    "The data mapping is not valid: {detail}",
  "errors.code.ONTOLOGY_MODEL_BEFORE_MAPPING":
    "Upload the ontology model (.ttl) before its mapping.",
  "errors.code.ONTOLOGY_MODEL_FILE_INVALID":
    "Choose a .ttl file of at most 2 MiB.",
  "errors.code.ONTOLOGY_MODEL_FIRST": "Upload the ontology model (.ttl) first.",
  "errors.code.ONTOLOGY_MODEL_INVALID":
    "The model has {count} error(s): {issues}",
  "errors.code.ONTOLOGY_MODEL_MISSING": "The ontology model is missing.",
  "errors.code.ONTOLOGY_MODEL_UNREADABLE":
    "The stored ontology model could not be read; upload it again.",
  "errors.code.ONTOLOGY_NOTES_TOO_LONG":
    "Notes are longer than 2,000 characters.",
  "errors.code.ONTOLOGY_NO_LUMORA_DEFAULT":
    "This ontology has no Lumora default.",
  "errors.code.ONTOLOGY_PLAN_ALREADY_LINKED":
    "{from} and {to} are already linked.",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_FAILED": "{function}: {problem}",
  "errors.code.ONTOLOGY_PLAN_FUNCTION_VALUE_INVALID":
    "{function}: '{property}': {problem}",
  "errors.code.ONTOLOGY_PLAN_LINK_OBJECTS_REQUIRED":
    "Both objects of the link are required.",
  "errors.code.ONTOLOGY_PLAN_LINK_PROPERTY_REQUIRED":
    "'{property}' is required to link {from} and {to}.",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED": "{from} and {to} are not linked.",
  "errors.code.ONTOLOGY_PLAN_NOT_LINKED_TO": "{to} is not linked to {from}.",
  "errors.code.ONTOLOGY_PLAN_PARAMETER_REQUIRED":
    "'{parameter}' is required for this action.",
  "errors.code.ONTOLOGY_PLAN_PROPERTY_REQUIRED":
    "'{property}' is required to create a {objectType}.",
  "errors.code.ONTOLOGY_PLAN_RULE_KIND_UNKNOWN": "Unknown rule kind.",
  "errors.code.ONTOLOGY_QUERY_AGGREGATE_NEEDS_NUMBER":
    "{function} needs a number property of '{objectType}'.",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_INVALID":
    "'{value}' is not a valid {valueKind} value for '{property}'.",
  "errors.code.ONTOLOGY_QUERY_FILTER_VALUE_REQUIRED":
    "The filter on '{property}' needs a value.",
  "errors.code.ONTOLOGY_QUERY_GROUP_BY_INVALID":
    "'{property}' is not a single-value property of '{objectType}'.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_AVERAGE":
    "Average is not available across an interface; use Sum and Count.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_LINKS":
    "Links are followed from an object type, not from the interface '{interface}'.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_NO_PAGES":
    "An interface query has no pages; narrow it with filters.",
  "errors.code.ONTOLOGY_QUERY_INTERFACE_PROPERTY_UNKNOWN":
    "'{property}' is not a property of the interface '{interface}'. Properties: {properties}.",
  "errors.code.ONTOLOGY_QUERY_IN_VALUES_INVALID":
    "In needs a list of 1 to {max} values.",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_FOREIGN_KEY":
    "The link '{link}' has no foreign key property, so it cannot be followed.",
  "errors.code.ONTOLOGY_QUERY_LINK_NO_JOIN_TYPE":
    "The many-to-many link '{link}' has no join type, so it cannot be followed.",
  "errors.code.ONTOLOGY_QUERY_LINK_UNKNOWN":
    "'{link}' is not a link of '{objectType}'. Links: {links}.",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_NOT_APPLICABLE":
    "{operator} does not apply to '{property}' ({valueKind}).",
  "errors.code.ONTOLOGY_QUERY_OPERATOR_UNKNOWN": "Unknown operator.",
  "errors.code.ONTOLOGY_QUERY_PROPERTY_UNKNOWN":
    "'{property}' is not a property of '{objectType}'. Properties: {properties}.",
  "errors.code.ONTOLOGY_QUERY_SORT_LIST":
    "'{property}' is a list and cannot be sorted.",
  "errors.code.ONTOLOGY_QUERY_TYPE_UNKNOWN":
    "'{objectType}' is not an object type of this pack. Types: {objectTypes}.",
  "errors.code.ONTOLOGY_SHARED_DATABASE_NO_TENANT_COLUMN":
    "'{objectType}' reads a shared database but names no tenant column.",
  "errors.code.ONTOLOGY_SHARE_DEPARTMENT_INVALID":
    "Only departments of this organization can be added.",
  "errors.code.ONTOLOGY_SHARE_NOT_MEMBER":
    "Only active members of this organization can be added.",
  "errors.code.ONTOLOGY_SHARE_OWNER_FIXED":
    "The owner has every permission and cannot be changed.",
  "errors.code.ONTOLOGY_SHARE_PERMISSION_UNKNOWN":
    "Unknown permission. Use {permissions}.",
  "errors.code.ONTOLOGY_SHARE_SELF": "You cannot change your own access.",
  "errors.code.ONTOLOGY_SOURCE_FILE_NAME_INVALID":
    "Upload an .xlsx or .csv file with a name of at most 300 characters.",
  "errors.code.ONTOLOGY_SOURCE_FILE_SIZE_INVALID":
    "Source files must be between 1 byte and 10 MiB.",
  "errors.code.ONTOLOGY_SOURCE_FILE_TYPE_MISMATCH":
    "The file content does not match its type.",
  "errors.code.ONTOLOGY_SOURCE_KIND_NOT_CONNECTED":
    "{sourceKind} sources are not connected yet.",
  "errors.code.ONTOLOGY_SPEC_TOO_LONG":
    "The operational spec is longer than {max} characters.",
  "errors.code.ONTOLOGY_SYSTEM_SOURCE_UNAVAILABLE":
    "The system source '{source}' is not available.",
  "errors.code.ONTOLOGY_THREAD_TITLE_ONLY":
    "Only a thread's title can be changed.",
  "errors.code.ONTOLOGY_TOO_MANY_IMPORTS":
    "A pack imports at most {max} packs.",
  "errors.code.ONTOLOGY_TTL_INVALID":
    "The Turtle file could not be read: {detail}",
  "errors.code.ONTOLOGY_TTL_NAME_INVALID":
    "Upload a Turtle file (.ttl) with a name of at most 300 characters.",
  "errors.code.ONTOLOGY_TTL_NOT_UTF8": "The file is not UTF-8 text.",
  "errors.code.ONTOLOGY_TTL_SIZE_INVALID":
    "Ontology files must be between 1 byte and 2 MiB.",
  "errors.code.ONTOLOGY_TYPE_NOT_BOUND":
    "'{objectType}' has no data source, so its objects cannot be read.",
  "errors.code.OUTBOUND_HOST_NOT_ALLOWED":
    "'{host}' is not on the tenant's list of allowed hosts.",
  "errors.code.OUTBOUND_URL_HAS_CREDENTIALS":
    "Put credentials in the connector's credential reference, not in the URL.",
  "errors.code.OUTBOUND_URL_NOT_ABSOLUTE": "Enter an absolute URL.",
  "errors.code.OUTBOUND_URL_NOT_HTTPS":
    "Use HTTPS (HTTP is allowed only for a local loopback host).",
  "errors.code.SESSION_INPUT_NOT_DATE": "{label}: enter a date (YYYY-MM-DD).",
  "errors.code.SESSION_INPUT_NOT_NUMBER": "{label}: enter a number.",
  "errors.code.SESSION_INPUT_NOT_YES_NO": "{label}: choose yes or no.",
  "errors.code.SESSION_INPUT_REQUIRED": "Enter {label}.",
  "errors.code.SESSION_INPUT_TEXT_INVALID":
    "{label}: enter at most {max} characters on one line.",
  "errors.code.SESSION_INPUT_UNKNOWN": "The agent has no input '{input}'.",
  "errors.code.SKILL_GITHUB_ADDRESS_INVALID":
    "Use a GitHub address such as https://github.com/owner/repository/tree/main/skills/name.",
  "errors.code.SKILL_GITHUB_BAD_RESPONSE":
    "GitHub answered with something other than JSON.",
  "errors.code.SKILL_GITHUB_FILE_TOO_LARGE": "A file is too large.",
  "errors.code.SKILL_GITHUB_LIST_FAILED":
    "The repository's files could not be listed.",
  "errors.code.SKILL_GITHUB_NOTHING_FOUND":
    "No folder with a SKILL.md was found there.",
  "errors.code.SKILL_GITHUB_NOT_FOUND":
    "That repository, branch or folder was not found (or it is private).",
  "errors.code.SKILL_GITHUB_RATE_LIMITED":
    "GitHub limits how often it can be read without signing in. Try again in an hour, or upload a .zip.",
  "errors.code.SKILL_GITHUB_REFUSED": "GitHub refused the request ({status}).",
  "errors.code.SKILL_GITHUB_TIMEOUT": "GitHub did not answer in time.",
  "errors.code.SKILL_GITHUB_TOO_MANY_FILES":
    "The folder has too many files; choose one skill's folder.",
  "errors.code.SKILL_GITHUB_UNREACHABLE": "GitHub could not be reached.",
  "errors.code.SKILL_PACKAGE_DAMAGED":
    "The archive is damaged: a file unpacks larger than it says.",
  "errors.code.SKILL_PACKAGE_NOT_ZIP": "The file is not a zip archive.",
  "errors.code.SKILL_PACKAGE_TOO_LARGE":
    "The archive unpacks to more than 40 MB.",
  "errors.code.SKILL_PACKAGE_TOO_MANY_FILES": "The archive has too many files.",
  "errors.code.SUPPORT_ASSIGNEE_NOT_HANDLER":
    "This person does not handle support in this workspace.",
  "errors.code.SUPPORT_ASSIGN_ONE_HANDLER":
    "Choose a person or a department, not both.",
  "errors.code.SUPPORT_BODY_REQUIRED": "Describe what you need help with.",
  "errors.code.SUPPORT_DEPARTMENT_NOT_FOUND":
    "This department is not in this workspace.",
  "errors.code.SUPPORT_MESSAGE_REQUIRED": "Write a message.",
  "errors.code.SUPPORT_ROUTING_DUPLICATE_TOPIC":
    "Each topic can have one rule.",
  "errors.code.SUPPORT_ROUTING_HANDLER_REQUIRED":
    "A rule needs a person or a department.",
  "errors.code.SUPPORT_ROUTING_UNKNOWN_TOPIC": "Unknown topic.",
  "errors.code.SUPPORT_SUBJECT_REQUIRED": "Add a subject.",
  "errors.code.TENANT_COLOR_INVALID":
    "Enter the colour as six hexadecimal digits, such as #35695F.",
  "errors.code.TENANT_DOMAIN_HOST_INVALID":
    "Enter a valid domain or host name.",
  "errors.code.TENANT_DOMAIN_PRIMARY_INACTIVE":
    "An inactive host cannot be the primary domain.",
  "errors.code.TENANT_HOST_DUPLICATE": "Each host name can be listed once.",
  "errors.code.TENANT_HOST_INVALID":
    "Each host name must be a valid domain or host.",
  "errors.code.TENANT_LANGUAGE_INVALID":
    "Choose one of the supported languages.",
  "errors.code.TENANT_MEMBER_DEFAULT_INACTIVE":
    "Only an active membership can be the default tenant.",
  "errors.code.TENANT_MEMBER_STATUS_INVALID":
    "Membership status must be Invited, Active or Suspended.",
  "errors.code.TENANT_SLUG_INVALID":
    "The identifier can use letters, digits and single hyphens.",
  "errors.code.TENANT_TOO_MANY_HOSTS":
    "A tenant can start with at most {max} host names.",
  "errors.code.AI_TRANSLATION_FAILED":
    "The translation could not be finished. Try again in a moment.",
  "errors.code.AI_TRANSLATOR_NOT_ASSIGNED":
    'No agent translates content yet. Assign one to "Content translator" in Settings › Agents.',
  "errors.code.BILLING_CARD_DISABLED":
    "Card payments are turned off in this workspace. Choose another way to pay.",
  "errors.code.BILLING_CHANGE_NEEDS_TRANSFER":
    "This plan was paid by bank transfer. Pay the upgrade by bank transfer.",
  "errors.code.BILLING_CHANGE_PAYMENT_FAILED":
    "The card was not charged, so your plan was not changed. Update the card and try again.",
  "errors.code.BILLING_CHECKOUT_EXPIRED":
    "This checkout has expired. Start a new checkout.",
  "errors.code.BILLING_COUPON_CODE_TAKEN":
    "Another promotion already uses this code.",
  "errors.code.BILLING_COUPON_REJECTED":
    "The coupon cannot be used for this plan. Check it or remove it.",
  "errors.code.BILLING_GRANT_NOT_MEMBER":
    "This account is not a member of the current tenant, so it has no plan here.",
  "errors.code.BILLING_GRANT_STRIPE_ACTIVE":
    "This account pays through a live Stripe subscription. Cancel it in Stripe before setting the plan by hand.",
  "errors.code.BILLING_NOT_CONFIGURED":
    "Card payments are not set up on this server yet. Contact the administrator.",
  "errors.code.BILLING_NO_ACTIVE_PLAN":
    "There is no paid plan to change. Choose a plan instead.",
  "errors.code.BILLING_PERIOD_CHANGE_UNSUPPORTED":
    "A lower plan keeps your billing period. To pay for a shorter period, cancel and subscribe again when this one ends.",
  "errors.code.BILLING_PLAN_UNAVAILABLE": "This plan is not offered right now.",
  "errors.code.BILLING_PLAN_UNCHANGED": "This is already your plan.",
  "errors.code.BILLING_PROMOTION_IN_USE":
    "This promotion has been used at checkout; deactivate it instead of deleting it.",
  "errors.code.BILLING_PROVIDER_UNAVAILABLE":
    "The payment service is unavailable right now. Try again shortly.",
  "errors.code.BILLING_SUBSCRIPTION_EXISTS":
    "Manage the existing subscription before starting another.",
  "errors.code.BILLING_TENANT_SETTINGS_MISSING":
    "This tenant uses the platform's billing settings. Customise them for this tenant first.",
  "errors.code.BILLING_TRANSFER_CLOSED": "This transfer is no longer pending.",
  "errors.code.BILLING_TRANSFER_UNAVAILABLE":
    "Bank transfer is not available right now. Pay by card or try again later.",
  "errors.code.CHANNEL_ALREADY_CONNECTED":
    "This bot or Page is already connected to an agent.",
  "errors.code.CHANNEL_DEPARTMENT_NOT_FOUND": "The department was not found.",
  "errors.code.CHANNEL_EMPTY_TEXT": "Write a message.",
  "errors.code.CHANNEL_INVALID_KIND": "Choose Telegram or Messenger.",
  "errors.code.CHANNEL_INVALID_QUERY": "The filters are not valid.",
  "errors.code.CHANNEL_NOT_CONFIGURED":
    "This channel is not set up on the server yet. Contact the administrator.",
  "errors.code.CHANNEL_PAGE_REQUIRED": "Enter the Page id.",
  "errors.code.CHANNEL_REPLY_WINDOW_CLOSED":
    "Messenger allows replies only for 24 hours after the customer's last message.",
  "errors.code.CHANNEL_SEND_FAILED":
    "The message could not be delivered. Try again.",
  "errors.code.CHANNEL_TEXT_TOO_LONG": "The message is too long.",
  "errors.code.CHANNEL_TOKEN_REJECTED":
    "The app did not accept this token. Check it and try again.",
  "errors.code.CHANNEL_TOKEN_REQUIRED": "Enter the token.",
  "errors.code.CHANNEL_LINK_INVALID":
    "This link is no longer valid. Ask for a new one.",
  "errors.code.CHANNEL_LINK_NOT_CONFIGURED":
    "Connecting with Facebook is not set up yet.",
  "errors.code.CHANNEL_CONNECT_EXPIRED":
    "The Facebook sign-in has expired. Start again.",
  "errors.code.CHANNEL_FACEBOOK_FAILED":
    "Facebook did not answer as expected. Try again in a moment.",
  "errors.code.CHANNEL_NO_PAGES":
    "This Facebook account manages no Page that can be connected.",
  "errors.code.CHANNEL_PAGE_NOT_ALLOWED":
    "This Page cannot be connected with the access you gave.",
  "errors.code.CHANNEL_PAGE_MISMATCH":
    "This link reconnects another Page. Choose that Page.",
  "errors.code.CHANNEL_AGENT_HAS_PAGE":
    "This agent already has a Facebook Page. Remove it first, or send a reconnect link.",
  "errors.code.CHANNEL_WEBHOOK_FAILED":
    "The app did not accept the webhook. Try again in a moment.",
  "errors.code.DEPARTMENT_MEMBER_ELSEWHERE":
    "Some of these people are already in another department. Transfer them instead.",
  "errors.code.DEPARTMENT_SELF_JOIN":
    "Ask another administrator to add you to a department.",
  "errors.code.EMAIL_ALREADY_SUPPRESSED":
    "This address is already on the list.",
  "errors.code.EMAIL_DELIVERY_NOT_CONFIGURED":
    "Email sending is not set up on this server, so the test cannot be sent.",
  "errors.code.EMAIL_RATE_LIMITED":
    "This workspace reached its emails-per-minute limit. Try again in a minute.",
  "errors.code.HELP_ARTICLE_INCOMPLETE":
    "Fill the English and Vietnamese title, summary and body before publishing.",
  "errors.code.HELP_ARTICLE_SLUG_TAKEN":
    "Another article already uses this address.",
  "errors.code.JOB_ALREADY_ASSIGNED": "This job is already assigned.",
  "errors.code.JOB_ALREADY_RUNNING":
    "This job is running now. Wait until it finishes.",
  "errors.code.JOB_RUN_NOW_PENDING": "A run of this job starts in a moment.",
  "errors.code.LEGAL_NO_DRAFT": "There is no draft to publish.",
  "errors.code.LEGAL_NO_TENANT": "Choose a tenant to edit its own documents.",
  "errors.code.ROLE_HIGHER_AUTHORITY":
    "You cannot change a role or a person that has permissions you do not have.",
  "errors.code.SUPPORT_TICKET_CLOSED": "This request is closed.",
  "errors.code.SUPPORT_TOO_MANY_OPEN":
    "You have many open requests. Close the ones that are solved before sending another.",
} as const
export type MessageKey = keyof typeof en
export default en
