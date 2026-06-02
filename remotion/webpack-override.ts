import { Config } from '@remotion/cli/config'
import type { WebpackConfiguration } from 'remotion'
import path from 'path'

export const webpackOverride = (currentConfiguration: WebpackConfiguration): WebpackConfiguration => {
  return {
    ...currentConfiguration,
    resolve: {
      ...currentConfiguration.resolve,
      alias: {
        ...(currentConfiguration.resolve?.alias ?? {}),
        '@': path.resolve(__dirname, '..', 'src'),
        '@landing': path.resolve(__dirname, '..', 'src', 'components', 'hero')
      }
    }
  }
}
