import { Config } from '@remotion/cli/config'
import { webpackOverride } from './webpack-override'

Config.setVideoImageFormat('jpeg')
Config.setOverwriteOutput(true)
Config.setConcurrency(2)
Config.setWebpackOverride(webpackOverride)
