export const apiEndpoints = {
  // Deletion and retention (2026-11-26): Settings → Retention and the trash.
  dataLifecycle: {
    retention: "data-lifecycle/retention",
    retentionKind: (kind: string) =>
      `data-lifecycle/retention/${encodeURIComponent(kind)}`,
    trash: "data-lifecycle/trash",
    purges: "data-lifecycle/purges",
    preview: (kind: string, id: string) =>
      `data-lifecycle/${encodeURIComponent(kind)}/${id}/preview`,
    moveToTrash: (kind: string, id: string) =>
      `data-lifecycle/${encodeURIComponent(kind)}/${id}/trash`,
    restore: (kind: string, id: string) =>
      `data-lifecycle/${encodeURIComponent(kind)}/${id}/restore`,
    purge: (kind: string, id: string) =>
      `data-lifecycle/${encodeURIComponent(kind)}/${id}/purge`,
  },
  userInvitations: {
    invite: "user-invitations",
    inspect: "user-invitations/inspect",
    accept: "user-invitations/accept",
    list: "user-invitations",
    byId: (invitationId: string) => `user-invitations/${invitationId}`,
    resend: (invitationId: string) => `user-invitations/${invitationId}/resend`,
  },
  auditLogs: {
    list: "audit-logs",
  },
  statistics: "statistics",
  // Messaging channels (2026-12-07): an agent's Telegram bots and Facebook Pages, and the customer inbox.
  channels: {
    setup: "channels/setup",
    ofAgent: (agentId: string) => `agents/${agentId}/channels`,
    one: (agentId: string, channelId: string) =>
      `agents/${agentId}/channels/${channelId}`,
    // Connect links (2026-12-10): the customer connects their own Facebook Page.
    connectLinks: (agentId: string) =>
      `agents/${agentId}/channels/connect-links`,
    connectLink: (agentId: string, linkId: string) =>
      `agents/${agentId}/channels/connect-links/${linkId}`,
    messengerConnect: {
      describe: "channels/messenger/connect/describe",
      start: "channels/messenger/connect/start",
      complete: "channels/messenger/connect/complete",
      select: "channels/messenger/connect/select",
    },
  },
  inbox: {
    list: "inbox/conversations",
    one: (conversationId: string) => `inbox/conversations/${conversationId}`,
    reply: (conversationId: string) =>
      `inbox/conversations/${conversationId}/reply`,
    // A person's files for a reply, and links to every kept file (2026-12-19).
    attachments: (conversationId: string) =>
      `inbox/conversations/${conversationId}/attachments`,
    attachment: (conversationId: string, attachmentId: string) =>
      `inbox/conversations/${conversationId}/attachments/${attachmentId}`,
    verifyAttachment: (conversationId: string, attachmentId: string) =>
      `inbox/conversations/${conversationId}/attachments/${attachmentId}/verify`,
    attachmentLink: (conversationId: string, attachmentId: string) =>
      `inbox/conversations/${conversationId}/attachments/${attachmentId}/link`,
    takeOver: (conversationId: string) =>
      `inbox/conversations/${conversationId}/take-over`,
    returnToAgent: (conversationId: string) =>
      `inbox/conversations/${conversationId}/return-to-agent`,
    close: (conversationId: string) =>
      `inbox/conversations/${conversationId}/close`,
  },
  subscriptions: {
    me: "subscriptions/me",
    plans: "subscriptions/plans",
    upgrade: "subscriptions/upgrade",
    checkoutConfig: "subscriptions/checkout/config",
    checkout: "subscriptions/checkout",
    confirmCheckout: "subscriptions/checkout/confirm",
    portal: "subscriptions/portal",
    quote: "subscriptions/quote",
    bankTransferConfig: "subscriptions/bank-transfers/config",
    bankTransfers: "subscriptions/bank-transfers",
    bankTransfer: (paymentId: string) =>
      `subscriptions/bank-transfers/${paymentId}`,
    bankTransferCancel: (paymentId: string) =>
      `subscriptions/bank-transfers/${paymentId}/cancel`,
    offers: "subscriptions/offers",
    usage: "subscriptions/usage",
    change: "subscriptions/change",
    changePreview: "subscriptions/change/preview",
  },
  auth: {
    signup: "auth/signup",
    signin: "auth/signin",
    me: "auth/me",
    refresh: "auth/refresh",
    logout: "auth/logout",
    verificationCode: "auth/verification-code",
    verifyEmail: "auth/verify-email",
    passwordResetRequest: "auth/password-reset/request",
    passwordResetConfirm: "auth/password-reset/confirm",
    twoFactorStatus: "auth/2fa/status",
    twoFactorSetup: "auth/2fa/setup",
    twoFactorEnable: "auth/2fa/enable",
    twoFactorDisable: "auth/2fa/disable",
    twoFactorSignin: "auth/2fa/verify",
    tenantMemberships: "auth/tenant-memberships",
    tenantContext: "auth/tenant-context",
    devices: "auth/devices",
    trustCurrentDevice: "auth/devices/current/trust",
    deviceTrustSettings: "auth/devices/trust-settings",
    externalProviders: "auth/external/providers",
    externalExchange: "auth/external/exchange",
    externalLink: "auth/external/link",
    externalLogins: "auth/external/logins",
  },
  permissions: {
    list: "permissions",
  },
  roles: {
    list: "roles",
    byId: (roleId: number) => `roles/${roleId}`,
    permissions: (roleId: number) => `roles/${roleId}/permissions`,
    activate: (roleId: number) => `roles/${roleId}/activate`,
    deactivate: (roleId: number) => `roles/${roleId}/deactivate`,
  },
  users: {
    list: "users",
    byId: (userId: string) => `users/${userId}`,
    activate: (userId: string) => `users/${userId}/activate`,
    deactivate: (userId: string) => `users/${userId}/deactivate`,
    membership: (userId: string) => `users/${userId}/membership`,
    me: "users/me",
    myAvatar: "users/me/avatar",
    password: "users/me/password",
    roles: (userId: string) => `users/${userId}/roles`,
    role: (userId: string, roleId: number) => `users/${userId}/roles/${roleId}`,
  },
  tenants: {
    resolve: "tenants/resolve",
    list: "tenants",
    byId: (tenantId: string) => `tenants/${tenantId}`,
    activate: (tenantId: string) => `tenants/${tenantId}/activate`,
    deactivate: (tenantId: string) => `tenants/${tenantId}/deactivate`,
    domains: (tenantId: string) => `tenants/${tenantId}/domains`,
    domain: (tenantId: string, domainId: string) =>
      `tenants/${tenantId}/domains/${domainId}`,
    members: (tenantId: string) => `tenants/${tenantId}/members`,
    memberCandidates: (tenantId: string) =>
      `tenants/${tenantId}/member-candidates`,
    member: (tenantId: string, userId: string) =>
      `tenants/${tenantId}/members/${userId}`,
    agentSettings: (tenantId: string) => `tenants/${tenantId}/agent-settings`,
    logo: (tenantId: string) => `tenants/${tenantId}/logo`,
    agentCategories: (tenantId: string) =>
      `tenants/${tenantId}/agent-settings/categories`,
    agentFunctions: (tenantId: string) =>
      `tenants/${tenantId}/agent-settings/functions`,
  },
  system: {
    status: "system/status",
  },
  agents: {
    list: "agents",
    byId: (agentId: string) => `agents/${agentId}`,
    provision: (agentId: string) => `agents/${agentId}/provision`,
    chat: (agentId: string) => `agents/${agentId}/chat`,
    // Whether the person can talk with the agent by voice (2026-12-19).
    voiceAvailability: (agentId: string) =>
      `agents/${agentId}/chat/voice-availability`,
    chatAvailable: "agents/chat-available",
    knowledgeFiles: (agentId: string) => `agents/${agentId}/knowledge-files`,
    publish: (agentId: string) => `agents/${agentId}/publish`,
    archive: (agentId: string) => `agents/${agentId}/archive`,
    mappings: "agent-mappings",
    mapping: (functionKey: string) =>
      `agent-mappings/${encodeURIComponent(functionKey)}`,
  },
  aiModelDeployments: {
    list: "ai/model-deployments",
    byId: (deploymentId: string) => `ai/model-deployments/${deploymentId}`,
    enable: (deploymentId: string) =>
      `ai/model-deployments/${deploymentId}/enable`,
    disable: (deploymentId: string) =>
      `ai/model-deployments/${deploymentId}/disable`,
  },
  departments: {
    list: "departments",
    byId: (departmentId: string) => `departments/${departmentId}`,
    members: (departmentId: string) => `departments/${departmentId}/members`,
    member: (departmentId: string, userId: string) =>
      `departments/${departmentId}/members/${userId}`,
    transfer: (departmentId: string, userId: string) =>
      `departments/${departmentId}/members/${userId}/transfer`,
    candidates: (departmentId: string) =>
      `departments/${departmentId}/member-candidates`,
    userPaths: (userIds: readonly string[]) =>
      `departments/user-paths?${userIds.map((id) => `userIds=${encodeURIComponent(id)}`).join("&")}`,
  },
  currentAgentSettings: {
    get: "agent-settings",
    categories: "agent-settings/categories",
    functions: "agent-settings/functions",
    personalPlugins: "agent-settings/personal-plugins",
  },
  navigationLayout: "navigation-layout",
  legal: {
    document: (kind: string) => `legal/${kind}`,
    pending: "legal/pending",
    accept: "legal/accept",
    admin: (kind: string) => `legal/admin/${kind}`,
    draft: (kind: string, language: string) =>
      `legal/admin/${kind}/${language}/draft`,
    publish: (kind: string) => `legal/admin/${kind}/publish`,
    versions: (kind: string) => `legal/admin/${kind}/versions`,
  },
  jobSchedule: {
    list: "admin/jobs",
    catalog: "admin/jobs/catalog",
    preview: "admin/jobs/preview",
    settings: "admin/jobs/settings",
    job: (jobKey: string) => `admin/jobs/${encodeURIComponent(jobKey)}`,
    run: (jobKey: string) => `admin/jobs/${encodeURIComponent(jobKey)}/run`,
    runs: "admin/jobs/runs",
    changes: "admin/jobs/changes",
    historyCounts: "admin/jobs/history/counts",
    runsExport: "admin/jobs/runs/export",
    changesExport: "admin/jobs/changes/export",
  },
  emailSettings: {
    settings: "email-settings",
    domains: "email-settings/domains",
    suppressions: "email-settings/suppressions",
    suppression: (id: string) => `email-settings/suppressions/${id}`,
    layout: "email-layout",
    layoutVersions: "email-layout/versions",
    layoutRestore: (version: number) =>
      `email-layout/versions/${version}/restore`,
    layoutPreview: "email-layout/preview",
    deliveries: "email-deliveries",
    deliveryStats: "email-deliveries/stats",
    deliveryExport: "email-deliveries/export",
  },
  // AI translation of content (2026-11-28).
  aiTranslations: "ai/translations",
  emailCampaigns: {
    list: "email-campaigns",
    byId: (id: string) => `email-campaigns/${id}`,
    send: (id: string) => `email-campaigns/${id}/send`,
    cancel: (id: string) => `email-campaigns/${id}/cancel`,
    recipients: (id: string) => `email-campaigns/${id}/recipients`,
    audience: "email-campaigns/audience",
    preview: "email-campaigns/preview",
    templates: "email-campaigns/templates",
    test: "email-campaigns/test",
    people: "email-campaigns/people",
    departments: "email-campaigns/departments",
    preference: "email-campaigns/preference",
    unsubscribe: "email-unsubscribe",
  },
  emailTemplates: {
    list: "email-templates",
    custom: "email-templates/custom",
    translate: (eventKey: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/translate`,
    rename: (eventKey: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/name`,
    byKey: (eventKey: string) =>
      `email-templates/${encodeURIComponent(eventKey)}`,
    draft: (eventKey: string, language: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/${language}/draft`,
    publish: (eventKey: string, language: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/${language}/publish`,
    override: (eventKey: string, language: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/${language}`,
    versions: (eventKey: string, language: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/${language}/versions`,
    restore: (eventKey: string, language: string, version: number) =>
      `email-templates/${encodeURIComponent(eventKey)}/${language}/versions/${version}/restore`,
    preview: (eventKey: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/preview`,
    test: (eventKey: string) =>
      `email-templates/${encodeURIComponent(eventKey)}/test`,
  },
  billingAdmin: {
    settings: "admin/billing/settings",
    promotions: "admin/billing/promotions",
    promotion: (promotionId: string) =>
      `admin/billing/promotions/${promotionId}`,
    bankTransferReceipts: "admin/billing/bank-transfer-receipts",
    subscribers: "admin/billing/subscribers",
    subscriberPayments: (userId: string) =>
      `admin/billing/subscribers/${userId}/payments`,
    grants: "admin/billing/grants",
  },
  help: {
    articles: "help/articles",
    article: (slug: string) => `help/articles/${encodeURIComponent(slug)}`,
    tickets: "help/tickets",
    ticket: (ticketId: string) => `help/tickets/${ticketId}`,
    ticketMessages: (ticketId: string) => `help/tickets/${ticketId}/messages`,
    ticketClose: (ticketId: string) => `help/tickets/${ticketId}/close`,
  },
  helpAdmin: {
    articles: "admin/help/articles",
    article: (articleId: string) => `admin/help/articles/${articleId}`,
    tickets: "admin/help/tickets",
    ticket: (ticketId: string) => `admin/help/tickets/${ticketId}`,
    ticketMessages: (ticketId: string) =>
      `admin/help/tickets/${ticketId}/messages`,
    ticketClose: (ticketId: string) => `admin/help/tickets/${ticketId}/close`,
    ticketAssignee: (ticketId: string) =>
      `admin/help/tickets/${ticketId}/assignee`,
    attention: "admin/help/tickets/attention",
    assignees: "admin/help/assignees",
    routing: "admin/help/routing",
  },
  notifications: {
    list: "notifications",
    readAll: "notifications/read-all",
    preferences: "notifications/preferences",
    read: (notificationId: string) => `notifications/${notificationId}/read`,
  },
} as const
