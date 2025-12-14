import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  items: defineTable({
    name: v.string(),
    groupId: v.id('itemGroups'),
    price: v.number(),
    cogm: v.optional(v.number()),
    isActive: v.boolean(),
  })
    .index('by_group', ['groupId'])
    .index('by_is_active', ['isActive'])
    .index('by_group_and_is_active', ['groupId', 'isActive']),

  itemGroups: defineTable({
    name: v.string(),
    sort: v.number(),
  }),

  itemVars: defineTable({
    name: v.string(),
    varGroupId: v.id('varGroups'),
    price: v.optional(v.number()),
    sort: v.number(),
  }).index('by_var_group_and_sort', ['varGroupId', 'sort']),

  varGroups: defineTable({
    name: v.string(),
    sort: v.number(),
  }),

  itemVarRules: defineTable({
    itemId: v.id('items'),
    varGroupId: v.id('varGroups'),
  })
    .index('by_item', ['itemId'])
    .index('by_var_group', ['varGroupId']),

  discounts: defineTable({
    name: v.optional(v.string()),
    type: v.union(v.literal('percent'), v.literal('fixed')),
    amount: v.number(),
    validUntil: v.optional(v.number()),
    scope: v.union(v.literal('item'), v.literal('txItem'), v.literal('tx')),
  }).index('by_valid_until', ['validUntil']),

  discItems: defineTable({
    itemId: v.id('items'),
    discountId: v.id('discounts'),
  })
    .index('by_item', ['itemId'])
    .index('by_discount', ['discountId']),

  txs: defineTable({
    userId: v.id('users'),
    cogs: v.optional(v.number()),
    subtotal: v.number(),
    discount: v.optional(v.number()),
    total: v.number(),
  }).index('by_user', ['userId']),
  // .index("by_timestamp", ["_creationTime"])
  // .index("by_user_and_timestamp", ["userId", "_creationTime"]),

  txItems: defineTable({
    txId: v.id('txs'),
    itemId: v.id('items'),
    nameSnapshot: v.string(),
    priceSnapshot: v.number(),
    cogmSnapshot: v.optional(v.number()),
    qty: v.number(),
    subtotal: v.number(),
    discount: v.optional(v.number()),
    total: v.number(),
  }).index('by_tx', ['txId']),

  txItemVars: defineTable({
    txItemId: v.id('txItems'),
    varId: v.id('itemVars'),
    nameSnapshot: v.string(),
    priceSnapshot: v.number(),
  }).index('by_tx_item', ['txItemId']),

  discTxs: defineTable({
    txId: v.id('txs'),
    discountId: v.id('discounts'),
    nameSnapshot: v.optional(v.string()),
    scope: v.union(v.literal('tx'), v.literal('txItem')),
    txItemId: v.optional(v.id('txItems')),
    amountSnapshot: v.number(),
  })
    .index('by_tx', ['txId'])
    .index('by_tx_item', ['txItemId']),

  userRoles: defineTable({
    userId: v.id('users'),
    role: v.union(v.literal('admin'), v.literal('cashier'), v.literal('clerk')),
  }).index('by_user', ['userId']),
})
