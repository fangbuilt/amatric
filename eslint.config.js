//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'
import pluginRouter from '@tanstack/eslint-plugin-router'
import convexPlugin from '@convex-dev/eslint-plugin'

export default [
  pluginRouter.configs['flat/recommended'],
  ...tanstackConfig,
  ...convexPlugin.configs.recommended,
]
